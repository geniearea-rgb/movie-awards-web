"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  getAllMovieIds,
  getFestivalYears,
  getFestivalsSorted,
  TROPHY_IMAGES,
  type Festival,
} from "@/data/festivals";
import { DIRECTORS, type DirectorEntry } from "@/lib/directors";
import { FESTIVAL_SERIES, countSeriesWatched } from "@/lib/festival-series";
import {
  HOME_MODE_PAGE_SIZE,
  HOME_VIEW_MODE_TABS,
  createSeededRandom,
  isHomeViewMode,
  shuffleWithRandom,
  shuffleWithSeed,
  type HomeViewMode,
} from "@/lib/home-view";
import type { RatingMap } from "@/lib/ratings";
import { useRatings } from "@/lib/use-ratings";
import { useWatched } from "@/lib/use-watched";
import HeroBanner from "./HeroBanner";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  GoldTrophyIcon,
  SearchIcon,
} from "./icons";
import Poster from "./Poster";
import ScrollToTopButton from "./ScrollToTopButton";
import SearchModal from "./SearchModal";
import SignOutButton from "./SignOutButton";
import TopNav from "./TopNav";
import UserProgressWidget from "./UserProgressWidget";

type Props = {
  /** 서버가 홈 진입/새로고침마다 랜덤으로 고른 하단 보드 보기 모드 */
  initialMode: HomeViewMode;
  /** 서버가 홈 요청마다 뽑은 섹션 셔플 시드 — 영화제별·감독별 섹션 순서를 결정론적으로 섞는다 */
  shuffleSeed: number;
  initialWatched: string[];
  initialRatings: RatingMap;
  isLoggedIn: boolean;
  displayName: string;
  avatarUrl: string | null;
  authError?: string | null;
  /** 로그인 직후 방금 누른 영화가 저장된 경우 그 제목 */
  savedTitle?: string | null;
  saveFailed?: boolean;
};

/** 영화제 상세로 떠날 때 저장하는 홈 스크롤·보기 모드·필터 상태 */
const HOME_STATE_KEY = "ma_home_state_v1";

/** 감독별 모드 기본 섹션 순서 — 수상작이 많은 감독 우선, 같으면 가나다순 (섹션 안은 최신 개봉 연도순) */
const DIRECTOR_GROUPS = [...DIRECTORS].sort((a, b) => {
  if (b.total !== a.total) return b.total - a.total;
  return a.name.localeCompare(b.name, "ko");
});
/**
 * 감독별 랜덤 셔플 풀 2개.
 * - 1풀: 수상작 2편 이상 감독 (293명) — 홈 첫 화면(10명)과 앞쪽은 항상 이 풀에서 나온다.
 * - 2풀: 수상작 1편뿐인 감독 (1,073명) — 2편 이상 감독을 다 펼친 뒤에 이어서 나온다.
 * 전체를 한 풀에서 섞으면 첫 화면 대부분이 포스터 1장짜리 섹션이 되어 볼륨이 가벼워지므로,
 * 풀을 나눠 각각 랜덤 셔플한 뒤 2편 이상 풀을 앞에 붙인다.
 */
const DIRECTOR_MULTI_AWARD_GROUPS = DIRECTOR_GROUPS.filter((d) => d.total >= 2);
const DIRECTOR_SINGLE_AWARD_GROUPS = DIRECTOR_GROUPS.filter((d) => d.total < 2);
const DIRECTOR_BY_SLUG = new Map(DIRECTORS.map((d) => [d.slug, d] as const));
/** 연도별 섹션에서 쓰는 연도 → 영화제 회차 목록 (연도 내림차순, 같은 해 최신 수상일순 · 서울독립은 끝) */
const FESTIVALS_BY_YEAR = new Map<number, Festival[]>();
for (const festival of getFestivalsSorted()) {
  const list = FESTIVALS_BY_YEAR.get(festival.year);
  if (list) list.push(festival);
  else FESTIVALS_BY_YEAR.set(festival.year, [festival]);
}

type HomeSavedState = {
  scrollY: number;
  /** 보기 모드 (2026-12-22 추가 — 이전 저장값에는 없어서 없으면 연도별로 본다) */
  mode?: HomeViewMode;
  /** 모드별 필터 값 (연도별=연도, 영화제별=시리즈 slug, 감독별=감독 slug) */
  filter?: string;
  /** "전체" 보기에서 펼쳐 둔 섹션 수 (더 보기 누적) */
  visibleSections?: number;
  /** 섹션 셔플 시드 (2026-12-22 추가 — 뒤로가기 시 직전 영화제별·감독별 순서 그대로 복원) */
  shuffleSeed?: number;
  /** 이전 버전 호환: 연도 필터·펼쳐 둔 연도 수 */
  yearFilter?: string;
  visibleYears?: number;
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
 * 헤더 바로 아래 17개 영화제를 한 줄로 나열한 트로피 스트립.
 * - 데스크톱: 14개(도쿄까지) 온전히 + 15번째(전주국제)가 걸치는 14.5개 peek 가로 스크롤(드래그·휠 지원),
 *   스크롤 방향 끝에만 은은한 페이드 마스크를 건다.
 * - 모바일(≤820px): 터치 가로 스크롤(약 5.5개 peek).
 * - 로그인 전: 영화제별 등록 수상작 수(총 N편) / 로그인 후: 본 영화(연두색) / 전체 영화 수
 * - 누르면 `/award/{slug}` (영화제별 연도 페이지)로 이동한다.
 */
function SeriesStrip({
  watched,
  isLoggedIn,
  onOpen,
}: {
  watched: Set<string>;
  isLoggedIn: boolean;
  /** 시리즈 페이지로 떠나기 직전에 홈 스크롤 위치를 저장한다 */
  onOpen: () => void;
}) {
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
      const right = max > 2 && el.scrollLeft < max - 3 ? 56 : 0;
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
      : `linear-gradient(to right, transparent 0px, #000 ${fade.left}px, #000 calc(100% - ${fade.right}px), transparent 100%)`;

  return (
    <nav className="series-strip" aria-label="영화제별 수상작 보기">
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
        {FESTIVAL_SERIES.map((series) => {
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
                  ? `${series.name}, ${series.total}편 중 ${done}편 봄`
                  : `${series.name}, 수상작 총 ${series.total}편`
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="series-chip-trophy"
                src={series.trophyImage.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                draggable={false}
              />
              <span className="series-chip-name">{series.shortLabel}</span>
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
                <span className="series-chip-count">총 {series.total}편</span>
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
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--gauge-track)"
          strokeWidth={stroke}
        />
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

function FestivalCard({
  festival,
  done,
  total,
  isLoggedIn,
  onOpen,
  eager = false,
}: {
  festival: Festival;
  done: number;
  total: number;
  isLoggedIn: boolean;
  /** 상세로 이동하기 직전에 홈 스크롤 위치를 저장한다 */
  onOpen: () => void;
  /** 첫 화면(접힌 부분)에 보이는 카드의 대표 포스터는 바로 불러온다 */
  eager?: boolean;
}) {
  const trophy = TROPHY_IMAGES[festival.trophy];
  const allDone = total > 0 && done === total;
  const representative = festival.movies[0];

  if (!isLoggedIn) {
    return (
      <Link
        href={`/festival/${festival.id}`}
        className="festival-card card-out"
        aria-label={`${festival.shortTitle} ${festival.date}, 수상작 총 ${total}편`}
        onClick={onOpen}
      >
        <div className="festival-card-bg" aria-hidden="true">
          {representative && (
            <Poster movie={representative} festival={festival} variant="background" eager={eager} />
          )}
        </div>
        <span className="festival-card-shade" aria-hidden="true" />
        <div className="festival-card-top">
          <h3 className="festival-card-title">{festival.shortTitle}</h3>
          <p className="festival-card-date">{festival.date}</p>
        </div>
        <span className="total-pill">총 {total}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="festival-trophy"
          src={trophy.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
      </Link>
    );
  }

  return (
    <Link
      href={`/festival/${festival.id}`}
      className={`festival-card card-in${allDone ? " all-done" : ""}`}
      aria-label={`${festival.shortTitle} ${festival.date}, ${total}편 중 ${done}편 봄`}
      onClick={onOpen}
    >
      <div className="festival-card-bg" aria-hidden="true">
        {representative && (
          <Poster movie={representative} festival={festival} variant="background" eager={eager} />
        )}
      </div>
      <span className="festival-card-shade" aria-hidden="true" />
      <div className="festival-card-top">
        <h3 className="festival-card-title">{festival.shortTitle}</h3>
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
      />
    </Link>
  );
}

/** 감독별 모드 카드 하단 메타용 — "74회 베를린 국제영화제" → "74회 베를린" 처럼 짧게 줄인다 */
function shortFestivalLabel(shortTitle: string): string {
  const matched = shortTitle.match(/^(\d+회)\s*(.*)$/);
  if (!matched) return shortTitle;
  const num = matched[1];
  const name = matched[2]
    .replace(/\s*국제영화제$/, "")
    .replace(/\s*판타스틱영화제$/, "")
    .replace(/\s*영화제$/, "")
    .replace(/\s*시상식$/, "")
    .replace(/\s*예술대상$/, "")
    .replace(/\s*영화상$/, "")
    .replace(/\s*국제$/, "");
  return name ? `${num} ${name}` : num;
}

/**
 * 감독별 모드의 영화 포스터 카드 — 포스터를 꽉 채우고 하단에 제목·연도·대표 영화제를 얹는다.
 * 누르면 그 영화가 수상한 대표 회차(`/festival/[id]`)로 이동한다.
 */
function DirectorMovieCard({
  entry,
  onOpen,
  eager = false,
}: {
  entry: DirectorEntry;
  /** 상세로 이동하기 직전에 홈 상태를 저장한다 */
  onOpen: () => void;
  /** 첫 화면에 보이는 카드의 포스터는 바로 불러온다 */
  eager?: boolean;
}) {
  const movie = entry.movie;
  const primary = entry.primary;
  return (
    <Link
      href={`/festival/${primary.id}`}
      className="director-poster-card"
      aria-label={`${movie.title}${entry.year ? ` (${entry.year})` : ""}, ${primary.shortTitle} 수상작`}
      onClick={onOpen}
    >
      <div className="director-poster-bg">
        <Poster movie={movie} festival={primary} eager={eager} />
      </div>
      <span className="director-poster-shade" aria-hidden="true" />
      <div className="director-poster-info">
        <h3 className="director-poster-title">{movie.title}</h3>
        <p className="director-poster-meta" title={primary.shortTitle}>
          {entry.year ? `${entry.year} · ` : ""}
          {shortFestivalLabel(primary.shortTitle)}
        </p>
      </div>
    </Link>
  );
}

export default function HomeBoard({
  initialMode,
  shuffleSeed: initialShuffleSeed,
  initialWatched,
  initialRatings,
  isLoggedIn,
  displayName,
  avatarUrl,
  authError,
  savedTitle,
  saveFailed = false,
}: Props) {
  const years = useMemo(() => getFestivalYears(), []);
  const allMovieIds = useMemo(() => getAllMovieIds(), []);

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
  /** 하단 보드 보기 모드 — 서버가 홈 진입/새로고침마다 랜덤으로 골라 내려 준다 */
  const [mode, setMode] = useState<HomeViewMode>(initialMode);
  /** 섹션 셔플 시드 — 서버가 내려 준 값으로 시작하고, 뒤로가기 복원 때 sessionStorage 값으로 되돌린다 */
  const [shuffleSeed, setShuffleSeed] = useState<number>(initialShuffleSeed);

  // 영화제별 — 17개 시리즈의 위아래 순서를 시드로 셔플 (섹션 안 회차는 series.editions 최신 연도순 그대로)
  const festivalOrder = useMemo(
    () => shuffleWithSeed(FESTIVAL_SERIES, shuffleSeed),
    [shuffleSeed]
  );
  // 감독별 — 수상작 2편 이상 감독 풀 → 1편 감독 풀 순서로, 두 풀을 각각 같은 시드 난수열로 셔플
  // (섹션 안 영화 카드는 director.entries 최신 개봉 연도순 그대로)
  const directorOrder = useMemo(() => {
    const random = createSeededRandom((shuffleSeed ^ 0x9e3779b9) >>> 0);
    const multi = shuffleWithRandom(DIRECTOR_MULTI_AWARD_GROUPS, random);
    const single = shuffleWithRandom(DIRECTOR_SINGLE_AWARD_GROUPS, random);
    return [...multi, ...single];
  }, [shuffleSeed]);
  /** 현재 모드의 필터 값 (연도별=연도, 영화제별=시리즈 slug, 감독별=감독 slug, "all"=전체) */
  const [filter, setFilter] = useState<string>("all");
  /** "전체" 보기에서 현재 펼쳐 보여 주는 섹션 수 (모드별 더 보기 단위) */
  const [visibleCount, setVisibleCount] = useState<number>(
    () => HOME_MODE_PAGE_SIZE[initialMode]
  );
  const [searchOpen, setSearchOpen] = useState(false);
  // 상세 페이지에서 돌아왔을 때 복원할 스크롤 위치 (null이면 복원 중 아님)
  const [pendingRestore, setPendingRestore] = useState<number | null>(null);

  const overallTotal = allMovieIds.length;
  const overallDone = useMemo(
    () => allMovieIds.reduce((count, id) => count + (watched.has(id) ? 1 : 0), 0),
    [allMovieIds, watched]
  );

  const activeYear =
    mode === "year" && years.includes(Number(filter)) ? filter : "all";
  const activeSeriesSlug =
    mode === "festival" && FESTIVAL_SERIES.some((s) => s.slug === filter)
      ? filter
      : "all";
  const activeDirectorSlug =
    mode === "director" && DIRECTOR_BY_SLUG.has(filter) ? filter : "all";

  // 연도별 — 최신 연도부터, 섹션 안은 그 해 영화제 회차(최신 수상일순)
  const yearsPage = HOME_MODE_PAGE_SIZE.year;
  const shownYears =
    activeYear === "all"
      ? years.slice(0, Math.min(Math.max(visibleCount, yearsPage), years.length))
      : years.filter((y) => String(y) === activeYear);
  const remainingYears = activeYear === "all" ? years.length - shownYears.length : 0;
  const nextBatch = Math.min(yearsPage, remainingYears);

  // 영화제별 — 17개 시리즈를 시드로 섞은 순서(festivalOrder), 섹션 안은 최신 연도순(series.editions)
  const seriesPage = HOME_MODE_PAGE_SIZE.festival;
  const visibleSeries =
    activeSeriesSlug === "all"
      ? festivalOrder.slice(
          0,
          Math.min(Math.max(visibleCount, seriesPage), festivalOrder.length)
        )
      : festivalOrder.filter((s) => s.slug === activeSeriesSlug);
  const remainingSeries =
    activeSeriesSlug === "all" ? festivalOrder.length - visibleSeries.length : 0;
  const nextSeriesBatch = Math.min(seriesPage, remainingSeries);

  // 감독별 — 2편 이상 감독 → 1편 감독 순서 안에서 시드 셔플한 directorOrder,
  // 섹션 안은 최신 개봉 연도순(director.entries)
  const directorPage = HOME_MODE_PAGE_SIZE.director;
  const visibleDirectors =
    activeDirectorSlug === "all"
      ? directorOrder.slice(
          0,
          Math.min(Math.max(visibleCount, directorPage), directorOrder.length)
        )
      : directorOrder.filter((d) => d.slug === activeDirectorSlug);
  const remainingDirectors =
    activeDirectorSlug === "all"
      ? directorOrder.length - visibleDirectors.length
      : 0;
  const nextDirectorBatch = Math.min(directorPage, remainingDirectors);

  const activeFilterValue =
    mode === "year"
      ? activeYear
      : mode === "festival"
        ? activeSeriesSlug
        : activeDirectorSlug;
  const shownSectionCount =
    mode === "year"
      ? shownYears.length
      : mode === "festival"
        ? visibleSeries.length
        : visibleDirectors.length;

  /** 섹션 헤더의 보기 모드 탭 — 누르면 즉시 그 모드로 바꾸고 필터·펼침 수를 그 모드 기본값으로 되돌린다 */
  const switchMode = (next: HomeViewMode) => {
    if (next === mode) return;
    setMode(next);
    setFilter("all");
    setVisibleCount(HOME_MODE_PAGE_SIZE[next]);
  };

  // 로그인 직후 저장 안내 배너를 한 번 보여 준 뒤 주소창의 ?checked=… ?save=… 를 지운다.
  useEffect(() => {
    if (!savedTitle && !saveFailed) return;
    const url = new URL(window.location.href);
    if (!url.searchParams.has("checked") && !url.searchParams.has("save")) return;
    url.searchParams.delete("checked");
    url.searchParams.delete("save");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, [savedTitle, saveFailed]);

  // 영화제 카드·제목 링크를 누르기 직전, 현재 스크롤 위치·보기 모드·필터·펼친 섹션 수를 sessionStorage에 남긴다.
  // (뒤로가기로 홈에 돌아왔을 때 정확히 그 위치·모드·필터·더보기 상태로 되돌리기 위함)
  const saveHomePosition = () => {
    try {
      const payload: HomeSavedState = {
        scrollY: window.scrollY,
        mode,
        filter: activeFilterValue,
        visibleSections:
          activeFilterValue === "all" ? shownSectionCount : visibleCount,
        shuffleSeed,
        ts: Date.now(),
      };
      sessionStorage.setItem(HOME_STATE_KEY, JSON.stringify(payload));
    } catch {
      // sessionStorage를 못 쓰는 환경(프라이빗 모드 등)이면 그냥 이동만 한다.
    }
  };

  const applySavedState = (saved: HomeSavedState) => {
    const savedMode: HomeViewMode = isHomeViewMode(saved.mode) ? saved.mode : "year";
    const rawFilter =
      saved.mode === undefined
        ? (saved.yearFilter ?? "all")
        : (saved.filter ?? "all");
    let nextFilter = "all";
    if (savedMode === "year") {
      if (rawFilter !== "all" && years.includes(Number(rawFilter))) {
        nextFilter = rawFilter;
      }
    } else if (savedMode === "festival") {
      if (FESTIVAL_SERIES.some((s) => s.slug === rawFilter)) nextFilter = rawFilter;
    } else if (DIRECTOR_BY_SLUG.has(rawFilter)) {
      nextFilter = rawFilter;
    }
    const pageSize = HOME_MODE_PAGE_SIZE[savedMode];
    const totalSections =
      savedMode === "year"
        ? years.length
        : savedMode === "festival"
          ? FESTIVAL_SERIES.length
          : DIRECTOR_GROUPS.length;
    const rawVisible =
      saved.mode === undefined ? saved.visibleYears : saved.visibleSections;
    const nextVisible =
      typeof rawVisible === "number" &&
      Number.isFinite(rawVisible) &&
      rawVisible > pageSize
        ? Math.min(Math.ceil(rawVisible), totalSections)
        : pageSize;
    if (
      typeof saved.shuffleSeed === "number" &&
      Number.isFinite(saved.shuffleSeed)
    ) {
      setShuffleSeed(saved.shuffleSeed >>> 0);
    }
    setMode(savedMode);
    setFilter(nextFilter);
    setVisibleCount(nextVisible);
    setPendingRestore(saved.scrollY);
  };

  // 홈이 새로 마운트될 때(상세에서 뒤로가기 등) 저장된 상태가 있으면 모드·필터·더보기 수를 먼저 되돌리고,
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
  }, [pendingRestore, mode, activeFilterValue, visibleCount, shuffleSeed]);

  // 감독별 드롭다운 옵션 — 찾기 쉽도록 가나다순(DIRECTORS 원래 순서)으로 나열한다.
  const directorOptions = useMemo(
    () =>
      DIRECTORS.map((director) => (
        <option key={director.slug} value={director.slug}>
          {director.name}
        </option>
      )),
    []
  );

  // 섹션 헤더 오른쪽: 보기 모드 탭(연도별 · 영화제별 · 감독별) + 모드별 필터 드롭다운
  const sectionControls = (
    <div className="section-controls">
      <div className="mode-tabs" role="group" aria-label="수상작 보기 방식">
        {HOME_VIEW_MODE_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`mode-tab${mode === tab.key ? " active" : ""}`}
            aria-pressed={mode === tab.key}
            onClick={() => switchMode(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="year-filter">
        <select
          className="year-select"
          aria-label={
            mode === "year"
              ? "연도 선택"
              : mode === "festival"
                ? "영화제 선택"
                : "감독 선택"
          }
          value={activeFilterValue}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">전체</option>
          {mode === "year" &&
            years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          {mode === "festival" &&
            FESTIVAL_SERIES.map((series) => (
              <option key={series.slug} value={series.slug}>
                {series.name}
              </option>
            ))}
          {mode === "director" && directorOptions}
        </select>
        <ChevronDownIcon className="year-select-caret" />
      </div>
    </div>
  );

  const renderSectionHead = (index: number, title: ReactNode) => (
    <div className="section-head">
      <div className="section-head-left">
        <h2 className="section-heading">{title}</h2>
        {index === 0 && !isLoggedIn && (
          <span className="section-hint">수상작중 내가 본 영화는 ?</span>
        )}
      </div>
      {index === 0 && sectionControls}
    </div>
  );

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand" aria-label="AWARDSEEN 홈으로">
            <GoldTrophyIcon className="brand-icon" />
            <span className="brand-name">AWARDSEEN</span>
          </Link>

          <TopNav isLoggedIn={isLoggedIn} />

          <div className="topbar-actions">
            {!isLoggedIn && (
              <Link
                href="/login"
                className="login-hint"
                aria-label="로그인하고 본 영화를 저장하세요"
              >
                <CheckCircleIcon className="login-hint-icon" />
                <span>로그인하고 본 영화를 저장하세요</span>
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
              aria-label="영화 검색"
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
                {authError}
              </div>
            )}

            {savedTitle && (
              <div className="banner success" role="status">
                <span>
                  방금 누른 <strong>&lsquo;{savedTitle}&rsquo;</strong>를 내
                  기록에 저장했어요!
                </span>
                <Link href="/me">내 기록 보기 →</Link>
              </div>
            )}

            {saveFailed && (
              <div className="banner error" role="alert">
                로그인은 됐지만 방금 누른 영화를 저장하지 못했어요. Supabase
                SQL Editor에서 <code>supabase/schema.sql</code>을 실행했는지
                확인한 뒤 영화제 화면에서 다시 체크해 주세요.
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
            watched={watched}
            isLoggedIn={isLoggedIn}
            onOpen={saveHomePosition}
          />

          {mode === "year" &&
            shownYears.map((year, index) => {
              const festivals = FESTIVALS_BY_YEAR.get(year) ?? [];
              return (
                <section
                  key={`year-${year}`}
                  className="year-section"
                  data-view-mode="year"
                >
                  {renderSectionHead(index, `${year} 수상작`)}

                  <div className="festival-grid">
                    {festivals.map((festival, cardIndex) => {
                      const done = festival.movies.filter((m) =>
                        watched.has(m.id)
                      ).length;
                      return (
                        <FestivalCard
                          key={festival.id}
                          festival={festival}
                          done={done}
                          total={festival.movies.length}
                          isLoggedIn={isLoggedIn}
                          onOpen={saveHomePosition}
                          eager={index === 0 && cardIndex < 12}
                        />
                      );
                    })}
                  </div>
                </section>
              );
            })}

          {mode === "festival" &&
            visibleSeries.map((series, index) => (
              <section
                key={`festival-${series.slug}`}
                className="year-section"
                data-view-mode="festival"
                data-series={series.slug}
              >
                {renderSectionHead(
                  index,
                  <Link
                    href={`/award/${series.slug}`}
                    className="section-heading-link"
                    onClick={saveHomePosition}
                    aria-label={`${series.name} 영화제 페이지로 이동`}
                  >
                    {series.name}
                  </Link>
                )}

                <div className="festival-grid">
                  {series.editions.map((festival, cardIndex) => {
                    const done = festival.movies.filter((m) =>
                      watched.has(m.id)
                    ).length;
                    return (
                      <FestivalCard
                        key={festival.id}
                        festival={festival}
                        done={done}
                        total={festival.movies.length}
                        isLoggedIn={isLoggedIn}
                        onOpen={saveHomePosition}
                        eager={index === 0 && cardIndex < 12}
                      />
                    );
                  })}
                </div>
              </section>
            ))}

          {mode === "director" &&
            visibleDirectors.map((director, index) => (
              <section
                key={`director-${director.slug}`}
                className="year-section"
                data-view-mode="director"
                data-director={director.slug}
              >
                {renderSectionHead(
                  index,
                  <Link
                    href={`/director/${encodeURIComponent(director.slug)}`}
                    className="section-heading-link"
                    onClick={saveHomePosition}
                    aria-label={`${director.name} 감독 페이지로 이동`}
                  >
                    {director.name} 감독
                  </Link>
                )}

                <div className="festival-grid director-grid">
                  {director.entries.map((entry, cardIndex) => (
                    <DirectorMovieCard
                      key={entry.movie.id}
                      entry={entry}
                      onOpen={saveHomePosition}
                      eager={index === 0 && cardIndex < 12}
                    />
                  ))}
                </div>
              </section>
            ))}

          {mode === "year" && remainingYears > 0 && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="load-more-btn"
                onClick={() =>
                  setVisibleCount((count) =>
                    Math.min(
                      years.length,
                      Math.max(count, yearsPage) + yearsPage
                    )
                  )
                }
                aria-label={`${nextBatch}년 더 보기, 남은 ${remainingYears}년`}
              >
                <span className="load-more-label">
                  더 보기 (+{nextBatch}년)
                </span>
                <span className="load-more-remaining">
                  남은 {remainingYears}년
                </span>
              </button>
            </div>
          )}

          {mode === "festival" && remainingSeries > 0 && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="load-more-btn"
                onClick={() =>
                  setVisibleCount((count) =>
                    Math.min(
                      festivalOrder.length,
                      Math.max(count, seriesPage) + seriesPage
                    )
                  )
                }
                aria-label={`${nextSeriesBatch}개 영화제 더 보기, 남은 ${remainingSeries}개 영화제`}
              >
                <span className="load-more-label">
                  더 보기 (+{nextSeriesBatch}개 영화제)
                </span>
                <span className="load-more-remaining">
                  남은 {remainingSeries}개 영화제
                </span>
              </button>
            </div>
          )}

          {mode === "director" && remainingDirectors > 0 && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="load-more-btn"
                onClick={() =>
                  setVisibleCount((count) =>
                    Math.min(
                      directorOrder.length,
                      Math.max(count, directorPage) + directorPage
                    )
                  )
                }
                aria-label={`${nextDirectorBatch}명 더 보기, 남은 ${remainingDirectors}명`}
              >
                <span className="load-more-label">
                  더 보기 (+{nextDirectorBatch}명)
                </span>
                <span className="load-more-remaining">
                  남은 {remainingDirectors.toLocaleString("ko-KR")}명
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
        <span className="sr-only">{displayName} 님으로 로그인됨</span>
      )}
    </>
  );
}
