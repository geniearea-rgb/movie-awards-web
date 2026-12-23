import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SeriesDetail from "@/components/SeriesDetail";
import { getAllMovieIds } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { getSeries } from "@/lib/festival-series";
import { getMovieRatings } from "@/lib/ratings";
import { getMovieReviews } from "@/lib/reviews";
import { getWatchlistMovieIds } from "@/lib/watchlist";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getUserAvatarUrl,
  getUserDisplayName,
  getWatchedMovieIds,
} from "@/lib/watched";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  params: Promise<{ series: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { series: slug } = await params;
  const series = getSeries(slug);
  if (!series) return { title: "AWARDSEEN" };
  const span =
    series.years.length > 0
      ? `${series.years[series.years.length - 1]}~${series.years[0]} `
      : "";
  return {
    title: `${series.name} · AWARDSEEN`,
    description: `${span}${series.name} 수상작 ${series.total}편을 연도별로 모아 보고 본 영화를 체크하세요.`,
    alternates: { canonical: `/award/${encodeURIComponent(series.slug)}` },
  };
}

export default async function AwardSeriesPage({ params }: PageProps) {
  const { series: slug } = await params;
  const series = getSeries(slug);
  if (!series) notFound();

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const watchedIds = await getWatchedMovieIds(supabase, user?.id ?? null);
  const ratings = await getMovieRatings(supabase, user?.id ?? null);
  const reviews = await getMovieReviews(supabase, user?.id ?? null);
  const watchlistIds = await getWatchlistMovieIds(supabase, user?.id ?? null);

  // 헤더 관람달성률과 클라이언트 동기화가 영화제 상세와 같은 기준을 쓰도록
  // 이 영화제뿐 아니라 로그인 사용자가 체크한 전체 유효 영화 ID 를 넘긴다.
  const allMovieIds = new Set(getAllMovieIds());
  const validWatched = watchedIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );
  const validWatchlist = watchlistIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );

  return (
    <SeriesDetail
      series={series}
      initialWatched={validWatched}
      initialRatings={ratings}
      initialReviews={reviews}
      initialWatchlist={validWatchlist}
      initialOverallDone={validWatched.length}
      overallTotal={allMovieIds.size}
      isLoggedIn={user !== null}
      isAdmin={isAdminEmail(user?.email)}
      displayName={user ? getUserDisplayName(user) : ""}
      avatarUrl={user ? getUserAvatarUrl(user) : null}
    />
  );
}
