-- Emails a copy of all QR cards and enquiries to the enquiry inbox at 2:00 am India time.
-- It sends only when something changed, and every Sunday anyway. Safe to run again.
-- Uses the same two Vault values as the enquiry email. To send one now: select private.send_backup(true);
--
-- Bringing everything back into a new or damaged database (after running all the setup files):
--   select private.restore_backup($backup$ paste the whole backup file here $backup$);
-- It only adds what is missing and never changes a card or enquiry that is there. A card keeps its ID, so printed QR codes work again.
-- A card returns to its owner by itself when that person signs in with the same Gmail.
begin;
create extension if not exists pg_cron;

create table if not exists private.backup_state (
  only_row boolean primary key default true check (only_row),
  fingerprint text,
  sent_at timestamptz,
  request_id bigint -- the last email, until we know it was accepted
);
insert into private.backup_state default values on conflict do nothing;

create or replace function private.backup_data() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'cards', coalesce((select jsonb_agg(to_jsonb(c) order by c.created_at, c.id) from public.qr_cards c), '[]'),
    'enquiries', coalesce((select jsonb_agg(to_jsonb(e) order by e.created_at, e.id) from public.contact_enquiries e), '[]'))
$$;

create or replace function private.send_backup(force boolean default false) returns text language plpgsql security definer set search_path = '' as $$
declare
  state private.backup_state;
  data jsonb := private.backup_data();
  today date := (now() at time zone 'Asia/Kolkata')::date;
  mark text;
  api_key text;
  inbox text;
  id bigint;
begin
  select * into state from private.backup_state for update;
  -- scans alone are not a change worth a new email
  mark := md5((select coalesce(string_agg((c - 'scan_count')::text, ''), '') from jsonb_array_elements(data -> 'cards') c) || (data ->> 'enquiries'));
  if state.request_id is not null and exists (select 1 from net._http_response r where r.id = state.request_id and r.status_code between 200 and 299) then
    update private.backup_state set request_id = null;
    state.request_id := null;
  end if;
  if not force and state.request_id is null and state.fingerprint = mark
    and not (extract(isodow from today) = 7 and (state.sent_at at time zone 'Asia/Kolkata')::date < today) then
    return 'nothing new';
  end if;
  select decrypted_secret into api_key from vault.decrypted_secrets where name = 'resend_api_key';
  select decrypted_secret into inbox from vault.decrypted_secrets where name = 'enquiry_inbox';
  if api_key is null or inbox is null then return 'email is not set up'; end if;
  select net.http_post(
    url := 'https://api.resend.com/emails',
    headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || trim(api_key)),
    body := jsonb_build_object(
      'from', 'Unicorn Nexus <onboarding@resend.dev>',
      'to', jsonb_build_array(trim(inbox)),
      'subject', 'Website Backup - ' || to_char(today, 'DD Mon YYYY'),
      'html', '<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;"><h2>Website Backup</h2>'
        || '<p>QR cards: <strong>' || jsonb_array_length(data -> 'cards') || '</strong><br />Enquiries: <strong>' || jsonb_array_length(data -> 'enquiries') || '</strong></p>'
        || '<p>Keep this email. The attached file can bring the cards and enquiries back if the database is ever lost.</p>'
        || '<p><strong>Do not forward it.</strong> It holds customers'' details.</p></div>',
      'attachments', jsonb_build_array(jsonb_build_object(
        'filename', 'unicorn-nexus-backup-' || to_char(today, 'YYYY-MM-DD') || '.json',
        'content', replace(encode(convert_to((jsonb_build_object('made_at', now()) || data)::text, 'UTF8'), 'base64'), E'\n', '')))),
    timeout_milliseconds := 30000
  ) into id;
  update private.backup_state set fingerprint = mark, sent_at = now(), request_id = id;
  return 'sent';
end $$;

create or replace function private.restore_backup(backup text) returns text language plpgsql security definer set search_path = '' as $$
declare
  data jsonb := backup::jsonb;
  cards int;
  enquiries int;
begin
  if jsonb_typeof(data -> 'cards') is distinct from 'array' or jsonb_typeof(data -> 'enquiries') is distinct from 'array' then
    raise exception 'This is not a complete backup file';
  end if;
  -- old rows go back exactly as they were: no new emails, no newer form rules
  alter table public.qr_cards disable trigger user;
  alter table public.contact_enquiries disable trigger user;
  insert into public.qr_cards
    select (jsonb_populate_record(null::public.qr_cards, c || jsonb_build_object('user_id', (select u.id from auth.users u where u.id = (c ->> 'user_id')::uuid)))).*
    from jsonb_array_elements(data -> 'cards') c
    on conflict (id) do nothing;
  get diagnostics cards = row_count;
  insert into public.contact_enquiries
    select (jsonb_populate_record(null::public.contact_enquiries, e)).* from jsonb_array_elements(data -> 'enquiries') e
    on conflict (id) do nothing;
  get diagnostics enquiries = row_count;
  alter table public.qr_cards enable trigger user;
  alter table public.contact_enquiries enable trigger user;
  return format('%s cards and %s enquiries brought back', cards, enquiries);
end $$;

revoke all on private.backup_state from public, anon, authenticated;
revoke all on function private.backup_data(), private.send_backup(boolean), private.restore_backup(text) from public, anon, authenticated;

-- 20:30 UTC = 2:00 am in India. The second run, 20 minutes later, sends again only if the first email was refused.
select cron.schedule('nightly-backup', '30,50 20 * * *', 'select private.send_backup()');
commit;
