import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import FloatingBackButton from "@/components/FloatingBackButton";
import {
  DonutRing,
  RatingDistPanel,
  type MeRatingBar,
} from "@/components/MeDashboard";
import MeMovieList, { type MeMovieItem } from "@/components/MeMovieList";
import MeWatchlist from "@/components/MeWatchlist";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SignOutButton from "@/components/SignOutButton";
import TopNav from "@/components/TopNav";
import { GoldTrophyIcon } from "@/components/icons";
import type { PosterFestival } from "@/components/Poster";
import {
  findMovie,
  getAllMovieIds,
  getFestivalsSorted,
  type Festival,
  type Movie,
} from "@/data/festivals";
import { directorHref, parseDirectors, parseMeta } from "@/lib/meta";
import { getMovieRatings } from "@/lib/ratings";
import { getMovieReviews } from "@/lib/reviews";
import { getWatchlistMovieIds } from "@/lib/watchlist";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getWatchedMovieIds,
} from "@/lib/watched";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "내 기록 · AWARDSEEN",
};

type MePageProps = {
  searchParams: Promise<{ checked?: string; save?: string }>;
};

/** 별점 분포는 항상 ★1~★5 다섯 칸을 그린다. */
const RATING_STARS = [1, 2, 3, 4, 5];

function fmt(n: number): string {
  return n.toLocaleString("ko-KR");
}

/**
 * /me — 「내 기록」 페이지 (개편).
 * 스크롤을 줄이고 개인 기록(별점 · 한줄평 · 찜)에만 집중한다.
 * 데스크톱(≥1200px)에서는 2행 × 3열 가로 보드로 배치한다.
 * 1행: 별점 기록 TOP 10(더 보기 +10) | 별점 분포 | 별점 작성률
 * 2행: 한줄평 목록(더 보기 +10) | 한줄평 작성률 | 찜
 * 좁은 화면에서는 1열로 차례로 쌓인다.
 * 본 영화 통계(연도별·감독·영화제 정복률·회차 상세)는 /watched 로 옮겼다.
 */
export default async function MePage({ searchParams }: MePageProps) {
  const { checked, save } = await searchParams;

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);

  if (!user) {
    redirect("/login");
  }

  // 테이블 조회는 서로 독립적이라 한 번에 병렬로 보낸다 (순차 대기 → 1번)
  const [watchedIds, ratings, reviews, watchlistIds] = await Promise.all([
    getWatchedMovieIds(supabase, user.id),
    getMovieRatings(supabase, user.id),
    getMovieReviews(supabase, user.id),
    getWatchlistMovieIds(supabase, user.id),
  ]);
  const watched = new Set(watchedIds);

  const sortedFestivals = getFestivalsSorted();

  // 본 영화를 한 번만 나오게 묶고, 어느 영화제에 올랐는지 함께 표시
  // 영화 ID → 영화제 목록을 한 번만 훑어 미리 만들어 둔다 (본 영화마다 전체 영화제를 다시 훑지 않도록)
  const festivalsByMovie = new Map<string, Festival[]>();
  for (const festival of sortedFestivals) {
    for (const movie of festival.movies) {
      if (!watched.has(movie.id)) continue;
      const list = festivalsByMovie.get(movie.id);
      if (list) list.push(festival);
      else festivalsByMovie.set(movie.id, [festival]);
    }
  }
  const watchedMovies: { movie: Movie; festivals: Festival[] }[] = [];
  const seen = new Set<string>();
  for (const festival of sortedFestivals) {
    for (const movie of festival.movies) {
      if (!watched.has(movie.id) || seen.has(movie.id)) continue;
      seen.add(movie.id);
      watchedMovies.push({
        movie,
        festivals: festivalsByMovie.get(movie.id) ?? [festival],
      });
    }
  }

  const listItems: MeMovieItem[] = watchedMovies.map(({ movie, festivals }) => {
    const first = festivals[0];
    const lightFestival: PosterFestival = {
      id: first.id,
      shortTitle: first.shortTitle,
      date: first.date,
      trophy: first.trophy,
    };
    return { movie, festival: lightFestival };
  });

  const watchedCount = watchedMovies.length;

  // 찜하기(나중에 볼 영화) — 실제 watchlist 테이블에 저장된 영화만, 영화제 카드에 실린 순서대로 1편씩
  const allMovieIds = getAllMovieIds();
  const allMovieIdSet = new Set(allMovieIds);
  const validWatchlistIds = watchlistIds.filter((id) => allMovieIdSet.has(id));
  const watchlistIdSet = new Set(validWatchlistIds);
  const seenWatchlist = new Set<string>();
  const watchlistItems: MeMovieItem[] = [];
  if (watchlistIdSet.size > 0) {
    for (const festival of sortedFestivals) {
      for (const movie of festival.movies) {
        if (!watchlistIdSet.has(movie.id) || seenWatchlist.has(movie.id)) continue;
        seenWatchlist.add(movie.id);
        const lightFestival: PosterFestival = {
          id: festival.id,
          shortTitle: festival.shortTitle,
          date: festival.date,
          trophy: festival.trophy,
        };
        watchlistItems.push({ movie, festival: lightFestival });
      }
    }
  }
  const watchlistCount = watchlistItems.length;

  // ---- 별점 · 한줄평 통계: 모두 실제 기록(watched_movies · movie_ratings · movie_reviews)에서만 계산 ----
  const ratedCount = watchedMovies.filter(
    ({ movie }) => (ratings[movie.id] ?? 0) > 0
  ).length;
  const reviewedCount = watchedMovies.filter(
    ({ movie }) => (reviews[movie.id] ?? "").trim().length > 0
  ).length;
  const ratedPct =
    watchedCount > 0 ? Math.round((ratedCount / watchedCount) * 100) : 0;
  const reviewedPct =
    watchedCount > 0 ? Math.round((reviewedCount / watchedCount) * 100) : 0;

  // 별점 분포 ★1~★5
  const ratingCount: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let ratingSum = 0;
  for (const { movie } of watchedMovies) {
    const r = ratings[movie.id] ?? 0;
    if (r >= 1 && r <= 5) {
      ratingCount[r] += 1;
      ratingSum += r;
    }
  }
  const ratingBars: MeRatingBar[] = RATING_STARS.map((star) => ({
    star,
    count: ratingCount[star],
  }));
  const avgRating = ratedCount > 0 ? ratingSum / ratedCount : null;

  const savedMovie = checked ? findMovie(checked) : undefined;
  const saveFailed = save === "error";
  const savedOk =
    !saveFailed && savedMovie !== undefined && watched.has(savedMovie.movie.id);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand" aria-label="AWARDSEEN 홈으로">
            <GoldTrophyIcon className="brand-icon" />
            <span className="brand-name">AWARDSEEN</span>
          </Link>

          <TopNav isLoggedIn />

          <div className="topbar-actions">
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="wrap me-wrap me-record-wrap">
        <h1 className="sr-only">내 기록</h1>

        {savedOk && savedMovie && (
          <div className="banner success" role="status">
            <span>
              방금 누른 <strong>&lsquo;{savedMovie.movie.title}&rsquo;</strong>를
              내 기록에 저장했어요!
            </span>
            <Link href={`/festival/${savedMovie.festival.id}`}>
              영화제 계속 보기 →
            </Link>
          </div>
        )}

        {saveFailed && (
          <div className="banner error" role="alert">
            로그인은 됐지만 방금 누른 영화를 저장하지 못했어요. Supabase SQL
            Editor에서 <code>supabase/schema.sql</code>을 실행했는지 확인한 뒤
            영화제 화면에서 다시 체크해 주세요.
          </div>
        )}

        <div className="me-board">
          {/* 1행 1열 — 별점 기록 TOP 10 */}
          <section
            className="me-panel me-card-list me-col-top10"
            aria-labelledby="me-top10-title"
          >
            <div className="me-panel-head">
              <h2 className="me-panel-title" id="me-top10-title">
                별점 기록 TOP 10
              </h2>
              <span className="me-panel-sub">
                별점 매긴 영화 {fmt(ratedCount)}편 · 높은 별점순
              </span>
            </div>
            <MeMovieList
              mode="rated"
              initialVisible={10}
              pageStep={10}
              items={listItems}
              initialRatings={ratings}
              initialReviews={reviews}
            />
          </section>

          {/* 1행 2열 — 별점 분포 */}
          <RatingDistPanel
            ratingBars={ratingBars}
            ratedCount={ratedCount}
            avgRating={avgRating}
          />

          {/* 1행 3열 — 별점 작성률 */}
          <section className="me-panel me-rate-panel" aria-label="별점 작성률">
            <div className="me-panel-head">
              <h2 className="me-panel-title">별점 작성률</h2>
              <span className="me-panel-sub">
                본 영화 {fmt(watchedCount)}편 중 {fmt(ratedCount)}편
              </span>
            </div>
            <div className="me-rate-body">
              <DonutRing
                value={ratedCount}
                total={watchedCount}
                color="#15FF00"
              />
              <div className="me-rate-info">
                <p className="me-rate-line">
                  별점 매긴 영화 <b>{fmt(ratedCount)}편</b> · 본 영화의{" "}
                  <b>{ratedPct}%</b>
                </p>
                <p className="me-rate-sub">
                  작성 {fmt(ratedCount)}편 · 미작성{" "}
                  {fmt(Math.max(0, watchedCount - ratedCount))}편
                </p>
              </div>
            </div>
          </section>

          {/* 2행 1열 — 한줄평 목록 */}
          <section
            className="me-panel me-card-list me-col-reviews"
            aria-labelledby="me-reviews-title"
          >
            <div className="me-panel-head">
              <h2 className="me-panel-title" id="me-reviews-title">
                한줄평 목록
              </h2>
              <span className="me-panel-sub">
                한줄평 {fmt(reviewedCount)}편 · 최신 개봉순
              </span>
            </div>
            <MeMovieList
              mode="reviewed"
              initialVisible={10}
              pageStep={10}
              items={listItems}
              initialRatings={ratings}
              initialReviews={reviews}
            />
          </section>

          {/* 2행 2열 — 한줄평 작성률 */}
          <section
            className="me-panel me-rate-panel me-rate-wide"
            aria-label="한줄평 작성률"
          >
            <div className="me-panel-head">
              <h2 className="me-panel-title">한줄평 작성률</h2>
              <span className="me-panel-sub">
                본 영화 {fmt(watchedCount)}편 중 {fmt(reviewedCount)}편
              </span>
            </div>
            <div className="me-rate-body">
              <DonutRing
                value={reviewedCount}
                total={watchedCount}
                color="#38BDF8"
              />
              <div className="me-rate-info">
                <p className="me-rate-line me-rate-line-lg">
                  한줄평 <b>{fmt(reviewedCount)}편</b> · 본 영화의{" "}
                  <b>{reviewedPct}%</b>
                </p>
                <p className="me-rate-sub">
                  작성 {fmt(reviewedCount)}편 · 미작성{" "}
                  {fmt(Math.max(0, watchedCount - reviewedCount))}편
                </p>
              </div>
            </div>
          </section>

          {/* 2행 3열 — 찜 */}
          <section
            className="me-panel me-card-list me-col-watchlist"
            aria-labelledby="me-watchlist-title"
          >
            <div className="me-panel-head">
              <h2 className="me-panel-title" id="me-watchlist-title">
                찜
              </h2>
              <span className="me-panel-sub">{fmt(watchlistCount)}편</span>
            </div>
            <MeWatchlist
              items={watchlistItems}
              initialWatchlist={validWatchlistIds}
              initialWatched={watchedIds}
            />
          </section>
        </div>
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
    </>
  );
}
