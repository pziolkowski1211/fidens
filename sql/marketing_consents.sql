-- Uruchom raz w Supabase: SQL Editor -> New query -> wklej -> Run
create table if not exists public.marketing_consents (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null,
  source text not null default 'unknown',
  category text,
  consent_text text not null,
  consent_version text not null,
  ip_address text,
  user_agent text
);

create unique index if not exists marketing_consents_email_uniq
  on public.marketing_consents (lower(email));
create index if not exists marketing_consents_ip_created
  on public.marketing_consents (ip_address, created_at);

alter table public.marketing_consents enable row level security;

-- Zapis robi tylko serwer (klucz service_role omija RLS). Odczyt i usuwanie: zalogowany admin.
create policy "admin select marketing_consents" on public.marketing_consents
  for select to authenticated using (true);
create policy "admin delete marketing_consents" on public.marketing_consents
  for delete to authenticated using (true);

-- Dodane pozniej (jesli tabela juz istnieje, uruchom tez te linie):
alter table public.marketing_consents add column if not exists category text;
