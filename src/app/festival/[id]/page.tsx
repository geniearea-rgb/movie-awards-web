import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FestivalDetail from "@/components/FestivalDetail";
import { FESTIVALS, getAllMovieIds, getFestival } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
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
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const festival = getFestival(id);
  if (!festival) return { title: "AWARDSEEN" };
  return {
    title: `${festival.shortTitle} · AWARDSEEN`,
    description: `${festival.subtitle} 수상작 ${festival.movies.length}편을 포스터로 모아 보고 본 영화를 체크하세요.`,
    alternates: { canonical: `/festival/${encodeURIComponent(festival.id)}` },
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
  );
}
