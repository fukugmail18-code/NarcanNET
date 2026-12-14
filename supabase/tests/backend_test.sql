-- Checks the forms and the access rules. Runs against a database with the migrations applied.
-- Usage (local): psql -v ON_ERROR_STOP=1 -f supabase/tests/backend_test.sql
-- Every check rolls back, so it leaves no data behind.
begin;

create or replace function pg_temp.act_as(p_role text, p_uid uuid default null) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claim.sub', coalesce(p_uid::text, ''), true);
  perform set_config('request.jwt.claim.role', p_role, true);
  execute format('set local role %I', p_role);
end $$;

create or replace function pg_temp.fails(p_sql text) returns boolean language plpgsql as $$
begin
  begin execute p_sql; exception when others then return true; end;
  return false;
end $$;

create or replace function pg_temp.n(p_sql text) returns bigint language plpgsql as $$
declare r bigint; begin execute 'select count(*) from (' || p_sql || ') q' into r; return r; end $$;

grant execute on all functions in schema pg_temp to anon, authenticated, service_role;

-- Site forms ------------------------------------------------------------------
select pg_temp.act_as('anon');
do $$ begin
  assert pg_temp.fails('select * from public.nurse_signups'), 'browser read the volunteer list';
  assert pg_temp.fails($q$insert into public.nurse_signups(name,email,zip,role) values ('x','x@y.co','19103','respond')$q$), 'browser wrote the volunteer list';
  assert pg_temp.fails($q$select public.join_nurse_list('x','x@y.co','19103','respond')$q$), 'browser called join_nurse_list';
  assert pg_temp.fails('select * from public.bracelet_waitlist'), 'browser read the waitlist';
end $$;
reset role;

select pg_temp.act_as('service_role');
do $$ begin
  perform public.join_nurse_list('Pat', 'Pat@Example.org', '19103', 'respond');
  perform public.join_nurse_list('Pat Lee', 'pat@example.org', '19104', 'both');
  assert pg_temp.n('select 1 from public.nurse_signups') = 1, 'duplicate email made a second row';
  assert (select zip from public.nurse_signups) = '19104', 'second signup did not update the row';
  assert pg_temp.fails($q$select public.join_nurse_list('A','a@b.co','1910','respond')$q$), 'bad zip accepted';
  assert pg_temp.fails($q$select public.join_nurse_list('A','a@b.co','19103','boss')$q$), 'bad role accepted';
  assert pg_temp.fails($q$select public.join_nurse_list('A','not-an-email','19103','respond')$q$), 'bad email accepted';
  assert pg_temp.fails($q$select public.join_nurse_list('  ','a@b.co','19103','respond')$q$), 'blank name accepted';
  perform public.join_bracelet_waitlist('Sam', 'sam@example.org');
  perform public.join_bracelet_waitlist('Sam', 'SAM@example.org');
  assert pg_temp.n('select 1 from public.bracelet_waitlist') = 1, 'waitlist duplicate';
  assert public.rate_limit_hit('h1', 'signup', 2, interval '1 hour');
  assert public.rate_limit_hit('h1', 'signup', 2, interval '1 hour');
  assert not public.rate_limit_hit('h1', 'signup', 2, interval '1 hour'), 'rate limit did not stop the third call';
  assert public.rate_limit_hit('h2', 'signup', 2, interval '1 hour'), 'rate limit leaked across clients';
end $$;
reset role;

-- Network ---------------------------------------------------------------------
insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),  -- A: ANON wearing a bracelet
  ('00000000-0000-0000-0000-00000000000b'),  -- B: A's sponsor
  ('00000000-0000-0000-0000-00000000000c'),  -- C: nearby nurse
  ('00000000-0000-0000-0000-00000000000d');  -- D: a stranger
do $$ begin assert pg_temp.n('select 1 from public.profiles') = 4, 'profiles not created on sign-up'; end $$;

create temp table ids as select
  '00000000-0000-0000-0000-00000000000a'::uuid a, '00000000-0000-0000-0000-00000000000b'::uuid b,
  '00000000-0000-0000-0000-00000000000c'::uuid c, '00000000-0000-0000-0000-00000000000d'::uuid d;
grant select on ids to authenticated, anon, service_role;

-- Browsers without a sign-in see nothing.
select pg_temp.act_as('anon');
do $$ begin
  assert pg_temp.fails('select * from public.profiles'), 'signed-out read profiles';
  assert pg_temp.fails('select * from public.alerts'), 'signed-out read alerts';
end $$;
reset role;

-- A sets up a bracelet, invites B.
select pg_temp.act_as('authenticated', (select a from ids));
update public.profiles set is_anon = true where id = (select a from ids);
do $$ begin
  assert pg_temp.fails($q$update public.profiles set alias = 'ME' where id = (select a from ids)$q$), 'alias could be changed';
  assert pg_temp.n('select 1 from public.profiles') = 1, 'A sees other profiles before connecting';
end $$;
insert into public.devices (id, owner_id) values ('10000000-0000-0000-0000-000000000001', (select a from ids));
insert into public.vital_readings (device_id, owner_id, bpm, spo2) values ('10000000-0000-0000-0000-000000000001', (select a from ids), 72, 98);
insert into public.trusted_contacts (anon_id, contact_id, relationship) values ((select a from ids), (select b from ids), 'sponsor');
do $$ begin
  assert pg_temp.fails($q$update public.trusted_contacts set status = 'accepted' where anon_id = (select a from ids)$q$), 'A accepted on B''s behalf';
  assert pg_temp.fails($q$insert into public.trusted_contacts (anon_id, contact_id, relationship, status) values ((select a from ids), (select d from ids), 'friend', 'accepted')$q$), 'A pre-accepted an invite';
end $$;
reset role;

-- D cannot see or join anything of A's.
select pg_temp.act_as('authenticated', (select d from ids));
do $$ begin
  assert pg_temp.n('select 1 from public.trusted_contacts') = 0, 'stranger saw a contact row';
  assert pg_temp.n('select 1 from public.vital_readings') = 0, 'stranger saw vitals';
  assert pg_temp.n($q$select 1 from public.profiles where id = (select a from ids)$q$) = 0, 'stranger saw A''s profile';
  assert pg_temp.fails($q$insert into public.vital_readings (device_id, owner_id, bpm, spo2) values ('10000000-0000-0000-0000-000000000001', (select a from ids), 40, 80)$q$), 'stranger wrote A''s vitals';
  assert pg_temp.fails($q$insert into public.vital_readings (device_id, owner_id, bpm, spo2) values ('10000000-0000-0000-0000-000000000001', (select d from ids), 40, 80)$q$), 'stranger used A''s device';
end $$;
reset role;

-- B accepts, but sees no vitals while there is no alert.
select pg_temp.act_as('authenticated', (select b from ids));
update public.trusted_contacts set status = 'accepted' where contact_id = (select b from ids);
do $$ begin
  assert (select status from public.trusted_contacts) = 'accepted', 'B could not accept';
  assert pg_temp.n($q$select 1 from public.profiles where id = (select a from ids)$q$) = 1, 'B cannot see A''s alias';
  assert pg_temp.n('select 1 from public.vital_readings') = 0, 'B saw vitals with no alert';
  assert pg_temp.fails($q$update public.trusted_contacts set relationship = 'family'$q$), 'B rewrote the relationship';
end $$;
reset role;

-- The bracelet fires: A's alert opens (here via manual SOS).
select pg_temp.act_as('authenticated', (select a from ids));
insert into public.alerts (id, anon_id, bpm, spo2, lat, lng)
  values ('20000000-0000-0000-0000-000000000001', (select a from ids), 38, 79, 39.93, -75.16);
do $$ begin
  assert pg_temp.fails($q$insert into public.alerts (anon_id, status) values ((select b from ids), 'code_yellow')$q$), 'A opened an alert for someone else';
  assert pg_temp.fails($q$update public.alerts set status = 'resolved'$q$), 'A set a status only the dispatcher may set';
end $$;
reset role;

select pg_temp.act_as('authenticated', (select b from ids));
do $$ begin
  assert pg_temp.n('select 1 from public.alerts') = 1, 'sponsor cannot see the open alert';
  assert pg_temp.n('select 1 from public.vital_readings') = 1, 'sponsor cannot see vitals during the alert';
end $$;
reset role;

select pg_temp.act_as('authenticated', (select c from ids));
do $$ begin
  assert pg_temp.n('select 1 from public.alerts') = 0, 'nurse saw the alert before being paged';
  assert pg_temp.fails($q$insert into public.alert_responses (alert_id, responder_id, response) values ('20000000-0000-0000-0000-000000000001', (select c from ids), 'ready')$q$), 'unpaged nurse answered';
end $$;
reset role;

-- The dispatcher (server) pages C.
select pg_temp.act_as('service_role');
insert into public.alert_dispatches (alert_id, responder_id) values ('20000000-0000-0000-0000-000000000001', (select c from ids));
update public.alerts set status = 'responders_paged' where id = '20000000-0000-0000-0000-000000000001';
reset role;

select pg_temp.act_as('authenticated', (select c from ids));
insert into public.alert_responses (alert_id, responder_id, response) values ('20000000-0000-0000-0000-000000000001', (select c from ids), 'ready');
do $$ begin
  assert pg_temp.n('select 1 from public.alerts') = 1, 'paged nurse cannot see the alert';
  assert pg_temp.n('select 1 from public.vital_readings') = 1, 'paged nurse cannot see vitals';
  assert pg_temp.n($q$select 1 from public.profiles where id = (select a from ids)$q$) = 1, 'paged nurse cannot see A''s alias';
  assert pg_temp.n($q$select 1 from public.profiles where id = (select b from ids)$q$) = 0, 'paged nurse saw the sponsor';
  update public.alerts set status = 'resolved';
  assert (select status from public.alerts) = 'responders_paged', 'nurse changed the alert';
  assert pg_temp.fails($q$insert into public.alert_responses (alert_id, responder_id, response) values ('20000000-0000-0000-0000-000000000001', (select d from ids), 'ready')$q$), 'nurse answered as someone else';
  assert pg_temp.fails($q$insert into public.alert_dispatches (alert_id, responder_id) values ('20000000-0000-0000-0000-000000000001', (select d from ids))$q$), 'nurse paged someone';
end $$;
reset role;

select pg_temp.act_as('authenticated', (select d from ids));
do $$ begin
  assert pg_temp.n('select 1 from public.alerts') = 0, 'stranger saw the alert';
  assert pg_temp.n('select 1 from public.alert_responses') = 0, 'stranger saw responses';
end $$;
reset role;

-- A cancels. The nurse loses access; the sponsor keeps the record but not the vitals.
select pg_temp.act_as('authenticated', (select a from ids));
update public.alerts set status = 'cancelled' where id = '20000000-0000-0000-0000-000000000001';
do $$ begin assert (select closed_at from public.alerts) is not null, 'cancel did not set closed_at'; end $$;
reset role;

select pg_temp.act_as('authenticated', (select c from ids));
do $$ begin
  assert pg_temp.n('select 1 from public.alerts') = 0, 'nurse still sees the closed alert';
  assert pg_temp.n('select 1 from public.vital_readings') = 0, 'nurse still sees vitals after close';
end $$;
reset role;

select pg_temp.act_as('authenticated', (select b from ids));
do $$ begin
  assert pg_temp.n('select 1 from public.alerts') = 1, 'sponsor lost the alert record';
  assert pg_temp.n('select 1 from public.vital_readings') = 0, 'sponsor still sees vitals after close';
end $$;
reset role;

-- A revokes B, and B loses access to A entirely.
select pg_temp.act_as('authenticated', (select a from ids));
update public.trusted_contacts set status = 'revoked' where contact_id = (select b from ids);
reset role;
select pg_temp.act_as('authenticated', (select b from ids));
do $$ begin
  assert pg_temp.n('select 1 from public.alerts') = 0, 'revoked sponsor still sees alerts';
end $$;
reset role;

select 'ALL BACKEND CHECKS PASSED' as result;
rollback;
