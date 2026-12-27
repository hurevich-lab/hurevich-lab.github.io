-- Lab map: adds the "View only" permission. Run once, after accounts.sql. Running it again is harmless.
--   viewer   sees the lab, searches the reagents and sees where they are; changes nothing
-- The rules for adding and changing records name the roles that may, and viewer is not among them.
begin;
alter table lab_private.members drop constraint if exists members_role_check;
alter table lab_private.members add constraint members_role_check
  check (role in ('pending','viewer','member','mover','admin','blocked'));

alter policy "lab reads" on public.lab_docs
  using ((select lab_private.role()) in ('viewer','member','mover','admin'));
alter policy "lab hears" on realtime.messages
  using ((select lab_private.role()) in ('viewer','member','mover','admin'));

create or replace function public.lab_people() returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name, 'role', role)
    || case when lab_private.role() = 'admin' then jsonb_build_object('email', email, 'joined', joined) else '{}'::jsonb end order by joined), '[]'::jsonb)
  from lab_private.members
  where lab_private.role() = 'admin' or (lab_private.role() in ('viewer','member','mover') and role in ('viewer','member','mover','admin')) $$;

create or replace function public.lab_set_role(person uuid, new_role text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if lab_private.role() is distinct from 'admin' then raise exception 'Only the lab admin can do this' using errcode = '42501'; end if;
  if new_role is null or new_role not in ('viewer','member','mover','blocked') then raise exception 'Unknown role' using errcode = '22023'; end if;
  update lab_private.members set role = new_role where id = person and role <> 'admin';
end $$;
commit;
