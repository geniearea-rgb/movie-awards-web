"use client";

import { getAllMovieIds } from "@/data/festivals";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { WATCHLIST_TABLE } from "@/lib/watchlist";

/**
 * 찜하기(watchlist) 클라이언트 동기화 유틸 — 본 영화(watched-sync)와 같은 결.
 *
 * - 저장은 항상 Supabase(watchlist)가 기준이다. 테이블이 없거나 저장에 실패하면
 *   "성공"으로 위장하지 않고 호출한 쪽에서 상태를 되돌리고 안내 토스트를 띄운다.
 *   (localStorage 가짜 저장 없음 — 비로그인 화면에는 아무 것도 저장·표시하지 않는다.)
 * - sessionStorage 스냅샷은 "로그인 사용자가 DB 저장에 성공한/서버에서 읽어 온" 목록을
 *   뒤로가기(bfcache·라우터 캐시) 첫 프레임에만 맞춰 주는 임시 캐시다.
 * - 같은 탭의 다른 훅 인스턴스는 CustomEvent(ma:watchlist-sync)로 즉시 맞춘다.
 */

export const WATCHLIST_SNAPSHOT_KEY = "ma_watchlist_v1";
export const WATCHLIST_SYNC_EVENT = "ma:watchlist-sync";

export type WatchlistSnapshot = {
  ids: string[];
  ts: number;
};

/** 이 탭에서 마지막으로 DB와 맞춘 찜 목록. 저장된 적 없거나 깨졌으면 null. */
export function readWatchlistSnapshot(): WatchlistSnapshot | null {
  try {
    const raw = window.sessionStorage.getItem(WATCHLIST_SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WatchlistSnapshot> | null;
    if (!parsed || !Array.isArray(parsed.ids)) return null;
    const ids = parsed.ids.filter((id): id is string => typeof id === "string");
    return { ids, ts: typeof parsed.ts === "number" ? parsed.ts : 0 };
  } catch {
    return null;
  }
}

/** DB와 맞춰진 찜 목록을 스냅샷에 저장하고 같은 탭의 다른 훅 인스턴스에 알린다. */
export function writeWatchlistSnapshot(ids: Iterable<string>): void {
  const unique = Array.from(new Set(ids)).sort();
  try {
    window.sessionStorage.setItem(
      WATCHLIST_SNAPSHOT_KEY,
      JSON.stringify({ ids: unique, ts: Date.now() } satisfies WatchlistSnapshot)
    );
  } catch {
    // sessionStorage 를 못 쓰는 환경이면 캐시 없이 계속한다.
  }
  try {
    window.dispatchEvent(
      new CustomEvent(WATCHLIST_SYNC_EVENT, { detail: { ids: unique } })
    );
  } catch {
    // CustomEvent 미지원 등은 무시
  }
}

/** 로그아웃 시 이전 사용자의 스냅샷을 비운다. */
export function clearWatchlistSnapshot(): void {
  try {
    window.sessionStorage.removeItem(WATCHLIST_SNAPSHOT_KEY);
  } catch {
    // ignore
  }
}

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

export type FetchWatchlistResult =
  | { status: "ok"; ids: string[] }
  | { status: "missing_table" }
  | { status: "unavailable" };

/** 브라우저의 Supabase 클라이언트로 로그인 사용자의 찜 목록을 읽는다. */
export async function fetchWatchlistFromSupabase(): Promise<FetchWatchlistResult> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { status: "unavailable" };

  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (userError || !userId) return { status: "unavailable" };

    const { data, error } = await supabase
      .from(WATCHLIST_TABLE)
      .select("movie_id")
      .eq("user_id", userId);

    if (error) {
      if (isMissingWatchlistTableError(error)) return { status: "missing_table" };
      console.error("[watchlist] client select failed:", error.message);
      return { status: "unavailable" };
    }

    const validIds = new Set(getAllMovieIds());
    const ids = (data ?? [])
      .map((row) => (row as { movie_id?: unknown }).movie_id)
      .filter((id): id is string => typeof id === "string" && validIds.has(id));
    return { status: "ok", ids };
  } catch (err) {
    console.error("[watchlist] client select failed:", err);
    return { status: "unavailable" };
  }
}

export type SaveWatchlistResult =
  | { status: "ok" }
  | { status: "missing_table" }
  | { status: "no_user" }
  | { status: "error" };

/** 찜하기 추가(add=true) 또는 해제(add=false). 실패를 숨기지 않고 결과로 돌려준다. */
export async function saveWatchlistToSupabase(
  movieId: string,
  add: boolean
): Promise<SaveWatchlistResult> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { status: "error" };

  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (userError || !userId) return { status: "no_user" };

    if (add) {
      const { error } = await supabase
        .from(WATCHLIST_TABLE)
        .upsert(
          { user_id: userId, movie_id: movieId },
          { onConflict: "user_id,movie_id", ignoreDuplicates: true }
        );
      if (error) {
        if (isMissingWatchlistTableError(error)) return { status: "missing_table" };
        console.error("[watchlist] upsert failed:", error.message);
        return { status: "error" };
      }
      return { status: "ok" };
    }

    const { error } = await supabase
      .from(WATCHLIST_TABLE)
      .delete()
      .eq("user_id", userId)
      .eq("movie_id", movieId);
    if (error) {
      if (isMissingWatchlistTableError(error)) return { status: "missing_table" };
      console.error("[watchlist] delete failed:", error.message);
      return { status: "error" };
    }
    return { status: "ok" };
  } catch (err) {
    if (isMissingWatchlistTableError(err)) return { status: "missing_table" };
    console.error("[watchlist] save failed:", err);
    return { status: "error" };
  }
}
