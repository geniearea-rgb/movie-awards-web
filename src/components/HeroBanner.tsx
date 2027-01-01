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
import { localizeFestivalText, useLang, useT } from "@/lib/i18n";
import { localizeAwardsText, localizeMovieTitle, useEnData } from "@/lib/i18n-data";
import { formatAwards } from "@/lib/meta";
import { movieHref } from "@/lib/movies";
import type { RatingMap } from "@/lib/ratings";
import { CheckCircleIcon, CircleIcon } from "./icons";
import RatingControl from "./RatingControl";
import { IMG_RESET_EVENT } from "./SafePosterImg";

/** 서버(SSR)에서는 useLayoutEffect 경고가 나므로 브라우저에서만 레이아웃 이펙트를 쓴다. */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** 직전에 보여 준 히어로 영화 ID — 새로고침해도 같은 작품이 다시 나오지 않게 기억한다 */
const HERO_LAST_KEY = "ma_hero_last_v1";
/** 3분마다 대기열이 한 칸씩 앞으로 전진하며 다른 수상작이 맨 앞으로 올라온다 */
export const HERO_ROTATE_MS = 3 * 60 * 1000;
/** 크로스페이드 길이(ms) — CSS 애니메이션과 맞춘다 */
const HERO_FADE_MS = 900;
/**
 * 우측 3D 커버플로우 장수 — 지나간 2장(슬롯 0·1) + 현재(정중앙) 1장(슬롯 2)
 * + 다가올 2장(슬롯 3·4)
 */
export const HERO_STACK_SIZE = 5;
/** 현재 열려 있는(정중앙) 슬롯 인덱스 */
export const HERO_CENTER_SLOT = 2;
/** 현재가 처음 설 자리 — 앞에 지나간 2장이 이미 채워진 인덱스 */
const HERO_START_POS = HERO_CENTER_SLOT;
/** 슬롯 5장이 차지하는 인덱스 범위 반경(현재 기준 앞 2 · 뒤 2) */
const HERO_PAST = HERO_CENTER_SLOT;
const HERO_FUTURE = HERO_STACK_SIZE - 1 - HERO_CENTER_SLOT;

export type HeroEntry = {
  movieId: string;
  title: string;
  posterSrc: string;
  festivalId: string;
  /** 예: "47회 청룡영화제 2026" */
  festivalLabel: string;
  /** 예: "최우수작품상, 촬영조명상" */
  awardsText: string;
  /** 원본 수상 내역 문자열 (예: "최우수작품상 · 촬영조명상") — 영문 변환용 */
  awardsRaw: string;
  trophySrc: string;
  trophyAlt: string;
};

type HeroOrder = {
  /** 무작위로 섞은 전체 순서 — 끝·앞에 가까워지면 새 셔플을 이어 붙이거나 앞에 붙인다 */
  order: HeroEntry[];
  /** 지금 정중앙(slot 2)인 인덱스 */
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
      awardsRaw: movie.awards || "",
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

/** 현재(pos)를 정중앙으로 한 5장 창 [pos-2 .. pos+2] */
function windowAt(order: HeroEntry[], pos: number): HeroEntry[] {
  if (pos - HERO_PAST < 0 || pos + HERO_FUTURE >= order.length) return [];
  return order.slice(pos - HERO_PAST, pos + HERO_FUTURE + 1);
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

/** 히어로 포스터 이미지 재시도 — 일시적 네트워크 오류로 깨진 이미지가 남지 않게 한다 */
const HERO_IMG_MAX_RETRIES = 2;
const HERO_IMG_RETRY_DELAYS_MS = [400, 1200];

/** n번째 재시도(1·2)에만 쿼리 파라미터를 붙여, 실패가 캐시된 항목을 다시 쓰지 않게 한다 */
function heroImgSrc(src: string, retry: number): string {
  if (retry <= 0) return src;
  const separator = src.includes("?") ? "&" : "?";
  return `${src}${separator}r=${retry}`;
}

type HeroImgProps = {
  src: string;
  alt: string;
  className: string;
  /** 재시도 대기·전체 실패 동안 깔아 둘 은은한 어두운 카드 표면을 보여 줄지 */
  surface?: boolean;
  ariaHidden?: boolean;
  draggable?: boolean;
};

/**
 * 히어로 이미지 — 로드 실패 시 400ms → 1200ms 간격으로 최대 2번 재시도(?r=1, ?r=2)한다.
 * 실패한 동안에는 깨진 이미지 아이콘·alt 글자가 보이지 않게 숨기고(레이아웃·크기는 그대로),
 * surface 카드면 어두운 카드 표면을 대신 보여 준다. 모든 재시도가 실패하면 이미지를 내린다.
 */
function HeroImg({
  src,
  alt,
  className,
  surface = false,
  ariaHidden,
  draggable,
}: HeroImgProps) {
  const [attempt, setAttempt] = useState(0);
  const [broken, setBroken] = useState(false);
  const [failed, setFailed] = useState(false);
  const retryTimerRef = useRef<number | null>(null);
  const aliveRef = useRef(true);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    };
  }, []);

  // 재마운트 없이 src만 바뀌는 경우에도 재시도 상태를 초기화한다
  useEffect(() => {
    setAttempt(0);
    setBroken(false);
    setFailed(false);
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, [src]);

  const handleError = () => {
    setBroken(true);
    if (attempt >= HERO_IMG_MAX_RETRIES) {
      setFailed(true);
      return;
    }
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
    }
    const delay = HERO_IMG_RETRY_DELAYS_MS[attempt] ?? 1200;
    retryTimerRef.current = window.setTimeout(() => {
      retryTimerRef.current = null;
      if (!aliveRef.current) return;
      setAttempt((value) => value + 1);
    }, delay);
  };

  const handleLoad = () => {
    setBroken((value) => (value ? false : value));
  };

  // 하이드레이션 전에 이미 실패했거나 iOS Safari 가 배경 탭에서 디코딩을 비워 버린
  // 이미지(complete && naturalWidth === 0)를 마운트 직후·src 변경 시마다 잡는다.
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
      handleError();
    }
    const onReset = () => setBroken(true);
    img.addEventListener(IMG_RESET_EVENT, onReset);
    return () => img.removeEventListener(IMG_RESET_EVENT, onReset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, attempt]);

  return (
    <>
      {(broken || failed) && surface && (
        <span className="hero-card-fallback" aria-hidden="true" />
      )}
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          className={`${className}${broken ? " is-broken" : ""}`}
          src={heroImgSrc(src, attempt)}
          alt={broken ? "" : alt}
          aria-hidden={ariaHidden || broken ? true : undefined}
          draggable={draggable}
          decoding="async"
          onError={handleError}
          onLoad={handleLoad}
        />
      )}
    </>
  );
}

type Props = {
  watched: Set<string>;
  pendingIds: Set<string>;
  toggleWatched: (movieId: string) => void;
  ratings: RatingMap;
  ratingPendingIds: Set<string>;
  setRating: (movieId: string, rating: number) => void;
  isLoggedIn: boolean;
  /** 영화제 상세로 이동하기 직전에 홈 스크롤 위치를 저장한다 */
  onOpen: () => void;
};

/**
 * 메인 상단 랜덤 히어로 배너 (로그인·로그아웃 동일 레이아웃).
 * - 배경: 지금 정중앙(slot 2) 포스터를 옅게 블러한 저투명도 레이어로만 깔아 무드를 살린다(얼굴 확대 방지).
 *   대기열이 전진하면 이전 중앙 포스터에서 새 중앙 포스터로 부드럽게 크로스페이드된다.
 * - 좌측: 금색 트로피를 텍스트 블록 왼쪽에 가로 배치 + "{회차}회 {영화제} {연도}" · 제목 · 금색 수상 내역
 *         그 아래 통일된 알약 버튼 줄(별점 배지 + ○/✔ 본 영화)
 * - 우측: 첨부 시안 스타일의 5장 3D 커버플로우 —
 *   [0·1] 지나간 포스터(왼쪽으로 갈수록 작고 어둡고 크게 기울어짐)
 *   [2]   지금 열려 있는 메인 포스터(정중앙·정면·가장 큼 — 뒷배경·제목·트로피·버튼과 같은 작품)
 *   [3·4] 다가올 예정 포스터(오른쪽으로 갈수록 작고 어둡고 크게 기울어짐)
 *   좌우 4장을 누르면 그 작품이 정중앙으로 오면서 뒷배경·제목이 함께 바뀌고 3분 타이머도
 *   다시 시작한다. 중앙 카드는 클릭 시 `/festival/[id]` 이동.
 * - 후보 풀(가로 300px 이상 포스터 전체)을 중복 없이 섞은 큐에서 항상 5장 윈도우를 보여 주고,
 *   3분마다 큐가 한 칸 앞으로 전진한다(1→0, 2→1, 3→2, 4→3, 새 랜덤 영화가 4번으로 합류).
 * - 새로고침 시 직전 중앙 작품을 피해 무작위 시작, SSR 첫 렌더는 빈 플레이스홀더(고정 높이) → 하이드레이션 불일치 없음
 */
export default function HeroBanner({
  watched,
  pendingIds,
  toggleWatched,
  ratings,
  ratingPendingIds,
  setRating,
  isLoggedIn,
  onOpen,
}: Props) {
  const { lang } = useLang();
  const t = useT();
  const { core } = useEnData();
  const pool = useMemo(buildHeroPool, []);
  /** 현재 5장 창 — queue[0..1]=지나간, queue[2]=현재, queue[3..4]=예정 */
  const [queue, setQueue] = useState<HeroEntry[]>([]);
  /** 크로스페이드 중인 이전 중앙 포스터(뒷배경) */
  const [previous, setPrevious] = useState<HeroEntry | null>(null);
  /** 전진하며 창 밖으로 밀려난 포스터들 — 같은 자리에서 잠깐 사라지는 페이드용 */
  const [leaving, setLeaving] = useState<{ entry: HeroEntry; slot: number }[]>(
    []
  );
  /** 좌우 포스터 클릭으로 수동 전환하면 3분 타이머를 새로 시작한다 */
  const [rotationNonce, setRotationNonce] = useState(0);
  const orderRef = useRef<HeroOrder | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  /**
   * 큐의 현재 위치를 steps칸 이동(양수=앞으로, 음수=뒤로) —
   * 창이 모자라면 보이는 5장·경계와 겹치지 않는 새 셔플을 이어 붙이거나 앞에 붙인다.
   */
  const advance = useCallback(
    (steps: number) => {
      const state = orderRef.current;
      if (!state || steps === 0) return;

      let order = state.order;
      let pos = state.pos;
      let target = pos + steps;

      // 과거로 이동해 창 앞쪽이 모자라면(인덱스 0 미만) 앞에 새 셔플을 붙인다
      let prependGuard = 0;
      while (target - HERO_PAST < 0 && prependGuard < 8) {
        prependGuard += 1;
        const near = new Set(
          order
            .slice(0, Math.min(order.length, HERO_STACK_SIZE + 8))
            .map((entry) => entry.movieId)
        );
        const fresh = shuffleEntries(pool).filter(
          (entry) => !near.has(entry.movieId)
        );
        if (fresh.length === 0) break;
        const need = HERO_PAST - target;
        const take = fresh.slice(0, Math.max(need, HERO_STACK_SIZE));
        order = take.concat(order);
        pos += take.length;
        target += take.length;
      }
      if (target - HERO_PAST < 0) return;

      // 끝에 가까워져 창 뒤쪽이 모자라면(남은 장수 부족) 겹치지 않는 새 셔플을 이어 붙인다
      let appendGuard = 0;
      while (target + HERO_FUTURE >= order.length && appendGuard < 16) {
        appendGuard += 1;
        const visible = new Set(
          windowAt(order, pos).map((entry) => entry.movieId)
        );
        const tail = new Set(
          order
            .slice(Math.max(0, order.length - HERO_STACK_SIZE))
            .map((entry) => entry.movieId)
        );
        const fresh = shuffleEntries(pool).filter(
          (entry) => !visible.has(entry.movieId) && !tail.has(entry.movieId)
        );
        if (fresh.length === 0) break;
        order = order.concat(fresh);
      }
      if (target + HERO_FUTURE >= order.length) return;

      const oldWindow = windowAt(order, pos);
      const newWindow = windowAt(order, target);
      if (newWindow.length !== HERO_STACK_SIZE) return;

      // 오래 열어 둔 탭에서 순서 배열이 끝없이 커지지 않도록 지나간 앞부분을 정리한다
      if (target > 240) {
        order = order.slice(target - HERO_PAST);
        target = HERO_PAST;
      }
      orderRef.current = { order, pos: target };

      const prevCurrent = oldWindow[HERO_CENTER_SLOT];
      const nextCurrent = newWindow[HERO_CENTER_SLOT];
      setQueue(newWindow);

      if (
        prevCurrent &&
        nextCurrent &&
        prevCurrent.movieId !== nextCurrent.movieId
      ) {
        setPrevious(prevCurrent);
        const nextIds = new Set(newWindow.map((entry) => entry.movieId));
        setLeaving(
          oldWindow
            .map((entry, slot) => ({ entry, slot }))
            .filter(({ entry }) => !nextIds.has(entry.movieId))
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

      if (nextCurrent) {
        try {
          sessionStorage.setItem(HERO_LAST_KEY, nextCurrent.movieId);
        } catch {
          // sessionStorage 를 못 쓰는 환경이면 그냥 진행한다.
        }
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
    // 직전 중앙 작품이 다시 중앙(인덱스 2)에 오면 창(0..4) 밖의 다른 작품과 자리를 바꾼다
    if (
      last &&
      order.length > HERO_STACK_SIZE &&
      order[HERO_START_POS]?.movieId === last
    ) {
      const j =
        HERO_STACK_SIZE +
        Math.floor(Math.random() * Math.min(order.length - HERO_STACK_SIZE, 8));
      [order[HERO_START_POS], order[j]] = [order[j], order[HERO_START_POS]];
    }

    // 앞선 2편(0·1)을 지나간 포스터 자리에 채우고 인덱스 2에서 시작한다
    orderRef.current = { order, pos: HERO_START_POS };
    setQueue(windowAt(order, HERO_START_POS));
  }, [pool]);

  // 3분마다 큐를 한 칸 앞으로 전진 (1→0, 2→1, 3→2, 4→3, 새 랜덤 영화가 4번으로 합류)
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

  /** 좌우(지나간·예정) 포스터 클릭 — 그 포스터가 정중앙으로 오고 3분 타이머가 다시 시작된다 */
  const jumpTo = useCallback(
    (slot: number) => {
      const steps = slot - HERO_CENTER_SLOT;
      if (steps === 0) return;
      advance(steps);
      setRotationNonce((nonce) => nonce + 1);
    },
    [advance]
  );

  const current = queue[HERO_CENTER_SLOT] ?? null;
  const isWatched = current ? watched.has(current.movieId) : false;
  const watchBusy = current ? pendingIds.has(current.movieId) : false;
  const rating = current ? ratings[current.movieId] : undefined;
  const ratingBusy = current ? ratingPendingIds.has(current.movieId) : false;
  const currentFestLabel = current
    ? localizeFestivalText(current.festivalLabel, lang)
    : "";
  const currentTitle = current
    ? localizeMovieTitle(current.movieId, current.title, lang, core)
    : "";
  const currentAwards =
    current && current.awardsText === "수상작"
      ? t("수상작")
      : current
        ? localizeAwardsText(current.awardsRaw, lang, core)
        : "";

  return (
    <section className="hero" aria-label={t("오늘의 수상작")}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-backdrop-stage">
          {previous && (
            <HeroImg
              key={`prev-bg-${previous.movieId}`}
              className="hero-backdrop is-out"
              src={previous.posterSrc}
              alt=""
              ariaHidden
            />
          )}
          {current && (
            <HeroImg
              key={`cur-bg-${current.movieId}`}
              className="hero-backdrop is-in"
              src={current.posterSrc}
              alt=""
              ariaHidden
            />
          )}
        </div>
        <span className="hero-shade" />
      </div>

      <div className={`hero-inner${current ? " has-content" : ""}`}>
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
                  decoding="async"
                />
              </Link>

              <div className="hero-col">
                <Link
                  key={`info-${current.movieId}`}
                  href={movieHref(current.movieId)}
                  className="hero-info"
                  onClick={onOpen}
                  aria-label={t("{label}, {title} — {awards}. 영화 상세 보기", {
                    label: currentFestLabel,
                    title: currentTitle,
                    awards: currentAwards,
                  })}
                >
                  <span className="hero-fest">{currentFestLabel}</span>
                  <span className="hero-title">{currentTitle}</span>
                  <span className="hero-awards">{currentAwards}</span>
                </Link>

                <div className="hero-actions">
                  <RatingControl
                    movieId={current.movieId}
                    movieTitle={currentTitle}
                    rating={rating}
                    onRate={setRating}
                    variant="inline"
                    isLoggedIn={isLoggedIn}
                    busy={ratingBusy}
                  />
                  <button
                    type="button"
                    className={`state-btn hero-watch-btn${
                      isWatched ? " watched" : ""
                    }`}
                    aria-pressed={isWatched}
                    aria-label={
                      isWatched
                        ? t("{title} 본 영화 체크 해제", { title: currentTitle })
                        : t("{title} 본 영화 체크", { title: currentTitle })
                    }
                    disabled={watchBusy}
                    aria-busy={watchBusy}
                    onClick={() => toggleWatched(current.movieId)}
                  >
                    {isWatched ? (
                      <CheckCircleIcon className="state-btn-icon" />
                    ) : (
                      <CircleIcon className="state-btn-icon state-btn-icon-off" />
                    )}
                    <span>{isWatched ? t("본 영화") : t("안 본 영화")}</span>
                  </button>
                </div>
              </div>
            </div>

            <div
              className="hero-stack"
              aria-label={t("지나간 수상작과 다음에 보여 줄 수상작 미리보기")}
            >
              {queue.map((entry, slot) => {
                const isCenter = slot === HERO_CENTER_SLOT;
                const distance = slot - HERO_CENTER_SLOT;
                const entryTitle = localizeMovieTitle(entry.movieId, entry.title, lang, core);
                return (
                  <Link
                    key={entry.movieId}
                    href={
                      isCenter
                        ? movieHref(entry.movieId)
                        : `/festival/${entry.festivalId}`
                    }
                    className="hero-stack-card"
                    data-slot={slot}
                    draggable={false}
                    onClick={(event) => {
                      if (isCenter) {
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
                      isCenter
                        ? undefined
                        : t("{title} — 누르면 이 작품으로 바로 전환", {
                            title: entryTitle,
                          })
                    }
                    aria-label={
                      isCenter
                        ? t("{title} 포스터 — 영화 상세 보기", {
                            title: entryTitle,
                          })
                        : distance < 0
                        ? t(
                            "지나간 포스터 {n}번째: {title} ({label}) — 누르면 이 작품으로 전환",
                            {
                              n: -distance,
                              title: entryTitle,
                              label: localizeFestivalText(
                                entry.festivalLabel,
                                lang
                              ),
                            }
                          )
                        : t(
                            "곧 열릴 포스터 {n}번째: {title} ({label}) — 누르면 이 작품으로 전환",
                            {
                              n: distance,
                              title: entryTitle,
                              label: localizeFestivalText(
                                entry.festivalLabel,
                                lang
                              ),
                            }
                          )
                    }
                  >
                    <HeroImg
                      className="hero-card-img"
                      src={entry.posterSrc}
                      alt={isCenter ? t("{title} 포스터", { title: entryTitle }) : ""}
                      ariaHidden={!isCenter}
                      draggable={false}
                      surface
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
                  <HeroImg
                    className="hero-card-img"
                    src={entry.posterSrc}
                    alt=""
                    ariaHidden
                    surface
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
              {Array.from({ length: HERO_STACK_SIZE }, (_, slot) => (
                <span
                  key={`skel-${slot}`}
                  className="hero-skel hero-skel-poster"
                  data-slot={slot}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
