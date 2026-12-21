"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  WATCHLIST_SYNC_EVENT,
  fetchWatchlistFromSupabase,
  readWatchlistSnapshot,
  saveWatchlistToSupabase,
  writeWatchlistSnapshot,
} from "@/lib/watchlist-sync";

/** 서버(SSR)에서는 useLayoutEffect 경고가 나므로 브라우저에서만 레이아웃 이펙트를 쓴다. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * 찜하기(나중에 볼 영화 · watchlist) 상태 + Supabase 저장.
 *
 * - 비로그인 상태에서 누르면 아무것도 저장·표시하지 않고 즉시 /login 으로 이동한다.
 * - 로그인 상태에서는 watchlist 테이블에 upsert / delete 한다.
 * - 테이블이 아직 없거나(SQL 미적용) 저장이 실패하면 낙관적 표시를 되돌리고 안내 토스트만 띄운다.
 *   (localStorage 가짜 저장 없음 — DB 성공이 저장의 유일한 기준)
 * - 뒤로가기(bfcache·라우터 캐시)에도 카운터가 어긋나지 않도록, DB와 맞춰진 목록만
 *   sessionStorage 스냅샷 + CustomEvent 로 같은 탭의 다른 훅 인스턴스와 즉시 맞춘다.
 */
export function useWatchlist(initialWatchlist: string[], isLoggedIn: boolean) {
  const router = useRouter();
  const [watchlist, setWatchlist] = useState<Set<string>>(
    () => new Set(isLoggedIn ? initialWatchlist : [])
  );
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  const watchlistRef = useRef<Set<string>>(watchlist);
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

  const replaceWatchlist = useCallback((ids: Iterable<string>) => {
    const next = new Set(ids);
    watchlistRef.current = next;
    setWatchlist(next);
  }, []);

  // 저장에 성공하면 현재 라우트의 서버 데이터(initialWatchlist 등)도 갱신해 둔다.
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
   * 1) sessionStorage 스냅샷(DB와 맞춰진 목록)이 있으면 즉시 적용(뒤로가기 첫 프레임 깜빡임 방지)
   * 2) 로그인 사용자면 Supabase 에서 watchlist 를 다시 읽어 확정
   */
  const syncWatchlist = useCallback(
    async (applySnapshotFirst: boolean) => {
      if (!isLoggedInRef.current) return;

      if (applySnapshotFirst && pendingRef.current.size === 0) {
        const snapshot = readWatchlistSnapshot();
        if (snapshot) replaceWatchlist(snapshot.ids);
      }

      const seq = ++syncSeqRef.current;
      const result = await fetchWatchlistFromSupabase();
      if (seq !== syncSeqRef.current) return; // 그사이 토글·다른 동기화가 시작됨
      if (pendingRef.current.size > 0) return; // 저장 중이면 끝났을 때 반영됨
      if (result.status !== "ok") return; // 미연결 · 세션 없음 · 테이블 미생성 · 조회 실패 → 기존 상태 유지

      replaceWatchlist(result.ids);
      writeWatchlistSnapshot(result.ids);
    },
    [replaceWatchlist]
  );

  // 마운트 · 뒤로가기(popstate) · bfcache(pageshow) · 탭 복귀(visibilitychange) 때마다 최신 찜 목록으로 맞춘다.
  useIsomorphicLayoutEffect(() => {
    // 비로그인 화면에는 어떤 캐시도 읽지 않고 빈 상태를 유지한다.
    if (!isLoggedIn) return;

    void syncWatchlist(true);

    const onPageShow = () => {
      void syncWatchlist(true);
    };
    const onPopState = () => {
      void syncWatchlist(true);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") void syncWatchlist(false);
    };
    const onLocalSync = (event: Event) => {
      const detail = (event as CustomEvent<{ ids?: unknown }>).detail;
      if (!detail || !Array.isArray(detail.ids)) return;
      if (pendingRef.current.size > 0) return;
      const ids = detail.ids.filter(
        (id): id is string => typeof id === "string"
      );
      if (
        ids.length === watchlistRef.current.size &&
        ids.every((id) => watchlistRef.current.has(id))
      ) {
        return;
      }
      replaceWatchlist(ids);
    };

    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", onPopState);
    window.addEventListener(WATCHLIST_SYNC_EVENT, onLocalSync);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener(WATCHLIST_SYNC_EVENT, onLocalSync);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isLoggedIn, syncWatchlist, replaceWatchlist]);

  const toggleWatchlist = useCallback(
    async (movieId: string) => {
      if (!isLoggedInRef.current) {
        // 비로그인: 토글·저장 없이 즉시 로그인 페이지로 (본 영화·별점·한줄평과 같은 규칙)
        router.push("/login");
        return;
      }
      if (pendingRef.current.has(movieId)) return;

      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setToast("Supabase가 연결되지 않아 찜하기를 저장할 수 없어요.");
        return;
      }

      const wasIn = watchlistRef.current.has(movieId);

      // 진행 중이던 서버 동기화 결과가 이번 토글을 덮어쓰지 않게 무효화한다.
      syncSeqRef.current += 1;

      // 먼저 화면에 반영하고, 저장 실패 시 되돌린다.
      const optimistic = new Set(watchlistRef.current);
      if (wasIn) optimistic.delete(movieId);
      else optimistic.add(movieId);
      replaceWatchlist(optimistic);

      pendingRef.current = new Set(pendingRef.current).add(movieId);
      setPendingIds(new Set(pendingRef.current));

      const revert = () => {
        const reverted = new Set(watchlistRef.current);
        if (wasIn) reverted.add(movieId);
        else reverted.delete(movieId);
        replaceWatchlist(reverted);
      };

      try {
        const result = await saveWatchlistToSupabase(movieId, !wasIn);
        if (result.status === "ok") {
          // DB 저장 성공이 확인된 목록만 스냅샷에 남긴다.
          writeWatchlistSnapshot(watchlistRef.current);
          scheduleRouteRefresh();
        } else if (result.status === "no_user") {
          revert();
          setToast("로그인이 만료됐어요. 다시 로그인해 주세요.");
          router.push("/login");
        } else if (result.status === "missing_table") {
          revert();
          console.error(
            "[watchlist] table is not ready — run supabase/add-watchlist.sql in Supabase SQL Editor"
          );
          setToast("찜하기를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.");
        } else {
          revert();
          setToast("찜하기 저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
        }
      } catch (err) {
        console.error("[watchlist] save failed:", err);
        revert();
        setToast("찜하기 저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
      } finally {
        const next = new Set(pendingRef.current);
        next.delete(movieId);
        pendingRef.current = next;
        setPendingIds(next);
      }
    },
    [replaceWatchlist, router, scheduleRouteRefresh]
  );

  return { watchlist, pendingIds, toggleWatchlist, toast, setToast };
}
