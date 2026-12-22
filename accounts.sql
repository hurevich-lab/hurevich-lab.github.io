-- Lab map: personal accounts and permissions. Run once, after database.sql
-- and after creating the lab@lab-map.example user, who becomes the admin.
--   pending  signed up, sees nothing until the admin approves
--   member   sees the lab; adds, edits, moves and removes reagents
--   mover    member, and also moves, adds and removes furniture and objects
--   admin    mover, and also decides who may do what
--   blocked  sees nothing
begin;
create schema if not exists lab_private;
revoke all on schema lab_private from public, anon;
grant usage on schema lab_private to authenticated;

create table lab_private.members (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null, name text not null default '',
  role text not null default 'pending' check (role in ('pending','member','mover','admin','blocked')),
  joined timestamptz not null default now()
);
revoke all on lab_private.members from public, anon, authenticated;
alter table lab_private.members enable row level security;

create function lab_private.role() returns text language sql stable security definer set search_path = '' as $$
  select role from lab_private.members where id = (select auth.uid()) $$;

create function lab_private.joined() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into lab_private.members (id, email, name)
  values (new.id, coalesce(new.email, ''), left(trim(coalesce(new.raw_user_meta_data ->> 'name', '')), 40))
  on conflict (id) do nothing;
  return new;
end $$;
create trigger lab_joined after insert on auth.users for each row execute function lab_private.joined();

insert into lab_private.members (id, email, name, role)
  select id, coalesce(email, ''), case when email = 'lab@lab-map.example' then 'Lab admin' else '' end,
         case when email = 'lab@lab-map.example' then 'admin' else 'pending' end
  from auth.users on conflict (id) do nothing;

-- Who may read and change what
drop policy "lab account only" on public.lab_docs;
revoke delete on public.lab_docs from authenticated;
create policy "lab reads" on public.lab_docs for select to authenticated
  using ((select lab_private.role()) in ('member','mover','admin'));
create policy "lab adds" on public.lab_docs for insert to authenticated with check (
  (path like 'reagents/%' and (select lab_private.role()) in ('member','mover','admin'))
  or ((path like 'items/%' or path = 'settings/room') and (select lab_private.role()) in ('mover','admin')));
create policy "lab changes" on public.lab_docs for update to authenticated using (
  (path like 'reagents/%' and (select lab_private.role()) in ('member','mover','admin'))
  or ((path like 'items/%' or path = 'settings/room') and (select lab_private.role()) in ('mover','admin')))
  with check (
  (path like 'reagents/%' and (select lab_private.role()) in ('member','mover','admin'))
  or ((path like 'items/%' or path = 'settings/room') and (select lab_private.role()) in ('mover','admin')));

-- The database, not the page, records who changed a record and when
create function lab_private.stamp() returns trigger language plpgsql set search_path = '' as $$
begin
  if (select auth.uid()) is not null and new.path !~ '^settings/' then
    new.data := new.data || jsonb_build_object('by', (select auth.uid()), 'at', floor(extract(epoch from clock_timestamp()) * 1000));
  end if;
  return new;
end $$;
create trigger lab_stamp before insert or update on public.lab_docs for each row execute function lab_private.stamp();

drop policy "lab account hears" on realtime.messages;
drop policy "lab account sends" on realtime.messages;
create policy "lab hears" on realtime.messages for select to authenticated using ((select lab_private.role()) in ('member','mover','admin'));
create policy "lab sends" on realtime.messages for insert to authenticated with check ((select lab_private.role()) in ('member','mover','admin'));

-- The only ways the page can see or change accounts
create function public.lab_me() returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', id, 'name', name, 'email', email, 'role', role) from lab_private.members where id = (select auth.uid()) $$;

create function public.lab_people() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name, 'role', role)
    || case when lab_private.role() = 'admin' then jsonb_build_object('email', email, 'joined', joined) else '{}'::jsonb end order by joined), '[]'::jsonb)
  from lab_private.members
  where lab_private.role() = 'admin' or (lab_private.role() in ('member','mover') and role in ('member','mover','admin')) $$;

create function public.lab_set_role(person uuid, new_role text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if lab_private.role() is distinct from 'admin' then raise exception 'Only the lab admin can do this' using errcode = '42501'; end if;
  if new_role is null or new_role not in ('member','mover','blocked') then raise exception 'Unknown role' using errcode = '22023'; end if;
  update lab_private.members set role = new_role where id = person and role <> 'admin';
end $$;

create function public.lab_rename(new_name text) returns void language sql security definer set search_path = '' as $$
  update lab_private.members set name = left(trim(new_name), 40) where id = (select auth.uid()) and trim(new_name) <> '' $$;

revoke execute on function public.lab_me(), public.lab_people(), public.lab_set_role(uuid, text), public.lab_rename(text) from public, anon;
grant execute on function public.lab_me(), public.lab_people(), public.lab_set_role(uuid, text), public.lab_rename(text) to authenticated;
revoke execute on function lab_private.role(), lab_private.joined(), lab_private.stamp() from public, anon;
grant execute on function lab_private.role() to authenticated;
commit;
