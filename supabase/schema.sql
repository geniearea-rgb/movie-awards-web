-- =============================================================
-- 영화제 BEST — Supabase 스키마
-- Supabase Dashboard → SQL Editor → New query 에 붙여넣고 Run
-- =============================================================

-- 사용자별 "본 영화" 체크 기록
-- (아래 파일 끝에 개인 별점 movie_ratings 테이블도 함께 생성됩니다)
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
-- =============================================================
-- 어워드 수상 — 개인 별점 테이블 추가 (movie_ratings)
-- Supabase Dashboard → SQL Editor → New query 에 통째로 붙여넣고 Run (한 번만)
-- 이미 watched_movies 가 있는 프로젝트에서 실행해도 기존 "본 영화" 체크는 그대로 남습니다.
-- =============================================================

-- 사용자별 개인 별점 (1~5점). 별점 해제(0점)는 행을 지우는 것으로 처리합니다.
create table if not exists public.movie_ratings (
  user_id uuid not null references auth.users (id) on delete cascade,
  movie_id text not null,
  rating smallint not null check (rating between 1 and 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);

comment on table public.movie_ratings is
  '사용자별 개인 별점(1~5). movie_id는 src/data/festivals.ts 의 영화 id를 사용합니다.';

-- 행 단위 보안(RLS) 켜기
alter table public.movie_ratings enable row level security;

-- 본인(auth.uid() = user_id) 별점만 조회
drop policy if exists "Users can view their own movie ratings" on public.movie_ratings;
create policy "Users can view their own movie ratings"
  on public.movie_ratings
  for select
  using (auth.uid() = user_id);

-- 본인 user_id로만 추가
drop policy if exists "Users can insert their own movie ratings" on public.movie_ratings;
create policy "Users can insert their own movie ratings"
  on public.movie_ratings
  for insert
  with check (auth.uid() = user_id);

-- 본인 기록만 수정 (upsert 대비)
drop policy if exists "Users can update their own movie ratings" on public.movie_ratings;
create policy "Users can update their own movie ratings"
  on public.movie_ratings
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 본인 기록만 삭제 (별점 해제)
drop policy if exists "Users can delete their own movie ratings" on public.movie_ratings;
create policy "Users can delete their own movie ratings"
  on public.movie_ratings
  for delete
  using (auth.uid() = user_id);
