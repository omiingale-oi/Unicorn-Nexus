-- QR card details are checked again by the database, so nothing wrong can be saved around the form.
-- The same rules as src/card-rules.js, which tidies each box before saving. Safe to run again.
-- It looks only at boxes being saved. Scans and older cards are not touched.
begin;
create or replace function private.check_card() returns trigger language plpgsql set search_path = '' as $$
declare
  junk constant text := '^(none|no|na|n/a|nil|null|nothing|not available|undefined|test|testing)$';
  host constant text := '([a-z0-9-]+\.)+([a-z]{2,}|xn--[a-z0-9-]+)';
begin
  if new.business_name ~* junk or length(regexp_replace(new.business_name, '[[:punct:][:space:][:digit:]]', '', 'g')) < 2
    or new.contact_name is null or new.contact_name ~* junk or new.contact_name ~ '[0-9]' or length(regexp_replace(new.contact_name, '[[:punct:][:space:]]', '', 'g')) < 2
    or new.phone is null or new.phone !~ '^\+91 [6-9][0-9]{4} [0-9]{5}$'
    or new.card_email is null or new.card_email !~* ('^[^[:space:]@]+@' || host || '$')
    or new.website_url !~* ('^https?://' || host || '(:[0-9]+)?([/?#][^[:space:]]*)?$')
    or new.description ~* junk
    or new.instagram !~* '^https://(www\.|m\.)?instagram\.com/[^[:space:]]+$'
    or new.facebook !~* '^https://((www|m|web|in)\.)?(facebook\.com|fb\.com|fb\.me)/[^[:space:]]+$'
    or new.linkedin !~* '^https://((www|m|web|in)\.)?(linkedin\.com|lnkd\.in)/[^[:space:]]+$'
    or new.youtube !~* '^https://((www|m|web|in)\.)?(youtube\.com|youtu\.be)/[^[:space:]]+$'
    or new.location !~* '^https://(maps\.app\.goo\.gl/|g\.page/|share\.google/|goo\.gl/maps|(www\.)?google\.[a-z.]{2,6}/maps|maps\.google\.[a-z.]{2,6}/)[^[:space:]]*$'
  then raise exception 'card detail is not correct'; end if;
  return new;
end $$;
revoke all on function private.check_card() from public, anon, authenticated;
drop trigger if exists check_card on public.qr_cards;
create trigger check_card before insert or update of business_name, contact_name, phone, card_email, website_url, description, instagram, facebook, linkedin, youtube, location on public.qr_cards
  for each row execute function private.check_card();
commit;
