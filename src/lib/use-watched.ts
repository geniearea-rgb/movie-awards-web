"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { rememberPendingMovie } from "@/lib/auth-client";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  WATCHED_SYNC_EVENT,
  fetchWatchedIdsFromSupabase,
  readWatchedSnapshot,
  writeWatchedSnapshot,
} from "@/lib/watched-sync";

/** 서버(SSR)에서는 useLayoutEffect 경고가 나므로 브라우저에서만 레이아웃 이펙트를 쓴다. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * 본 영화 체크 상태 + Supabase(watched_movies) 저장.
 * - 비로그인 상태에서 체크하면 누른 영화(ma_pending_movie)를 기억하고 /login으로 이동
 * - 로그인 상태에서는 watched_movies에 upsert / delete
 * - 뒤로가기(클라이언트 라우터 캐시 · bfcache)로 돌아와도 카운터가 옛 값으로 남지 않도록
 *   체크할 때마다 sessionStorage 스냅샷에 기록하고, 마운트 · popstate · pageshow ·
 *   visibilitychange 때 스냅샷을 즉시 반영한 뒤 Supabase에서 다시 읽어 확정한다.
 */
export function useWatched(initialWatched: string[], isLoggedIn: boolean) {
  const router = useRouter();
  const [watched, setWatched] = useState<Set<string>>(
    () => new Set(initialWatched)
  );
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  const watchedRef = useRef<Set<string>>(watched);
  const pendingRef = useRef<Set<string>>(new Set());
  const isLoggedInRef = useRef(isLoggedIn);
  const syncSeqRef = useRef(0);
  const refreshTimerRef = useRef<number | null>(null);

  useEffect(() => {
    isLoggedInRef.current = isLoggedIn;
  }, [isLoggedIn]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
        refreshTimerRef.current = null;
      }
    };
  }, []);

  const replaceWatched = useCallback((ids: Iterable<string>) => {
    const next = new Set(ids);
    watchedRef.current = next;
    setWatched(next);
  }, []);

  // 저장에 성공하면 현재 라우트의 서버 데이터(initialWatched 등)도 갱신해 둔다.
  // (연속 토글은 150ms 로 묶어 한 번만 호출하고, 라우트 갱신은 스크롤 위치를 건드리지 않는다.)
  const scheduleRouteRefresh = useCallback(() => {
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    refreshTimerRef.current = window.setTimeout(() => {
      refreshTimerRef.current = null;
      router.refresh();
    }, 150);
  }, [router]);

  /**
   * 1) sessionStorage 스냅샷이 있으면 즉시 적용(뒤로가기 첫 프레임 깜빡임 방지)
   * 2) 로그인 사용자면 Supabase 에서 watched_movies 를 다시 읽어 확정
   */
  const syncWatched = useCallback(
    async (applySnapshotFirst: boolean) => {
      if (!isLoggedInRef.current) return;

      if (applySnapshotFirst && pendingRef.current.size === 0) {
        const snapshot = readWatchedSnapshot();
        if (snapshot) replaceWatched(snapshot.ids);
      }

      const seq = ++syncSeqRef.current;
      const ids = await fetchWatchedIdsFromSupabase();
      if (seq !== syncSeqRef.current) return; // 그사이 토글·다른 동기화가 시작됨
      if (pendingRef.current.size > 0) return; // 저장 중이면 끝났을 때 반영됨
      if (ids === null) return; // 미연결 · 세션 없음 · 조회 실패 → 기존 상태 유지

      replaceWatched(ids);
      writeWatchedSnapshot(ids);
    },
    [replaceWatched]
  );

  // 마운트(새 SSR 포함) · 클라이언트 뒤로가기(popstate) · bfcache 복원(pageshow) ·
  // 탭·앱으로 돌아오기(visibilitychange) 때마다 최신 체크 목록으로 맞춘다.
  // 레이아웃 이펙트로 돌려, 뒤로가기 첫 페인트 전에 스냅샷을 반영해 깜빡임을 없앤다.
  useIsomorphicLayoutEffect(() => {
    if (!isLoggedIn) return;

    void syncWatched(true);

    const onPageShow = () => {
      void syncWatched(true);
    };
    const onPopState = () => {
      void syncWatched(true);
    };
    const onVisibilityChange = () => {
      // 탭·앱으로 돌아올 때는 화면의 상태를 그대로 두고 서버 기준으로만 맞춘다.
      if (document.visibilityState === "visible") void syncWatched(false);
    };
    // 같은 탭의 다른 훅 인스턴스가 스냅샷을 바꾼 경우(예: 상세에서 체크 후 바로 뒤로가기 → 저장 실패 되돌림)
    const onLocalSync = (event: Event) => {
      const detail = (event as CustomEvent<{ ids?: unknown }>).detail;
      if (!detail || !Array.isArray(detail.ids)) return;
      if (pendingRef.current.size > 0) return;
      const ids = detail.ids.filter(
        (id): id is string => typeof id === "string"
      );
      if (
        ids.length === watchedRef.current.size &&
        ids.every((id) => watchedRef.current.has(id))
      ) {
        return;
      }
      replaceWatched(ids);
    };

    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", onPopState);
    window.addEventListener(WATCHED_SYNC_EVENT, onLocalSync);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener(WATCHED_SYNC_EVENT, onLocalSync);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isLoggedIn, syncWatched, replaceWatched]);

  async function toggleWatched(movieId: string) {
    if (!isLoggedIn) {
      // 방금 누른 영화를 기억해 두고 로그인 페이지로 이동 → Google·Kakao 로그인 → /auth/callback에서 자동 저장
      rememberPendingMovie(movieId);
      router.push("/login");
      return;
    }
    if (pendingRef.current.has(movieId)) return;

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setToast("Supabase가 연결되지 않아 기록을 저장할 수 없어요.");
      return;
    }

    const wasWatched = watchedRef.current.has(movieId);

    // 진행 중이던 서버 동기화 결과가 이번 토글을 덮어쓰지 않게 무효화한다.
    syncSeqRef.current += 1;

    // 먼저 화면과 스냅샷에 반영하고, 실패하면 되돌린다.
    const optimistic = new Set(watchedRef.current);
    if (wasWatched) optimistic.delete(movieId);
    else optimistic.add(movieId);
    replaceWatched(optimistic);

    pendingRef.current = new Set(pendingRef.current).add(movieId);
    setPendingIds(new Set(pendingRef.current));
    writeWatchedSnapshot(optimistic);

    const revert = () => {
      const reverted = new Set(watchedRef.current);
      if (wasWatched) reverted.add(movieId);
      else reverted.delete(movieId);
      replaceWatched(reverted);
      writeWatchedSnapshot(reverted);
    };

    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      const userId = userData.user?.id;

      if (userError || !userId) {
        revert();
        setToast("로그인이 만료됐어요. 다시 로그인해 주세요.");
        rememberPendingMovie(movieId);
        router.push("/login");
        return;
      }

      if (wasWatched) {
        const { error } = await supabase
          .from("watched_movies")
          .delete()
          .eq("user_id", userId)
          .eq("movie_id", movieId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("watched_movies")
          .upsert(
            { user_id: userId, movie_id: movieId },
            { onConflict: "user_id,movie_id", ignoreDuplicates: true }
          );
        if (error) throw error;
      }

      // 저장이 끝난 시점의 최신 로컬 상태로 스냅샷을 다시 맞춘다.
      writeWatchedSnapshot(watchedRef.current);
      scheduleRouteRefresh();
    } catch (err) {
      console.error("[watched_movies] save failed:", err);
      revert();
      setToast("저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      const nextPending = new Set(pendingRef.current);
      nextPending.delete(movieId);
      pendingRef.current = nextPending;
      setPendingIds(nextPending);
    }
  }

  return { watched, pendingIds, toggleWatched, toast, setToast };
}
