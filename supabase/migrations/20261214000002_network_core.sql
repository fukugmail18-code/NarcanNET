-- NarcanNET network core: the data behind ANON, N.U.R.S.E. responders, sponsors and bracelets.
-- Everyone signs in with Supabase Auth. Each person shows up to others only as an alias
-- (ANON-xxxx), and an ANON decides who may see their alerts: only the contacts they invited
-- and accepted, plus the responders paged to an alert while it is open.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated, service_role;

-- People -------------------------------------------------------------------

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  alias       text not null unique default ('ANON-' || upper(substr(md5(gen_random_uuid()::text), 1, 6))),
  is_anon     boolean not null default false,   -- wears a bracelet / is protected by the network
  is_nurse    boolean not null default false,   -- N.U.R.S.E. volunteer responder
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.profiles is 'One row per signed-in person. Others only ever see the alias.';

-- Responder availability, and where they are while on call (rounded, refreshed by the app).
create table public.responder_status (
  user_id       uuid primary key references public.profiles (id) on delete cascade,
  on_call       boolean not null default false,
  carries_narcan boolean not null default true,
  home_zip      text check (home_zip is null or home_zip ~ '^\d{5}$'),
  lat           double precision check (lat between -90 and 90),
  lng           double precision check (lng between -180 and 180),
  updated_at    timestamptz not null default now()
);

-- Who an ANON lets know: sponsors, family, chosen nurses. Both sides must agree.
create table public.trusted_contacts (
  id           uuid primary key default gen_random_uuid(),
  anon_id      uuid not null references public.profiles (id) on delete cascade,
  contact_id   uuid not null references public.profiles (id) on delete cascade,
  relationship text not null check (relationship in ('sponsor', 'family', 'nurse', 'friend')),
  status       text not null default 'invited' check (status in ('invited', 'accepted', 'declined', 'revoked')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (anon_id, contact_id),
  check (anon_id <> contact_id)
);

-- Bracelets and their readings.
create table public.devices (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references public.profiles (id) on delete cascade,
  label       text not null default 'Bracelet' check (char_length(label) <= 60),
  created_at  timestamptz not null default now()
);

create table public.vital_readings (
  id           bigint generated always as identity primary key,
  device_id    uuid not null references public.devices (id) on delete cascade,
  owner_id     uuid not null references public.profiles (id) on delete cascade,
  bpm          smallint check (bpm between 0 and 300),
  spo2         smallint check (spo2 between 0 and 100),
  recorded_at  timestamptz not null default now()
);
create index vital_readings_owner_time on public.vital_readings (owner_id, recorded_at desc);

-- Alerts: Code Yellow -> responders paged -> en route -> on scene -> 911 -> resolved.
create table public.alerts (
  id            uuid primary key default gen_random_uuid(),
  anon_id       uuid not null references public.profiles (id) on delete cascade,
  status        text not null default 'code_yellow'
                check (status in ('code_yellow', 'responders_paged', 'en_route', 'on_scene', 'ems_called', 'resolved', 'cancelled')),
  trigger       text not null default 'bracelet' check (trigger in ('bracelet', 'manual')),
  bpm           smallint,
  spo2          smallint,
  lat           double precision check (lat between -90 and 90),
  lng           double precision check (lng between -180 and 180),
  opened_at     timestamptz not null default now(),
  closed_at     timestamptz
);
create index alerts_open on public.alerts (anon_id) where status not in ('resolved', 'cancelled');

-- Which responders were paged for an alert (written by the dispatcher, not by browsers).
create table public.alert_dispatches (
  alert_id      uuid not null references public.alerts (id) on delete cascade,
  responder_id  uuid not null references public.profiles (id) on delete cascade,
  paged_at      timestamptz not null default now(),
  primary key (alert_id, responder_id)
);

-- What each paged responder said and did.
create table public.alert_responses (
  id            bigint generated always as identity primary key,
  alert_id      uuid not null references public.alerts (id) on delete cascade,
  responder_id  uuid not null references public.profiles (id) on delete cascade,
  response      text not null check (response in ('ready', 'cannot', 'handed_off', 'arrived', 'overdose_confirmed', 'narcan_given')),
  created_at    timestamptz not null default now()
);
create index alert_responses_alert on public.alert_responses (alert_id, created_at);

-- Access checks (security definer, so policies don't recurse) -----------------

create or replace function private.is_accepted_contact(p_anon uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.trusted_contacts
     where anon_id = p_anon and contact_id = (select auth.uid()) and status = 'accepted');
$$;

create or replace function private.is_paged_for(p_alert uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.alert_dispatches d
      join public.alerts a on a.id = d.alert_id
     where d.alert_id = p_alert and d.responder_id = (select auth.uid())
       and a.status not in ('resolved', 'cancelled'));
$$;

create or replace function private.can_see_alert(p_alert uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.alerts a
     where a.id = p_alert
       and (a.anon_id = (select auth.uid())
            or private.is_accepted_contact(a.anon_id)
            or private.is_paged_for(a.id)));
$$;

-- Vitals of an ANON are visible to someone else only during an open alert they can see.
create or replace function private.can_see_vitals_of(p_anon uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select p_anon = (select auth.uid())
      or exists (
        select 1 from public.alerts a
         where a.anon_id = p_anon and a.status not in ('resolved', 'cancelled')
           and (private.is_accepted_contact(a.anon_id) or private.is_paged_for(a.id)));
$$;

create or replace function private.shares_alert_or_contact(p_other uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.trusted_contacts t
                  where (t.anon_id = (select auth.uid()) and t.contact_id = p_other)
                     or (t.contact_id = (select auth.uid()) and t.anon_id = p_other))
      or exists (select 1 from public.alerts a join public.alert_dispatches d on d.alert_id = a.id
                  where a.status not in ('resolved', 'cancelled')
                    and ((a.anon_id = (select auth.uid()) and d.responder_id = p_other)
                      or (d.responder_id = (select auth.uid()) and a.anon_id = p_other)));
$$;

revoke all on all functions in schema private from public, anon;
grant execute on all functions in schema private to authenticated, service_role;

-- New sign-ins get a profile automatically.
create or replace function private.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function private.handle_new_user();

create or replace function private.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end;
$$;
create trigger profiles_touch before update on public.profiles for each row execute function private.touch_updated_at();
create trigger trusted_contacts_touch before update on public.trusted_contacts for each row execute function private.touch_updated_at();
create trigger responder_status_touch before update on public.responder_status for each row execute function private.touch_updated_at();

-- A contact may only accept or decline; the ANON may only revoke. Nobody rewrites who is who.
create or replace function private.guard_trusted_contact()
returns trigger language plpgsql set search_path = '' as $$
begin
  if (select auth.role()) = 'service_role' then return new; end if;
  if new.anon_id <> old.anon_id or new.contact_id <> old.contact_id or new.relationship <> old.relationship then
    raise exception 'Only the status of a trusted contact can change';
  end if;
  if (select auth.uid()) = old.contact_id and new.status in ('accepted', 'declined') then return new; end if;
  if (select auth.uid()) = old.anon_id and new.status = 'revoked' then return new; end if;
  raise exception 'That change is not allowed';
end;
$$;
create trigger trusted_contacts_guard before update on public.trusted_contacts for each row execute function private.guard_trusted_contact();

-- The ANON can cancel their own alert; every other status change comes from the dispatcher.
create or replace function private.guard_alert()
returns trigger language plpgsql set search_path = '' as $$
begin
  if (select auth.role()) = 'service_role' then return new; end if;
  if new.anon_id <> old.anon_id or new.opened_at <> old.opened_at then
    raise exception 'That change is not allowed';
  end if;
  if new.status = 'cancelled' and old.status not in ('resolved', 'cancelled') then
    new.closed_at := now();
    return new;
  end if;
  raise exception 'Only cancelling is allowed here';
end;
$$;
create trigger alerts_guard before update on public.alerts for each row execute function private.guard_alert();

-- Row Level Security ---------------------------------------------------------

alter table public.profiles          enable row level security;
alter table public.responder_status  enable row level security;
alter table public.trusted_contacts  enable row level security;
alter table public.devices           enable row level security;
alter table public.vital_readings    enable row level security;
alter table public.alerts            enable row level security;
alter table public.alert_dispatches  enable row level security;
alter table public.alert_responses   enable row level security;

revoke all on public.profiles, public.responder_status, public.trusted_contacts, public.devices,
              public.vital_readings, public.alerts, public.alert_dispatches, public.alert_responses
  from anon, authenticated;
-- Signed-in users get back only the rights granted at the end of this file.

-- profiles: your own row in full; people you are connected to (contacts, open alerts) are readable.
create policy "profiles: read own and connected" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or private.shares_alert_or_contact(id));
create policy "profiles: update own" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
-- Profiles hold only the alias and two flags, so a connected person learns nothing else.

-- responder_status: responders manage their own; nobody else reads it from a browser.
create policy "responder_status: own" on public.responder_status for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- trusted_contacts: the ANON invites; both sides can see the row.
create policy "trusted_contacts: read either side" on public.trusted_contacts for select to authenticated
  using (anon_id = (select auth.uid()) or contact_id = (select auth.uid()));
create policy "trusted_contacts: anon invites" on public.trusted_contacts for insert to authenticated
  with check (anon_id = (select auth.uid()) and status = 'invited');
create policy "trusted_contacts: either side updates" on public.trusted_contacts for update to authenticated
  using (anon_id = (select auth.uid()) or contact_id = (select auth.uid()));
create policy "trusted_contacts: anon removes" on public.trusted_contacts for delete to authenticated
  using (anon_id = (select auth.uid()));

-- devices: owner only.
create policy "devices: own" on public.devices for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

-- vital_readings: the owner writes from their own device; readers per can_see_vitals_of.
create policy "vitals: read" on public.vital_readings for select to authenticated
  using (private.can_see_vitals_of(owner_id));
create policy "vitals: owner writes own device" on public.vital_readings for insert to authenticated
  with check (owner_id = (select auth.uid())
              and exists (select 1 from public.devices d where d.id = device_id and d.owner_id = (select auth.uid())));

-- alerts: the ANON opens (manual SOS) and cancels; contacts and paged responders read.
create policy "alerts: read" on public.alerts for select to authenticated
  using (private.can_see_alert(id));
create policy "alerts: anon opens own" on public.alerts for insert to authenticated
  with check (anon_id = (select auth.uid()) and status = 'code_yellow');
create policy "alerts: anon cancels own" on public.alerts for update to authenticated
  using (anon_id = (select auth.uid())) with check (anon_id = (select auth.uid()));

-- alert_dispatches: read by those who can see the alert; written only by the server.
create policy "dispatches: read" on public.alert_dispatches for select to authenticated
  using (private.can_see_alert(alert_id));

-- alert_responses: a paged responder records their own answers; everyone on the alert reads them.
create policy "responses: read" on public.alert_responses for select to authenticated
  using (private.can_see_alert(alert_id));
create policy "responses: paged responder writes own" on public.alert_responses for insert to authenticated
  with check (responder_id = (select auth.uid()) and private.is_paged_for(alert_id));

grant select on public.profiles to authenticated;
grant update (is_anon, is_nurse) on public.profiles to authenticated;
grant select, insert, update, delete on public.responder_status, public.trusted_contacts, public.devices to authenticated;
grant select, insert on public.vital_readings, public.alert_responses to authenticated;
grant select, insert, update on public.alerts to authenticated;
grant select on public.alert_dispatches to authenticated;

-- Live updates for the responder console and family screens (RLS still applies).
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    alter publication supabase_realtime add table public.alerts, public.alert_responses, public.vital_readings;
  end if;
end $$;
