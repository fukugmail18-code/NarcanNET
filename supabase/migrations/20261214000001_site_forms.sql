-- NarcanNET: what the public site needs today.
-- The volunteer (N.U.R.S.E.) list, the bracelet waitlist, and a small rate limiter.
-- Nobody reads or writes these tables from the browser: Row Level Security is on with no
-- policies, and only the edge functions (service role) call the functions below.

create extension if not exists citext with schema extensions;

create table public.nurse_signups (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(btrim(name)) between 1 and 100),
  email       extensions.citext not null unique check (char_length(email) <= 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  zip         text not null check (zip ~ '^\d{5}$'),
  role        text not null check (role in ('respond', 'handoff', 'both')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.nurse_signups is 'People who joined the N.U.R.S.E. volunteer list on the site.';

create table public.bracelet_waitlist (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(btrim(name)) between 1 and 100),
  email       extensions.citext not null unique check (char_length(email) <= 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  created_at  timestamptz not null default now()
);
comment on table public.bracelet_waitlist is 'People waiting for the NarcanNET bracelet.';

-- Requests are counted per hashed client (never a raw IP) so one sender can't flood the lists or the AI.
create table public.rate_limit_hits (
  client_hash text not null,
  bucket      text not null,
  hit_at      timestamptz not null default now()
);
create index rate_limit_hits_lookup on public.rate_limit_hits (client_hash, bucket, hit_at desc);

alter table public.nurse_signups     enable row level security;
alter table public.bracelet_waitlist enable row level security;
alter table public.rate_limit_hits   enable row level security;
revoke all on public.nurse_signups, public.bracelet_waitlist, public.rate_limit_hits from anon, authenticated;

-- Returns true when the call is allowed, and records it. Old rows are pruned as it goes.
create or replace function public.rate_limit_hit(p_client_hash text, p_bucket text, p_max int, p_window interval)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent int;
begin
  if p_client_hash is null or p_client_hash = '' then
    return true;
  end if;
  delete from public.rate_limit_hits where hit_at < now() - interval '1 day';
  select count(*) into recent
    from public.rate_limit_hits
   where client_hash = p_client_hash and bucket = p_bucket and hit_at > now() - p_window;
  if recent >= p_max then
    return false;
  end if;
  insert into public.rate_limit_hits (client_hash, bucket) values (p_client_hash, p_bucket);
  return true;
end;
$$;

-- Adds or refreshes a volunteer. Signing up twice with one email updates the row,
-- and the answer never says whether the email was already there.
create or replace function public.join_nurse_list(p_name text, p_email text, p_zip text, p_role text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.nurse_signups (name, email, zip, role)
  values (btrim(p_name), btrim(p_email), btrim(p_zip), p_role)
  on conflict (email) do update
     set name = excluded.name, zip = excluded.zip, role = excluded.role, updated_at = now();
$$;

create or replace function public.join_bracelet_waitlist(p_name text, p_email text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.bracelet_waitlist (name, email)
  values (btrim(p_name), btrim(p_email))
  on conflict (email) do update set name = excluded.name;
$$;

revoke execute on function public.rate_limit_hit(text, text, int, interval) from public, anon, authenticated;
revoke execute on function public.join_nurse_list(text, text, text, text)   from public, anon, authenticated;
revoke execute on function public.join_bracelet_waitlist(text, text)        from public, anon, authenticated;
grant  execute on function public.rate_limit_hit(text, text, int, interval) to service_role;
grant  execute on function public.join_nurse_list(text, text, text, text)   to service_role;
grant  execute on function public.join_bracelet_waitlist(text, text)        to service_role;
