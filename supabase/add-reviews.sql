-- =============================================================
-- 어워드 수상 — 개인 한줄평 테이블 추가 (movie_reviews)
-- Supabase Dashboard → SQL Editor → New query 에 통째로 붙여넣고 Run (한 번만)
-- 기존 watched_movies / movie_ratings 테이블과 데이터는 건드리지 않습니다.
-- =============================================================

-- 사용자별 개인 한줄평 (최대 120자). 삭제는 행을 지우는 것으로 처리합니다.
create table if not exists public.movie_reviews (
  user_id uuid not null references auth.users (id) on delete cascade,
  movie_id text not null,
  comment text not null check (char_length(btrim(comment)) > 0 and char_length(comment) <= 120),
  updated_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);

comment on table public.movie_reviews is
  '사용자별 개인 한줄평(최대 120자). movie_id는 src/data/festivals.ts 의 영화 id를 사용합니다.';

-- 행 단위 보안(RLS) 켜기
alter table public.movie_reviews enable row level security;

-- 본인(auth.uid() = user_id) 한줄평만 조회
drop policy if exists "Users can view their own movie reviews" on public.movie_reviews;
create policy "Users can view their own movie reviews"
  on public.movie_reviews
  for select
  using (auth.uid() = user_id);

-- 본인 user_id로만 추가
drop policy if exists "Users can insert their own movie reviews" on public.movie_reviews;
create policy "Users can insert their own movie reviews"
  on public.movie_reviews
  for insert
  with check (auth.uid() = user_id);

-- 본인 기록만 수정 (upsert 대비)
drop policy if exists "Users can update their own movie reviews" on public.movie_reviews;
create policy "Users can update their own movie reviews"
  on public.movie_reviews
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 본인 기록만 삭제 (한줄평 삭제)
drop policy if exists "Users can delete their own movie reviews" on public.movie_reviews;
create policy "Users can delete their own movie reviews"
  on public.movie_reviews
  for delete
  using (auth.uid() = user_id);
