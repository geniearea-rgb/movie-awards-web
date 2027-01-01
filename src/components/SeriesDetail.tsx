"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { getTrailerId } from "@/data/trailers";
import {
  getSeriesYearEntries,
  type FestivalSeries,
} from "@/lib/festival-series";
import {
  localizeFestivalText,
  seriesDescription,
  seriesName,
  useLang,
  useT,
} from "@/lib/i18n";
import { parseMeta } from "@/lib/meta";
import {
  localizeAwardsText,
  localizeMovieTitle,
  useEnData,
} from "@/lib/i18n-data";
import { movieHref } from "@/lib/movies";
import type { RatingMap } from "@/lib/ratings";
import type { ReviewMap } from "@/lib/reviews";
import { useRatings } from "@/lib/use-ratings";
import { useReviews } from "@/lib/use-reviews";
import { useWatched } from "@/lib/use-watched";
import { useWatchlist } from "@/lib/use-watchlist";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  CircleIcon,
  SearchIcon,
} from "./icons";
import DirectorNames from "./DirectorNames";
import FloatingBackButton from "./FloatingBackButton";
import LanguageToggle from "./LanguageToggle";
import Poster from "./Poster";
import RatingControl from "./RatingControl";
import ReviewControl from "./ReviewControl";
import ScrollToTopButton from "./ScrollToTopButton";
import { TrailerButton, TrailerHoverArea } from "./TrailerPlayer";
import SearchModal from "./SearchModal";
import SignOutButton from "./SignOutButton";
import TopNav from "./TopNav";
import UserProgressWidget from "./UserProgressWidget";
import WatchlistButton from "./WatchlistButton";

type Props = {
  series: FestivalSeries;
  /** 시리즈 고유 해설 (서버 페이지에서 읽어 props 로 내려온다 · 홈 번들 미포함) */
  note?: { ko: string; en: string } | null;
  /** 로그인 사용자가 체크한 전체 영화 ID (이 영화제 밖 영화 포함 — 헤더 관람달성률 계산·동기화 기준) */
  initialWatched: string[];
  /** 로그인 사용자의 개인 별점 (movie_id -> 1~5) */
  initialRatings: RatingMap;
  /** 로그인 사용자의 개인 한줄평 (movie_id -> comment) */
  initialReviews: ReviewMap;
  /** 로그인 사용자가 찜한(나중에 볼) 영화 ID */
  initialWatchlist: string[];
  /** 로그인 사용자의 전체 고유 영화 중 본 영화 수 (서버 계산) */
  initialOverallDone: number;
  /** 전체 고유 영화 수 */
  overallTotal: number;
  isLoggedIn: boolean;
  /** 관리자(geniearea@gmail.com) 로그인일 때만 true — 상단바에 `관리` 링크를 보여 준다 */
  isAdmin?: boolean;
  displayName: string;
  avatarUrl: string | null;
};

type Filter = "all" | "watched" | "unwatched";

const FILTERS: {
  key: Filter;
  label: string;
  icon: "check" | "circle" | null;
  ariaLabel: string;
}[] = [
  { key: "all", label: "전체", icon: null, ariaLabel: "전체 작품 보기" },
  {
    key: "watched",
    label: "본 영화",
    icon: "check",
    ariaLabel: "본 영화 중 체크한 작품만 보기",
  },
  {
    key: "unwatched",
    label: "안 본 영화",
    icon: "circle",
    ariaLabel: "안 본 영화 중 체크하지 않은 작품만 보기",
  },
];

/**
 * 영화제별 연도 페이지 (`/award/[series]`).
 * 홈의 연도별 섹션과 같은 스타일로, 이 영화제의 회차를 최신 연도부터 나열하고
 * 영화제 상세(FestivalDetail)와 같은 4열 포스터 카드 그리드로 수상작을 보여 준다.
 */
export default function SeriesDetail({
  series,
  note = null,
  initialWatched,
  initialRatings,
  initialReviews,
  initialWatchlist,
  initialOverallDone,
  overallTotal,
  isLoggedIn,
  isAdmin = false,
  displayName,
  avatarUrl,
}: Props) {
  const router = useRouter();
  const { lang } = useLang();
  const t = useT();
  const { core } = useEnData();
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
  const {
    reviews,
    pendingIds: reviewPendingIds,
    setReview,
    toast: reviewToast,
  } = useReviews(initialReviews, isLoggedIn);
  const {
    watchlist,
    pendingIds: watchlistPendingIds,
    toggleWatchlist,
    toast: watchlistToast,
  } = useWatchlist(initialWatchlist, isLoggedIn);
  const activeToast = toast ?? ratingToast ?? reviewToast ?? watchlistToast;

  // 이 페이지에서 체크를 바꾼 만큼 헤더의 전체 관람달성률도 함께 움직인다.
  const overallDone = Math.max(
    0,
    Math.min(
      overallTotal,
      initialOverallDone + (watched.size - initialWatched.length)
    )
  );

  const [filter, setFilter] = useState<Filter>("all");
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [searchOpen, setSearchOpen] = useState(false);

  const years = series.years;
  const activeYear = years.includes(Number(yearFilter)) ? yearFilter : "all";
  const visibleYears =
    activeYear === "all" ? years : years.filter((y) => String(y) === activeYear);
  const oldestYear = years.length > 0 ? years[years.length - 1] : 0;
  const newestYear = years.length > 0 ? years[0] : 0;

  // 필터(전체 / 본 영화 / 안 본 영화)를 적용한 연도별 수상작 섹션
  const yearSections = visibleYears
    .map((year) => {
      const entries = getSeriesYearEntries(series, year).filter(
        ({ movie }) => {
          const w = watched.has(movie.id);
          if (filter === "watched") return w;
          if (filter === "unwatched") return !w;
          return true;
        }
      );
      return { year, entries };
    })
    .filter((section) => section.entries.length > 0);
  const filteredTotal = yearSections.reduce(
    (sum, section) => sum + section.entries.length,
    0
  );
  const emptyMessage =
    filter === "watched"
      ? t("아직 본 영화로 체크한 작품이 없어요.")
      : filter === "unwatched"
        ? activeYear === "all"
          ? t("이 영화제 수상작을 모두 봤어요!")
          : t("이 연도 수상작을 모두 봤어요!")
        : t("이 연도의 수상작이 없어요.");

  // 홈에서 넘어온 경우(저장된 스크롤 상태가 있음) 브라우저 뒤로가기로 돌아가
  // 홈의 이전 스크롤 위치를 다시 복원한다. 그렇지 않으면 기본 링크("/")로 이동한다.
  const handleBack = (event: MouseEvent<HTMLAnchorElement>) => {
    try {
      const hasSavedHome = sessionStorage.getItem("ma_home_state_v1") !== null;
      if (hasSavedHome && window.history.length > 1) {
        event.preventDefault();
        router.back();
      }
    } catch {
      // sessionStorage를 못 쓰면 기본 링크로 이동
    }
  };

  return (
    <>
      <header className="topbar topbar-detail">
        <div className="topbar-inner">
          <div className="detail-brand">
            <Link
              href="/"
              className="back-link back-link-icon"
              aria-label={t("영화제 목록으로")}
              onClick={handleBack}
            >
              <ArrowLeftIcon className="glyph" />
            </Link>
            <h1 className="detail-title">
              {seriesName(series.slug, series.name, lang)}
            </h1>
          </div>

          <TopNav isLoggedIn={isLoggedIn} isAdmin={isAdmin} />

          <div className="topbar-actions">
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

      <main className="wrap detail-wrap">
        <div className="festival-tagline">
          <img
            className="festival-tagline-trophy"
            src={series.trophyImage.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            draggable={false}
          />
          <p className="festival-tagline-text">
            {seriesDescription(series.slug, series.description, lang)}
          </p>
        </div>
        {note && (
          <section className="series-note" aria-label={t("영화제 해설")}>
            <p className="series-note-text">
              {lang === "en" ? note.en : note.ko}
            </p>
          </section>
        )}
        <div className="filter-row series-toolbar director-toolbar">
          <div className="filter-chips" role="group" aria-label={t("영화 필터")}>
            {FILTERS.map(({ key, label, icon, ariaLabel }) => (
              <button
                key={key}
                type="button"
                className={`chip chip-${key}${filter === key ? " active" : ""}`}
                aria-pressed={filter === key}
                aria-label={t(ariaLabel)}
                onClick={() => setFilter(key)}
              >
                {icon === "check" && <CheckCircleIcon className="chip-icon" />}
                {icon === "circle" && <CircleIcon className="chip-icon" />}
                <span>{t(label)}</span>
              </button>
            ))}
          </div>

          <div className="director-toolbar-right">
            <div className="series-toolbar-meta">
              <span className="detail-count">
                {t("총 {n}편", { n: filteredTotal })}
              </span>
              {years.length > 0 && (
                <span className="series-toolbar-sub">
                  {oldestYear === newestYear
                    ? t("{year}년", { year: newestYear })
                    : t("{a}~{b}", { a: oldestYear, b: newestYear })}
                  {" · "}
                  {t("{n}개 회차", { n: series.editions.length })}
                </span>
              )}
            </div>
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
          </div>
        </div>

        {yearSections.length === 0 ? (
          <div className="empty-msg">{emptyMessage}</div>
        ) : (
          yearSections.map(({ year, entries }) => {
          const editions = series.editions.filter((e) => e.year === year);
          const editionLabel = editions
            .map((e) => localizeFestivalText(e.subtitle.split(" · ")[0], lang))
            .join(" · ");

          return (
            <section key={year} className="series-year">
              <div className="section-head">
                <div className="section-head-left">
                  <h2 className="section-heading">
                    {t("{year} 주요 수상작", { year })}
                  </h2>
                  {editionLabel && (
                    <span className="series-edition-sub">{editionLabel}</span>
                  )}
                </div>
                <span className="series-year-count">
                  {t("총 {n}편", { n: entries.length })}
                </span>
              </div>

              <div className="movie-grid">
                {entries.map(({ movie: m, festival: edition }) => {
                  const w = watched.has(m.id);
                  const busy = pendingIds.has(m.id);
                  const { year: releaseYear } = parseMeta(m.meta);
                  const trailerId = getTrailerId(m.id);
                  const mTitle = localizeMovieTitle(m.id, m.title, lang, core);
                  const mAwards = localizeAwardsText(m.awards, lang, core);
                  return (
                    <article
                      key={`${edition.id}-${m.id}`}
                      className={`poster-item${w ? " watched" : ""}`}
                    >
                      <TrailerHoverArea
                        videoId={trailerId}
                        className={`poster-media${
                          trailerId ? " has-trailer" : ""
                        }`}
                      >
                        <Link
                          href={movieHref(m.id)}
                          className="poster-link"
                          aria-label={t("{title} 상세 보기", { title: mTitle })}
                        >
                          <Poster movie={m} festival={edition} />
                        </Link>
                        <div className="poster-pills">
                          <Link
                            href={movieHref(m.id)}
                            className="poster-pill poster-pill-title poster-pill-link"
                          >
                            {mTitle}
                          </Link>
                          {trailerId && (
                            <TrailerButton
                              videoId={trailerId}
                              movieTitle={mTitle}
                              place="poster"
                            />
                          )}
                        </div>
                        <div className="poster-bottom">
                          <div className="poster-ctl-group">
                            <RatingControl
                              movieId={m.id}
                              movieTitle={mTitle}
                              rating={ratings[m.id]}
                              onRate={setRating}
                              isLoggedIn={isLoggedIn}
                              busy={ratingPendingIds.has(m.id)}
                            />
                            <ReviewControl
                              movieId={m.id}
                              movieTitle={mTitle}
                              review={reviews[m.id]}
                              onSave={setReview}
                              isLoggedIn={isLoggedIn}
                              busy={reviewPendingIds.has(m.id)}
                            />
                          </div>
                          <button
                            type="button"
                            className={`state-btn card-state-btn${
                              w ? " watched" : ""
                            }`}
                            aria-pressed={w}
                            aria-label={
                              w
                                ? t("{title} 본 영화 체크 해제", { title: mTitle })
                                : t("{title} 본 영화 체크", { title: mTitle })
                            }
                            disabled={busy}
                            aria-busy={busy}
                            onClick={() => toggleWatched(m.id)}
                          >
                            {w ? (
                              <CheckCircleIcon className="state-btn-icon" />
                            ) : (
                              <CircleIcon className="state-btn-icon state-btn-icon-off" />
                            )}
                            <span>{w ? t("본 영화") : t("안 본 영화")}</span>
                          </button>
                        </div>
                      </TrailerHoverArea>

                      <div className="poster-info">
                        <div className="poster-info-text">
                          <p className="poster-director">
                            <DirectorNames meta={m.meta} />
                          </p>
                          {releaseYear && (
                            <p className="poster-year">{releaseYear}</p>
                          )}
                          {mAwards && (
                            <p className="poster-awards">
                              {mAwards}
                            </p>
                          )}
                        </div>
                        <WatchlistButton
                          movieTitle={mTitle}
                          active={watchlist.has(m.id)}
                          busy={watchlistPendingIds.has(m.id)}
                          onToggle={() => toggleWatchlist(m.id)}
                        />
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
          })
        )}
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
      />

      <ScrollToTopButton />
      <FloatingBackButton />

      {activeToast && (
        <div className="toast" role="status">
          {t(activeToast)}
        </div>
      )}
    </>
  );
}
