import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DirectorDetail from "@/components/DirectorDetail";
import { getAllMovieIds } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { DIRECTORS, getDirectorBySlug } from "@/lib/directors";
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
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const director = getDirectorBySlug(slug);
  if (!director) return { title: "AWARDSEEN" };
  const span =
    director.years.length > 0
      ? `${director.years[director.years.length - 1]}~${director.years[0]} `
      : "";
  return {
    title: `${director.name} 감독 · AWARDSEEN`,
    description: `${span}${director.name} 감독의 수상작 ${director.total}편을 연도별로 모아 보고 본 영화를 체크하세요.`,
    alternates: {
      canonical: `/director/${encodeURIComponent(director.slug)}`,
    },
  };
}

export function generateStaticParams() {
  return DIRECTORS.map((director) => ({ slug: director.slug }));
}

export default async function DirectorPage({ params }: PageProps) {
  const { slug } = await params;
  const director = getDirectorBySlug(slug);
  if (!director) notFound();

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const watchedIds = await getWatchedMovieIds(supabase, user?.id ?? null);
  const ratings = await getMovieRatings(supabase, user?.id ?? null);
  const reviews = await getMovieReviews(supabase, user?.id ?? null);
  const watchlistIds = await getWatchlistMovieIds(supabase, user?.id ?? null);

  // 헤더 관람달성률과 클라이언트 동기화가 다른 상세 페이지와 같은 기준을 쓰도록
  // 이 감독뿐 아니라 로그인 사용자가 체크한 전체 유효 영화 ID 를 넘긴다.
  const allMovieIds = new Set(getAllMovieIds());
  const validWatched = watchedIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );
  const validWatchlist = watchlistIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );

  return (
    <DirectorDetail
      director={director}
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
