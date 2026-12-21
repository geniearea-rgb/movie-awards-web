import type { SupabaseClient } from "@supabase/supabase-js";

/** 사용자별 찜하기(나중에 볼 영화) 저장 테이블 */
export const WATCHLIST_TABLE = "watchlist";

/**
 * watchlist 테이블이 아직 없는지 판별 (SQL 마이그레이션 전).
 * PostgREST: PGRST205(테이블 없음), PostgreSQL: 42P01(relation does not exist).
 */
export function isMissingWatchlistTableError(error: unknown): boolean {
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
    msg.includes(WATCHLIST_TABLE) &&
    (msg.includes("does not exist") ||
      msg.includes("schema cache") ||
      msg.includes("could not find"))
  );
}

export type WatchlistState = {
  ids: string[];
  /** supabase/add-watchlist.sql 을 아직 실행하지 않아 watchlist 테이블이 없을 때 true */
  missingTable: boolean;
  /** 조회 실패(미연결·세션 없음·네트워크 오류) */
  error: boolean;
};

/**
 * 로그인한 사용자가 찜한 영화 ID 목록 + 테이블 상태.
 * 테이블 미생성(404)과 단순 조회 실패를 구분해 화면에서 안내 문구를 고를 수 있게 한다.
 * 실패해도 크래시 없이 빈 목록으로 계속 보여 준다.
 */
export async function getWatchlistState(
  supabase: SupabaseClient | null,
  userId: string | null
): Promise<WatchlistState> {
  if (!supabase || !userId) return { ids: [], missingTable: false, error: false };
  try {
    const { data, error } = await supabase
      .from(WATCHLIST_TABLE)
      .select("movie_id")
      .eq("user_id", userId);

    if (error) {
      if (isMissingWatchlistTableError(error)) {
        return { ids: [], missingTable: true, error: false };
      }
      console.error("[watchlist] select failed:", error.message);
      return { ids: [], missingTable: false, error: true };
    }

    const ids = (data ?? [])
      .map((row) => row.movie_id)
      .filter((id): id is string => typeof id === "string");
    return { ids, missingTable: false, error: false };
  } catch (err) {
    if (isMissingWatchlistTableError(err)) {
      return { ids: [], missingTable: true, error: false };
    }
    console.error("[watchlist] select failed:", err);
    return { ids: [], missingTable: false, error: true };
  }
}

/**
 * 로그인한 사용자가 찜한 영화 ID 목록.
 * 테이블 미생성·조회 실패여도 화면은 빈 목록으로 계속 보여 준다 (크래시 없음).
 */
export async function getWatchlistMovieIds(
  supabase: SupabaseClient | null,
  userId: string | null
): Promise<string[]> {
  const { ids } = await getWatchlistState(supabase, userId);
  return ids;
}
