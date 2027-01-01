import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import SeriesDetail from "@/components/SeriesDetail";
import { getAllMovieIds } from "@/data/festivals";
import { getSeriesNote } from "@/data/series-notes";
import { isAdminEmail } from "@/lib/admin";
import { getSeries } from "@/lib/festival-series";
import { getMovieRatings } from "@/lib/ratings";
import { getMovieReviews } from "@/lib/reviews";
import {
  buildSeriesDescription,
  buildSeriesJsonLd,
  buildSeriesTitle,
  OG_IMAGE,
  seriesPath,
} from "@/lib/seo";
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
  if (!series) {
    return { title: "AWARDSEEN", robots: { index: false, follow: false } };
  }
  const title = buildSeriesTitle(series);
  const description = buildSeriesDescription(series);
  const canonical = seriesPath(series.slug);
  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: "AWARDSEEN",
      title,
      description,
      url: canonical,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

export default async function AwardSeriesPage({ params }: PageProps) {
  const { series: slug } = await params;
  const series = getSeries(slug);
  if (!series) notFound();

  // 시리즈 고유 해설(3~5문장) — 이 페이지에서만 읽어 클라이언트 컴포넌트로 props 전달
  const note = getSeriesNote(series.slug) ?? null;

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
    <>
      <SeriesDetail
        series={series}
        note={note}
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
      <JsonLd data={buildSeriesJsonLd(series, buildSeriesDescription(series))} />
    </>
  );
}
