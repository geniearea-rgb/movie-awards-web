"use client";

import { getAllMovieIds } from "@/data/festivals";
import {
  isValidReview,
  normalizeReview,
  REVIEW_MAX_LENGTH,
  REVIEWS_TABLE,
  type ReviewMap,
} from "@/lib/reviews";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { PENDING_REVIEW_COOKIE } from "@/lib/supabase/config";

/**
 * 개인 한줄평(최대 120자) 클라이언트 동기화 유틸 — 별점(movie_ratings)과 같은 패턴.
 *
 * - Supabase(movie_reviews) 저장을 기본으로 쓰되, 아직 SQL 마이그레이션을 실행하지 않아
 *   테이블이 없어도 에러로 화면이 깨지지 않는다.
 * - 테이블이 없거나 연결이 안 되는 동안에는 localStorage 캐시에 저장하고,
 *   나중에 테이블이 생기면 pending 에 남아 있던 값을 자동으로 Supabase에 올린다.
 * - 뒤로가기(bfcache·라우터 캐시)로 돌아와도 바로 표시되도록 localStorage 캐시 +
 *   CustomEvent(ma:reviews-sync) 로 같은 탭의 훅 인스턴스끼리 즉시 동기화한다.
 */

export type { ReviewMap };

/** 이 브라우저에 마지막으로 저장된 한줄평 (movie_id -> comment) */
export const REVIEWS_CACHE_KEY = "ma_reviews_v1";
/** DB에 아직 반영하지 못한 한줄평 (값 "" = 삭제) */
export const REVIEWS_PENDING_KEY = "ma_reviews_pending_v1";
export const REVIEWS_SYNC_EVENT = "ma:reviews-sync";
/** 비로그인 상태에서 저장한 한줄평 초안 (로그인 후 자동 저장) */
export const PENDING_REVIEW_STORAGE_KEY = "ma_pending_review";

function sanitizeReviews(raw: unknown, allowEmpty: boolean): ReviewMap {
  const out: ReviewMap = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [movieId, value] of Object.entries(
    raw as Record<string, unknown>
  )) {
    if (typeof value !== "string") continue;
    const comment = normalizeReview(value);
    if (allowEmpty && comment.length === 0) out[movieId] = "";
    else if (isValidReview(comment)) out[movieId] = comment;
  }
  return out;
}

export function readCachedReviews(): ReviewMap {
  try {
    const raw = window.localStorage.getItem(REVIEWS_CACHE_KEY);
    if (!raw) return {};
    return sanitizeReviews(JSON.parse(raw), false);
  } catch {
    return {};
  }
}

export function writeCachedReviews(reviews: ReviewMap): void {
  const clean = sanitizeReviews(reviews, false);
  try {
    window.localStorage.setItem(REVIEWS_CACHE_KEY, JSON.stringify(clean));
  } catch {
    // localStorage 를 못 쓰는 환경이면 메모리 상태만 유지한다.
  }
  try {
    window.dispatchEvent(
      new CustomEvent(REVIEWS_SYNC_EVENT, { detail: { reviews: clean } })
    );
  } catch {
    // ignore
  }
}

/** 이 브라우저 캐시에서 영화 하나의 한줄평을 바꾼다 (빈 문자열이면 삭제). */
export function setCachedReview(movieId: string, comment: string): void {
  const map = readCachedReviews();
  const clean = normalizeReview(comment);
  if (clean) map[movieId] = clean;
  else delete map[movieId];
  writeCachedReviews(map);
}

export function readPendingReviews(): ReviewMap {
  try {
    const raw = window.localStorage.getItem(REVIEWS_PENDING_KEY);
    if (!raw) return {};
    return sanitizeReviews(JSON.parse(raw), true);
  } catch {
    return {};
  }
}

export function writePendingReviews(pending: ReviewMap): void {
  const clean = sanitizeReviews(pending, true);
  try {
    if (Object.keys(clean).length === 0) {
      window.localStorage.removeItem(REVIEWS_PENDING_KEY);
    } else {
      window.localStorage.setItem(REVIEWS_PENDING_KEY, JSON.stringify(clean));
    }
  } catch {
    // ignore
  }
}

export function setPendingReview(movieId: string, comment: string): void {
  const map = readPendingReviews();
  const clean = normalizeReview(comment);
  map[movieId] = clean;
  writePendingReviews(map);
}

export function clearPendingReview(movieId: string): void {
  const map = readPendingReviews();
  if (!(movieId in map)) return;
  delete map[movieId];
  writePendingReviews(map);
}

export type PendingReviewDraft = { movieId: string; comment: string };

/** 로그인 전에 저장한 한줄평 초안. 없거나 깨졌으면 null. */
export function readPendingReviewDraft(): PendingReviewDraft | null {
  try {
    const raw = window.localStorage.getItem(PENDING_REVIEW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { movieId?: unknown; comment?: unknown } | null;
    if (!parsed || typeof parsed.movieId !== "string") return null;
    const comment = normalizeReview(parsed.comment);
    if (!parsed.movieId || !isValidReview(comment)) return null;
    return { movieId: parsed.movieId, comment };
  } catch {
    return null;
  }
}

export function clearPendingReviewDraft(): void {
  try {
    window.localStorage.removeItem(PENDING_REVIEW_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/** 로그아웃 시 이전 사용자의 한줄평 캐시를 비운다. */
export function clearReviewsCache(): void {
  try {
    window.localStorage.removeItem(REVIEWS_CACHE_KEY);
    window.localStorage.removeItem(REVIEWS_PENDING_KEY);
    window.localStorage.removeItem(PENDING_REVIEW_STORAGE_KEY);
  } catch {
    // ignore
  }
  try {
    window.dispatchEvent(
      new CustomEvent(REVIEWS_SYNC_EVENT, { detail: { reviews: {} } })
    );
  } catch {
    // ignore
  }
}

/**
 * movie_reviews 테이블/컬럼이 아직 없는지 판별 (SQL 마이그레이션 전).
 * PostgREST: PGRST205(테이블 없음), PostgreSQL: 42P01(relation does not exist).
 */
export function isMissingReviewsTableError(error: unknown): boolean {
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
    msg.includes(REVIEWS_TABLE) &&
    (msg.includes("does not exist") ||
      msg.includes("schema cache") ||
      msg.includes("could not find"))
  );
}

export type FetchReviewsResult =
  | { status: "ok"; reviews: ReviewMap }
  | { status: "missing_table" }
  | { status: "unavailable" };

/** 브라우저의 Supabase 클라이언트로 로그인 사용자의 한줄평을 읽는다. */
export async function fetchReviewsFromSupabase(): Promise<FetchReviewsResult> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { status: "unavailable" };

  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (userError || !userId) return { status: "unavailable" };

    const { data, error } = await supabase
      .from(REVIEWS_TABLE)
      .select("movie_id, comment")
      .eq("user_id", userId);

    if (error) {
      if (isMissingReviewsTableError(error)) return { status: "missing_table" };
      console.error("[movie_reviews] client select failed:", error.message);
      return { status: "unavailable" };
    }

    const validIds = new Set(getAllMovieIds());
    const reviews: ReviewMap = {};
    for (const row of data ?? []) {
      const movieId = (row as { movie_id?: unknown }).movie_id;
      const comment = normalizeReview((row as { comment?: unknown }).comment);
      if (
        typeof movieId === "string" &&
        validIds.has(movieId) &&
        isValidReview(comment)
      ) {
        reviews[movieId] = comment;
      }
    }
    return { status: "ok", reviews };
  } catch (err) {
    console.error("[movie_reviews] client select failed:", err);
    return { status: "unavailable" };
  }
}

export type SaveReviewResult =
  | { status: "ok" }
  | { status: "missing_table" }
  | { status: "no_user" }
  | { status: "error" };

/** 한줄평 저장 (빈 문자열이면 삭제). 테이블이 없으면 missing_table 을 돌려준다. */
export async function saveReviewToSupabase(
  movieId: string,
  comment: string
): Promise<SaveReviewResult> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { status: "missing_table" };

  const clean = normalizeReview(comment);

  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (userError || !userId) return { status: "no_user" };

    if (!clean) {
      const { error } = await supabase
        .from(REVIEWS_TABLE)
        .delete()
        .eq("user_id", userId)
        .eq("movie_id", movieId);
      if (error) {
        if (isMissingReviewsTableError(error)) return { status: "missing_table" };
        console.error("[movie_reviews] delete failed:", error.message);
        return { status: "error" };
      }
      return { status: "ok" };
    }

    const { error } = await supabase
      .from(REVIEWS_TABLE)
      .upsert(
        {
          user_id: userId,
          movie_id: movieId,
          comment: clean,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,movie_id" }
      );
    if (error) {
      if (isMissingReviewsTableError(error)) return { status: "missing_table" };
      console.error("[movie_reviews] upsert failed:", error.message);
      return { status: "error" };
    }
    return { status: "ok" };
  } catch (err) {
    if (isMissingReviewsTableError(err)) return { status: "missing_table" };
    console.error("[movie_reviews] save failed:", err);
    return { status: "error" };
  }
}

/**
 * 로그인 전에 쓴 한줄평을 기억해 둔다 (본 영화의 ma_pending_movie, 별점의 ma_pending_rating 과 같은 흐름).
 * - localStorage: 로그인 후 상세 페이지에서 자동 저장용 (키: ma_pending_review)
 * - 쿠키: OAuth 인증 후 /auth/callback 서버가 읽어 바로 저장
 */
export function rememberPendingReview(movieId: string, comment: string): void {
  const clean = normalizeReview(comment);
  if (!clean) return;
  try {
    window.localStorage.setItem(
      PENDING_REVIEW_STORAGE_KEY,
      JSON.stringify({ movieId, comment: clean } satisfies PendingReviewDraft)
    );
  } catch {
    // ignore
  }
  const value = JSON.stringify({ m: movieId, c: clean.slice(0, REVIEW_MAX_LENGTH) });
  document.cookie = `${PENDING_REVIEW_COOKIE}=${encodeURIComponent(
    value
  )}; Path=/; Max-Age=600; SameSite=Lax`;
}

export function clearPendingReviewCookie(): void {
  clearPendingReviewDraft();
  document.cookie = `${PENDING_REVIEW_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}
