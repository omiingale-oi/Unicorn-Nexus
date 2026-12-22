-- Run once on a database made before 23 December 2026. New databases get all of this from setup.sql.
-- Several cards per Gmail (10 at most), an email of your choice on each card, and deleting your own cards.
begin;
drop index public.qr_cards_one_per_email;
drop index public.qr_cards_one_per_user;
create index qr_cards_user_id on public.qr_cards (user_id);
create index qr_cards_email on public.qr_cards (email);

alter table public.qr_cards add column card_email text
  check (length(card_email) <= 200 and card_email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$');
grant insert (card_email), update (card_email), delete on public.qr_cards to authenticated;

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

create or replace function public.open_card(card_id uuid) returns jsonb language plpgsql volatile security definer set search_path = '' as $$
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
commit;
