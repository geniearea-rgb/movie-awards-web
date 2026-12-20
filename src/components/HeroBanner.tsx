"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { findMovie, TROPHY_IMAGES } from "@/data/festivals";
import { HERO_POOL_IDS } from "@/data/hero-pool";
import { formatAwards } from "@/lib/meta";
import type { RatingMap } from "@/lib/ratings";
import { CheckCircleIcon, CircleIcon } from "./icons";
import RatingControl from "./RatingControl";

/** 서버(SSR)에서는 useLayoutEffect 경고가 나므로 브라우저에서만 레이아웃 이펙트를 쓴다. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** 직전에 보여 준 히어로 영화 ID — 새로고침해도 같은 작품이 다시 나오지 않게 기억한다 */
const HERO_LAST_KEY = "ma_hero_last_v1";
/** 10분마다 다른 수상작으로 자동 전환 */
export const HERO_ROTATE_MS = 10 * 60 * 1000;
/** 크로스페이드 길이(ms) — CSS 애니메이션과 맞춘다 */
const HERO_FADE_MS = 900;

export type HeroEntry = {
  movieId: string;
  title: string;
  posterSrc: string;
  festivalId: string;
  /** 예: "47회 청룡영화제 2026" */
  festivalLabel: string;
  /** 예: "최우수작품상, 촬영조명상" */
  awardsText: string;
  trophySrc: string;
  trophyAlt: string;
};

/**
 * 히어로 후보 풀 — public/posters/ 실제 파일 가로 300px 이상인 영화만 모았다(HERO_POOL_IDS).
 * 같은 영화가 여러 영화제에 걸렸으면 데이터 첫 등장(최신 회차) 기준의 회차·수상 내역을 쓴다.
 */
function buildHeroPool(): HeroEntry[] {
  const pool: HeroEntry[] = [];
  for (const id of HERO_POOL_IDS) {
    const hit = findMovie(id);
    if (!hit) continue;
    const { movie, festival } = hit;
    const raw = (movie.poster || "").trim();
    if (!raw) continue;
    const posterSrc =
      /^(https?:)?\/\//.test(raw) || raw.startsWith("/") ? raw : `/${raw}`;
    const trophy = TROPHY_IMAGES[festival.trophy];
    pool.push({
      movieId: movie.id,
      title: movie.title,
      posterSrc,
      festivalId: festival.id,
      festivalLabel: `${festival.shortTitle} ${festival.year}`,
      awardsText: formatAwards(movie.awards) || "수상작",
      trophySrc: trophy.src,
      trophyAlt: trophy.alt,
    });
  }
  return pool;
}

function pickHero(pool: HeroEntry[], avoidIds: string[]): HeroEntry | null {
  if (pool.length === 0) return null;
  const avoid = new Set(avoidIds);
  const candidates = pool.filter((entry) => !avoid.has(entry.movieId));
  const list = candidates.length > 0 ? candidates : pool;
  return list[Math.floor(Math.random() * list.length)] ?? null;
}

type Props = {
  watched: Set<string>;
  pendingIds: Set<string>;
  toggleWatched: (movieId: string) => void;
  ratings: RatingMap;
  ratingPendingIds: Set<string>;
  setRating: (movieId: string, rating: number) => void;
  /** 영화제 상세로 이동하기 직전에 홈 스크롤 위치를 저장한다 */
  onOpen: () => void;
};

/**
 * 메인 상단 랜덤 히어로 배너 (로그인·로그아웃 동일 레이아웃).
 * - 배경: 세로 포스터를 옅게 블러한 저투명도 레이어로만 깔아 무드를 살린다(얼굴 확대 방지).
 * - 좌측: 금색 트로피를 텍스트 블록 왼쪽에 가로 배치 + "{회차}회 {영화제} {연도}" · 제목 · 금색 수상 내역
 *         그 아래 통일된 알약 버튼 줄(별점 배지 + ○/✔ 본 영화)
 * - 우측: 원본 비율 그대로의 선명한 세로 포스터 카드(100% 잘림 없이) — 클릭 시 `/festival/[id]` 이동
 * - 새로고침 시 직전 작품을 피해 무작위 선택, 10분마다 크로스페이드로 자동 교체
 * - SSR 첫 렌더는 빈 플레이스홀더(고정 높이) → 하이드레이션 불일치 없음
 */
export default function HeroBanner({
  watched,
  pendingIds,
  toggleWatched,
  ratings,
  ratingPendingIds,
  setRating,
  onOpen,
}: Props) {
  const pool = useMemo(buildHeroPool, []);
  const [current, setCurrent] = useState<HeroEntry | null>(null);
  const [previous, setPrevious] = useState<HeroEntry | null>(null);
  const currentRef = useRef<HeroEntry | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  const swapHero = useCallback(
    (next: HeroEntry | null, animate: boolean) => {
      if (!next) return;
      const prev = currentRef.current;
      if (animate && prev && prev.movieId !== next.movieId) {
        setPrevious(prev);
        if (fadeTimerRef.current !== null) {
          window.clearTimeout(fadeTimerRef.current);
        }
        fadeTimerRef.current = window.setTimeout(() => {
          fadeTimerRef.current = null;
          setPrevious(null);
        }, HERO_FADE_MS + 60);
      } else {
        setPrevious(null);
      }
      currentRef.current = next;
      setCurrent(next);
      try {
        sessionStorage.setItem(HERO_LAST_KEY, next.movieId);
      } catch {
        // sessionStorage 를 못 쓰는 환경이면 그냥 랜덤 선택만 한다.
      }
    },
    []
  );

  // 클라이언트 마운트(첫 페인트 전)에 직전 작품을 피해 랜덤 선택 — SSR/하이드레이션 불일치 없음
  useIsomorphicLayoutEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    let last = "";
    try {
      last = sessionStorage.getItem(HERO_LAST_KEY) || "";
    } catch {
      last = "";
    }
    swapHero(pickHero(pool, last ? [last] : []), false);
  }, [pool, swapHero]);

  // 10분마다 현재 작품을 피해 다른 랜덤 작품으로 크로스페이드 전환
  useEffect(() => {
    if (pool.length < 2) return;
    const timer = window.setInterval(() => {
      const cur = currentRef.current;
      const next = pickHero(pool, cur ? [cur.movieId] : []);
      if (!next) return;
      if (cur && next.movieId === cur.movieId) return;
      swapHero(next, true);
    }, HERO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [pool, swapHero]);

  // 크로스페이드 타이머 cleanup (메모리 누수 방지)
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, []);

  const isWatched = current ? watched.has(current.movieId) : false;
  const watchBusy = current ? pendingIds.has(current.movieId) : false;
  const rating = current ? ratings[current.movieId] : undefined;
  const ratingBusy = current ? ratingPendingIds.has(current.movieId) : false;

  return (
    <section className="hero" aria-label="오늘의 수상작">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-backdrop-stage">
          {previous && (
            <img
              key={`prev-bg-${previous.movieId}`}
              className="hero-backdrop is-out"
              src={previous.posterSrc}
              alt=""
              aria-hidden="true"
            />
          )}
          {current && (
            <img
              key={`cur-bg-${current.movieId}`}
              className="hero-backdrop is-in"
              src={current.posterSrc}
              alt=""
              aria-hidden="true"
            />
          )}
        </div>
        <span className="hero-shade" />
      </div>

      <div className="hero-inner">
        {current ? (
          <>
            <div className="hero-left">
              <Link
                key={`trophy-${current.movieId}`}
                href={`/festival/${current.festivalId}`}
                className="hero-trophy-link"
                onClick={onOpen}
                tabIndex={-1}
                aria-hidden="true"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="hero-trophy"
                  src={current.trophySrc}
                  alt=""
                />
              </Link>

              <div className="hero-col">
                <Link
                  key={`info-${current.movieId}`}
                  href={`/festival/${current.festivalId}`}
                  className="hero-info"
                  onClick={onOpen}
                  aria-label={`${current.festivalLabel}, ${current.title} — ${current.awardsText}. 영화제 상세 보기`}
                >
                  <span className="hero-fest">{current.festivalLabel}</span>
                  <span className="hero-title">{current.title}</span>
                  <span className="hero-awards">{current.awardsText}</span>
                </Link>

                <div className="hero-actions">
                  <RatingControl
                    movieId={current.movieId}
                    movieTitle={current.title}
                    rating={rating}
                    onRate={setRating}
                    variant="inline"
                    busy={ratingBusy}
                  />
                  <button
                    type="button"
                    className={`state-btn hero-watch-btn${
                      isWatched ? " watched" : ""
                    }`}
                    aria-pressed={isWatched}
                    aria-label={`${current.title} 본 영화 ${
                      isWatched ? "체크 해제" : "체크"
                    }`}
                    disabled={watchBusy}
                    aria-busy={watchBusy}
                    onClick={() => toggleWatched(current.movieId)}
                  >
                    {isWatched ? (
                      <CheckCircleIcon className="state-btn-icon" />
                    ) : (
                      <CircleIcon className="state-btn-icon state-btn-icon-off" />
                    )}
                    <span>본 영화</span>
                  </button>
                </div>
              </div>
            </div>

            <Link
              key={`poster-${current.movieId}`}
              href={`/festival/${current.festivalId}`}
              className="hero-poster-card"
              onClick={onOpen}
              aria-label={`${current.title} 포스터 — ${current.festivalLabel} 수상작 보기`}
            >
              {previous && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={`prev-card-${previous.movieId}`}
                  className="hero-card-img is-out"
                  src={previous.posterSrc}
                  alt=""
                  aria-hidden="true"
                />
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={`cur-card-${current.movieId}`}
                className="hero-card-img is-in"
                src={current.posterSrc}
                alt={`${current.title} 포스터`}
              />
            </Link>
          </>
        ) : (
          <div className="hero-placeholder" aria-hidden="true">
            <div className="hero-placeholder-left">
              <span className="hero-skel hero-skel-trophy" />
              <div className="hero-placeholder-col">
                <span className="hero-skel hero-skel-fest" />
                <span className="hero-skel hero-skel-title" />
                <span className="hero-skel hero-skel-awards" />
                <span className="hero-skel hero-skel-actions" />
              </div>
            </div>
            <span className="hero-skel hero-skel-poster" />
          </div>
        )}
      </div>
    </section>
  );
}
