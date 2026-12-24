-- Lab map: lets the lab admin delete a person's account from the site. Run once, after accounts.sql.
-- Running it again is harmless. The person is signed out and can sign up again with the same email;
-- they then wait for approval like anyone new. Reagents and objects they added stay.
-- The admin account itself cannot be deleted this way.
begin;
create or replace function public.lab_delete_user(person uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if lab_private.role() is distinct from 'admin' then raise exception 'Only the lab admin can do this' using errcode = '42501'; end if;
  if not exists (select 1 from lab_private.members where id = person and role <> 'admin') then
    raise exception 'This account cannot be deleted' using errcode = '22023';
  end if;
  delete from auth.users where id = person;
end $$;
revoke execute on function public.lab_delete_user(uuid) from public, anon;
grant execute on function public.lab_delete_user(uuid) to authenticated;
commit;
