-- =============================================================
-- AWARDSEEN — 찜하기(나중에 볼 영화) 테이블 추가 (watchlist)
-- Supabase Dashboard → SQL Editor → New query 에 통째로 붙여넣고 Run (한 번만)
-- 기존 watched_movies / movie_ratings / movie_reviews 테이블과 데이터는 건드리지 않습니다.
-- =============================================================

-- 사용자별 찜하기(나중에 볼 영화). 찜 해제는 행을 지우는 것으로 처리합니다.
create table if not exists public.watchlist (
  user_id uuid not null references auth.users (id) on delete cascade,
  movie_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);

comment on table public.watchlist is
  '사용자별 찜하기(나중에 볼 영화). movie_id는 src/data/festivals.ts 의 영화 id를 사용합니다.';

-- 행 단위 보안(RLS) 켜기
alter table public.watchlist enable row level security;

-- 본인(auth.uid() = user_id) 찜 목록만 조회
drop policy if exists "Users can view their own watchlist" on public.watchlist;
create policy "Users can view their own watchlist"
  on public.watchlist
  for select
  using (auth.uid() = user_id);

-- 본인 user_id로만 추가
drop policy if exists "Users can insert their own watchlist" on public.watchlist;
create policy "Users can insert their own watchlist"
  on public.watchlist
  for insert
  with check (auth.uid() = user_id);

-- 본인 기록만 수정 (upsert 대비)
drop policy if exists "Users can update their own watchlist" on public.watchlist;
create policy "Users can update their own watchlist"
  on public.watchlist
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 본인 기록만 삭제 (찜 해제)
drop policy if exists "Users can delete their own watchlist" on public.watchlist;
create policy "Users can delete their own watchlist"
  on public.watchlist
  for delete
  using (auth.uid() = user_id);

-- 찜한 순서(최신순) 조회용 인덱스
create index if not exists watchlist_user_created_idx
  on public.watchlist (user_id, created_at desc);
