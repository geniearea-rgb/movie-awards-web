"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  RATINGS_CACHE_KEY,
  RATINGS_SYNC_EVENT,
  clearPendingRating,
  fetchRatingsFromSupabase,
  ratingsEqual,
  readCachedRatings,
  readPendingRatings,
  rememberPendingRating,
  saveRatingToSupabase,
  setCachedRating,
  setPendingRating,
  writeCachedRatings,
  writePendingRatings,
  type RatingMap,
} from "@/lib/ratings-sync";

/** 서버(SSR)에서는 useLayoutEffect 경고가 나므로 브라우저에서만 레이아웃 이펙트를 쓴다. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * 개인 별점(1~5단계) 상태 + Supabase(movie_ratings) 저장.
 *
 * - 로그인 상태: Supabase 저장이 기본. 테이블이 없어도(missing_table) 실패 처리하지 않고
 *   localStorage 캐시에 저장하며, 테이블이 생기면 pending 값을 자동 업로드한다.
 * - 비로그인 상태: 본 영화 버튼과 같은 흐름 — 별점을 이 브라우저에 기억해 두고 /login 이동.
 * - 뒤로가기 캐시/동기화: localStorage 캐시 + CustomEvent + pageshow/popstate/visibilitychange.
 * - 본 영화 체크(watched_movies)와는 분리 저장되어 기존 체크 데이터를 건드리지 않는다.
 */
export function useRatings(initialRatings: RatingMap, isLoggedIn: boolean) {
  const router = useRouter();
  const [ratings, setRatings] = useState<RatingMap>(() => ({
    ...initialRatings,
  }));
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  const ratingsRef = useRef<RatingMap>(ratings);
  const pendingRef = useRef<Set<string>>(new Set());
  const isLoggedInRef = useRef(isLoggedIn);
  const syncSeqRef = useRef(0);
  const refreshTimerRef = useRef<number | null>(null);
  const localModeNoticeShownRef = useRef(false);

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

  const replaceRatings = useCallback((next: RatingMap) => {
    ratingsRef.current = next;
    setRatings(next);
  }, []);

  // 저장에 성공하면 현재 라우트의 서버 데이터(initialRatings)도 갱신해 둔다.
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
   * 1) 로컬 캐시를 먼저 반영(뒤로가기 첫 프레임 깜빡임 방지)
   * 2) 로그인 사용자면 Supabase 에서 별점을 읽고, DB에 못 올린 pending 값을 먼저 올린다.
   */
  const syncRatings = useCallback(
    async (applyCacheFirst: boolean) => {
      if (!isLoggedInRef.current) return;

      if (applyCacheFirst && pendingRef.current.size === 0) {
        const cached = readCachedRatings();
        if (!ratingsEqual(cached, ratingsRef.current)) replaceRatings(cached);
      }

      const seq = ++syncSeqRef.current;
      const pendingLocal = readPendingRatings();
      const result = await fetchRatingsFromSupabase();
      if (seq !== syncSeqRef.current) return;

      if (result.status === "ok") {
        const merged: RatingMap = { ...result.ratings };
        const remaining: RatingMap = { ...pendingLocal };
        const pendingMovieIds = Object.keys(pendingLocal);
        for (const movieId of pendingMovieIds) {
          const value = pendingLocal[movieId];
          const saved = await saveRatingToSupabase(movieId, value);
          if (seq !== syncSeqRef.current) return;
          if (saved.status === "ok") {
            delete remaining[movieId];
            if (value > 0) merged[movieId] = value;
            else delete merged[movieId];
          } else if (saved.status === "missing_table") {
            break;
          } else if (saved.status === "no_user") {
            break;
          } else {
            break;
          }
        }
        if (pendingMovieIds.length > 0) writePendingRatings(remaining);
        // 아직 올리지 못한 값이 있으면 화면에는 그 값도 함께 보여 준다.
        for (const [movieId, value] of Object.entries(remaining)) {
          if (value > 0) merged[movieId] = value;
          else delete merged[movieId];
        }
        if (pendingRef.current.size > 0) return; // 진행 중인 저장 결과를 기다린다
        replaceRatings(merged);
        writeCachedRatings(merged);
      } else if (result.status === "missing_table") {
        if (pendingRef.current.size > 0) return;
        const cached = readCachedRatings();
        if (!ratingsEqual(cached, ratingsRef.current)) replaceRatings(cached);
      }
      // unavailable: 미연결 · 세션 없음 · 일시 오류 → 현재 상태 유지
    },
    [replaceRatings]
  );

  // 마운트 · 뒤로가기(popstate) · bfcache(pageshow) · 탭 복귀(visibilitychange) 때 최신 별점으로 맞춘다.
  useIsomorphicLayoutEffect(() => {
    // 로그인 전(또는 로그인 직후)에도 이 브라우저에 캐시된 별점을 먼저 보여 준다.
    const cached = readCachedRatings();
    if (
      pendingRef.current.size === 0 &&
      Object.keys(cached).length > 0 &&
      !ratingsEqual(cached, ratingsRef.current)
    ) {
      replaceRatings(cached);
    }
    if (!isLoggedIn) return;

    void syncRatings(false);

    const onPageShow = () => {
      void syncRatings(true);
    };
    const onPopState = () => {
      void syncRatings(true);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") void syncRatings(true);
    };
    const onLocalSync = (event: Event) => {
      const detail = (event as CustomEvent<{ ratings?: unknown }>).detail;
      if (
        !detail ||
        typeof detail.ratings !== "object" ||
        detail.ratings === null
      ) {
        return;
      }
      if (pendingRef.current.size > 0) return;
      const incoming = detail.ratings as RatingMap;
      if (ratingsEqual(incoming, ratingsRef.current)) return;
      replaceRatings(incoming);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== RATINGS_CACHE_KEY) return;
      if (pendingRef.current.size > 0) return;
      const next = readCachedRatings();
      if (!ratingsEqual(next, ratingsRef.current)) replaceRatings(next);
    };

    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", onPopState);
    window.addEventListener(RATINGS_SYNC_EVENT, onLocalSync);
    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener(RATINGS_SYNC_EVENT, onLocalSync);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isLoggedIn, syncRatings, replaceRatings]);

  const setRating = useCallback(
    async (movieId: string, rating: number) => {
      const value = Math.max(0, Math.min(5, Math.trunc(rating)));

      if (!isLoggedInRef.current) {
        // 비로그인: 이 브라우저에 먼저 보관하고, 본 영화 버튼과 같은 흐름으로 로그인 페이지로 이동
        setCachedRating(movieId, value);
        setPendingRating(movieId, value);
        if (value > 0) rememberPendingRating(movieId, value);
        replaceRatings(readCachedRatings());
        router.push("/login");
        return;
      }

      if (pendingRef.current.has(movieId)) return;
      const prev = ratingsRef.current[movieId] ?? 0;
      if (prev === value) return;

      // 진행 중이던 서버 동기화 결과가 이번 저장을 덮어쓰지 않게 무효화한다.
      syncSeqRef.current += 1;

      const optimistic: RatingMap = { ...ratingsRef.current };
      if (value > 0) optimistic[movieId] = value;
      else delete optimistic[movieId];

      pendingRef.current = new Set(pendingRef.current).add(movieId);
      setPendingIds(new Set(pendingRef.current));
      replaceRatings(optimistic);
      setCachedRating(movieId, value);

      const revert = () => {
        const reverted: RatingMap = { ...ratingsRef.current };
        if (prev > 0) reverted[movieId] = prev;
        else delete reverted[movieId];
        replaceRatings(reverted);
        writeCachedRatings(reverted);
      };

      try {
        const result = await saveRatingToSupabase(movieId, value);
        if (result.status === "ok") {
          clearPendingRating(movieId);
          scheduleRouteRefresh();
        } else if (result.status === "missing_table") {
          // SQL 마이그레이션 전이어도 이 기기에는 저장되고, 테이블이 생기면 자동 반영된다.
          setPendingRating(movieId, value);
          if (!localModeNoticeShownRef.current) {
            localModeNoticeShownRef.current = true;
            setToast("별점이 이 기기에 저장됐어요.");
          }
        } else if (result.status === "no_user") {
          revert();
          setToast("로그인이 만료됐어요. 다시 로그인해 주세요.");
          rememberPendingRating(movieId, value);
          router.push("/login");
        } else {
          revert();
          setToast("별점 저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
        }
      } catch (err) {
        console.error("[movie_ratings] save failed:", err);
        revert();
        setToast("별점 저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
      } finally {
        const next = new Set(pendingRef.current);
        next.delete(movieId);
        pendingRef.current = next;
        setPendingIds(next);
        writeCachedRatings(ratingsRef.current);
      }
    },
    [replaceRatings, router, scheduleRouteRefresh]
  );

  return { ratings, pendingIds, setRating, toast, setToast };
}
