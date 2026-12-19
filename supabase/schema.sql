-- Supabase SQL Editor에서 실행합니다. 기존 기록은 삭제하지 않습니다.
create table if not exists public.study_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 80),
  content text not null check (char_length(btrim(content)) between 1 and 1000),
  category text not null check (category in ('HTML · CSS', 'JavaScript', 'React', 'Python', 'Git · GitHub', '기타')),
  status text not null check (status in ('계획', '진행 중', '완료')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists study_items_user_created_idx on public.study_items (user_id, created_at desc);
alter table public.study_items enable row level security;
revoke all on public.study_items from anon;
grant select, insert, update, delete on public.study_items to authenticated;

drop policy if exists "study select own" on public.study_items;
create policy "study select own" on public.study_items for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "study insert own" on public.study_items;
create policy "study insert own" on public.study_items for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "study update own" on public.study_items;
create policy "study update own" on public.study_items for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
drop policy if exists "study delete own" on public.study_items;
create policy "study delete own" on public.study_items for delete to authenticated using ((select auth.uid()) = user_id);
