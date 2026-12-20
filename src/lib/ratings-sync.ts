"use client";

import { getAllMovieIds } from "@/data/festivals";
import { isValidRating, RATINGS_TABLE, type RatingMap } from "@/lib/ratings";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { PENDING_RATING_COOKIE } from "@/lib/supabase/config";

/**
 * 개인 별점(1~5점) 클라이언트 동기화 유틸.
 *
 * - Supabase(movie_ratings) 저장을 기본으로 쓰되, 아직 SQL 마이그레이션을 실행하지 않아
 *   테이블이 없어도 에러로 화면이 깨지지 않는다.
 * - 테이블이 없거나 연결이 안 되는 동안에는 localStorage 캐시에 저장하고,
 *   나중에 테이블이 생기면 pending 에 남아 있던 값을 자동으로 Supabase에 올린다.
 * - 뒤로가기(bfcache·라우터 캐시)로 돌아와도 바로 표시되도록 localStorage 캐시 +
 *   CustomEvent(ma:ratings-sync) 로 같은 탭의 훅 인스턴스끼리 즉시 동기화한다.
 */

export type { RatingMap };

/** 이 브라우저에 마지막으로 저장된 별점 (movie_id -> 1~5) */
export const RATINGS_CACHE_KEY = "ma_ratings_v1";
/** DB에 아직 반영하지 못한 별점 (값 0 = 해제) */
export const RATINGS_PENDING_KEY = "ma_ratings_pending_v1";
export const RATINGS_SYNC_EVENT = "ma:ratings-sync";
export const PENDING_RATING_STORAGE_KEY = "ma_pending_rating";

function sanitizeRatings(raw: unknown, allowZero: boolean): RatingMap {
  const out: RatingMap = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [movieId, value] of Object.entries(raw as Record<string, unknown>)) {
    const n = Number(value);
    if (allowZero ? n === 0 || isValidRating(n) : isValidRating(n)) {
      if (allowZero && n === 0) out[movieId] = 0;
      else if (n > 0) out[movieId] = n;
    }
  }
  return out;
}

export function ratingsEqual(a: RatingMap, b: RatingMap): boolean {
  const ak = Object.keys(a);
  const bk = Object.keys(b);
  if (ak.length !== bk.length) return false;
  return ak.every((k) => a[k] === b[k]);
}

export function readCachedRatings(): RatingMap {
  try {
    const raw = window.localStorage.getItem(RATINGS_CACHE_KEY);
    if (!raw) return {};
    return sanitizeRatings(JSON.parse(raw), false);
  } catch {
    return {};
  }
}

export function writeCachedRatings(ratings: RatingMap): void {
  const clean = sanitizeRatings(ratings, false);
  try {
    window.localStorage.setItem(RATINGS_CACHE_KEY, JSON.stringify(clean));
  } catch {
    // localStorage 를 못 쓰는 환경이면 메모리 상태만 유지한다.
  }
  try {
    window.dispatchEvent(
      new CustomEvent(RATINGS_SYNC_EVENT, { detail: { ratings: clean } })
    );
  } catch {
    // ignore
  }
}

/** 이 브라우저 캐시에서 영화 하나의 별점을 바꾼다 (0 이면 삭제). */
export function setCachedRating(movieId: string, rating: number): void {
  const map = readCachedRatings();
  if (rating > 0) map[movieId] = rating;
  else delete map[movieId];
  writeCachedRatings(map);
}

export function readPendingRatings(): RatingMap {
  try {
    const raw = window.localStorage.getItem(RATINGS_PENDING_KEY);
    if (!raw) return {};
    return sanitizeRatings(JSON.parse(raw), true);
  } catch {
    return {};
  }
}

export function writePendingRatings(pending: RatingMap): void {
  const clean = sanitizeRatings(pending, true);
  try {
    if (Object.keys(clean).length === 0) {
      window.localStorage.removeItem(RATINGS_PENDING_KEY);
    } else {
      window.localStorage.setItem(RATINGS_PENDING_KEY, JSON.stringify(clean));
    }
  } catch {
    // ignore
  }
}

export function setPendingRating(movieId: string, rating: number): void {
  const map = readPendingRatings();
  map[movieId] = rating > 0 ? rating : 0;
  writePendingRatings(map);
}

export function clearPendingRating(movieId: string): void {
  const map = readPendingRatings();
  if (!(movieId in map)) return;
  delete map[movieId];
  writePendingRatings(map);
}

/** 로그아웃 시 이전 사용자의 별점 캐시를 비운다. */
export function clearRatingsCache(): void {
  try {
    window.localStorage.removeItem(RATINGS_CACHE_KEY);
    window.localStorage.removeItem(RATINGS_PENDING_KEY);
    window.localStorage.removeItem(PENDING_RATING_STORAGE_KEY);
  } catch {
    // ignore
  }
  try {
    window.dispatchEvent(
      new CustomEvent(RATINGS_SYNC_EVENT, { detail: { ratings: {} } })
    );
  } catch {
    // ignore
  }
}

/**
 * movie_ratings 테이블/컬럼이 아직 없는지 판별 (SQL 마이그레이션 전).
 * PostgREST: PGRST205(테이블 없음), PostgreSQL: 42P01(relation does not exist).
 */
export function isMissingTableError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const e = error as {
    code?: unknown;
    message?: unknown;
    details?: unknown;
    hint?: unknown;
  };
  const code = typeof e.code === "string" ? e.code : "";
  if (code === "42P01" || code === "PGRST205") return true;
  const msg = `${e.message ?? ""} ${e.details ?? ""} ${e.hint ?? ""}`.toLowerCase();
  return (
    msg.includes(RATINGS_TABLE) &&
    (msg.includes("does not exist") ||
      msg.includes("schema cache") ||
      msg.includes("could not find"))
  );
}

export type FetchRatingsResult =
  | { status: "ok"; ratings: RatingMap }
  | { status: "missing_table" }
  | { status: "unavailable" };

/** 브라우저의 Supabase 클라이언트로 로그인 사용자의 별점을 읽는다. */
export async function fetchRatingsFromSupabase(): Promise<FetchRatingsResult> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { status: "unavailable" };

  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (userError || !userId) return { status: "unavailable" };

    const { data, error } = await supabase
      .from(RATINGS_TABLE)
      .select("movie_id, rating")
      .eq("user_id", userId);

    if (error) {
      if (isMissingTableError(error)) return { status: "missing_table" };
      console.error("[movie_ratings] client select failed:", error.message);
      return { status: "unavailable" };
    }

    const validIds = new Set(getAllMovieIds());
    const ratings: RatingMap = {};
    for (const row of data ?? []) {
      const movieId = (row as { movie_id?: unknown }).movie_id;
      const rating = Number((row as { rating?: unknown }).rating);
      if (
        typeof movieId === "string" &&
        validIds.has(movieId) &&
        isValidRating(rating)
      ) {
        ratings[movieId] = rating;
      }
    }
    return { status: "ok", ratings };
  } catch (err) {
    console.error("[movie_ratings] client select failed:", err);
    return { status: "unavailable" };
  }
}

export type SaveRatingResult =
  | { status: "ok" }
  | { status: "missing_table" }
  | { status: "no_user" }
  | { status: "error" };

/** 별점 저장 (rating 0 이면 삭제). 테이블이 없으면 missing_table 을 돌려준다. */
export async function saveRatingToSupabase(
  movieId: string,
  rating: number
): Promise<SaveRatingResult> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { status: "missing_table" };

  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (userError || !userId) return { status: "no_user" };

    if (rating <= 0) {
      const { error } = await supabase
        .from(RATINGS_TABLE)
        .delete()
        .eq("user_id", userId)
        .eq("movie_id", movieId);
      if (error) {
        if (isMissingTableError(error)) return { status: "missing_table" };
        console.error("[movie_ratings] delete failed:", error.message);
        return { status: "error" };
      }
      return { status: "ok" };
    }

    const { error } = await supabase
      .from(RATINGS_TABLE)
      .upsert(
        {
          user_id: userId,
          movie_id: movieId,
          rating,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,movie_id" }
      );
    if (error) {
      if (isMissingTableError(error)) return { status: "missing_table" };
      console.error("[movie_ratings] upsert failed:", error.message);
      return { status: "error" };
    }
    return { status: "ok" };
  } catch (err) {
    if (isMissingTableError(err)) return { status: "missing_table" };
    console.error("[movie_ratings] save failed:", err);
    return { status: "error" };
  }
}

/**
 * 로그인 전에 고른 별점을 기억해 둔다 (본 영화의 ma_pending_movie 와 같은 흐름).
 * - sessionStorage: 탭 백업
 * - 쿠키: OAuth 인증 후 /auth/callback 서버가 읽어 별점까지 저장
 */
export function rememberPendingRating(movieId: string, rating: number): void {
  if (rating <= 0) return;
  const value = `${movieId}:${rating}`;
  try {
    window.sessionStorage.setItem(PENDING_RATING_STORAGE_KEY, value);
  } catch {
    // ignore
  }
  document.cookie = `${PENDING_RATING_COOKIE}=${encodeURIComponent(
    value
  )}; Path=/; Max-Age=600; SameSite=Lax`;
}

export function clearPendingRatingCookie(): void {
  try {
    window.sessionStorage.removeItem(PENDING_RATING_STORAGE_KEY);
  } catch {
    // ignore
  }
  document.cookie = `${PENDING_RATING_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}
