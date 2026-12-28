-- Lab map: things only the lab admin may do. Run once, after accounts.sql. Running it again is harmless.
--   rename a room, move an object to another room, take an object apart, choose which objects can hold reagents
-- Other people who may move furniture keep everything else they could do.
begin;
create or replace function lab_private.guard() returns trigger language plpgsql set search_path = '' as $$
begin
  if (select auth.uid()) is null or lab_private.role() = 'admin' then return new; end if;
  if old.path = 'settings/room' and (
       coalesce(old.data ->> 'n', '') <> coalesce(new.data ->> 'n', '')
       or coalesce(old.data #>> '{more,b,n}', '') <> coalesce(new.data #>> '{more,b,n}', '')
       or coalesce(old.data #>> '{more,c,n}', '') <> coalesce(new.data #>> '{more,c,n}', '')) then
    raise exception 'Only the lab admin can rename rooms' using errcode = '42501';
  end if;
  if old.path like 'items/%' and coalesce(old.data ->> 'rm', 'a') <> coalesce(new.data ->> 'rm', 'a') then
    raise exception 'Only the lab admin can move objects between rooms' using errcode = '42501';
  end if;
  if old.path like 'items/%' and coalesce(old.data -> 'pc', '[]'::jsonb) <> coalesce(new.data -> 'pc', '[]'::jsonb) then
    raise exception 'Only the lab admin can take objects apart' using errcode = '42501';
  end if;
  if old.path like 'items/%' and coalesce(old.data ->> 'st', 'false') <> coalesce(new.data ->> 'st', 'false') then
    raise exception 'Only the lab admin can choose where reagents are kept' using errcode = '42501';
  end if;
  return new;
end $$;
revoke execute on function lab_private.guard() from public, anon;
create or replace trigger lab_guard before update on public.lab_docs for each row execute function lab_private.guard();
commit;
