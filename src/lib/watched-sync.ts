"use client";

import { getAllMovieIds } from "@/data/festivals";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { WATCHED_TABLE } from "@/lib/watched";

/**
 * "본 영화" 체크 목록을 탭 안에서 즉시 동기화하기 위한 클라이언트 유틸.
 *
 * Next.js App Router 는 뒤로가기(popstate) 때 이전 페이지 세그먼트를 캐시에서 그대로
 * 되살리고(스크롤 위치 보존을 위해 새로 요청하지 않음), Safari·Firefox 는 문서 전체를
 * bfcache 에서 복원한다. 그래서 영화제 상세에서 영화를 체크하고 홈으로 돌아오면
 * 서버에서 새로 받은 목록이 아니라 체크하기 전의 옛 상태(상단 관람달성률·도넛 카운터)가
 * 그대로 남는다.
 *
 * - 체크를 바꿀 때마다 sessionStorage 에 최신 목록 스냅샷을 저장한다.
 * - 페이지가 다시 나타나면(마운트 · popstate · pageshow · visibilitychange)
 *   스냅샷을 즉시 적용해 깜빡임 없이 숫자를 맞추고, 로그인 사용자면
 *   Supabase 에서 watched_movies 를 다시 읽어 최종적으로 서버 기준으로 확정한다.
 */

export const WATCHED_SNAPSHOT_KEY = "ma_watched_v1";
export const WATCHED_SYNC_EVENT = "ma:watched-sync";

export type WatchedSnapshot = {
  ids: string[];
  ts: number;
};

/** 이 탭에서 마지막으로 저장한 체크 목록. 저장된 적 없거나 깨졌으면 null. */
export function readWatchedSnapshot(): WatchedSnapshot | null {
  try {
    const raw = window.sessionStorage.getItem(WATCHED_SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WatchedSnapshot> | null;
    if (!parsed || !Array.isArray(parsed.ids)) return null;
    const ids = parsed.ids.filter((id): id is string => typeof id === "string");
    return { ids, ts: typeof parsed.ts === "number" ? parsed.ts : 0 };
  } catch {
    return null;
  }
}

/**
 * 체크 목록 스냅샷을 저장하고, 같은 탭의 다른 훅 인스턴스(예: 뒤로가기 직후 홈)에
 * 즉시 알린다. 스냅샷은 가장 최신의 로컬 상태를 반영한다.
 */
export function writeWatchedSnapshot(ids: Iterable<string>): void {
  const unique = Array.from(new Set(ids)).sort();
  try {
    window.sessionStorage.setItem(
      WATCHED_SNAPSHOT_KEY,
      JSON.stringify({ ids: unique, ts: Date.now() } satisfies WatchedSnapshot)
    );
  } catch {
    // sessionStorage 를 못 쓰는 환경(프라이빗 모드 등)이면 저장 없이 계속한다.
  }
  try {
    window.dispatchEvent(
      new CustomEvent(WATCHED_SYNC_EVENT, { detail: { ids: unique } })
    );
  } catch {
    // CustomEvent 미지원 등은 무시
  }
}

/** 스냅샷에서 영화 하나를 지운다(/me 의 체크 해제 직후). */
export function removeFromWatchedSnapshot(movieId: string): void {
  const snapshot = readWatchedSnapshot();
  if (!snapshot || !snapshot.ids.includes(movieId)) return;
  writeWatchedSnapshot(snapshot.ids.filter((id) => id !== movieId));
}

/** 로그아웃 시 이전 사용자의 스냅샷을 비운다. */
export function clearWatchedSnapshot(): void {
  try {
    window.sessionStorage.removeItem(WATCHED_SNAPSHOT_KEY);
  } catch {
    // ignore
  }
}

/**
 * 브라우저의 Supabase 클라이언트로 로그인 사용자의 watched_movies 를 직접 읽는다.
 * - Supabase 미설정 · 로그인 세션 없음 · 조회 실패 → null (호출한 쪽은 기존 상태 유지)
 */
export async function fetchWatchedIdsFromSupabase(): Promise<string[] | null> {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return null;

  try {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    const userId = userData.user?.id;
    if (userError || !userId) return null;

    const { data, error } = await supabase
      .from(WATCHED_TABLE)
      .select("movie_id")
      .eq("user_id", userId);

    if (error) {
      console.error("[watched_movies] client select failed:", error.message);
      return null;
    }

    const validIds = new Set(getAllMovieIds());
    return (data ?? [])
      .map((row) => row.movie_id)
      .filter((id): id is string => typeof id === "string" && validIds.has(id));
  } catch (err) {
    console.error("[watched_movies] client select failed:", err);
    return null;
  }
}
