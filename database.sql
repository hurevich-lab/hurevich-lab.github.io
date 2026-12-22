-- Lab map: the table and the save function. Run this once in Supabase, under SQL Editor.
-- accounts.sql, run afterwards, replaces the rules here with one per person.

create table public.lab_docs (
  path text primary key check (path ~ '^[A-Za-z0-9_/-]{3,200}$'),
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) < 60000),
  updated_at timestamptz not null default clock_timestamp()
);
create index lab_docs_updated on public.lab_docs (updated_at);

alter table public.lab_docs enable row level security;
revoke all on public.lab_docs from anon;
grant select, insert, update, delete on public.lab_docs to authenticated;

create policy "lab account only" on public.lab_docs for all to authenticated
  using ((select auth.jwt() ->> 'email') = 'lab@lab-map.example')
  with check ((select auth.jwt() ->> 'email') = 'lab@lab-map.example');

-- Merges changed fields, so two people can edit different fields of one record.
create function public.lab_save(p text, patch jsonb, whole boolean default false)
returns public.lab_docs language sql security invoker set search_path = '' as $$
  insert into public.lab_docs as d (path, data) values (p, patch)
  on conflict (path) do update
    set data = jsonb_strip_nulls(case when whole then excluded.data else d.data || excluded.data end),
        updated_at = clock_timestamp()
  returning d.*;
$$;
revoke execute on function public.lab_save(text, jsonb, boolean) from public, anon;
grant execute on function public.lab_save(text, jsonb, boolean) to authenticated;

-- Live updates, and who is online
alter publication supabase_realtime add table public.lab_docs;
create policy "lab account hears" on realtime.messages for select to authenticated
  using ((select auth.jwt() ->> 'email') = 'lab@lab-map.example');
create policy "lab account sends" on realtime.messages for insert to authenticated
  with check ((select auth.jwt() ->> 'email') = 'lab@lab-map.example');
