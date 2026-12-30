"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Movie } from "@/data/festivals";
import { useLang, useT } from "@/lib/i18n";
import { parseMeta } from "@/lib/meta";
import { localizeMovieTitle, useEnData } from "@/lib/i18n-data";
import { movieHref } from "@/lib/movies";
import type { RatingMap } from "@/lib/ratings";
import type { ReviewMap } from "@/lib/reviews";
import { useRatings } from "@/lib/use-ratings";
import { useReviews } from "@/lib/use-reviews";
import DirectorNames from "./DirectorNames";
import Poster, { type PosterFestival } from "./Poster";
import RatingControl from "./RatingControl";
import ReviewControl from "./ReviewControl";
import UncheckButton from "./UncheckButton";
import { ChevronDownIcon } from "./icons";

export type MeMovieItem = { movie: Movie; festival: PosterFestival };

type TabKey = "all" | "rated" | "reviewed";
type SortKey = "recent" | "rating" | "title";

/** 기본(all 탭·정렬 도구) 목록의 펼침 단위 — 처음 15편 + 더 보기 +20편 */
const DEFAULT_INITIAL_VISIBLE = 15;
const DEFAULT_PAGE_STEP = 20;

/** /me 「내 기록」 고정 목록(별점 기록 TOP 10 · 한줄평 목록)의 기본 펼침 단위 — 10편 + 더 보기 +10편 */
const FIXED_INITIAL_VISIBLE = 10;
const FIXED_PAGE_STEP = 10;

const TABS: { key: TabKey; labelKey: string }[] = [
  { key: "all", labelKey: "전체" },
  { key: "rated", labelKey: "별점 있음" },
  { key: "reviewed", labelKey: "한줄평 있음" },
];

const SORTS: { key: SortKey; labelKey: string }[] = [
  { key: "recent", labelKey: "최신 개봉순" },
  { key: "rating", labelKey: "별점 높은순" },
  { key: "title", labelKey: "제목순" },
];

function yearOf(movie: Movie): number {
  const y = Number(parseMeta(movie.meta).year);
  return Number.isInteger(y) && y > 0 ? y : 0;
}

/**
 * /me 「내 기록」 영화 한 줄 리스트 (별점 · 한줄평 · 체크 관리).
 * - mode="all": 탭(전체 / 별점 있음 / 한줄평 있음) + 정렬(최신 개봉순 / 별점 높은순 / 제목순),
 *   처음 15편 + `더 보기 (+20편)` / `전체 보기` / `접기`
 * - mode="rated": 별점을 매긴 영화만 높은 별점순. 처음 10편 + `더 보기 (+10편)` 으로 10편씩 확장
 *   (헤더의 「별점 기록 TOP 10」)
 * - mode="reviewed": 한줄평을 남긴 영화만 최신순. 처음 10편 + `더 보기 (+10편)` 으로 10편씩 확장
 * - 별점 수정(RatingControl), 한줄평 작성·수정(ReviewControl), 체크 해제(UncheckButton),
 *   감독 링크(DirectorNames) 모두 기존 Supabase 동기화 훅 그대로 사용한다.
 */
export default function MeMovieList({
  items,
  initialRatings,
  initialReviews,
  mode = "all",
  initialVisible,
  pageStep,
  isLoggedIn = true,
}: {
  items: MeMovieItem[];
  initialRatings: RatingMap;
  initialReviews: ReviewMap;
  /** all: 탭·정렬 도구 포함 / rated: 별점 매긴 영화만 / reviewed: 한줄평 있는 영화만 */
  mode?: "all" | "rated" | "reviewed";
  initialVisible?: number;
  pageStep?: number;
  /** 비로그인(빈 미리보기)이면 로컬 캐시를 읽지 않고 쓰기는 /login 으로 보낸다 */
  isLoggedIn?: boolean;
}) {
  const fixed = mode !== "all";
  const t = useT();
  const { lang } = useLang();
  const { core } = useEnData();
  const INITIAL_VISIBLE =
    initialVisible ??
    (fixed ? FIXED_INITIAL_VISIBLE : DEFAULT_INITIAL_VISIBLE);
  const PAGE_STEP =
    pageStep ?? (fixed ? FIXED_PAGE_STEP : DEFAULT_PAGE_STEP);
  const { ratings, pendingIds, setRating, toast } = useRatings(
    initialRatings,
    isLoggedIn
  );
  const {
    reviews,
    pendingIds: reviewPendingIds,
    setReview,
    toast: reviewToast,
  } = useReviews(initialReviews, isLoggedIn);

  const [tab, setTab] = useState<TabKey>(
    mode === "rated" ? "rated" : mode === "reviewed" ? "reviewed" : "all"
  );
  const [sort, setSort] = useState<SortKey>(
    mode === "rated" ? "rating" : "recent"
  );
  const [visible, setVisible] = useState(INITIAL_VISIBLE);

  const counts = useMemo(() => {
    let rated = 0;
    let reviewed = 0;
    for (const { movie } of items) {
      if ((ratings[movie.id] ?? 0) > 0) rated += 1;
      if ((reviews[movie.id] ?? "").trim().length > 0) reviewed += 1;
    }
    return { all: items.length, rated, reviewed };
  }, [items, ratings, reviews]);

  const titleOf = (m: Movie) => localizeMovieTitle(m.id, m.title, lang, core);

  const filtered = useMemo(() => {
    const list = items.filter(({ movie }) => {
      if (tab === "rated") return (ratings[movie.id] ?? 0) > 0;
      if (tab === "reviewed") return (reviews[movie.id] ?? "").trim().length > 0;
      return true;
    });
    const sorted = [...list];
    sorted.sort((a, b) => {
      const ya = yearOf(a.movie);
      const yb = yearOf(b.movie);
      if (sort === "rating") {
        const ra = ratings[a.movie.id] ?? 0;
        const rb = ratings[b.movie.id] ?? 0;
        if (ra !== rb) return rb - ra;
        if (ya !== yb) return yb - ya;
        return titleOf(a.movie).localeCompare(titleOf(b.movie), lang === "en" ? "en" : "ko");
      }
      if (sort === "title") {
        return titleOf(a.movie).localeCompare(titleOf(b.movie), lang === "en" ? "en" : "ko");
      }
      // recent: 최신 개봉순 → 최신 시상일 → 제목
      if (ya !== yb) return yb - ya;
      const da = a.festival.date || "";
      const db = b.festival.date || "";
      if (da !== db) return db.localeCompare(da);
      return titleOf(a.movie).localeCompare(titleOf(b.movie), lang === "en" ? "en" : "ko");
    });
    return sorted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, ratings, reviews, tab, sort, lang, core]);

  const paged = filtered.slice(0, visible);
  const remaining = filtered.length - paged.length;
  const activeToast = toast || reviewToast;

  const changeTab = (next: TabKey) => {
    setTab(next);
    setVisible(INITIAL_VISIBLE);
  };
  const changeSort = (next: SortKey) => {
    setSort(next);
    setVisible(INITIAL_VISIBLE);
  };

  return (
    <>
      {!fixed && (
        <div className="me-list-toolbar">
          <div className="me-tabs" role="group" aria-label={t("내가 본 영화 필터")}>
            {TABS.map(({ key, labelKey }) => (
              <button
                key={key}
                type="button"
                className={`me-tab${tab === key ? " active" : ""}`}
                aria-pressed={tab === key}
                onClick={() => changeTab(key)}
              >
                {t(labelKey)}
                <span className="me-tab-count">{counts[key]}</span>
              </button>
            ))}
          </div>
          <label className="me-sort">
            <span className="sr-only">{t("정렬 방식")}</span>
            <select
              className="me-sort-select"
              value={sort}
              aria-label={t("정렬 방식")}
              onChange={(e) => changeSort(e.target.value as SortKey)}
            >
              {SORTS.map(({ key, labelKey }) => (
                <option key={key} value={key}>
                  {t(labelKey)}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="me-sort-chevron" />
          </label>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="me-list-empty">
          {tab === "rated"
            ? t("아직 별점을 매긴 영화가 없어요. 별 아이콘을 눌러 별점을 남겨 보세요.")
            : tab === "reviewed"
            ? t("아직 한줄평을 남긴 영화가 없어요. 연필 아이콘을 눌러 한 줄 평을 적어 보세요.")
            : t("아직 본 영화가 없어요. 영화제에서 본 영화를 체크해 보세요.")}
        </div>
      ) : (
        <ul className="me-row-list">
          {paged.map(({ movie, festival }) => {
            const year = parseMeta(movie.meta).year;
            const title = localizeMovieTitle(movie.id, movie.title, lang, core);
            return (
              <li key={movie.id} className="me-row">
                <Link
                  href={movieHref(movie.id)}
                  className="me-row-poster"
                  aria-label={t("{title} 상세 보기", { title })}
                >
                  <Poster movie={movie} festival={festival} />
                </Link>

                <div className="me-row-main">
                  <Link
                    href={movieHref(movie.id)}
                    className="me-row-title"
                    title={t("{title} 상세 보기", { title })}
                  >
                    {title}
                  </Link>
                  <p className="me-row-director">
                    <DirectorNames meta={movie.meta} />
                  </p>
                  {mode === "reviewed" && (
                    <p className="me-row-review">
                      {(reviews[movie.id] ?? "").trim()}
                    </p>
                  )}
                </div>

                <span
                  className="me-row-year"
                  aria-label={
                    year
                      ? t("{y}년 개봉", { y: year })
                      : t("개봉 연도 정보 없음")
                  }
                >
                  {year || "—"}
                </span>

                <div className="me-row-actions">
                  <RatingControl
                    variant="inline"
                    movieId={movie.id}
                    movieTitle={title}
                    rating={ratings[movie.id]}
                    onRate={setRating}
                    isLoggedIn={isLoggedIn}
                    busy={pendingIds.has(movie.id)}
                  />
                  <ReviewControl
                    movieId={movie.id}
                    movieTitle={title}
                    review={reviews[movie.id]}
                    onSave={setReview}
                    isLoggedIn={isLoggedIn}
                    busy={reviewPendingIds.has(movie.id)}
                  />
                  <UncheckButton movieId={movie.id} movieTitle={title} />
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {filtered.length > 0 && (remaining > 0 || visible > INITIAL_VISIBLE) && (
        <div className="me-more-row">
          {remaining > 0 && (
            <button
              type="button"
              className="me-more-btn"
              onClick={() =>
                setVisible((v) => Math.min(v + PAGE_STEP, filtered.length))
              }
            >
              {t("더 보기 (+{n}편)", { n: Math.min(PAGE_STEP, remaining) })}
            </button>
          )}
          {!fixed && remaining > PAGE_STEP && (
            <button
              type="button"
              className="me-more-btn ghost"
              onClick={() => setVisible(filtered.length)}
            >
              {t("전체 보기 ({n}편)", { n: filtered.length })}
            </button>
          )}
          {visible > INITIAL_VISIBLE && (
            <button
              type="button"
              className="me-more-btn ghost"
              onClick={() => setVisible(INITIAL_VISIBLE)}
            >
              {t("접기")}
            </button>
          )}
        </div>
      )}

      {activeToast && (
        <div className="toast" role="status">
          {t(activeToast)}
        </div>
      )}
    </>
  );
}
