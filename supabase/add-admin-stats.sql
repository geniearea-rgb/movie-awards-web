-- =============================================================
-- AWARDSEEN — 관리자 전용 회원·활동 현황 RPC (get_admin_stats)
-- Supabase Dashboard → SQL Editor → New query 에 통째로 붙여넣고 Run (한 번만)
-- 기존 watched_movies / movie_ratings / movie_reviews / watchlist 테이블과
-- 데이터는 건드리지 않으며, 여러 번 실행해도 안전합니다(멱등).
-- =============================================================
--
-- 보안 설계 (이중 잠금)
-- 1) 함수 첫 줄에서 JWT 의 email 이 geniearea@gmail.com 인지 확인합니다.
--    다른 계정이 호출하면 42501(forbidden) 예외로 거부됩니다.
-- 2) PUBLIC · anon 역할의 실행 권한을 회수하고 authenticated 에게만 허용합니다.
--    (일반 회원이 호출해도 1)의 이메일 조건에서 막힙니다.)
-- 3) SECURITY DEFINER 는 auth.users 의 가입자 수를 집계하기 위해서만 쓰며,
--    search_path 를 public, auth 로 고정합니다.
-- 4) 반환값은 집계 숫자와 최근 가입자 10명의 이메일·가입일·최근 접속일뿐입니다.
--    일반 회원의 테이블 RLS 는 그대로 유지됩니다.
--
-- 반환값(JSON)
--   total_users       : auth.users 총 가입자 수
--   users_last_7d     : 최근 7일(지금부터 7일 전 이후) 신규 가입자 수
--   users_today       : 오늘(KST 기준 00:00~지금) 신규 가입자 수
--   total_watched     : watched_movies 총 건수 (테이블 없으면 null)
--   active_watchers   : watched_movies 기록이 1건 이상인 고유 유저 수 (테이블 없으면 null)
--   total_ratings     : movie_ratings 총 건수 (테이블 없으면 null)
--   total_reviews     : movie_reviews 총 건수 (테이블 없으면 null)
--   total_watchlist   : watchlist 총 건수 (테이블 없으면 null)
--   recent_signups    : 최근 가입자 10명 [{ email, created_at, last_sign_in_at }]
-- =============================================================

create or replace function public.get_admin_stats()
returns jsonb
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_total_users bigint := 0;
  v_users_last_7d bigint := 0;
  v_users_today bigint := 0;
  v_total_watched bigint;
  v_active_watchers bigint;
  v_total_ratings bigint;
  v_total_reviews bigint;
  v_total_watchlist bigint;
  v_recent_signups jsonb := '[]'::jsonb;
begin
  if lower(coalesce(auth.jwt() ->> 'email', '')) <> 'geniearea@gmail.com' then
    raise exception 'forbidden' using errcode = '42501';
  end if;

  -- 1) 가입 회원 수 (auth.users)
  select count(*) into v_total_users from auth.users;
  select count(*) into v_users_last_7d
    from auth.users u
   where u.created_at >= now() - interval '7 days';
  select count(*) into v_users_today
    from auth.users u
   where (u.created_at at time zone 'Asia/Seoul')::date
       = (now() at time zone 'Asia/Seoul')::date;

  -- 2) 활동 통계 — 실제 존재하는 테이블만 안전하게 집계한다.
  --    테이블이 아직 없으면(null) 화면에서 "SQL 실행 필요" 로 안내한다.
  if to_regclass('public.watched_movies') is not null then
    execute 'select count(*) from public.watched_movies' into v_total_watched;
    execute 'select count(distinct user_id) from public.watched_movies' into v_active_watchers;
  end if;

  if to_regclass('public.movie_ratings') is not null then
    execute 'select count(*) from public.movie_ratings' into v_total_ratings;
  end if;

  if to_regclass('public.movie_reviews') is not null then
    execute 'select count(*) from public.movie_reviews' into v_total_reviews;
  end if;

  if to_regclass('public.watchlist') is not null then
    execute 'select count(*) from public.watchlist' into v_total_watchlist;
  end if;

  -- 3) 최근 가입자 10명 (관리자만 볼 수 있는 함수 안에서만 반환)
  select coalesce(
           jsonb_agg(
             jsonb_build_object(
               'email', t.email,
               'created_at', t.created_at,
               'last_sign_in_at', t.last_sign_in_at
             )
             order by t.created_at desc
           ),
           '[]'::jsonb
         )
    into v_recent_signups
    from (
      select u.email, u.created_at, u.last_sign_in_at
        from auth.users u
       order by u.created_at desc
       limit 10
    ) t;

  return jsonb_build_object(
    'total_users', v_total_users,
    'users_last_7d', v_users_last_7d,
    'users_today', v_users_today,
    'total_watched', v_total_watched,
    'active_watchers', v_active_watchers,
    'total_ratings', v_total_ratings,
    'total_reviews', v_total_reviews,
    'total_watchlist', v_total_watchlist,
    'recent_signups', v_recent_signups
  );
end;
$$;

comment on function public.get_admin_stats() is
  'AWARDSEEN 관리자 전용 회원·활동 통계. geniearea@gmail.com JWT 로만 실행 가능.';

-- 실행 권한: PUBLIC · anon 회수, 로그인 사용자(authenticated)에게만 허용.
-- 실제 허용 여부는 함수 안의 이메일 조건이 다시 한 번 거른다(이중 잠금).
revoke all on function public.get_admin_stats() from public, anon;
grant execute on function public.get_admin_stats() to authenticated;
