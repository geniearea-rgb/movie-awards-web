import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import MovieDetail from "@/components/MovieDetail";
import { getAllMovieIds as getAllDataMovieIds } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { hasActorPage } from "@/lib/actors";
import { getMovieCredits } from "@/lib/credits";
import { getAllMovieIds, getMovieById, type MovieEntry } from "@/lib/movies";
import { getMovieRatings } from "@/lib/ratings";
import { getMovieReviews } from "@/lib/reviews";
import { getMovieSynopsis } from "@/lib/synopses";
import {
  absoluteUrl,
  actorPath,
  buildMovieDescription,
  buildMovieJsonLd,
  buildMovieTitle,
  moviePath,
  OG_IMAGE_ALT,
  SITE_URL,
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

const FALLBACK_OG_IMAGE = `${SITE_URL}/og-image.png`;

type PageProps = {
  params: Promise<{ id: string }>;
};

/** 포스터 경로 → 공개 절대 URL (비어 있으면 OG 기본 이미지) */
function posterAbsoluteUrl(movie: MovieEntry): string {
  const raw = (movie.poster || "").trim();
  if (!raw) return FALLBACK_OG_IMAGE;
  return absoluteUrl(raw);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const movie = getMovieById(id);
  if (!movie) return { title: "AWARDSEEN" };

  // 제목·설명 문구는 src/lib/seo.ts 에서 데이터 기반으로 만들고,
  // Open Graph·Twitter Card 도 같은 문구로 맞춘다.
  const credits = getMovieCredits(movie.id);
  const synopsis = getMovieSynopsis(movie.id);
  const title = buildMovieTitle(movie);
  const description = buildMovieDescription(movie, credits, {
    trailer: Boolean(movie.trailerId),
    synopsis,
  });
  const canonical = moviePath(movie.id);
  const imageUrl = posterAbsoluteUrl(movie);
  const imageAlt =
    imageUrl === FALLBACK_OG_IMAGE ? OG_IMAGE_ALT : `${movie.title} 포스터`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      type: "video.movie",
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
  return getAllMovieIds().map((id) => ({ id }));
}

export default async function MoviePage({ params }: PageProps) {
  const { id } = await params;
  const movie = getMovieById(id);
  if (!movie) notFound();

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const watchedIds = await getWatchedMovieIds(supabase, user?.id ?? null);
  const ratings = await getMovieRatings(supabase, user?.id ?? null);
  const reviews = await getMovieReviews(supabase, user?.id ?? null);
  const watchlistIds = await getWatchlistMovieIds(supabase, user?.id ?? null);

  // 헤더 관람달성률과 클라이언트 동기화를 다른 상세 페이지와 같은 기준으로 맞춘다.
  const allMovieIds = new Set(getAllDataMovieIds());
  const validWatched = watchedIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );
  const validWatchlist = watchlistIds.filter((movieId) =>
    allMovieIds.has(movieId)
  );

  const credits = getMovieCredits(movie.id);
  // 출연 수상작이 2편 이상인 배우만 배우 페이지(`/actor/[name]`)로 연결한다.
  const clickableCast = credits
    ? credits.cast.filter((person) => hasActorPage(person.name)).map((person) => person.name)
    : [];

  // 구조화 데이터(Movie JSON-LD) — 화면에는 보이지 않는 <script type="application/ld+json">
  const synopsis = getMovieSynopsis(movie.id);
  const baseDescription = buildMovieDescription(movie, credits, {
    trailer: Boolean(movie.trailerId),
  });
  // 줄거리가 있으면 JSON-LD 설명은 줄거리 + 기존 수상·감독·출연 설명을 그대로 잇는다.
  const description = synopsis ? `${synopsis} ${baseDescription}`.trim() : baseDescription;
  const jsonLdActors = (credits?.cast ?? []).map((person) => ({
    name: person.name,
    url: clickableCast.includes(person.name) ? actorPath(person.name) : undefined,
  }));

  return (
    <>
      <MovieDetail
        movie={movie}
        credits={credits}
        synopsis={synopsis}
        clickableCast={clickableCast}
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
      <JsonLd data={buildMovieJsonLd(movie, description, jsonLdActors)} />
    </>
  );
}
