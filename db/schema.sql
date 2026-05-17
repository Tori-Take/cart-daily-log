create table if not exists dlog_entries (
  id               uuid primary key default gen_random_uuid(),
  organization_id  uuid not null references organizations(id) on delete cascade,
  user_id          uuid not null,
  entry_date       date not null default current_date,
  title            text not null,
  content          text not null default '',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

alter table dlog_entries enable row level security;

drop policy if exists dlog_entries_select on dlog_entries;
create policy dlog_entries_select on dlog_entries
  for select using (
    organization_id in (select organization_id from profiles where id = auth.uid())
  );

drop policy if exists dlog_entries_insert on dlog_entries;
create policy dlog_entries_insert on dlog_entries
  for insert with check (
    organization_id in (select organization_id from profiles where id = auth.uid())
  );

drop policy if exists dlog_entries_update on dlog_entries;
create policy dlog_entries_update on dlog_entries
  for update using (
    user_id = auth.uid()
  );

drop policy if exists dlog_entries_delete on dlog_entries;
create policy dlog_entries_delete on dlog_entries
  for delete using (
    user_id = auth.uid()
  );
