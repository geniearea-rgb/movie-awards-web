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

const BASE_URL = "https://www.awardseen.com";
const FALLBACK_OG_IMAGE = `${BASE_URL}/og-image.png`;

type PageProps = {
  params: Promise<{ name: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { name } = await params;
  const actor = getActorByName(name);
  // 없는 배우(출연 수상작 1편 이하 포함)는 page 에서 notFound() 로 404 를 내려보낸다.
  // (loading 경계가 있으면 스켈레톤이 먼저 스트리밍돼 HTTP 200 + noindex 소프트 404 가 된다)
  if (!actor) return { title: "배우를 찾을 수 없어요 | AWARDSEEN", robots: { index: false, follow: false } };
  const span =
    actor.years.length > 0
      ? `${actor.years[actor.years.length - 1]}~${actor.years[0]} `
      : "";
  const title = `${actor.name} — 배우 출연 수상작 | AWARDSEEN`;
  const description = `${span}${actor.name} 배우가 출연한 영화제 수상작 ${actor.total}편을 연도별로 모아 보고 본 영화를 체크하세요.`;
  const canonical = `${BASE_URL}/actor/${encodeURIComponent(actor.name)}`;
  const imageUrl = actor.photo
    ? /^https?:\/\//.test(actor.photo)
      ? actor.photo
      : `${BASE_URL}/${actor.photo.replace(/^\/+/, "")}`
    : FALLBACK_OG_IMAGE;
  const imageAlt =
    imageUrl === FALLBACK_OG_IMAGE
      ? "AWARDSEEN — 세계 17대 영화제 수상작, 내가 몇 편 봤을까?"
      : `${actor.name} 프로필`;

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
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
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
