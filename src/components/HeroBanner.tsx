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
/** 3분마다 대기열이 한 칸씩 앞으로 전진하며 다른 수상작이 맨 앞으로 올라온다 */
export const HERO_ROTATE_MS = 3 * 60 * 1000;
/** 크로스페이드 길이(ms) — CSS 애니메이션과 맞춘다 */
const HERO_FADE_MS = 900;
/** 우측 포스터 스택 장수 — 1번(맨 앞·현재) + 2·3·4번(대기 미리보기) */
export const HERO_STACK_SIZE = 4;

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

type HeroOrder = {
  /** 무작위로 섞은 전체 순서 — 끝에 가까워지면 새 셔플을 이어 붙인다 */
  order: HeroEntry[];
  /** 지금 맨 앞(queue[0])이 되는 인덱스 */
  pos: number;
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

/** Fisher–Yates 전체 셔플 — 같은 영화가 큐 한 바퀴 안에서 중복되지 않는다 */
function shuffleEntries(list: HeroEntry[]): HeroEntry[] {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** 맞춤 변경(새 탭 열기 등)은 그대로 브라우저에 맡기고, 일반 클릭만 대기열 이동으로 쓴다 */
function isModifiedClick(event: {
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  button: number;
}): boolean {
  return (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  );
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
 * - 배경: 지금 맨 앞(queue[0]) 포스터를 옅게 블러한 저투명도 레이어로만 깔아 무드를 살린다(얼굴 확대 방지).
 *   대기열이 전진하면 이전 맨 앞 포스터에서 새 맨 앞 포스터로 부드럽게 크로스페이드된다.
 * - 좌측: 금색 트로피를 텍스트 블록 왼쪽에 가로 배치 + "{회차}회 {영화제} {연도}" · 제목 · 금색 수상 내역
 *         그 아래 통일된 알약 버튼 줄(별점 배지 + ○/✔ 본 영화)
 * - 우측: 4장 포스터 스택 — 1번(맨 앞)이 가장 크고 선명하게, 2·3·4번은 뒤로 갈수록 살짝 작고 어둡게
 *         오른쪽으로 계단식으로 겹쳐 다음에 나올 작품을 미리 보여 준다. 2·3·4번을 누르면 그 작품이
 *         바로 맨 앞으로 올라오고 3분 타이머도 다시 시작한다. 1번은 클릭 시 `/festival/[id]` 이동.
 * - 후보 풀(가로 300px 이상 포스터 전체)을 중복 없이 섞은 큐에서 항상 4장 슬라이드 윈도우를 보여 주고,
 *   3분마다 큐가 한 칸 앞으로 전진한다(2→1, 3→2, 4→3, 새 랜덤 영화가 4번으로 합류).
 * - 새로고침 시 직전 작품을 피해 무작위 시작, SSR 첫 렌더는 빈 플레이스홀더(고정 높이) → 하이드레이션 불일치 없음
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
  const [queue, setQueue] = useState<HeroEntry[]>([]);
  /** 크로스페이드 중인 이전 맨 앞 포스터(뒷배경) */
  const [previous, setPrevious] = useState<HeroEntry | null>(null);
  /** 전진하며 스택에서 빠진 포스터들 — 같은 자리에서 잠깐 사라지는 페이드용 */
  const [leaving, setLeaving] = useState<{ entry: HeroEntry; slot: number }[]>(
    []
  );
  /** 2·3·4번 클릭으로 수동 전환하면 3분 타이머를 새로 시작한다 */
  const [rotationNonce, setRotationNonce] = useState(0);
  const orderRef = useRef<HeroOrder | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  /** 큐를 steps칸 앞으로 전진 — 모자라면 보이는 4장과 겹치지 않는 새 셔플을 이어 붙인다 */
  const advance = useCallback(
    (steps: number) => {
      const state = orderRef.current;
      if (!state || steps < 1) return;

      let guard = 0;
      while (
        state.order.length < state.pos + steps + HERO_STACK_SIZE &&
        guard < 16
      ) {
        guard += 1;
        const visible = new Set(
          state.order
            .slice(state.pos, state.pos + HERO_STACK_SIZE)
            .map((entry) => entry.movieId)
        );
        const fresh = shuffleEntries(pool).filter(
          (entry) => !visible.has(entry.movieId)
        );
        if (fresh.length === 0) break;
        state.order = state.order.concat(fresh);
      }

      const target = state.pos + steps;
      if (target >= state.order.length) return;

      const oldQueue = state.order.slice(
        state.pos,
        state.pos + HERO_STACK_SIZE
      );
      state.pos = target;
      const nextQueue = state.order.slice(
        state.pos,
        state.pos + HERO_STACK_SIZE
      );
      if (nextQueue.length === 0) return;

      // 오래 열어 둔 탭에서 순서 배열이 끝없이 커지지 않도록 지나간 앞부분을 정리한다
      if (state.pos > 240) {
        state.order = state.order.slice(state.pos);
        state.pos = 0;
      }

      const prevFront = oldQueue[0];
      const nextFront = nextQueue[0];
      setQueue(nextQueue);

      if (prevFront && nextFront.movieId !== prevFront.movieId) {
        setPrevious(prevFront);
        setLeaving(
          oldQueue
            .slice(0, Math.min(steps, oldQueue.length))
            .map((entry, slot) => ({ entry, slot }))
        );
        if (fadeTimerRef.current !== null) {
          window.clearTimeout(fadeTimerRef.current);
        }
        fadeTimerRef.current = window.setTimeout(() => {
          fadeTimerRef.current = null;
          setPrevious(null);
          setLeaving([]);
        }, HERO_FADE_MS + 60);
      }

      try {
        sessionStorage.setItem(HERO_LAST_KEY, nextFront.movieId);
      } catch {
        // sessionStorage 를 못 쓰는 환경이면 그냥 진행한다.
      }
    },
    [pool]
  );

  // 클라이언트 마운트(첫 페인트 전)에 직전 작품을 피해 전체 셔플 큐 만들기 — SSR/하이드레이션 불일치 없음
  useIsomorphicLayoutEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    if (pool.length === 0) return;

    let last = "";
    try {
      last = sessionStorage.getItem(HERO_LAST_KEY) || "";
    } catch {
      last = "";
    }

    const order = shuffleEntries(pool);
    // 직전 작품이 맨 앞에 오면 앞쪽 몇 칸 안의 다른 작품과 자리를 바꾼다
    if (last && order.length > 1 && order[0].movieId === last) {
      const span = Math.min(order.length - 1, 5);
      const j = 1 + Math.floor(Math.random() * span);
      [order[0], order[j]] = [order[j], order[0]];
    }

    orderRef.current = { order, pos: 0 };
    setQueue(order.slice(0, HERO_STACK_SIZE));
  }, [pool]);

  // 3분마다 큐를 한 칸 앞으로 전진 (2→1, 3→2, 4→3, 새 랜덤 영화가 4번으로 합류)
  useEffect(() => {
    if (pool.length < 2) return;
    const timer = window.setInterval(() => advance(1), HERO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [pool, advance, rotationNonce]);

  // 페이드 타이머 cleanup (메모리 누수 방지)
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, []);

  /** 대기 중인 2·3·4번 포스터 클릭 — 그 포스터가 맨 앞으로 올라오고 3분 타이머가 다시 시작된다 */
  const jumpTo = useCallback(
    (slot: number) => {
      if (slot < 1) return;
      advance(slot);
      setRotationNonce((nonce) => nonce + 1);
    },
    [advance]
  );

  const current = queue[0] ?? null;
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

            <div className="hero-stack" aria-label="다음에 보여 줄 수상작 미리보기">
              {queue.map((entry, slot) => {
                const isFront = slot === 0;
                return (
                  <Link
                    key={entry.movieId}
                    href={`/festival/${entry.festivalId}`}
                    className="hero-stack-card"
                    data-slot={slot}
                    draggable={false}
                    onClick={(event) => {
                      if (isFront) {
                        onOpen();
                        return;
                      }
                      // 수정 키 클릭(새 탭 등)은 링크 기본 동작을 그대로 둔다
                      if (isModifiedClick(event)) return;
                      // 페이지 이동이 아니므로 기본 이동과 상단 진행 바(NavigationProgress)를 모두 막는다
                      event.preventDefault();
                      event.stopPropagation();
                      jumpTo(slot);
                    }}
                    title={
                      isFront
                        ? undefined
                        : `${entry.title} — 누르면 이 작품으로 바로 전환`
                    }
                    aria-label={
                      isFront
                        ? `${entry.title} 포스터 — ${entry.festivalLabel} 수상작 보기`
                        : `대기 중 ${slot + 1}번째 포스터: ${entry.title} (${
                            entry.festivalLabel
                          }) — 누르면 이 작품으로 전환`
                    }
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="hero-card-img"
                      src={entry.posterSrc}
                      alt={isFront ? `${entry.title} 포스터` : ""}
                      aria-hidden={isFront ? undefined : true}
                      draggable={false}
                    />
                  </Link>
                );
              })}
              {leaving.map(({ entry, slot }) => (
                <div
                  key={`leaving-${entry.movieId}`}
                  className="hero-stack-card is-leaving"
                  data-slot={slot}
                  aria-hidden="true"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="hero-card-img"
                    src={entry.posterSrc}
                    alt=""
                  />
                </div>
              ))}
            </div>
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
            <div className="hero-stack">
              <span className="hero-skel hero-skel-poster" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
