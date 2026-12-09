-- Uruchom raz w Supabase: SQL Editor -> New query -> wklej -> Run
alter table public.contact_requests add column if not exists heard_from text;
alter table public.contact_requests add column if not exists utm text;
