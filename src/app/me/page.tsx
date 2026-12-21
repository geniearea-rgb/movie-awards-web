import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import FloatingBackButton from "@/components/FloatingBackButton";
import MeDashboard, {
  type MeRatingBar,
  type MeTopDirector,
  type MeTopSeries,
  type MeYearBar,
} from "@/components/MeDashboard";
import MeMovieList, { type MeMovieItem } from "@/components/MeMovieList";
import MeWatchlist from "@/components/MeWatchlist";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SeriesRingGrid, {
  type SeriesRingItem,
} from "@/components/SeriesRingGrid";
import SignOutButton from "@/components/SignOutButton";
import YearProgressList, {
  type YearGroupItem,
} from "@/components/YearProgressList";
import { ArrowLeftIcon } from "@/components/icons";
import type { PosterFestival } from "@/components/Poster";
import {
  FESTIVALS,
  findMovie,
  getAllMovieIds,
  getFestivalsSorted,
  type Festival,
  type Movie,
} from "@/data/festivals";
import {
  FESTIVAL_SERIES,
  countSeriesWatched,
} from "@/lib/festival-series";
import { directorHref, parseDirectors, parseMeta } from "@/lib/meta";
import { getMovieRatings } from "@/lib/ratings";
import { getMovieReviews } from "@/lib/reviews";
import { getWatchlistMovieIds } from "@/lib/watchlist";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getUserDisplayName,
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

function releaseYear(meta: string): number | null {
  const y = Number(parseMeta(meta).year);
  return Number.isInteger(y) && y > 0 ? y : null;
}

export default async function MePage({ searchParams }: MePageProps) {
  const { checked, save } = await searchParams;

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);

  if (!user) {
    redirect("/login");
  }

  const displayName = getUserDisplayName(user);
  // 테이블 조회는 서로 독립적이라 한 번에 병렬로 보낸다 (순차 대기 → 1번)
  const [watchedIds, ratings, reviews, watchlistIds] = await Promise.all([
    getWatchedMovieIds(supabase, user.id),
    getMovieRatings(supabase, user.id),
    getMovieReviews(supabase, user.id),
    getWatchlistMovieIds(supabase, user.id),
  ]);
  const watched = new Set(watchedIds);

  const allMovieIds = getAllMovieIds();
  const doneUnique = allMovieIds.filter((id) => watched.has(id)).length;
  const totalUnique = allMovieIds.length;
  const totalPct =
    totalUnique > 0 ? Math.round((doneUnique / totalUnique) * 100) : 0;

  const sortedFestivals = getFestivalsSorted();

  const festivalProgress = sortedFestivals.map((festival) => {
    const done = festival.movies.filter((m) => watched.has(m.id)).length;
    const total = festival.movies.length;
    return {
      festival,
      done,
      total,
      pct: total > 0 ? Math.round((done / total) * 100) : 0,
    };
  });

  // 100% 완주한 영화제 회차 수 (실제 회차 단위 — 상단 KPI)
  const completeEditions = festivalProgress.filter(
    (p) => p.total > 0 && p.done === p.total
  ).length;

  // 연도별 회차 그룹 (YearProgressList 에서 최근 5개 연도만 표시하고 각 연도는 접힌 상태로 시작)
  const yearGroups: YearGroupItem[] = [];
  for (const item of festivalProgress) {
    const year = item.festival.year;
    const entry = {
      id: item.festival.id,
      shortTitle: item.festival.shortTitle,
      subtitle: item.festival.subtitle,
      done: item.done,
      total: item.total,
      pct: item.pct,
    };
    const existing = yearGroups.find((g) => g.year === year);
    if (existing) {
      existing.done += item.done;
      existing.total += item.total;
      existing.items.push(entry);
    } else {
      yearGroups.push({
        year,
        done: item.done,
        total: item.total,
        items: [entry],
      });
    }
  }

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

  // ---- 대시보드 통계: 모두 실제 기록·실제 영화 메타에서만 계산 ----
  const ratedCount = watchedMovies.filter(
    ({ movie }) => (ratings[movie.id] ?? 0) > 0
  ).length;
  const reviewedCount = watchedMovies.filter(
    ({ movie }) => (reviews[movie.id] ?? "").trim().length > 0
  ).length;

  // 연도별 본 영화
  const yearCount = new Map<number, number>();
  for (const { movie } of watchedMovies) {
    const y = releaseYear(movie.meta);
    if (y === null) continue;
    yearCount.set(y, (yearCount.get(y) ?? 0) + 1);
  }
  const yearBars: MeYearBar[] = [];
  if (yearCount.size > 0) {
    const years = [...yearCount.keys()];
    const minYear = Math.min(...years);
    const maxYear = Math.max(...years);
    for (let y = minYear; y <= maxYear; y += 1) {
      yearBars.push({ year: y, count: yearCount.get(y) ?? 0 });
    }
  }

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

  // 많이 본 감독 TOP 10 (감독 이름 → /director/[slug] 링크)
  const directorCount = new Map<string, number>();
  for (const { movie } of watchedMovies) {
    for (const name of parseDirectors(movie.meta).names) {
      directorCount.set(name, (directorCount.get(name) ?? 0) + 1);
    }
  }
  const topDirectors: MeTopDirector[] = [...directorCount.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "ko"))
    .slice(0, 10)
    .map(([name, count]) => ({ name, count, href: directorHref(name) }));

  // 영화제 시리즈별 정복률 (17개 — SVG 원형 링 그리드)
  const seriesProgress: SeriesRingItem[] = FESTIVAL_SERIES.map((series) => {
    const done = countSeriesWatched(series, watched);
    const total = series.total;
    return {
      slug: series.slug,
      name: series.name,
      shortLabel: series.shortLabel,
      done,
      total,
      pct: total > 0 ? Math.round((done / total) * 100) : 0,
    };
  });

  // 상위 본 영화제 TOP 6 (본 영화가 있는 영화제만, 많이 본 순)
  const topSeries: MeTopSeries[] = seriesProgress
    .filter((s) => s.done > 0)
    .sort(
      (a, b) =>
        b.done - a.done || b.pct - a.pct || a.name.localeCompare(b.name, "ko")
    )
    .slice(0, 6)
    .map(({ slug, name, done, total, pct }) => ({
      slug,
      name,
      done,
      total,
      pct,
    }));

  const savedMovie = checked ? findMovie(checked) : undefined;
  const saveFailed = save === "error";
  const savedOk =
    !saveFailed && savedMovie !== undefined && watched.has(savedMovie.movie.id);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="detail-brand">
            <Link
              href="/"
              className="back-link back-link-icon"
              aria-label="영화제 목록으로"
            >
              <ArrowLeftIcon className="glyph" />
            </Link>
            <h1 className="detail-title">내 기록</h1>
          </div>
          <div className="topbar-actions">
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="wrap me-wrap">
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

        <MeDashboard
          displayName={displayName}
          doneUnique={doneUnique}
          totalUnique={totalUnique}
          totalPct={totalPct}
          watchedCount={watchedCount}
          ratedCount={ratedCount}
          reviewedCount={reviewedCount}
          completeEditions={completeEditions}
          totalEditions={FESTIVALS.length}
          yearBars={yearBars}
          ratingBars={ratingBars}
          avgRating={avgRating}
          topDirectors={topDirectors}
          topSeries={topSeries}
        />

        <h2 className="section-title">
          영화제별 정복률
          <span className="section-count">{FESTIVAL_SERIES.length}개 영화제</span>
        </h2>
        <SeriesRingGrid items={seriesProgress} />

        <h2 className="section-title">
          내가 본 영화
          <span className="section-count">{watchedCount}편</span>
        </h2>

        {watchedMovies.length === 0 ? (
          <div className="empty-msg">
            아직 체크한 영화가 없어요.
            <br />
            영화제를 골라 본 영화를 체크해 보세요!
            <br />
            <Link href="/" className="empty-link">
              영화제 보러 가기
            </Link>
          </div>
        ) : (
          <MeMovieList
            items={listItems}
            initialRatings={ratings}
            initialReviews={reviews}
          />
        )}

        <h2 className="section-title">
          찜하기
          <span className="section-count">{watchlistCount}편</span>
        </h2>
        <MeWatchlist
          items={watchlistItems}
          initialWatchlist={validWatchlistIds}
          initialWatched={watchedIds}
        />

        <YearProgressList
          years={yearGroups}
          totalEditions={FESTIVALS.length}
        />
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
    </>
  );
}
