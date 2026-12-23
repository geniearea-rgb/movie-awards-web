import { notFound } from "next/navigation";
import type { Metadata } from "next";
import MovieDetail from "@/components/MovieDetail";
import { getAllMovieIds as getAllDataMovieIds } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { hasActorPage } from "@/lib/actors";
import { getMovieCredits } from "@/lib/credits";
import { getAllMovieIds, getMovieById, type MovieEntry } from "@/lib/movies";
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
  params: Promise<{ id: string }>;
};

/** 포스터 경로 → 공개 절대 URL (비어 있으면 OG 기본 이미지) */
function posterAbsoluteUrl(movie: MovieEntry): string {
  const raw = (movie.poster || "").trim();
  if (!raw) return FALLBACK_OG_IMAGE;
  if (/^https?:\/\//.test(raw)) return raw;
  return `${BASE_URL}/${raw.replace(/^\/+/, "")}`;
}

/** 영화별 메타 설명 — 수상 이력 요약을 앞쪽 영화제부터 이어 붙인다 */
function buildDescription(movie: MovieEntry): string {
  const head = `${movie.title}의 영화제 수상 이력 (${movie.wins.length}개 영화제 회차).`;
  const summaryParts = movie.wins
    .slice(0, 4)
    .map((win) => `${win.shortTitle} ${win.awardsText}`)
    .filter(Boolean);
  if (summaryParts.length === 0) return head;
  const summary = `${summaryParts.join(", ")}${movie.wins.length > 4 ? " 외" : ""}`;
  const full = `${head} ${summary}`;
  return full.length > 160 ? `${full.slice(0, 157)}…` : full;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const movie = getMovieById(id);
  if (!movie) return { title: "AWARDSEEN" };

  const title =
    movie.year !== null
      ? `${movie.title} (${movie.year}) — 수상 내역 | AWARDSEEN`
      : `${movie.title} — 수상 내역 | AWARDSEEN`;
  const description = buildDescription(movie);
  const canonical = `${BASE_URL}/movie/${encodeURIComponent(movie.id)}`;
  const imageUrl = posterAbsoluteUrl(movie);
  const imageAlt =
    imageUrl === FALLBACK_OG_IMAGE
      ? "AWARDSEEN — 세계 17대 영화제 수상작, 내가 몇 편 봤을까?"
      : `${movie.title} 포스터`;

  return {
    title,
    description,
    alternates: { canonical },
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

  return (
    <MovieDetail
      movie={movie}
      credits={credits}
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
  );
}
