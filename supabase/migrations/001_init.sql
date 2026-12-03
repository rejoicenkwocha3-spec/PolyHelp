create table if not exists public.profiles (id uuid primary key references auth.users on delete cascade);
alter table public.profiles add column if not exists full_name text;
alter table public.profiles add column if not exists company text;
alter table public.profiles add column if not exists plan text not null default 'free';
alter table public.profiles add column if not exists created_at timestamptz default now();
alter table public.profiles drop constraint if exists profiles_plan_check;
alter table public.profiles add constraint profiles_plan_check check (plan in ('free','starter','growth','scale'));
create table if not exists public.knowledge_articles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  title text not null, body text not null, created_at timestamptz default now());
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  question text not null, answer text not null, resolved boolean default true, created_at timestamptz default now());
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null, email text, plan text not null,
  reference text, confirmed_at timestamptz default now());
alter table public.profiles enable row level security;
alter table public.knowledge_articles enable row level security;
alter table public.conversations enable row level security;
alter table public.payments enable row level security;
drop policy if exists "own profile read" on public.profiles;
drop policy if exists "own profile insert" on public.profiles;
drop policy if exists "own profile update" on public.profiles;
drop policy if exists "own profile update name" on public.profiles;
drop policy if exists "own articles" on public.knowledge_articles;
drop policy if exists "own conversations" on public.conversations;
drop policy if exists "own payments read" on public.payments;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile insert" on public.profiles for insert with check (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "own articles" on public.knowledge_articles for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own conversations" on public.conversations for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own payments read" on public.payments for select using (auth.uid() = user_id);
revoke update on public.profiles from authenticated, anon;
grant update (full_name, company) on public.profiles to authenticated;
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name') on conflict (id) do nothing; return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
insert into public.profiles (id, full_name) select id, raw_user_meta_data->>'full_name' from auth.users on conflict (id) do nothing;
