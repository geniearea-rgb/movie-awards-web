import Link from "next/link";
import type { Metadata } from "next";
import FloatingBackButton from "@/components/FloatingBackButton";
import LanguageToggle from "@/components/LanguageToggle";
import T from "@/components/T";
import {
  MeRankPanels,
  MeYearPanel,
  WatchedKpiStrip,
  type MeTopDirector,
  type MeTopSeries,
  type MeYearBar,
} from "@/components/MeDashboard";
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
import { isAdminEmail } from "@/lib/admin";
import {
  FESTIVAL_SERIES,
  countSeriesWatched,
} from "@/lib/festival-series";
import { directorHref, parseDirectors, parseMeta } from "@/lib/meta";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getUserDisplayName,
  getWatchedMovieIds,
} from "@/lib/watched";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "본 영화 · AWARDSEEN",
  alternates: { canonical: "/watched" },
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
 * 1) 맨 위 1행 3열(데스크톱 ≥1200px): 본 영화(총 본 영화 수 · 관람달성률) | 100% 완주 회차 | 연도별 본 영화
 * 2) 많이 본 감독
 * 3) 상위 본 영화제
 * 4) 영화제별 관람달성률 (SeriesRingGrid)
 * 5) 연도별 영화제 회차 상세 (YearProgressList)
 * 비로그인 접근은 /login 으로 보내지 않고 빈 대시보드(0편 / 0%) 미리보기를 그대로 보여 준다.
 * 이때 DB·로컬 캐시는 읽지 않는다 (다른 사용자의 기록이 새지 않도록).
 */
export default async function WatchedPage() {
  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const isLoggedIn = user !== null;

  const displayName = user ? getUserDisplayName(user) : "";
  const watchedIds = user ? await getWatchedMovieIds(supabase, user.id) : [];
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

  // 영화제 시리즈별 관람달성률 (30개 — SVG 원형 링 그리드)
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
          <Link href="/" className="brand" aria-label="AWARDSEEN home">
            <GoldTrophyIcon className="brand-icon" />
            <span className="brand-name">AWARDSEEN</span>
          </Link>

          <TopNav isLoggedIn={isLoggedIn} isAdmin={isAdminEmail(user?.email)} />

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

      <main className="wrap me-wrap watched-wrap">
        <h1 className="sr-only">
          <T k="본 영화" />
        </h1>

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
              isGuest={!isLoggedIn}
            />

            <MeYearPanel yearBars={yearBars} watchedCount={watchedCount} />
          </div>

          {/* 2) 많이 본 감독 · 3) 상위 본 영화제 */}
          <MeRankPanels topDirectors={topDirectors} topSeries={topSeries} />
        </div>

        {/* 5) 영화제별 관람달성률 */}
        <h2 className="section-title">
          <T k="영화제별 관람달성률" />
          <span className="section-count">
            <T
              k="{n}개 영화제 · {m}편 기준"
              v={{ n: FESTIVAL_SERIES.length, m: fmt(watchedCount) }}
            />
          </span>
        </h2>
        <SeriesRingGrid items={seriesProgress} />

        {/* 6) 연도별 영화제 회차 상세 */}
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
