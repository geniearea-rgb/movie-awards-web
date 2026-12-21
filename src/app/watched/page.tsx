import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import FloatingBackButton from "@/components/FloatingBackButton";
import {
  MeRankPanels,
  MeYearPanel,
  WatchedKpiStrip,
  type MeTopDirector,
  type MeTopSeries,
  type MeYearBar,
} from "@/components/MeDashboard";
import type { MeMovieItem } from "@/components/MeMovieList";
import MeWatchlist from "@/components/MeWatchlist";
import type { PosterFestival } from "@/components/Poster";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SeriesRingGrid, {
  type SeriesRingItem,
} from "@/components/SeriesRingGrid";
import SignOutButton from "@/components/SignOutButton";
import TopNav from "@/components/TopNav";
import YearProgressList, {
  type YearGroupItem,
} from "@/components/YearProgressList";
import { GoldTrophyIcon } from "@/components/icons";
import {
  FESTIVALS,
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
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getWatchlistMovieIds } from "@/lib/watchlist";
import {
  getCurrentUser,
  getUserDisplayName,
  getWatchedMovieIds,
} from "@/lib/watched";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "본 영화 · AWARDSEEN",
};

function fmt(n: number): string {
  return n.toLocaleString("ko-KR");
}

function releaseYear(meta: string): number | null {
  const y = Number(parseMeta(meta).year);
  return Number.isInteger(y) && y > 0 ? y : null;
}

/**
 * /watched — 「본 영화」 페이지.
 * /me 에서 시청·통계 섹션만 분리해 아래 순서로 보여 준다.
 * 1) 맨 위 1행 3열(데스크톱 ≥1200px): 본 영화(총 본 영화 수 · 정복률) | 100% 완주 회차 | 연도별 본 영화
 * 2) 많이 본 감독
 * 3) 상위 본 영화제
 * 4) 영화제별 정복률 (SeriesRingGrid)
 * 5) 연도별 영화제 회차 상세 (YearProgressList)
 * 6) 찜 — /me 에서 옮겨 온 나중에 볼 영화 목록 (MeWatchlist)
 * 비로그인 접근은 기존 /me 와 같은 정책으로 /login 으로 보낸다.
 */
export default async function WatchedPage() {
  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);

  if (!user) {
    redirect("/login");
  }

  const displayName = getUserDisplayName(user);
  const [watchedIds, watchlistIds] = await Promise.all([
    getWatchedMovieIds(supabase, user.id),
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

  const watchedCount = watchedMovies.length;

  // 찜하기(나중에 볼 영화) — /me 에서 옮겨 온 섹션.
  // 실제 watchlist 테이블에 저장된 영화만, 영화제 카드에 실린 순서대로 1편씩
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

      <main className="wrap me-wrap watched-wrap">
        <h1 className="sr-only">본 영화</h1>

        <div className="me-dash">
          {/* 1) 맨 위 1행 3열 — 본 영화 · 100% 완주 회차 · 연도별 본 영화 */}
          <div className="watched-top-grid">
            <WatchedKpiStrip
              displayName={displayName}
              doneUnique={doneUnique}
              totalUnique={totalUnique}
              totalPct={totalPct}
              completeEditions={completeEditions}
              totalEditions={FESTIVALS.length}
            />

            <MeYearPanel yearBars={yearBars} watchedCount={watchedCount} />
          </div>

          {/* 2) 많이 본 감독 · 3) 상위 본 영화제 */}
          <MeRankPanels topDirectors={topDirectors} topSeries={topSeries} />
        </div>

        {/* 5) 영화제별 정복률 */}
        <h2 className="section-title">
          영화제별 정복률
          <span className="section-count">
            {FESTIVAL_SERIES.length}개 영화제 · {fmt(watchedCount)}편 기준
          </span>
        </h2>
        <SeriesRingGrid items={seriesProgress} />

        {/* 6) 연도별 영화제 회차 상세 */}
        <YearProgressList
          years={yearGroups}
          totalEditions={FESTIVALS.length}
        />

        {/* 7) 찜 — /me 에서 옮겨 온 나중에 볼 영화 목록 */}
        <section
          className="me-panel me-card-list me-col-watchlist watched-watchlist"
          aria-labelledby="watched-watchlist-title"
        >
          <div className="me-panel-head">
            <h2 className="me-panel-title" id="watched-watchlist-title">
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
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
    </>
  );
}
