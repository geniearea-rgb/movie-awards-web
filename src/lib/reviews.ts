import type { SupabaseClient } from "@supabase/supabase-js";

/** 사용자별 개인 한줄평 저장 테이블 */
export const REVIEWS_TABLE = "movie_reviews";

/** 한줄평 최대 글자 수 (UI maxLength 와 DB check 제약이 같은 값) */
export const REVIEW_MAX_LENGTH = 120;

/** movie_id -> 한줄평 문자열 */
export type ReviewMap = Record<string, string>;

/** 입력값을 저장 가능한 한줄평 문자열로 정리한다 (줄바꿈 → 공백, 앞뒤 공백 제거, 최대 길이 제한). */
export function normalizeReview(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, REVIEW_MAX_LENGTH);
}

export function isValidReview(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    value.length <= REVIEW_MAX_LENGTH
  );
}

export function reviewsEqual(a: ReviewMap, b: ReviewMap): boolean {
  const ak = Object.keys(a);
  const bk = Object.keys(b);
  if (ak.length !== bk.length) return false;
  return ak.every((k) => a[k] === b[k]);
}

/**
 * 로그인한 사용자의 한줄평 목록. 실패(테이블 미생성 포함)해도 화면은 빈 상태로 계속 보여 준다.
 */
export async function getMovieReviews(
  supabase: SupabaseClient | null,
  userId: string | null
): Promise<ReviewMap> {
  if (!supabase || !userId) return {};
  try {
    const { data, error } = await supabase
      .from(REVIEWS_TABLE)
      .select("movie_id, comment")
      .eq("user_id", userId);

    if (error) {
      console.error("[movie_reviews] select failed:", error.message);
      return {};
    }

    const reviews: ReviewMap = {};
    for (const row of data ?? []) {
      const movieId = (row as { movie_id?: unknown }).movie_id;
      const comment = normalizeReview(
        (row as { comment?: unknown }).comment
      );
      if (typeof movieId === "string" && isValidReview(comment)) {
        reviews[movieId] = comment;
      }
    }
    return reviews;
  } catch (err) {
    console.error("[movie_reviews] select failed:", err);
    return {};
  }
}
