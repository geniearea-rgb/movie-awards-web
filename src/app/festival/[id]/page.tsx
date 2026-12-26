import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FestivalDetail from "@/components/FestivalDetail";
import JsonLd from "@/components/JsonLd";
import { FESTIVALS, getAllMovieIds, getFestival } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { getMovieRatings } from "@/lib/ratings";
import { getMovieReviews } from "@/lib/reviews";
import {
  buildFestivalDescription,
  buildFestivalJsonLd,
  buildFestivalTitle,
  festivalPath,
  OG_IMAGE,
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
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const festival = getFestival(id);
  if (!festival) {
    return { title: "AWARDSEEN", robots: { index: false, follow: false } };
  }
  const title = buildFestivalTitle(festival);
  const description = buildFestivalDescription(festival);
  const canonical = festivalPath(festival.id);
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

export function generateStaticParams() {
  return FESTIVALS.map((festival) => ({ id: festival.id }));
}

export default async function FestivalPage({ params }: PageProps) {
  const { id } = await params;
  const festival = getFestival(id);
  if (!festival) notFound();

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const watchedIds = await getWatchedMovieIds(supabase, user?.id ?? null);
  const ratings = await getMovieRatings(supabase, user?.id ?? null);
  const reviews = await getMovieReviews(supabase, user?.id ?? null);
  const watchlistIds = await getWatchlistMovieIds(supabase, user?.id ?? null);

  // 헤더의 전체 관람달성률(initialOverallDone + 이 영화제 체크 변화량)을 정확히 계산하고
  // 클라이언트 동기화(Supabase 재조회)와 같은 기준으로 맞추기 위해, 이 영화제뿐 아니라
  // 로그인 사용자가 체크한 전체 영화 ID 를 넘긴다.
  const allMovieIds = new Set(getAllMovieIds());
  const validWatched = watchedIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );
  const validWatchlist = watchlistIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );

  return (
    <>
      <FestivalDetail
        festival={festival}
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
      <JsonLd data={buildFestivalJsonLd(festival, buildFestivalDescription(festival))} />
    </>
  );
}
