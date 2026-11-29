create table public.il_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 12000000),
  revision bigint not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);
alter table public.il_workspaces enable row level security;
revoke all on public.il_workspaces from anon, public;
grant select, insert, update on public.il_workspaces to authenticated;
create policy il_workspace_read on public.il_workspaces for select to authenticated using ((select auth.uid()) = user_id);
create policy il_workspace_insert on public.il_workspaces for insert to authenticated with check ((select auth.uid()) = user_id);
create policy il_workspace_update on public.il_workspaces for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);