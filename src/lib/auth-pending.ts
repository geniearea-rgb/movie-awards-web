import type { SupabaseClient } from "@supabase/supabase-js";
import type { NextRequest, NextResponse } from "next/server";
import { findMovie } from "@/data/festivals";
import { RATINGS_TABLE } from "@/lib/ratings";
import { normalizeReview, REVIEWS_TABLE } from "@/lib/reviews";
import {
  PENDING_MOVIE_COOKIE,
  PENDING_RATING_COOKIE,
  PENDING_REVIEW_COOKIE,
} from "@/lib/supabase/config";

export type PendingAuthResult = {
  /** 로그인 전에 "봤다면 체크"를 눌렀던 영화 id (유효한 영화일 때만) */
  pendingMovieId: string | null;
  /** 눌렀던 영화 저장이 실패했는지 */
  saveFailed: boolean;
};

/**
 * 로그인 직전에 눌렀던 "본 영화"(ma_pending_movie), 별점(ma_pending_rating),
 * 한줄평(ma_pending_review) 쿠키를 읽어 로그인한 사용자 계정에 반영한다.
 * 기존 /auth/callback 과 자체 Google OAuth 콜백(/api/auth/google/callback)이 함께 쓴다.
 */
export async function savePendingAuthActions(
  supabase: SupabaseClient,
  request: NextRequest,
  userId: string
): Promise<PendingAuthResult> {
  // 로그인 전에 "봤다면 체크"를 눌렀던 영화
  const rawPending = request.cookies.get(PENDING_MOVIE_COOKIE)?.value;
  let pendingMovieId: string | null = null;
  if (rawPending) {
    try {
      pendingMovieId = decodeURIComponent(rawPending);
    } catch {
      pendingMovieId = rawPending;
    }
  }
  const pending = pendingMovieId ? findMovie(pendingMovieId) : undefined;

  let saveFailed = false;
  if (pending) {
    // 이미 체크돼 있으면 그대로 두고, 없을 때만 추가 (ON CONFLICT DO NOTHING)
    const { error: insertError } = await supabase
      .from("watched_movies")
      .upsert(
        { user_id: userId, movie_id: pending.movie.id },
        { onConflict: "user_id,movie_id", ignoreDuplicates: true }
      );

    if (insertError) {
      console.error("[auth-pending] saving pending movie failed:", insertError.message);
      saveFailed = true;
    }
  }

  // 로그인 전에 고른 별점 (쿠키 값: "movie_id:rating") — 테이블이 아직 없으면 조용히 넘어간다.
  const rawPendingRating = request.cookies.get(PENDING_RATING_COOKIE)?.value;
  if (rawPendingRating) {
    try {
      const decoded = decodeURIComponent(rawPendingRating);
      const sep = decoded.lastIndexOf(":");
      const ratingMovieId = sep > 0 ? decoded.slice(0, sep) : "";
      const ratingValue = sep > 0 ? Number(decoded.slice(sep + 1)) : 0;
      const target = ratingMovieId ? findMovie(ratingMovieId) : undefined;
      if (
        target &&
        Number.isInteger(ratingValue) &&
        ratingValue >= 1 &&
        ratingValue <= 5
      ) {
        const { error: ratingError } = await supabase
          .from(RATINGS_TABLE)
          .upsert(
            {
              user_id: userId,
              movie_id: target.movie.id,
              rating: ratingValue,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,movie_id" }
          );
        if (ratingError) {
          console.warn(
            "[auth-pending] saving pending rating failed:",
            ratingError.message
          );
        }
      }
    } catch (err) {
      console.warn("[auth-pending] pending rating parse failed:", err);
    }
  }

  // 로그인 전에 쓰고 /login 으로 넘어온 한줄평 (쿠키 값: JSON { m: movie_id, c: comment })
  const rawPendingReview = request.cookies.get(PENDING_REVIEW_COOKIE)?.value;
  if (rawPendingReview) {
    try {
      const decoded = JSON.parse(decodeURIComponent(rawPendingReview)) as {
        m?: unknown;
        c?: unknown;
      };
      const reviewMovieId = typeof decoded.m === "string" ? decoded.m : "";
      const reviewComment = normalizeReview(decoded.c);
      const target = reviewMovieId ? findMovie(reviewMovieId) : undefined;
      if (target && reviewComment) {
        const { error: reviewError } = await supabase
          .from(REVIEWS_TABLE)
          .upsert(
            {
              user_id: userId,
              movie_id: target.movie.id,
              comment: reviewComment,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,movie_id" }
          );
        if (reviewError) {
          console.warn(
            "[auth-pending] saving pending review failed:",
            reviewError.message
          );
        }
      }
    } catch (err) {
      console.warn("[auth-pending] pending review parse failed:", err);
    }
  }

  return { pendingMovieId: pending ? pending.movie.id : null, saveFailed };
}

/** 사용한 대기 쿠키(본 영화·별점·한줄평)를 응답에서 만료시킨다. */
export function clearPendingCookies(response: NextResponse): void {
  for (const name of [
    PENDING_MOVIE_COOKIE,
    PENDING_RATING_COOKIE,
    PENDING_REVIEW_COOKIE,
  ]) {
    response.cookies.set(name, "", { path: "/", maxAge: 0 });
  }
}
