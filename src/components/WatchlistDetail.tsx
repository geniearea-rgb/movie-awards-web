"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Movie } from "@/data/festivals";
import { getTrailerId } from "@/data/trailers";
import { useLang, useT } from "@/lib/i18n";
import { localizeAwardsText, localizeMovieTitle, useEnData } from "@/lib/i18n-data";
import { parseMeta } from "@/lib/meta";
import { movieHref } from "@/lib/movies";
import type { RatingMap } from "@/lib/ratings";
import type { ReviewMap } from "@/lib/reviews";
import { useRatings } from "@/lib/use-ratings";
import { useReviews } from "@/lib/use-reviews";
import { useWatched } from "@/lib/use-watched";
import { useWatchlist } from "@/lib/use-watchlist";
import { CheckCircleIcon, CircleIcon, GoldTrophyIcon } from "./icons";
import DirectorNames from "./DirectorNames";
import FloatingBackButton from "./FloatingBackButton";
import LanguageToggle from "./LanguageToggle";
import Poster, { type PosterFestival } from "./Poster";
import RatingControl from "./RatingControl";
import ReviewControl from "./ReviewControl";
import ScrollToTopButton from "./ScrollToTopButton";
import SignOutButton from "./SignOutButton";
import { TrailerButton, TrailerHoverArea } from "./TrailerPlayer";
import TopNav from "./TopNav";
import WatchlistButton from "./WatchlistButton";

export type WatchlistItem = { movie: Movie; festival: PosterFestival };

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

type Props = {
  /** 찜한 영화 (영화제 카드 순서, 같은 영화는 1장으로 묶음) */
  items: WatchlistItem[];
  /** 로그인 사용자가 찜한 영화 ID */
  initialWatchlist: string[];
  /** 로그인 사용자가 체크한 전체 영화 ID */
  initialWatched: string[];
  /** 로그인 사용자의 개인 별점 (movie_id -> 1~5) */
  initialRatings: RatingMap;
  /** 로그인 사용자의 개인 한줄평 (movie_id -> comment) */
  initialReviews: ReviewMap;
  /** watchlist 테이블이 아직 없을 때(404) 안내 문구 표시 */
  missingTable: boolean;
  /** 관리자(geniearea@gmail.com) 로그인일 때만 true — 상단바에 `관리` 링크를 보여 준다 */
  isAdmin?: boolean;
  /** 로그인 여부 — 비로그인은 빈 상태 미리보기만 보여 주고 쓰기는 /login 으로 보낸다 */
  isLoggedIn?: boolean;
};

/**
 * /watchlist — 「보고싶은 영화」 페이지.
 * /festival/[id] · /award/[series] · /director/[slug] 와 같은 서브페이지 포스터 그리드 스타일:
 * - 상단 필터 알약(전체 · ✓ 본 영화 · ○ 안 본 영화) + 우측 `총 N편`
 * - 5열 포스터 그리드(≥1280px): 제목 알약 + ▶ 예고편 · 하단 ★ 별점 · 연필 · 본 영화/안 본 영화 토글 ·
 *   포스터 아래 감독명/연도/수상명 + 우측 끝 찜하기(BookmarkClockIcon, 노란 #ffbe0b 채움)
 * - 찜하기 버튼을 누르면 목록에서 바로 빠지고, 실패하면 되돌아오며 안내 토스트가 뜬다.
 * - 비로그인 접근은 서버(page.tsx)에서 /login 으로 보낸다.
 */
export default function WatchlistDetail({
  items,
  initialWatchlist,
  initialWatched,
  initialRatings,
  initialReviews,
  missingTable,
  isAdmin = false,
  isLoggedIn = true,
}: Props) {
  const t = useT();
  const { lang } = useLang();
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

  const [filter, setFilter] = useState<Filter>("all");

  // 찜 해제한 영화는 목록에서 즉시 빠진다 (저장 실패 시 훅이 되돌린다).
  const activeItems = useMemo(
    () => items.filter(({ movie }) => watchlist.has(movie.id)),
    [items, watchlist]
  );

  const filteredItems = useMemo(
    () =>
      activeItems.filter(({ movie }) => {
        const w = watched.has(movie.id);
        if (filter === "watched") return w;
        if (filter === "unwatched") return !w;
        return true;
      }),
    [activeItems, filter, watched]
  );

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
            <LanguageToggle />
            {isLoggedIn ? (
              <SignOutButton />
            ) : (
              <Link href="/login" className="login-cta">
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="wrap detail-wrap watchlist-wrap">
        <h1 className="sr-only">{t("보고싶은 영화")}</h1>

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
            {t("총 {n}편", { n: filteredItems.length })}
          </span>
        </div>

        {missingTable ? (
          <div className="empty-msg">
            {t("찜하기 저장소가 아직 준비되지 않았어요.")}
            <br />
            {t("Supabase SQL Editor에서")}{" "}
            <code>supabase/add-watchlist.sql</code>{" "}
            {t("을 실행한 뒤 다시 열어 주세요.")}
          </div>
        ) : items.length === 0 ? (
          <div className="empty-msg">
            {t("아직 보고싶은 영화가 없어요.")}
            <br />
            {t("영화 카드 아래 책갈피 아이콘을 눌러 나중에 볼 영화를 모아 보세요.")}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="empty-msg">
            {filter === "watched"
              ? t("보고싶은 영화 중 아직 본 영화로 체크한 작품이 없어요.")
              : t("보고싶은 영화를 모두 봤어요!")}
          </div>
        ) : (
          <div className="movie-grid">
            {filteredItems.map(({ movie: m, festival }) => {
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
