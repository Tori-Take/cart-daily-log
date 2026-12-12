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

-- ─── 表の鍵（2026-12-13 B-2：docs/plan-naibu-kagi.md）──────────────────
-- 読み書きはサーバー（getAdminSupabase = service_role）だけ。
-- ブラウザ（公開キー）からは、同じ会社の人でも直接は 読めない・書けない。
alter table dlog_entries enable row level security;
drop policy if exists dlog_entries_select on dlog_entries;
drop policy if exists dlog_entries_insert on dlog_entries;
drop policy if exists dlog_entries_update on dlog_entries;
drop policy if exists dlog_entries_delete on dlog_entries;
drop policy if exists dlog_entries_server_only on dlog_entries;
create policy dlog_entries_server_only on dlog_entries
  for all to anon, authenticated using (false) with check (false);
revoke all on dlog_entries from anon, authenticated;
grant select, insert, update, delete on dlog_entries to service_role;
