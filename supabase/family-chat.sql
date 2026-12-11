begin;
create table if not exists public.family_messages (
 id uuid primary key default gen_random_uuid(),
 household_id uuid not null references public.households(id) on delete cascade,
 sender_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 body text not null check (char_length(btrim(body)) between 1 and 2000),
 created_at timestamptz not null default now()
);
create index if not exists family_messages_household_time on public.family_messages(household_id,created_at desc);
alter table public.family_messages enable row level security;
drop policy if exists family_messages_read on public.family_messages;
create policy family_messages_read on public.family_messages for select to authenticated using (public.is_household_member(household_id));
drop policy if exists family_messages_send on public.family_messages;
create policy family_messages_send on public.family_messages for insert to authenticated with check (public.is_household_member(household_id) and sender_id=auth.uid());
revoke all on public.family_messages from public,anon,authenticated;
grant select on public.family_messages to authenticated;
grant insert (household_id,body) on public.family_messages to authenticated;
do $$ begin
 if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='family_messages') then
 alter publication supabase_realtime add table public.family_messages;
 end if;
end $$;
commit;