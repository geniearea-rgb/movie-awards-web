import type { SupabaseClient } from "@supabase/supabase-js";

/** 사용자별 개인 별점 저장 테이블 (1~5점, 0/없음 = 미평가) */
export const RATINGS_TABLE = "movie_ratings";

/** movie_id -> 1~5점 */
export type RatingMap = Record<string, number>;

export function isValidRating(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 5
  );
}

/**
 * 로그인한 사용자의 별점 목록. 실패(테이블 미생성 포함)해도 화면은 빈 상태로 계속 보여 준다.
 */
export async function getMovieRatings(
  supabase: SupabaseClient | null,
  userId: string | null
): Promise<RatingMap> {
  if (!supabase || !userId) return {};
  try {
    const { data, error } = await supabase
      .from(RATINGS_TABLE)
      .select("movie_id, rating")
      .eq("user_id", userId);

    if (error) {
      console.error("[movie_ratings] select failed:", error.message);
      return {};
    }

    const ratings: RatingMap = {};
    for (const row of data ?? []) {
      const movieId = (row as { movie_id?: unknown }).movie_id;
      const rating = Number((row as { rating?: unknown }).rating);
      if (typeof movieId === "string" && isValidRating(rating)) {
        ratings[movieId] = rating;
      }
    }
    return ratings;
  } catch (err) {
    console.error("[movie_ratings] select failed:", err);
    return {};
  }
}
