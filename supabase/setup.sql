-- The whole Unicorn Nexus database. Run once in Supabase, SQL Editor, on an empty project.
-- Two private values live in Supabase Vault, never in this file:
--   resend_api_key   the key that sends email
--   enquiry_inbox    the address that receives enquiries

create extension if not exists pg_net;

-- 1. Website enquiries: anyone can send one, nobody can read them through the website.

create table public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (length(trim(name)) between 1 and 120),
  phone text not null check (phone ~ '^\d{10}$'),
  email text not null check (length(email) <= 200 and email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  service text not null check (length(trim(service)) between 1 and 120),
  message text check (length(message) <= 5000)
);
create index contact_enquiries_created_at on public.contact_enquiries (created_at);

alter table public.contact_enquiries enable row level security;
revoke all on public.contact_enquiries from anon, authenticated;
grant insert (name, phone, email, service, message) on public.contact_enquiries to anon, authenticated;
create policy "Anyone can send an enquiry" on public.contact_enquiries
  for insert to anon, authenticated with check (true);

-- 2. Email every enquiry. A problem with email never stops the enquiry from being saved.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create function private.esc(t text) returns text language sql immutable set search_path = '' as $$
  select replace(replace(replace(replace(replace(replace(coalesce(t, ''),
    '&', '&amp;'), '<', '&lt;'), '>', '&gt;'), '"', '&quot;'), '''', '&#39;'), E'\n', '<br />')
$$;

create function private.email_enquiry() returns trigger language plpgsql security definer set search_path = '' as $$
declare
  api_key text;
  inbox text;
  line constant text := '<hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;" />';
begin
  -- a flood of fake enquiries must not become a flood of emails
  if (select count(*) from public.contact_enquiries where created_at > now() - interval '1 hour') > 30 then
    return new;
  end if;
  select decrypted_secret into api_key from vault.decrypted_secrets where name = 'resend_api_key';
  select decrypted_secret into inbox from vault.decrypted_secrets where name = 'enquiry_inbox';
  if api_key is null or inbox is null then
    raise warning 'Enquiry saved, but email is not set up';
    return new;
  end if;
  perform net.http_post(
    url := 'https://api.resend.com/emails',
    headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || trim(api_key)),
    body := jsonb_build_object(
      'from', 'Unicorn Nexus <onboarding@resend.dev>',
      'to', jsonb_build_array(trim(inbox)),
      'reply_to', new.email,
      -- the name keeps Gmail from bundling different clients into one conversation
      'subject', 'New Enquiry - ' || regexp_replace(new.name || ' - ' || new.service, '\s+', ' ', 'g'),
      'html', '<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222;">'
        || '<h2 style="margin-bottom: 20px;">New Contact Enquiry</h2>'
        || '<p>You have received a new enquiry through the Unicorn Nexus website.</p>' || line
        || '<p><strong>Name:</strong><br />' || private.esc(new.name) || '</p>'
        || '<p><strong>Phone:</strong><br />' || private.esc(new.phone)
        || '<br /><a href="tel:+91' || new.phone || '">Call</a> &nbsp;|&nbsp; <a href="https://wa.me/91' || new.phone || '">WhatsApp</a></p>'
        || '<p><strong>Email:</strong><br />' || private.esc(new.email) || '</p>'
        || '<p><strong>Service:</strong><br />' || private.esc(new.service) || '</p>'
        || '<p><strong>Message:</strong><br />' || private.esc(coalesce(new.message, 'No message provided.')) || '</p>' || line
        || '<p style="color: #666; font-size: 13px;">This enquiry was submitted from the Unicorn Nexus 360 website.</p></div>'
    )
  );
  return new;
exception when others then
  raise warning 'Enquiry saved, but the email failed: %', sqlerrm;
  return new;
end $$;
revoke all on function private.email_enquiry() from public, anon, authenticated;

create trigger email_enquiry after insert on public.contact_enquiries
  for each row execute function private.email_enquiry();

-- 3. QR business cards: up to 10 per Google account. Only the owner can list, change or delete a card.

create table public.qr_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  email text not null, -- the owner's Google email
  card_email text -- the email shown on the card; empty means the owner's
    check (length(card_email) <= 200 and card_email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  business_name text not null check (length(trim(business_name)) between 1 and 200),
  contact_name text, phone text, website_url text, description text, location text,
  instagram text, facebook text, linkedin text, youtube text,
  is_active boolean not null default true,
  scan_count integer not null default 0,
  created_at timestamptz not null default now(),
  check (email = lower(trim(email))),
  check (length(concat(contact_name, phone, website_url, description, location, instagram, facebook, linkedin, youtube)) <= 8000)
);
create index qr_cards_user_id on public.qr_cards (user_id);
create index qr_cards_email on public.qr_cards (email);

alter table public.qr_cards enable row level security;
revoke all on public.qr_cards from anon, authenticated;
grant select, delete on public.qr_cards to authenticated;
grant insert (user_id, email, card_email, business_name, contact_name, phone, website_url, description, location, instagram, facebook, linkedin, youtube, is_active),
      update (user_id, email, card_email, business_name, contact_name, phone, website_url, description, location, instagram, facebook, linkedin, youtube, is_active)
  on public.qr_cards to authenticated;

-- A card with no owner yet (brought over from the old database) goes to the Google account with its email.
create policy "Owners see their card" on public.qr_cards for select to authenticated
  using (user_id = (select auth.uid()) or (user_id is null and email = lower((select auth.jwt()) ->> 'email')));
create policy "Owners change their card" on public.qr_cards for update to authenticated
  using (user_id = (select auth.uid()) or (user_id is null and email = lower((select auth.jwt()) ->> 'email')))
  with check (user_id = (select auth.uid()) and email = lower((select auth.jwt()) ->> 'email'));
create policy "Signed-in people make their card" on public.qr_cards for insert to authenticated
  with check (user_id = (select auth.uid()) and email = lower((select auth.jwt()) ->> 'email'));
create policy "Owners delete their card" on public.qr_cards for delete to authenticated
  using (user_id = (select auth.uid()));

create function private.limit_cards() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.user_id is null then return new; end if;
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0)); -- two saves at the same moment are counted one after the other
  if (select count(*) from public.qr_cards where user_id = new.user_id) >= 10 then
    raise exception 'card limit reached';
  end if;
  return new;
end $$;
revoke all on function private.limit_cards() from public, anon, authenticated;
create trigger limit_cards before insert on public.qr_cards
  for each row execute function private.limit_cards();

-- Scanning a QR code opens exactly one card, by its ID, and counts the scan.
create function public.open_card(card_id uuid) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
declare c public.qr_cards;
begin
  update public.qr_cards set scan_count = scan_count + 1 where id = card_id and is_active returning * into c;
  if not found then
    select * into c from public.qr_cards where id = card_id;
    if not found then return null; end if;
    return jsonb_build_object('business_name', c.business_name, 'is_active', false);
  end if;
  -- the owner's Gmail stays private when the card has its own email
  return (to_jsonb(c) - 'user_id' - 'scan_count' - 'created_at' - 'card_email')
    || jsonb_build_object('email', coalesce(c.card_email, c.email));
end $$;
revoke all on function public.open_card(uuid) from public;
grant execute on function public.open_card(uuid) to anon, authenticated;
