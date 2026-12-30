"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type MouseEvent } from "react";
import { getTrailerId } from "@/data/trailers";
import type { Festival } from "@/data/festivals";
import { getSeriesByTrophy } from "@/lib/festival-series";
import {
  localizeFestivalText,
  seriesDescription,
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
import { ArrowLeftIcon, CheckCircleIcon, CircleIcon, SearchIcon } from "./icons";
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
  festival: Festival;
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

export default function FestivalDetail({
  festival,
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

  // 이 영화제에서 체크를 바꾼 만큼 헤더의 전체 관람달성률도 함께 움직인다.
  const overallDone = Math.max(
    0,
    Math.min(
      overallTotal,
      initialOverallDone + (watched.size - initialWatched.length)
    )
  );
  const [filter, setFilter] = useState<Filter>("all");
  const [searchOpen, setSearchOpen] = useState(false);
  // 회차 페이지 상단 한 줄 소개 — 같은 트로피(영화제) 시리즈의 소개를 그대로 보여 준다
  const series = getSeriesByTrophy(festival.trophy);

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

  const filteredMovies = useMemo(() => {
    return festival.movies.filter((m) => {
      const w = watched.has(m.id);
      if (filter === "watched") return w;
      if (filter === "unwatched") return !w;
      return true;
    });
  }, [festival.movies, filter, watched]);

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
              {localizeFestivalText(festival.shortTitle, lang)}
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
        {series && (
          <div className="festival-tagline">
            <img
              className="festival-tagline-trophy"
              src={series.trophyImage.src}
              alt=""
              aria-hidden="true"
              decoding="async"
              draggable={false}
            />
            {/* 2026-12-23 윤 확정 레이아웃 "두줄이 되는거지": 왼쪽 트로피 옆 텍스트 컬럼에
                ① 한 줄 소개 ② 흰색 '주요 수상작' 헤딩이 2줄 스택으로 붙는다 */}
            <div className="festival-tagline-copy">
              <p className="festival-tagline-text">
                {seriesDescription(series.slug, series.description, lang)}
              </p>
              <h2 className="festival-featured-heading">
                {t("주요 수상작 : {date}", { date: festival.date })}
              </h2>
            </div>
          </div>
        )}
        {!series && (
          <h2 className="festival-featured-heading">
            {t("주요 수상작 : {date}", { date: festival.date })}
          </h2>
        )}
        <div className="filter-row">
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
          <span className="detail-count">
            {t("총 {n}편", { n: filteredMovies.length })}
          </span>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="empty-msg">
            {filter === "watched"
              ? t("아직 본 영화로 체크한 작품이 없어요.")
              : t("이 영화제 수상작을 모두 봤어요!")}
          </div>
        ) : (
          <div className="movie-grid">
            {filteredMovies.map((m) => {
              const w = watched.has(m.id);
              const busy = pendingIds.has(m.id);
              const { year } = parseMeta(m.meta);
              const trailerId = getTrailerId(m.id);
              const mTitle = localizeMovieTitle(m.id, m.title, lang, core);
              const mAwards = localizeAwardsText(m.awards, lang, core);
              return (
                <article
                  key={m.id}
                  className={`poster-item${w ? " watched" : ""}`}
                >
                  <TrailerHoverArea
                    videoId={trailerId}
                    className={`poster-media${trailerId ? " has-trailer" : ""}`}
                  >
                    <Link
                      href={movieHref(m.id)}
                      className="poster-link"
                      aria-label={t("{title} 상세 보기", { title: mTitle })}
                    >
                      <Poster movie={m} festival={festival} />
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
                      {year && <p className="poster-year">{year}</p>}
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
