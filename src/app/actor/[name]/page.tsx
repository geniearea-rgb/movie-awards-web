import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DirectorDetail from "@/components/DirectorDetail";
import { getAllMovieIds } from "@/data/festivals";
import { getActorByName } from "@/lib/actors";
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

// 출연 수상작 2편 이상인 배우(1,300명 이상)의 정적 페이지가 빌드 때 대량 생산되지 않도록
// 요청 시 서버 렌더로 처리한다. (감독 페이지와 같은 데이터·컴포넌트를 그대로 쓴다)
export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  params: Promise<{ name: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { name } = await params;
  const actor = getActorByName(name);
  if (!actor) return { title: "AWARDSEEN" };
  const span =
    actor.years.length > 0
      ? `${actor.years[actor.years.length - 1]}~${actor.years[0]} `
      : "";
  return {
    title: `${actor.name} 배우 · AWARDSEEN`,
    description: `${span}${actor.name} 배우가 출연한 수상작 ${actor.total}편을 연도별로 모아 보고 본 영화를 체크하세요.`,
    alternates: {
      canonical: `/actor/${encodeURIComponent(actor.name)}`,
    },
  };
}

export default async function ActorPage({ params }: PageProps) {
  const { name } = await params;
  const actor = getActorByName(name);
  if (!actor) notFound();

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const watchedIds = await getWatchedMovieIds(supabase, user?.id ?? null);
  const ratings = await getMovieRatings(supabase, user?.id ?? null);
  const reviews = await getMovieReviews(supabase, user?.id ?? null);
  const watchlistIds = await getWatchlistMovieIds(supabase, user?.id ?? null);

  // 헤더 관람달성률과 클라이언트 동기화가 다른 상세 페이지와 같은 기준을 쓰도록
  // 이 배우뿐 아니라 로그인 사용자가 체크한 전체 유효 영화 ID 를 넘긴다.
  const allMovieIds = new Set(getAllMovieIds());
  const validWatched = watchedIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );
  const validWatchlist = watchlistIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );

  return (
    <DirectorDetail
      director={{
        slug: actor.name,
        name: actor.name,
        entries: actor.entries,
        years: actor.years,
        total: actor.total,
      }}
      kind="actor"
      personPhoto={actor.photo}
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
