"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import {
  getAllMovieIds,
  getFestivalYears,
  getFestivalsSorted,
  TROPHY_IMAGES,
  type Festival,
  type Movie,
} from "@/data/festivals";
import {
  FESTIVAL_SERIES,
  countSeriesWatched,
  type FestivalSeries,
} from "@/lib/festival-series";
import {
  localizeFestivalCardTitle,
  localizeFestivalText,
  seriesShort,
  useLang,
  useT,
} from "@/lib/i18n";
import type { RatingMap } from "@/lib/ratings";
import { useRatings } from "@/lib/use-ratings";
import { useWatched } from "@/lib/use-watched";
import HeroBanner from "./HeroBanner";
import {
  ChevronDownIcon,
  GoldTrophyIcon,
  SearchIcon,
} from "./icons";
import LanguageToggle from "./LanguageToggle";
import Poster from "./Poster";
import ScrollToTopButton from "./ScrollToTopButton";
import SearchModal from "./SearchModal";
import SignOutButton from "./SignOutButton";
import TopNav from "./TopNav";
import UserProgressWidget from "./UserProgressWidget";

type Props = {
  initialWatched: string[];
  initialRatings: RatingMap;
  isLoggedIn: boolean;
  /** 관리자(geniearea@gmail.com) 로그인일 때만 true — 상단바에 `관리` 링크를 보여 준다 */
  isAdmin?: boolean;
  displayName: string;
  avatarUrl: string | null;
  authError?: string | null;
  /** 로그인 직후 방금 누른 영화가 저장된 경우 그 제목 */
  savedTitle?: string | null;
  saveFailed?: boolean;
  /**
   * 홈(연도별 뷰) 랜덤 셔플 시드 — `page.tsx` 서버가 요청마다 새로 만들어 넘긴다.
   * SSR HTML 과 클라이언트 하이드레이션이 같은 순서·같은 대표 포스터를 그리도록
   * `Math.random()` 대신 이 시드 기반 PRNG 만 사용한다.
   */
  shuffleSeed: number;
};

/** 영화제 상세로 떠날 때 저장하는 홈 스크롤·연도 필터 상태 */
const HOME_STATE_KEY = "ma_home_state_v1";
/** "전체" 보기에서 처음 보여 주는 연도 수와 더 보기 단위 */
const YEARS_PAGE_SIZE = 5;

type HomeSavedState = {
  scrollY: number;
  yearFilter: string;
  /** "전체" 보기에서 펼쳐 둔 연도 수 (더 보기 누적) */
  visibleYears?: number;
  /** 예전 보기 모드 실험(영화제별·감독별) 시절 저장값 — 남아 있어도 무시하고 연도별로 연다 */
  mode?: string;
  ts: number;
};

function readHomeState(): HomeSavedState | null {
  try {
    const raw = sessionStorage.getItem(HOME_STATE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as HomeSavedState;
    if (!saved || typeof saved.scrollY !== "number") return null;
    if (Date.now() - (saved.ts || 0) > 30 * 60 * 1000) return null;
    return saved;
  } catch {
    return null;
  }
}

/**
 * 시드 기반 PRNG(mulberry32) — 0 이상 1 미만.
 * 서버 렌더와 클라이언트 하이드레이션이 완전히 같은 값을 내도록 `Math.random()` 을 쓰지 않는다.
 */
function createSeededRng(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates 셔플(원본은 건드리지 않음) */
function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * 영화제 카드 대표 포스터로 쓸 영화를 고른다.
 * - 포스터 경로(`poster`)가 실제로 있는 영화만 후보로 삼는다 → 첫 영화가 포스터 없이
 *   타이포그래피 플레이스홀더(예: 52회 서울독립영화제의 `공고`)라도 회차에 실제 포스터가 있는
 *   다른 영화가 있으면 그중에서 뽑아 진짜 포스터가 보이게 한다.
 * - 회차의 모든 영화에 포스터가 없으면 그 회차 영화 전체에서 뽑는다.
 */
function pickRepresentativeMovie(
  festival: Festival,
  rng: () => number
): Movie | undefined {
  if (festival.movies.length === 0) return undefined;
  const withPoster = festival.movies.filter(
    (m) => (m.poster || "").trim().length > 0
  );
  const pool = withPoster.length > 0 ? withPoster : festival.movies;
  return pool[Math.floor(rng() * pool.length)];
}

/**
 * 헤더 바로 아래 30개 영화제를 한 줄로 나열한 트로피 스트립.
 * - 데스크톱: 15개 온전히 + 16번째가 절반 걸치는 15.5개 peek 가로 스크롤(드래그·휠 지원),
 *   스크롤 방향 왼쪽 끝에 34px 페이드를 건다. 오른쪽 끝 페이드는 6px만 두어
 *   마지막 걸치는 칩(절반 노출)이 페이드에 가려지지 않고 또렷이 보이게 한다(2026-12-23).
 * - 모바일(≤820px): 터치 가로 스크롤(약 5.5개 peek).
 * - 로그인 전: 영화제별 등록 수상작 수(총 N편) / 로그인 후: 본 영화(연두색) / 전체 영화 수
 * - 누르면 `/award/{slug}` (영화제별 연도 페이지)로 이동한다.
 */
function SeriesStrip({
  seriesList,
  watched,
  isLoggedIn,
  onOpen,
}: {
  /** 30개 영화제 시리즈 — 요청 시드로 섞은 순서(시드가 같으면 SSR·하이드레이션 동일) */
  seriesList: FestivalSeries[];
  watched: Set<string>;
  isLoggedIn: boolean;
  /** 시리즈 페이지로 떠나기 직전에 홈 스크롤 위치를 저장한다 */
  onOpen: () => void;
}) {
  const { lang } = useLang();
  const t = useT();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startScroll: number;
    moved: boolean;
  }>({ active: false, pointerId: null, startX: 0, startScroll: 0, moved: false });
  const suppressClickRef = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [fade, setFade] = useState({ left: 0, right: 0 });

  // 좌우 끝 페이드: 스크롤할 여지가 있는 쪽에만 은은하게 건다
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const updateFade = () => {
      const max = el.scrollWidth - el.clientWidth;
      const left = max > 2 && el.scrollLeft > 3 ? 34 : 0;
      // 오른쪽 끝 페이드는 6px만 — 2026-12-23: 56px 페이드가 마지막 걸치는 칩(절반 노출)을
      // 통째로 투명하게 덮어 안 보이게 하던 문제를 고치고, 절반 노출 칩이 또렷이 보이게 한다
      const right = max > 2 && el.scrollLeft < max - 3 ? 6 : 0;
      setFade((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    };
    updateFade();
    el.addEventListener("scroll", updateFade, { passive: true });
    window.addEventListener("resize", updateFade);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateFade) : null;
    ro?.observe(el);
    return () => {
      el.removeEventListener("scroll", updateFade);
      window.removeEventListener("resize", updateFade);
      ro?.disconnect();
    };
  }, []);

  // 데스크톱 마우스 휠(세로 휠)을 가로 스크롤로 전환 — 더 갈 곳이 있을 때만 가로로 움직인다
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 2) return;
      // 트랙패드 가로 스와이프는 브라우저 기본 동작에 맡긴다
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 32 : 1);
      const max = el.scrollWidth - el.clientWidth;
      const next = Math.min(max, Math.max(0, el.scrollLeft + delta));
      // 이미 그 방향 끝이면 페이지 스크롤을 막지 않는다
      if (Math.abs(next - el.scrollLeft) < 1) return;
      event.preventDefault();
      el.scrollLeft = next;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const endDrag = () => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    drag.pointerId = null;
    setDragging(false);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    suppressClickRef.current = false;
    // 주의: 포인터 캡처는 드래그가 확정(5px 이상 이동)된 뒤에만 잡는다.
    // pointerdown에서 미리 잡으면 캡처 대상이 트랙이 되어 일반 클릭의 <a> 이동이 막힌다.
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = trackRef.current;
    if (!drag.active || !el || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    // 5px 이상 움직였을 때만 드래그로 간주해 실수로 링크가 열리는 것을 막는다
    if (!drag.moved) {
      if (Math.abs(dx) < 5) return;
      drag.moved = true;
      setDragging(true);
      try {
        el.setPointerCapture(event.pointerId);
      } catch {
        // 일부 브라우저는 캡처를 거부할 수 있다 — 그 경우에도 스크롤은 계속 동작한다
      }
    }
    event.preventDefault();
    el.scrollLeft = drag.startScroll - dx;
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== event.pointerId) return;
    if (drag.moved) {
      suppressClickRef.current = true;
      // 드래그 직후의 click 이벤트 한 번만 무시하고 플래그를 되돌린다
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
    try {
      trackRef.current?.releasePointerCapture(event.pointerId);
    } catch {
      // ignore
    }
    endDrag();
  };

  const maskImage =
    fade.left === 0 && fade.right === 0
      ? undefined
      : fade.left > 0 && fade.right > 0
      ? `linear-gradient(to right, transparent 0px, #000 ${fade.left}px, #000 calc(100% - ${fade.right}px), transparent 100%)`
      : fade.left > 0
      ? `linear-gradient(to right, transparent 0px, #000 ${fade.left}px)`
      : `linear-gradient(to right, #000 calc(100% - ${fade.right}px), transparent 100%)`;

  return (
    <nav className="series-strip" aria-label={t("영화제별 수상작 보기")}>
      <div
        ref={trackRef}
        className={`series-strip-track${dragging ? " is-dragging" : ""}`}
        style={{ maskImage, WebkitMaskImage: maskImage }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClickRef.current = false;
          }
        }}
      >
        {seriesList.map((series) => {
          const done = isLoggedIn ? countSeriesWatched(series, watched) : 0;
          return (
            <Link
              key={series.slug}
              href={`/award/${series.slug}`}
              className="series-chip"
              onClick={onOpen}
              draggable={false}
              aria-label={
                isLoggedIn
                  ? t("{name}, {total}편 중 {done}편 봄", {
                      name: series.name,
                      total: series.total,
                      done,
                    })
                  : t("{name}, 수상작 총 {total}편", {
                      name: series.name,
                      total: series.total,
                    })
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="series-chip-trophy"
                src={series.trophyImage.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <span className="series-chip-name">
                {seriesShort(series.slug, series.shortLabel, lang)}
              </span>
              {isLoggedIn ? (
                <span className="series-chip-count">
                  <span
                    className={`series-done${done > 0 ? " has-watched" : ""}`}
                  >
                    {done}
                  </span>
                  {" / "}
                  {series.total}
                </span>
              ) : (
                <span className="series-chip-count">
                  {t("총 {n}편", { n: series.total })}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function DonutGauge({ done, total }: { done: number; total: number }) {
  const size = 52;
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0;
  const dash = circumference * ratio;

  return (
    <div className="gauge" aria-hidden="true">
      <span className="gauge-plate" />
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        {/* 배경 원은 .gauge-plate 하나로 통일 — svg 에는 초록 진행 호만 그린다(이중 알파 방지) */}
        {ratio > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--green)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference - dash}`}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )}
      </svg>
      <span className="gauge-label">
        <span className="gauge-done">{done}</span>/{total}
      </span>
    </div>
  );
}

/**
 * 카드 제목에서 가장 긴 단어(공백 기준)의 글자 수 — CSS 가 이 값(--title-chars)으로
 * 한 줄 폭을 넘는 단어만 글자를 줄여(keep-all) 단어 중간이 쪼개지지 않게 한다.
 */
function longestWordLength(text: string): number {
  let max = 1;
  for (const token of text.split(/\s+/)) {
    const len = Array.from(token).length;
    if (len > max) max = len;
  }
  return max;
}

function FestivalCard({
  festival,
  representative,
  done,
  total,
  isLoggedIn,
  onOpen,
  eager = false,
}: {
  festival: Festival;
  /** 카드 배경 대표 포스터 — 회차 영화 중 포스터가 있는 영화에서 시드로 뽑은 1편 */
  representative: Movie | undefined;
  done: number;
  total: number;
  isLoggedIn: boolean;
  /** 상세로 이동하기 직전에 홈 스크롤 위치를 저장한다 */
  onOpen: () => void;
  /** 첫 화면(접힌 부분)에 보이는 카드의 대표 포스터는 바로 불러온다 */
  eager?: boolean;
}) {
  const { lang } = useLang();
  const t = useT();
  const trophy = TROPHY_IMAGES[festival.trophy];
  const allDone = total > 0 && done === total;
  const festivalTitle = localizeFestivalText(festival.shortTitle, lang);
  // 카드 안 좁은 폭에는 짧은 영문명(아래)을 쓰지만, 큰 화면·aria 에는 공식명을 쓴다
  const cardTitle = localizeFestivalCardTitle(festival.shortTitle, lang);
  const titleStyle = {
    "--title-chars": longestWordLength(cardTitle),
  } as CSSProperties;

  if (!isLoggedIn) {
    return (
      <Link
        href={`/festival/${festival.id}`}
        className="festival-card card-out"
        aria-label={t("{title} {date}, 수상작 총 {total}편", {
          title: festivalTitle,
          date: festival.date,
          total,
        })}
        onClick={onOpen}
      >
        <div className="festival-card-bg" aria-hidden="true">
          {representative && (
            <Poster movie={representative} festival={festival} variant="background" eager={eager} />
          )}
        </div>
        <span className="festival-card-shade" aria-hidden="true" />
        <div className="festival-card-top">
          <h3 className="festival-card-title" style={titleStyle}>
            {cardTitle}
          </h3>
          <p className="festival-card-date">{festival.date}</p>
        </div>
        <span className="total-pill">{t("총 {n}", { n: total })}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="festival-trophy"
          src={trophy.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
      </Link>
    );
  }

  return (
    <Link
      href={`/festival/${festival.id}`}
      className={`festival-card card-in${allDone ? " all-done" : ""}`}
      aria-label={t("{title} {date}, {total}편 중 {done}편 봄", {
        title: festivalTitle,
        date: festival.date,
        total,
        done,
      })}
      onClick={onOpen}
    >
      <div className="festival-card-bg" aria-hidden="true">
        {representative && (
          <Poster movie={representative} festival={festival} variant="background" eager={eager} />
        )}
      </div>
      <span className="festival-card-shade" aria-hidden="true" />
      <div className="festival-card-top">
        <h3 className="festival-card-title" style={titleStyle}>
          {cardTitle}
        </h3>
        <p className="festival-card-date">{festival.date}</p>
      </div>
      <DonutGauge done={done} total={total} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="festival-trophy"
        src={trophy.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
    </Link>
  );
}

export default function HomeBoard({
  initialWatched,
  initialRatings,
  isLoggedIn,
  isAdmin = false,
  displayName,
  avatarUrl,
  authError,
  savedTitle,
  saveFailed = false,
  shuffleSeed,
}: Props) {
  const t = useT();
  const sortedFestivals = useMemo(() => getFestivalsSorted(), []);
  const years = useMemo(() => getFestivalYears(), []);
  const allMovieIds = useMemo(() => getAllMovieIds(), []);

  // 연도 섹션 순서(years: 2026 → 2025 → …)는 그대로 두고, 각 연도 안의 영화제 카드 순서와
  // 카드 배경 대표 포스터만 요청 시드(shuffleSeed)로 랜덤하게 정한다.
  // 시드가 같으면 항상 같은 결과라 SSR HTML 과 클라이언트 하이드레이션이 일치하고,
  // 한 번 연 화면 안에서는 연도 필터·더 보기를 눌러도 카드가 바뀌지 않는다.
  const { festivalsByYear, representativeByFestival } = useMemo(() => {
    const rng = createSeededRng(shuffleSeed);
    const byYear = new Map<number, Festival[]>();
    for (const year of years) {
      byYear.set(
        year,
        shuffleWithRng(
          sortedFestivals.filter((f) => f.year === year),
          rng
        )
      );
    }
    const representatives = new Map<string, Movie>();
    for (const festival of sortedFestivals) {
      const picked = pickRepresentativeMovie(festival, rng);
      if (picked) representatives.set(festival.id, picked);
    }
    return {
      festivalsByYear: byYear,
      representativeByFestival: representatives,
    };
  }, [sortedFestivals, years, shuffleSeed]);

  // 트로피 바(30개 영화제 칩) 일렬 순서도 요청 시드로 랜덤하게 섞는다.
  // 연도별 카드 셔플과 독립된 시드를 써서 연도 필터·더 보기를 눌러도 순서가 그대로고,
  // 시드가 같으면 항상 같은 순서라 SSR HTML 과 클라이언트 하이드레이션이 일치한다.
  const shuffledSeries = useMemo(() => {
    const rng = createSeededRng((shuffleSeed ^ 0x9e3779b9) >>> 0);
    return shuffleWithRng(FESTIVAL_SERIES, rng);
  }, [shuffleSeed]);

  const { watched, pendingIds, toggleWatched, toast } = useWatched(
    initialWatched,
    isLoggedIn
  );
  const {
    ratings,
    pendingIds: ratingPendingIds,
    setRating,
    toast: ratingToast,
  } = useRatings(initialRatings, isLoggedIn);
  const activeToast = toast ?? ratingToast;
  const [yearFilter, setYearFilter] = useState<string>("all");
  /** "전체" 보기에서 현재 펼쳐 보여 주는 연도 수 (더 보기 +5년 단위) */
  const [visibleCount, setVisibleCount] = useState<number>(YEARS_PAGE_SIZE);
  const [searchOpen, setSearchOpen] = useState(false);
  // 상세 페이지에서 돌아왔을 때 복원할 스크롤 위치 (null이면 복원 중 아님)
  const [pendingRestore, setPendingRestore] = useState<number | null>(null);

  const overallTotal = allMovieIds.length;
  const overallDone = useMemo(
    () => allMovieIds.reduce((count, id) => count + (watched.has(id) ? 1 : 0), 0),
    [allMovieIds, watched]
  );

  const activeYear = years.includes(Number(yearFilter)) ? yearFilter : "all";
  const shownYears =
    activeYear === "all"
      ? years.slice(0, Math.min(Math.max(visibleCount, YEARS_PAGE_SIZE), years.length))
      : years.filter((y) => String(y) === activeYear);
  const remainingYears = activeYear === "all" ? years.length - shownYears.length : 0;
  const nextBatch = Math.min(YEARS_PAGE_SIZE, remainingYears);

  // 로그인 직후 저장 안내 배너를 한 번 보여 준 뒤 주소창의 ?checked=… ?save=… 를 지운다.
  useEffect(() => {
    if (!savedTitle && !saveFailed) return;
    const url = new URL(window.location.href);
    if (!url.searchParams.has("checked") && !url.searchParams.has("save")) return;
    url.searchParams.delete("checked");
    url.searchParams.delete("save");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, [savedTitle, saveFailed]);

  // 영화제 카드를 누르기 직전, 현재 스크롤 위치·연도 필터·펼친 연도 수를 sessionStorage에 남긴다.
  // (뒤로가기로 홈에 돌아왔을 때 정확히 그 위치·연도·더보기 상태로 되돌리기 위함)
  const saveHomePosition = () => {
    try {
      const payload: HomeSavedState = {
        scrollY: window.scrollY,
        yearFilter: activeYear,
        visibleYears: activeYear === "all" ? shownYears.length : visibleCount,
        ts: Date.now(),
      };
      sessionStorage.setItem(HOME_STATE_KEY, JSON.stringify(payload));
    } catch {
      // sessionStorage를 못 쓰는 환경(프라이빗 모드 등)이면 그냥 이동만 한다.
    }
  };

  const applySavedState = (saved: HomeSavedState) => {
    // 예전 보기 모드 저장값(mode:"festival"·"director" 등)은 통째로 무시하고 연도별 기본으로 연다.
    const legacyModeIgnored = saved.mode !== undefined && saved.mode !== "year";
    if (
      !legacyModeIgnored &&
      saved.yearFilter &&
      saved.yearFilter !== "all" &&
      years.includes(Number(saved.yearFilter))
    ) {
      setYearFilter(saved.yearFilter);
    }
    if (
      !legacyModeIgnored &&
      typeof saved.visibleYears === "number" &&
      Number.isFinite(saved.visibleYears) &&
      saved.visibleYears > YEARS_PAGE_SIZE
    ) {
      setVisibleCount(Math.min(Math.ceil(saved.visibleYears), years.length));
    }
    setPendingRestore(saved.scrollY);
  };

  // 홈이 새로 마운트될 때(상세에서 뒤로가기 등) 저장된 상태가 있으면 연도 필터·더보기 수를 먼저 되돌리고,
  // 스크롤 복원은 다음 이펙트에서 레이아웃이 잡힌 뒤에 수행한다.
  useEffect(() => {
    const saved = readHomeState();
    if (!saved) return;
    applySavedState(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [years]);

  // bfcache(브라우저 뒤로가기 캐시)·popstate(클라이언트 라우터 뒤로가기)로 돌아온 경우에도 같은 복원을 시도한다.
  useEffect(() => {
    const restoreFromSaved = () => {
      const saved = readHomeState();
      if (!saved) return;
      applySavedState(saved);
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) restoreFromSaved();
    };
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", restoreFromSaved);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", restoreFromSaved);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [years]);

  // 레이아웃(필터 적용·카드 렌더)이 완료되어 문서 높이가 충분해질 때까지 rAF로 기다렸다가 스크롤을 복원한다.
  useEffect(() => {
    if (pendingRestore === null) return;
    const target = pendingRestore;
    let cancelled = false;
    let rafA = 0;
    let rafB = 0;
    let tries = 0;

    const finish = () => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      window.scrollTo(0, Math.min(target, maxScroll));
      try {
        sessionStorage.removeItem(HOME_STATE_KEY);
      } catch {
        // ignore
      }
      setPendingRestore(null);
    };

    const attempt = () => {
      if (cancelled) return;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (maxScroll >= target - 2 || tries >= 90) {
        finish();
        return;
      }
      tries += 1;
      rafB = requestAnimationFrame(attempt);
    };

    rafA = requestAnimationFrame(() => {
      rafB = requestAnimationFrame(attempt);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafA);
      cancelAnimationFrame(rafB);
    };
  }, [pendingRestore, activeYear, visibleCount]);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand" aria-label={t("AWARDSEEN 홈으로")}>
            <GoldTrophyIcon className="brand-icon" />
            <span className="brand-name">AWARDSEEN</span>
          </Link>

          <TopNav isLoggedIn={isLoggedIn} isAdmin={isAdmin} />

          <div className="topbar-actions">
            {!isLoggedIn && (
              <Link
                href="/login"
                className="login-hint"
                aria-label={t("나만의 영화기록, 나만의 평가")}
              >
                <span>{t("나만의 영화기록, 나만의 평가")}</span>
              </Link>
            )}

            {isLoggedIn && (
              <UserProgressWidget
                displayName={displayName}
                avatarUrl={avatarUrl}
                done={overallDone}
                total={overallTotal}
              />
            )}

            <LanguageToggle />

            {isLoggedIn ? (
              <SignOutButton />
            ) : (
              <Link href="/login" className="login-cta">
                Login
              </Link>
            )}

            <button
              type="button"
              className="icon-btn"
              aria-label={t("영화 검색")}
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon className="icon-btn-glyph" />
            </button>
          </div>
        </div>
      </header>

      <main className="home-main">
        {(authError || savedTitle || saveFailed) && (
          <div className="wrap home-banners">
            {authError && (
              <div className="banner error" role="alert">
                {t(authError)}
              </div>
            )}

            {savedTitle && (
              <div className="banner success" role="status">
                <span>
                  {t("방금 누른 ")}
                  <strong>&lsquo;{savedTitle}&rsquo;</strong>
                  {t("를 내 기록에 저장했어요!")}
                </span>
                <Link href="/me">{t("내 기록 보기 →")}</Link>
              </div>
            )}

            {saveFailed && (
              <div className="banner error" role="alert">
                {t(
                  "로그인은 됐지만 방금 누른 영화를 저장하지 못했어요. Supabase SQL Editor에서"
                )}{" "}
                <code>supabase/schema.sql</code>{" "}
                {t(
                  "을 실행했는지 확인한 뒤 영화제 화면에서 다시 체크해 주세요."
                )}
              </div>
            )}
          </div>
        )}

        <HeroBanner
          watched={watched}
          pendingIds={pendingIds}
          toggleWatched={toggleWatched}
          ratings={ratings}
          ratingPendingIds={ratingPendingIds}
          setRating={setRating}
          isLoggedIn={isLoggedIn}
          onOpen={saveHomePosition}
        />

        <div className="wrap home-wrap home-wrap-hero">
          <SeriesStrip
            seriesList={shuffledSeries}
            watched={watched}
            isLoggedIn={isLoggedIn}
            onOpen={saveHomePosition}
          />

        {shownYears.map((year, index) => {
          const festivals = festivalsByYear.get(year) ?? [];
          return (
            <section key={year} className="year-section">
              <div className="section-head">
                <div className="section-head-left">
                  <h2 className="section-heading">
                    {t("{year} 수상작", { year })}
                  </h2>
                  {index === 0 && !isLoggedIn && (
                    <span className="section-hint">
                      {t("수상작중 내가 본 영화는 ?")}
                    </span>
                  )}
                </div>
                {index === 0 && (
                  <div className="year-filter">
                    <select
                      className="year-select"
                      aria-label={t("연도 선택")}
                      value={activeYear}
                      onChange={(event) => setYearFilter(event.target.value)}
                    >
                      <option value="all">{t("전체")}</option>
                      {years.map((y) => (
                        <option key={y} value={String(y)}>
                          {y}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="year-select-caret" />
                  </div>
                )}
              </div>

              <div className="festival-grid">
                {festivals.map((festival, cardIndex) => {
                  const done = festival.movies.filter((m) =>
                    watched.has(m.id)
                  ).length;
                  return (
                    <FestivalCard
                      key={festival.id}
                      festival={festival}
                      representative={representativeByFestival.get(festival.id)}
                      done={done}
                      total={festival.movies.length}
                      isLoggedIn={isLoggedIn}
                      onOpen={saveHomePosition}
                      eager={index === 0 && cardIndex < 4}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}

          {remainingYears > 0 && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="load-more-btn"
                onClick={() =>
                  setVisibleCount((count) =>
                    Math.min(years.length, Math.max(count, YEARS_PAGE_SIZE) + YEARS_PAGE_SIZE)
                  )
                }
                aria-label={t("{n}년 더 보기, 남은 {m}년", {
                  n: nextBatch,
                  m: remainingYears,
                })}
              >
                <span className="load-more-label">
                  {t("더 보기 (+{n}년)", { n: nextBatch })}
                </span>
                <span className="load-more-remaining">
                  {t("남은 {n}년", { n: remainingYears })}
                </span>
              </button>
            </div>
          )}
        </div>
      </main>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        watched={watched}
        pendingIds={pendingIds}
        onToggle={toggleWatched}
        ratings={ratings}
        ratingPendingIds={ratingPendingIds}
        onRate={setRating}
        isLoggedIn={isLoggedIn}
        onOpenFestival={saveHomePosition}
      />

      <ScrollToTopButton />

      {activeToast && (
        <div className="toast" role="status">
          {activeToast}
        </div>
      )}

      {isLoggedIn && displayName && (
        <span className="sr-only">
          {t("{name} 님으로 로그인됨", { name: displayName })}
        </span>
      )}
    </>
  );
}
