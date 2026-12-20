"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { normalizeReview, reviewsEqual, type ReviewMap } from "@/lib/reviews";
import {
  REVIEWS_CACHE_KEY,
  REVIEWS_SYNC_EVENT,
  clearPendingReview,
  clearPendingReviewDraft,
  fetchReviewsFromSupabase,
  readCachedReviews,
  readPendingReviewDraft,
  readPendingReviews,
  rememberPendingReview,
  saveReviewToSupabase,
  setCachedReview,
  setPendingReview,
  writeCachedReviews,
  writePendingReviews,
} from "@/lib/reviews-sync";

/** 서버(SSR)에서는 useLayoutEffect 경고가 나므로 브라우저에서만 레이아웃 이펙트를 쓴다. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * 개인 한줄평(최대 120자) 상태 + Supabase(movie_reviews) 저장.
 *
 * - 로그인 상태: Supabase 저장이 기본. 테이블이 없어도(missing_table) 실패 처리하지 않고
 *   localStorage 캐시에 저장하며, 테이블이 생기면 pending 값을 자동 업로드한다.
 * - 비로그인 상태: 별점과 같은 흐름 — 한줄평을 이 브라우저(ma_pending_review)에 기억해 두고 /login 이동.
 * - 뒤로가기 캐시/동기화: localStorage 캐시 + CustomEvent + pageshow/popstate/visibilitychange.
 * - 본 영화 체크(watched_movies) · 별점(movie_ratings)과 분리 저장되어 기존 데이터를 건드리지 않는다.
 */
export function useReviews(initialReviews: ReviewMap, isLoggedIn: boolean) {
  const router = useRouter();
  const [reviews, setReviews] = useState<ReviewMap>(() => ({
    ...initialReviews,
  }));
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  const reviewsRef = useRef<ReviewMap>(reviews);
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

  const replaceReviews = useCallback((next: ReviewMap) => {
    reviewsRef.current = next;
    setReviews(next);
  }, []);

  // 저장에 성공하면 현재 라우트의 서버 데이터(initialReviews)도 갱신해 둔다.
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
   * 1) 로그인 전에 쓴 초안(ma_pending_review)이 있으면 먼저 올린다.
   * 2) 로컬 캐시를 먼저 반영(뒤로가기 첫 프레임 깜빡임 방지)
   * 3) 로그인 사용자면 Supabase 에서 한줄평을 읽고, DB에 못 올린 pending 값을 먼저 올린다.
   */
  const syncReviews = useCallback(
    async (applyCacheFirst: boolean) => {
      if (!isLoggedInRef.current) return;

      // 로그인 전에 쓰고 /login 으로 넘어온 한줄평 초안 자동 저장
      const draft = readPendingReviewDraft();
      if (draft) {
        const savedDraft = await saveReviewToSupabase(
          draft.movieId,
          draft.comment
        );
        if (savedDraft.status === "ok") {
          clearPendingReviewDraft();
          clearPendingReview(draft.movieId);
        }
      }

      if (applyCacheFirst && pendingRef.current.size === 0) {
        const cached = readCachedReviews();
        if (!reviewsEqual(cached, reviewsRef.current)) replaceReviews(cached);
      }

      const seq = ++syncSeqRef.current;
      const pendingLocal = readPendingReviews();
      const result = await fetchReviewsFromSupabase();
      if (seq !== syncSeqRef.current) return;

      if (result.status === "ok") {
        const merged: ReviewMap = { ...result.reviews };
        const remaining: ReviewMap = { ...pendingLocal };
        const pendingMovieIds = Object.keys(pendingLocal);
        for (const movieId of pendingMovieIds) {
          const value = pendingLocal[movieId];
          const saved = await saveReviewToSupabase(movieId, value);
          if (seq !== syncSeqRef.current) return;
          if (saved.status === "ok") {
            delete remaining[movieId];
            if (value) merged[movieId] = value;
            else delete merged[movieId];
          } else {
            break;
          }
        }
        if (pendingMovieIds.length > 0) writePendingReviews(remaining);
        // 아직 올리지 못한 값이 있으면 화면에는 그 값도 함께 보여 준다.
        for (const [movieId, value] of Object.entries(remaining)) {
          if (value) merged[movieId] = value;
          else delete merged[movieId];
        }
        if (pendingRef.current.size > 0) return; // 진행 중인 저장 결과를 기다린다
        replaceReviews(merged);
        writeCachedReviews(merged);
      } else if (result.status === "missing_table") {
        if (pendingRef.current.size > 0) return;
        const cached = readCachedReviews();
        if (!reviewsEqual(cached, reviewsRef.current)) replaceReviews(cached);
      }
      // unavailable: 미연결 · 세션 없음 · 일시 오류 → 현재 상태 유지
    },
    [replaceReviews]
  );

  // 마운트 · 뒤로가기(popstate) · bfcache(pageshow) · 탭 복귀(visibilitychange) 때 최신 한줄평으로 맞춘다.
  useIsomorphicLayoutEffect(() => {
    // 로그인 전(또는 로그인 직후)에도 이 브라우저에 캐시된 한줄평을 먼저 보여 준다.
    const cached = readCachedReviews();
    if (
      pendingRef.current.size === 0 &&
      Object.keys(cached).length > 0 &&
      !reviewsEqual(cached, reviewsRef.current)
    ) {
      replaceReviews(cached);
    }
    if (!isLoggedIn) return;

    void syncReviews(false);

    const onPageShow = () => {
      void syncReviews(true);
    };
    const onPopState = () => {
      void syncReviews(true);
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") void syncReviews(true);
    };
    const onLocalSync = (event: Event) => {
      const detail = (event as CustomEvent<{ reviews?: unknown }>).detail;
      if (
        !detail ||
        typeof detail.reviews !== "object" ||
        detail.reviews === null
      ) {
        return;
      }
      if (pendingRef.current.size > 0) return;
      const incoming = detail.reviews as ReviewMap;
      if (reviewsEqual(incoming, reviewsRef.current)) return;
      replaceReviews(incoming);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== REVIEWS_CACHE_KEY) return;
      if (pendingRef.current.size > 0) return;
      const next = readCachedReviews();
      if (!reviewsEqual(next, reviewsRef.current)) replaceReviews(next);
    };

    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", onPopState);
    window.addEventListener(REVIEWS_SYNC_EVENT, onLocalSync);
    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener(REVIEWS_SYNC_EVENT, onLocalSync);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [isLoggedIn, syncReviews, replaceReviews]);

  const setReview = useCallback(
    async (movieId: string, comment: string) => {
      const value = normalizeReview(comment);

      if (!isLoggedInRef.current) {
        // 비로그인: 이 브라우저에 먼저 보관하고, 별점과 같은 흐름으로 로그인 페이지로 이동
        setCachedReview(movieId, value);
        setPendingReview(movieId, value);
        if (value) rememberPendingReview(movieId, value);
        replaceReviews(readCachedReviews());
        router.push("/login");
        return;
      }

      if (pendingRef.current.has(movieId)) return;
      const prev = reviewsRef.current[movieId] ?? "";
      if (prev === value) return;

      // 진행 중이던 서버 동기화 결과가 이번 저장을 덮어쓰지 않게 무효화한다.
      syncSeqRef.current += 1;

      const optimistic: ReviewMap = { ...reviewsRef.current };
      if (value) optimistic[movieId] = value;
      else delete optimistic[movieId];

      pendingRef.current = new Set(pendingRef.current).add(movieId);
      setPendingIds(new Set(pendingRef.current));
      replaceReviews(optimistic);
      setCachedReview(movieId, value);

      const revert = () => {
        const reverted: ReviewMap = { ...reviewsRef.current };
        if (prev) reverted[movieId] = prev;
        else delete reverted[movieId];
        replaceReviews(reverted);
        writeCachedReviews(reverted);
      };

      try {
        const result = await saveReviewToSupabase(movieId, value);
        if (result.status === "ok") {
          clearPendingReview(movieId);
          clearPendingReviewDraft();
          scheduleRouteRefresh();
        } else if (result.status === "missing_table") {
          // SQL 마이그레이션 전이어도 이 기기에는 저장되고, 테이블이 생기면 자동 반영된다.
          setPendingReview(movieId, value);
          if (!localModeNoticeShownRef.current) {
            localModeNoticeShownRef.current = true;
            setToast("한줄평이 이 기기에 저장됐어요.");
          }
        } else if (result.status === "no_user") {
          revert();
          setToast("로그인이 만료됐어요. 다시 로그인해 주세요.");
          if (value) rememberPendingReview(movieId, value);
          router.push("/login");
        } else {
          revert();
          setToast("한줄평 저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
        }
      } catch (err) {
        console.error("[movie_reviews] save failed:", err);
        revert();
        setToast("한줄평 저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
      } finally {
        const next = new Set(pendingRef.current);
        next.delete(movieId);
        pendingRef.current = next;
        setPendingIds(next);
        writeCachedReviews(reviewsRef.current);
      }
    },
    [replaceReviews, router, scheduleRouteRefresh]
  );

  return { reviews, pendingIds, setReview, toast, setToast };
}
