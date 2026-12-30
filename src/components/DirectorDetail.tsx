"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type MouseEvent } from "react";
import { getTrailerId } from "@/data/trailers";
import type { Director, DirectorEntry } from "@/lib/directors";
import { localizeFestivalText, useLang, useT } from "@/lib/i18n";
import {
  localizeAwardsText,
  localizeMovieTitle,
  localizePersonName,
  useEnData,
} from "@/lib/i18n-data";
import { getMovieOrigin } from "@/lib/movie-origin";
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
  director: Director;
  /** "actor" 면 배우 페이지(`/actor/[name]`) — 원형 프로필·'배우' 문구·출연작 표현을 쓴다 */
  kind?: "director" | "actor";
  /** 배우 프로필 사진 경로 (있을 때만 — 없거나 로드 실패하면 이니셜 아바타) */
  personPhoto?: string;
  /** 로그인 사용자가 체크한 전체 영화 ID (이 감독 작품 밖 영화 포함 — 헤더 관람달성률 계산·동기화 기준) */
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
 * 감독별 연도 페이지 (`/director/[slug]`).
 * 영화제별 연도 페이지(`/award/[series]`)와 같은 헤더·툴바·4열 포스터 카드 그리드를 쓰고,
 * 이 감독의 수상작을 개봉 연도 최신순 섹션으로 나열한다.
 * - 같은 영화가 여러 영화제에서 수상해도 카드는 영화 ID 기준 1장만 보여 주고,
 *   수상 내역 줄에는 모든 영화제 수상 기록을 시상 연도 최신순으로 합쳐 보여 준다.
 * - 카드 감독명은 이름마다 링크이며, 이 페이지의 감독 이름은 링크 대신 일반 텍스트로 절제한다.
 */
export default function DirectorDetail({
  director,
  kind = "director",
  personPhoto,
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
  const shownName = localizePersonName(director.name, lang, core);
  const isActor = kind === "actor";
  const roleLabel = isActor ? "배우" : "감독";
  const roleEn = isActor ? "actor" : "director";
  const [photoBroken, setPhotoBroken] = useState(false);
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

  const years = director.years;
  const activeYear = years.includes(Number(yearFilter)) ? yearFilter : "all";
  const newestYear = years.length > 0 ? years[0] : 0;
  const oldestYear = years.length > 0 ? years[years.length - 1] : 0;

  // 이 감독의 수상작 중 본 영화 수 (필터·연도와 무관한 전체 기준 관람달성률)
  const watchedCount = useMemo(
    () =>
      director.entries.reduce(
        (count, entry) => count + (watched.has(entry.movie.id) ? 1 : 0),
        0
      ),
    [director.entries, watched]
  );
  const watchedPct =
    director.total > 0
      ? Math.round((watchedCount / director.total) * 100)
      : 0;

  const filteredEntries = useMemo(() => {
    return director.entries.filter((entry) => {
      if (activeYear !== "all" && String(entry.year) !== activeYear) {
        return false;
      }
      const w = watched.has(entry.movie.id);
      if (filter === "watched") return w;
      if (filter === "unwatched") return !w;
      return true;
    });
  }, [director.entries, filter, activeYear, watched]);

  // director.entries 는 연도 내림차순이라 같은 연도끼리 연속으로 묶인다.
  const yearGroups = useMemo(() => {
    const groups: { year: number | null; entries: DirectorEntry[] }[] = [];
    for (const entry of filteredEntries) {
      const last = groups[groups.length - 1];
      if (last && last.year === entry.year) last.entries.push(entry);
      else groups.push({ year: entry.year, entries: [entry] });
    }
    return groups;
  }, [filteredEntries]);

  const emptyMessage =
    filter === "watched"
      ? t("아직 본 영화로 체크한 작품이 없어요.")
      : filter === "unwatched"
        ? activeYear === "all"
          ? t("이 {role} 수상작을 모두 봤어요!", {
              role: lang === "en" ? roleEn : roleLabel,
            })
          : t("이 연도 수상작을 모두 봤어요!")
        : t("이 연도의 수상작이 없어요.");

  // 어디서 들어왔든(영화제·영화 상세·감독·배우·검색) 원점(처음 들어온 영화제·홈 등)으로 돌아간다.
  // 영화 ↔ 감독 ↔ 배우 사이 이동은 모두 replace 라 히스토리 엔트리가 한 칸만 유지되므로,
  // `<` 는 브라우저 뒤로가기와 똑같이 router.back() 한 번으로 원점에 도착한다.
  // (영화 상세 MovieDetail 과 같은 규칙 — 직접 접속이면 원점이 없으니 홈으로 replace)
  const handleBack = (event?: MouseEvent<HTMLAnchorElement>) => {
    if (event) event.preventDefault();
    const state = getMovieOrigin();
    if (state && state.canBack && window.history.length > 1) {
      router.back();
      return;
    }
    if (state?.origin) {
      router.replace(state.origin);
      return;
    }
    router.replace("/");
  };

  return (
    <>
      <header className="topbar topbar-detail">
        <div className="topbar-inner">
          <div className="detail-brand">
            <Link
              href="/"
              className="back-link back-link-icon"
              aria-label={t("뒤로가기")}
              onClick={handleBack}
            >
              <ArrowLeftIcon className="glyph" />
            </Link>
            {isActor ? (
              <span className="detail-title">
                {t("{name} 배우", { name: shownName })}
              </span>
            ) : (
              <h1 className="detail-title">
                {t("{name} 감독", { name: shownName })}
              </h1>
            )}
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
        {isActor && (
          <section className="actor-hero" aria-labelledby="actor-name">
            <span className="actor-avatar">
              {personPhoto && !photoBroken ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={personPhoto}
                  alt={t("{name} 프로필", { name: shownName })}
                  decoding="async"
                  onError={() => setPhotoBroken(true)}
                />
              ) : (
                <span className="actor-avatar-initial" aria-hidden="true">
                  {Array.from(shownName.trim())[0]?.toUpperCase() ?? "?"}
                </span>
              )}
            </span>
            <div className="actor-hero-body">
              <h1 className="actor-name" id="actor-name">
                {shownName}
              </h1>
              <p className="actor-stats">
                <span>
                  {lang === "en" ? (
                    <>
                      <strong>{director.total}</strong> award-winning films
                    </>
                  ) : (
                    <>
                      출연 수상작 <strong>{director.total}</strong>편
                    </>
                  )}
                </span>
                <span className="actor-stats-sep" aria-hidden="true">
                  ·
                </span>
                <span>
                  {lang === "en" ? (
                    <>
                      <strong>{watchedCount}</strong> watched
                    </>
                  ) : (
                    <>
                      봄 <strong>{watchedCount}</strong>편
                    </>
                  )}
                </span>
                <span className="actor-stats-pct">
                  {t("관람달성률 {pct}%", { pct: watchedPct })}
                </span>
              </p>
              {director.years.length > 0 && (
                <p className="actor-years">
                  {t("{a}~{b}년 출연 수상작", {
                    a: director.years[director.years.length - 1],
                    b: director.years[0],
                  })}
                </p>
              )}
            </div>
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
            <span className="director-watch-stat">
              <strong>{watchedCount}</strong>
              {lang === "en" ? ` / ${director.total} watched` : ` / ${director.total}편 봄`}
              {director.total > 0 && (
                <span className="director-watch-pct"> · {watchedPct}%</span>
              )}
            </span>
            <span className="detail-count">
              {t("총 {n}편", { n: filteredEntries.length })}
            </span>
            <div className="year-filter">
              <select
                className="year-select"
                aria-label={t("연도 선택")}
                value={activeYear}
                onChange={(event) => setYearFilter(event.target.value)}
              >
                <option value="all">{t("전체 연도")}</option>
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

        {filteredEntries.length === 0 ? (
          <div className="empty-msg">{emptyMessage}</div>
        ) : (
          yearGroups.map((group) => {
            return (
              <section
                key={group.year ?? "unknown"}
                className="series-year"
                data-year={group.year ?? ""}
              >
                <div className="section-head">
                  <div className="section-head-left">
                    <h2 className="section-heading">
                      {group.year === null
                        ? t("연도 미상 수상작")
                        : t("{year} 수상작", { year: group.year })}
                    </h2>
                  </div>
                  <span className="series-year-count">
                    {t("총 {n}편", { n: group.entries.length })}
                  </span>
                </div>

                <div className="director-list">
                  {group.entries.map((entry) => {
                    const m = entry.movie;
                    const w = watched.has(m.id);
                    const busy = pendingIds.has(m.id);
                    const trailerId = getTrailerId(m.id);
                    const mTitle = localizeMovieTitle(m.id, m.title, lang, core);
                    const awardRecords = entry.records.filter(
                      (record) => record.awardsText
                    );
                    return (
                      <article
                        key={m.id}
                        className={`director-card${w ? " watched" : ""}`}
                      >
                        <TrailerHoverArea
                          videoId={trailerId}
                          className={`director-card-media${
                            trailerId ? " has-trailer" : ""
                          }`}
                        >
                          <Link
                            href={movieHref(m.id)}
                            replace
                            className="director-card-link"
                            aria-label={t("{title} 상세 보기", { title: mTitle })}
                          >
                            <Poster movie={m} festival={entry.primary} />
                          </Link>
                        </TrailerHoverArea>

                        <div className="director-card-body">
                          <div className="director-card-head">
                            <h3 className="director-card-title">
                              <Link
                                href={movieHref(m.id)}
                                replace
                                className="director-card-title-link"
                              >
                                {mTitle}
                              </Link>
                            </h3>
                            {entry.year && (
                              <span className="director-card-year">
                                {entry.year}
                              </span>
                            )}
                          </div>

                          <p className="director-card-director">
                            <DirectorNames
                              meta={m.meta}
                              currentName={isActor ? undefined : director.name}
                              replace
                            />
                          </p>

                          {awardRecords.length > 0 && (
                            <div className="director-card-awards">
                              {awardRecords.map((record) => (
                                <p
                                  key={record.festivalId}
                                  className="director-award-line"
                                >
                                  <span className="award-fest">
                                    {localizeFestivalText(
                                      record.festivalShortTitle,
                                      lang
                                    )}
                                  </span>{" "}
                                  <span className="award-name">
                                    {localizeAwardsText(record.awards, lang, core)}
                                  </span>
                                </p>
                              ))}
                            </div>
                          )}

                          <div className="director-card-controls">
                            <RatingControl
                              movieId={m.id}
                              movieTitle={mTitle}
                              rating={ratings[m.id]}
                              onRate={setRating}
                              isLoggedIn={isLoggedIn}
                              busy={ratingPendingIds.has(m.id)}
                              variant="inline"
                            />
                            <ReviewControl
                              movieId={m.id}
                              movieTitle={mTitle}
                              review={reviews[m.id]}
                              onSave={setReview}
                              isLoggedIn={isLoggedIn}
                              busy={reviewPendingIds.has(m.id)}
                            />
                            <WatchlistButton
                              variant="round"
                              movieTitle={mTitle}
                              active={watchlist.has(m.id)}
                              busy={watchlistPendingIds.has(m.id)}
                              onToggle={() => toggleWatchlist(m.id)}
                            />
                            <button
                              type="button"
                              className={`state-btn director-state-btn${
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
                            {trailerId && (
                              <TrailerButton
                                videoId={trailerId}
                                movieTitle={mTitle}
                                place="row"
                              />
                            )}
                          </div>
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
      <FloatingBackButton onBack={() => handleBack()} />

      {activeToast && (
        <div className="toast" role="status">
          {t(activeToast)}
        </div>
      )}
    </>
  );
}
