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

const BASE_URL = "https://www.awardseen.com";
const FALLBACK_OG_IMAGE = `${BASE_URL}/og-image.png`;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const director = getDirectorBySlug(slug);
  // 없는 감독은 page 에서 notFound() 로 404 를 내려보낸다.
  // (loading 경계가 있으면 스켈레톤이 먼저 스트리밍돼 HTTP 200 + noindex 소프트 404 가 된다)
  if (!director) return { title: "감독을 찾을 수 없어요 | AWARDSEEN", robots: { index: false, follow: false } };
  const span =
    director.years.length > 0
      ? `${director.years[director.years.length - 1]}~${director.years[0]} `
      : "";
  const title = `${director.name} — 감독 수상 이력 | AWARDSEEN`;
  const description = `${span}${director.name} 감독의 영화제 수상작 ${director.total}편을 연도별로 모아 보고 본 영화를 체크하세요.`;
  const canonical = `${BASE_URL}/director/${encodeURIComponent(director.slug)}`;
  const imageUrl = FALLBACK_OG_IMAGE;
  const imageAlt = "AWARDSEEN — 세계 17대 영화제 수상작, 내가 몇 편 봤을까?";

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
