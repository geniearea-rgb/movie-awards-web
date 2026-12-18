-- =============================================================
-- 영화제 BEST — Supabase 스키마
-- Supabase Dashboard → SQL Editor → New query 에 붙여넣고 Run
-- =============================================================

-- 사용자별 "본 영화" 체크 기록
create table if not exists public.watched_movies (
  user_id uuid not null references auth.users (id) on delete cascade,
  movie_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);

comment on table public.watched_movies is
  '사용자별 본 영화 체크 기록. movie_id는 src/data/festivals.ts 의 영화 id를 사용합니다.';

-- 행 단위 보안(RLS) 켜기
alter table public.watched_movies enable row level security;

-- 본인(auth.uid() = user_id) 기록만 조회
drop policy if exists "Users can view their own watched movies" on public.watched_movies;
create policy "Users can view their own watched movies"
  on public.watched_movies
  for select
  using (auth.uid() = user_id);

-- 본인 user_id로만 추가
drop policy if exists "Users can insert their own watched movies" on public.watched_movies;
create policy "Users can insert their own watched movies"
  on public.watched_movies
  for insert
  with check (auth.uid() = user_id);

-- 본인 기록만 수정 (upsert 대비)
drop policy if exists "Users can update their own watched movies" on public.watched_movies;
create policy "Users can update their own watched movies"
  on public.watched_movies
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 본인 기록만 삭제 (체크 해제)
drop policy if exists "Users can delete their own watched movies" on public.watched_movies;
create policy "Users can delete their own watched movies"
  on public.watched_movies
  for delete
  using (auth.uid() = user_id);
