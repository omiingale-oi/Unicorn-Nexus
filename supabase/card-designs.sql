-- The design a QR card uses. The names match src/card-face.js. Empty means the first design. Safe to run again.
begin;
alter table public.qr_cards add column if not exists design text
  constraint qr_cards_design_check check (design in ('clean', 'pro', 'shop', 'call', 'studio'));
grant insert (design), update (design) on public.qr_cards to authenticated;
commit;
notify pgrst, 'reload schema';
