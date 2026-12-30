"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { TROPHY_IMAGES } from "@/data/festivals";
import type { CreditPerson, MovieCredits } from "@/lib/credits";
import { localizeFestivalText, useLang, useT } from "@/lib/i18n";
import {
  localizeAwardToken,
  localizeAwardsText,
  localizeDirectorNames,
  localizeMovieTitle,
  localizePersonName,
  useEnData,
} from "@/lib/i18n-data";
import { actorHref, directorHref } from "@/lib/meta";
import { getMovieOrigin } from "@/lib/movie-origin";
import type { MovieEntry } from "@/lib/movies";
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
  CircleIcon,
  GoldTrophyIcon,
  SearchIcon,
} from "./icons";
import DirectorNames from "./DirectorNames";
import FloatingBackButton from "./FloatingBackButton";
import LanguageToggle from "./LanguageToggle";
import Poster from "./Poster";
import RatingControl from "./RatingControl";
import ReviewControl from "./ReviewControl";
import ScrollToTopButton from "./ScrollToTopButton";
import { TrailerButton } from "./TrailerPlayer";
import SearchModal from "./SearchModal";
import SignOutButton from "./SignOutButton";
import TopNav from "./TopNav";
import UserProgressWidget from "./UserProgressWidget";
import WatchlistButton from "./WatchlistButton";

type Props = {
  movie: MovieEntry;
  /** 감독·주연 배우 원형 프로필 (Wikidata / Wikimedia Commons) — 없으면 null */
  credits: MovieCredits | null;
  /** 아주 간단한 한두 문장 줄거리 (서버에서 읽어 prop으로 전달) — 없으면 null */
  synopsis?: string | null;
  /** 출연 수상작이 2편 이상이라 배우 페이지(`/actor/[name]`)로 연결되는 배우 이름 목록 */
  clickableCast?: string[];
  /** 로그인 사용자가 체크한 전체 영화 ID (헤더 관람달성률 계산·동기화 기준) */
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

/** 포스터 경로를 화면용 절대 경로로 ( "/posters/..." 또는 "https://..." 로 시작) */
function posterSrcOf(poster: string): string {
  const raw = (poster || "").trim();
  if (!raw) return "";
  return /^(https?:)?\/\//.test(raw) || raw.startsWith("/") ? raw : `/${raw}`;
}

/** 원형 프로필 아바타 — 사진이 없거나 로드 실패하면 이니셜 아바타로 대체 */
function CreditAvatar({ person }: { person: CreditPerson }) {
  const t = useT();
  const { lang } = useLang();
  const { core } = useEnData();
  const shownName = localizePersonName(person.name, lang, core);
  const initial = Array.from(shownName.trim())[0]?.toUpperCase() ?? "?";
  const [broken, setBroken] = useState(false);
  const photo = !broken ? person.photo : undefined;
  return (
    <span className="movie-cast-avatar">
      {photo ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={photo}
          alt={t("{name} 프로필", { name: shownName })}
          loading="lazy"
          decoding="async"
          onError={() => setBroken(true)}
        />
      ) : (
        <span
          className="movie-cast-initial"
          aria-label={t("{name} 프로필 사진 없음", { name: shownName })}
        >
          {initial}
        </span>
      )}
    </span>
  );
}

/**
 * 영화 상세 페이지 (`/movie/[id]`).
 * - 히어로: 왼쪽 2:3 큰 포스터 + 은은한 다크 배경 블러 / 오른쪽 제목·감독 링크·연도·수상 요약 배지·
 *   인터랙션 바(본 영화 · 별점 · 한줄평 · 찜하기 · 공식 예고편 보기 — 기존 컨트롤 재사용).
 * - 영화 상세: 영화제 회차별 카드(트로피 · 회차 · 날짜 · 수상 부문 알약) → 누르면 `/festival/{festivalId}`.
 * - 같은 감독의 다른 수상작: 포스터 카드 그리드(최대 10편) → 누르면 `/movie/{otherId}`.
 *   감독 이름·원형 아바타 링크(`/director/{slug}`)와 함께 모두 `replace` 로 이동해
 *   히스토리를 쌓지 않는다 → `영화 A → 감독 → 영화 B → …` 로 이어 눌러도
 *   `[` 버튼·브라우저 뒤로가기 한 번에 처음 들어왔던 원점 페이지로 돌아간다.
 * - 비로그인: 화면은 그대로 보여 주고 쓰기(본 영화·별점·한줄평·찜)·예고편은 기존 규칙 그대로.
 *   (본 영화·별점·한줄평·찜은 훅/컨트롤이 /login 으로 보낸다 — GuestNotice 배너 없음)
 */
export default function MovieDetail({
  movie,
  credits,
  synopsis = null,
  clickableCast = [],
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
  const { core, synopses, ensureSynopses } = useEnData();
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
    Math.min(overallTotal, initialOverallDone + (watched.size - initialWatched.length))
  );

  const [searchOpen, setSearchOpen] = useState(false);
  const clickableCastSet = new Set(clickableCast);

  const w = watched.has(movie.id);
  const watchBusy = pendingIds.has(movie.id);
  const review = reviews[movie.id] ?? "";
  const posterSrc = posterSrcOf(movie.poster);
  const sameDirectorCount = movie.sameDirectorMovies.length;
  const directorNames = localizeDirectorNames(
    movie.directors.map((director) => director.name),
    lang,
    core
  ).join(" · ");
  const title = localizeMovieTitle(movie.id, movie.title, lang, core);
  // 영문 모드에서는 영문 줄거리 파일을 지연으로 한 번만 내려받는다(한국어 모드에서는 요청 없음).
  useEffect(() => {
    if (lang === "en") ensureSynopses();
  }, [lang, ensureSynopses]);
  // 영문 모드: 영문 줄거리가 있으면 그걸, 없으면 표시하지 않는다(한국어 줄거리를 섞어 보여주지 않음)
  const shownSynopsis =
    lang === "en" ? (synopses ? synopses[movie.id] ?? null : null) : synopsis;

  // 어디서 들어왔든(홈 히어로·영화제·시상식·감독·검색·내 기록·보고싶은 영화) 영화 상세에 처음
  // 들어오기 직전 페이지(원점)로 한 번에 돌아간다.
  // 같은 감독의 다른 수상작 카드·감독 링크는 replace 로 이동해 히스토리를 쌓지 않으므로,
  // 영화 ↔ 감독을 오가도 히스토리에는 "원점 바로 위의 엔트리 한 칸"만 남는다.
  // 그래서 `[` 도 브라우저 뒤로가기와 똑같이 router.back() 으로 그 한 칸을 되돌린다.
  // (router.replace(origin) 로 가면 원점 엔트리가 겹쳐 다음 뒤로가기가 같은 페이지만 다시 보였다.)
  // 원점 없이 직접 접속한 경우에만 영화 엔트리를 홈으로 대체한다(replace).
  const handleBack = (event?: MouseEvent<HTMLAnchorElement>) => {
    if (event) event.preventDefault();
    const state = getMovieOrigin();
    if (state && state.canBack && window.history.length > 1) {
      router.back();
      return;
    }
    if (state?.origin) {
      // 새 탭에서 링크로 처음 연 경우 등: 뒤로 갈 엔트리가 없으니 영화 엔트리를 원점으로 대체
      router.replace(state.origin);
      return;
    }
    // 직접 주소로 연 경우: 영화 엔트리를 홈으로 대체해 뒤로가기로 영화에 재진입하지 않게 한다
    router.replace("/");
  };

  return (
    <>
      <header className="topbar topbar-detail topbar-movie">
        <div className="topbar-inner">
          <div className="detail-brand movie-detail-brand">
            <Link
              href="/"
              className="back-link back-link-icon"
              aria-label={t("뒤로가기")}
              onClick={handleBack}
            >
              <ArrowLeftIcon className="glyph" />
            </Link>
            {/* 좌측 상단바: < 뒤로가기 + 현재 영화 제목 (긴 제목은 말줄임) */}
            <span
              className="detail-title movie-topbar-title"
              aria-current="page"
              title={title}
            >
              {title}
            </span>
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

      <main className="wrap detail-wrap movie-wrap">
        <section className="movie-hero" aria-labelledby="movie-title">
          {posterSrc && (
            <div className="movie-hero-bg" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={posterSrc} alt="" aria-hidden="true" decoding="async" />
            </div>
          )}
          <span className="movie-hero-shade" aria-hidden="true" />

          <div className="movie-hero-grid">
            <div className="movie-poster-col">
              <div className="movie-poster-frame">
                <Poster movie={movie.movie} festival={movie.primary} eager />
              </div>
            </div>

            <div className="movie-info-col">
              <h1 className="movie-title" id="movie-title">
                {title}
              </h1>

              <div className="movie-meta-row">
                <p className="movie-meta">
                  <DirectorNames meta={movie.meta} replace />
                  {movie.year !== null && (
                    <>
                      <span className="movie-meta-sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="movie-year">{movie.year}</span>
                    </>
                  )}
                </p>

                <div className="movie-awards-inline" aria-label={t("수상 요약")}>
                  <GoldTrophyIcon className="movie-awards-icon" />
                  {t("총 {f}개 영화제 수상", { f: movie.totalFestivals })}
                  {movie.totalAwardMentions > 0 &&
                    t(", 수상 {m}개 부문", { m: movie.totalAwardMentions })}
                  {movie.totalEditions > movie.totalFestivals &&
                    t(", 영화제 {e}개 회차", { e: movie.totalEditions })}
                </div>
              </div>

              {shownSynopsis ? (
                <p className="movie-detail-synopsis">{shownSynopsis}</p>
              ) : null}

              <div className="movie-actions">
                <button
                  type="button"
                  className={`state-btn movie-state-btn${w ? " watched" : ""}`}
                  aria-pressed={w}
                  aria-label={
                    w
                      ? t("{title} 본 영화 체크 해제", { title })
                      : t("{title} 본 영화 체크", { title })
                  }
                  disabled={watchBusy}
                  aria-busy={watchBusy}
                  onClick={() => toggleWatched(movie.id)}
                >
                  {w ? (
                    <CheckCircleIcon className="state-btn-icon" />
                  ) : (
                    <CircleIcon className="state-btn-icon state-btn-icon-off" />
                  )}
                  <span>{w ? t("본 영화") : t("안 본 영화")}</span>
                </button>

                <RatingControl
                  variant="inline"
                  movieId={movie.id}
                  movieTitle={title}
                  rating={ratings[movie.id]}
                  onRate={setRating}
                  isLoggedIn={isLoggedIn}
                  busy={ratingPendingIds.has(movie.id)}
                />

                <ReviewControl
                  movieId={movie.id}
                  movieTitle={title}
                  review={reviews[movie.id]}
                  onSave={setReview}
                  isLoggedIn={isLoggedIn}
                  busy={reviewPendingIds.has(movie.id)}
                />

                <WatchlistButton
                  variant="pill"
                  movieTitle={title}
                  active={watchlist.has(movie.id)}
                  busy={watchlistPendingIds.has(movie.id)}
                  onToggle={() => toggleWatchlist(movie.id)}
                />

                {movie.trailerId && (
                  <TrailerButton
                    videoId={movie.trailerId}
                    movieTitle={title}
                    place="row"
                    label={t("공식 예고편 보기")}
                  />
                )}
              </div>

              {review.trim().length > 0 && (
                <p className="movie-my-review">
                  <span className="movie-my-review-label">{t("내 한줄평")}</span>
                  <span className="movie-my-review-text">{review}</span>
                </p>
              )}

              {credits && (credits.directors.length > 0 || credits.cast.length > 0) && (
                <div className="movie-cast" role="group" aria-label={t("감독 및 주연 배우")}>
                  <ul className="movie-cast-list">
                    {credits.directors.map((director, index) => (
                      <li
                        key={`dir-${director.name}-${index}`}
                        className="movie-cast-item movie-cast-item-director"
                      >
                        <Link
                          href={directorHref(director.name)}
                          replace
                          className="movie-cast-link"
                          aria-label={t("{name} 감독 — 감독 페이지 보기", {
                            name: localizePersonName(director.name, lang, core),
                          })}
                        >
                          <CreditAvatar person={director} />
                          <span className="movie-cast-name">
                            {localizePersonName(director.name, lang, core)}
                          </span>
                        </Link>
                        <span className="movie-cast-role">{t("감독")}</span>
                      </li>
                    ))}
                    {credits.cast.map((person, index) => {
                      const clickable = clickableCastSet.has(person.name);
                      if (clickable) {
                        return (
                          <li key={`cast-${person.name}-${index}`} className="movie-cast-item">
                            <Link
                              href={actorHref(person.name)}
                              replace
                              className="movie-cast-link movie-cast-link-actor"
                              aria-label={t("{name} 배우 — 출연 수상작 보기", {
                                name: localizePersonName(person.name, lang, core),
                              })}
                            >
                              <CreditAvatar person={person} />
                              <span className="movie-cast-name">
                                {localizePersonName(person.name, lang, core)}
                              </span>
                            </Link>
                          </li>
                        );
                      }
                      return (
                        <li key={`cast-${person.name}-${index}`} className="movie-cast-item">
                          <CreditAvatar person={person} />
                          <span className="movie-cast-name">
                            {localizePersonName(person.name, lang, core)}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="movie-section" aria-labelledby="movie-wins-heading">
          <div className="section-head">
            <div className="section-head-left">
              <h2 className="section-heading" id="movie-wins-heading">
                {t("수상 내역")}
              </h2>
              <span className="movie-section-sub">
                {t("영화제 {f}곳 · {e}개 회차 · 수상 {m}개 부문", {
                  f: movie.totalFestivals,
                  e: movie.totalEditions,
                  m: movie.totalAwardMentions,
                })}
              </span>
            </div>
            <span className="detail-count">
              {t("총 {e}회 시상", { e: movie.totalEditions })}
            </span>
          </div>

          <ul className="movie-win-list">
            {movie.wins.map((win) => (
              <li key={win.festivalId} className="movie-win-item">
                <Link
                  href={`/festival/${encodeURIComponent(win.festivalId)}`}
                  className="movie-win-card"
                  aria-label={t(
                    "{title} {date} — {awards}. 영화제 수상작 보기",
                    {
                      title: localizeFestivalText(win.shortTitle, lang),
                      date: win.date,
                      awards: localizeAwardsText(win.awards, lang, core),
                    }
                  )}
                >
                  <span className="movie-win-trophy-wrap" aria-hidden="true">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="movie-win-trophy"
                      src={TROPHY_IMAGES[win.trophy].src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="movie-win-body">
                    <span className="movie-win-top">
                      <span className="movie-win-fest">
                        {localizeFestivalText(win.shortTitle, lang)}
                      </span>
                      <span className="movie-win-date">{win.date}</span>
                    </span>
                    <span className="movie-win-awards">
                      {win.awardsList.map((award, index) => (
                        <span
                          key={`${award}-${index}`}
                          className="movie-award-pill"
                        >
                          {localizeAwardToken(award, lang, core)}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="movie-win-go" aria-hidden="true">
                    {t("영화제 보기 →")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {sameDirectorCount > 0 && (
          <section className="movie-section" aria-labelledby="movie-same-heading">
            <div className="section-head">
              <div className="section-head-left">
                <h2 className="section-heading" id="movie-same-heading">
                  {t("같은 감독의 다른 수상작")}
                </h2>
                <span className="movie-section-sub">
                  {t("{names} 감독", { names: directorNames })}
                </span>
              </div>
              <span className="detail-count">
                {t("총 {n}편", { n: sameDirectorCount })}
              </span>
            </div>

            <div className="movie-same-grid">
              {movie.sameDirectorMovies.map((item) => {
                const itemTitle = localizeMovieTitle(item.id, item.title, lang, core);
                return (
                <Link
                  key={item.id}
                  href={movieHref(item.id)}
                  replace
                  className="movie-same-card"
                  aria-label={t("{title} 상세 보기", { title: itemTitle })}
                >
                  <span className="movie-same-media">
                    <Poster movie={item.movie} festival={item.festival} />
                  </span>
                  <span className="movie-same-title">{itemTitle}</span>
                  <span className="movie-same-meta">
                    {item.year !== null
                      ? t("{year} · 영화제 {n}곳 수상", {
                          year: item.year,
                          n: item.festivalCount,
                        })
                      : t("영화제 {n}곳 수상", { n: item.festivalCount })}
                  </span>
                </Link>
                );
              })}
            </div>
          </section>
        )}

        {credits && (
          <p className="movie-credit-note">
            {t("인물 정보·이미지: Wikidata / Wikimedia Commons")}
          </p>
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
      <FloatingBackButton onBack={() => handleBack()} />

      {activeToast && (
        <div className="toast" role="status">
          {t(activeToast)}
        </div>
      )}
    </>
  );
}
