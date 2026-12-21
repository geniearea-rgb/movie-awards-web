import type { SupabaseClient } from "@supabase/supabase-js";

/** 사용자별 찜하기(나중에 볼 영화) 저장 테이블 */
export const WATCHLIST_TABLE = "watchlist";

/**
 * 로그인한 사용자가 찜한 영화 ID 목록.
 * 테이블 미생성·조회 실패여도 화면은 빈 목록으로 계속 보여 준다 (크래시 없음).
 */
export async function getWatchlistMovieIds(
  supabase: SupabaseClient | null,
  userId: string | null
): Promise<string[]> {
  if (!supabase || !userId) return [];
  try {
    const { data, error } = await supabase
      .from(WATCHLIST_TABLE)
      .select("movie_id")
      .eq("user_id", userId);

    if (error) {
      console.error("[watchlist] select failed:", error.message);
      return [];
    }

    return (data ?? [])
      .map((row) => row.movie_id)
      .filter((id): id is string => typeof id === "string");
  } catch (err) {
    console.error("[watchlist] select failed:", err);
    return [];
  }
}
