-- Run this in the Supabase SQL Editor to create the contact form table.
-- Keep the service-role key exclusively in Vercel environment variables; never expose it in browser code.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) between 3 and 254),
  message text not null check (char_length(message) between 10 and 5000)
);

-- Browser clients receive no access. Server inserts use the Supabase service-role key,
-- which bypasses RLS and must remain private.
alter table public.contact_messages enable row level security;
revoke all on table public.contact_messages from anon, authenticated;
