import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DirectorDetail from "@/components/DirectorDetail";
import JsonLd from "@/components/JsonLd";
import { getAllMovieIds } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { getMovieCredits } from "@/lib/credits";
import {
  DIRECTORS,
  getDirectorBySlug,
  type Director,
} from "@/lib/directors";
import { getMovieRatings } from "@/lib/ratings";
import { getMovieReviews } from "@/lib/reviews";
import {
  absoluteUrl,
  buildPersonDescription,
  buildPersonJsonLd,
  buildPersonTitle,
  directorPath,
  moviePath,
  OG_IMAGE_ALT,
  personHighlights,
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
  params: Promise<{ slug: string }>;
};

/** credits.json 에서 이 감독의 프로필 사진(위키미디어 공용 160px)을 찾는다 — 없으면 undefined */
function findDirectorPhoto(director: Director): string | undefined {
  for (const entry of director.entries) {
    const credits = getMovieCredits(entry.movie.id);
    const match = credits?.directors.find(
      (person) => person.name === director.name && person.photo
    );
    if (match?.photo) return match.photo;
  }
  return undefined;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const director = getDirectorBySlug(slug);
  // 없는 감독은 page 에서 notFound() 로 404 를 내려보낸다.
  // (loading 경계가 있으면 스켈레톤이 먼저 스트리밍돼 HTTP 200 + noindex 소프트 404 가 된다)
  if (!director) return { title: "감독을 찾을 수 없어요 | AWARDSEEN", robots: { index: false, follow: false } };
  const highlights = personHighlights("director", director.name, director.entries);
  const title = buildPersonTitle("director", director.name, director.total);
  const description = buildPersonDescription(
    "director",
    director.name,
    director.total,
    director.years,
    highlights
  );
  const canonical = directorPath(director.slug);
  const photo = findDirectorPhoto(director);
  const imageUrl = photo ? absoluteUrl(photo) : FALLBACK_OG_IMAGE;
  const imageAlt =
    imageUrl === FALLBACK_OG_IMAGE ? OG_IMAGE_ALT : `${director.name} 감독 프로필`;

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

  // 구조화 데이터(Person JSON-LD) — 화면에는 보이지 않는 <script type="application/ld+json">
  const highlights = personHighlights("director", director.name, director.entries);
  const description = buildPersonDescription(
    "director",
    director.name,
    director.total,
    director.years,
    highlights
  );
  const personJsonLd = buildPersonJsonLd({
    kind: "director",
    name: director.name,
    canonical: directorPath(director.slug),
    photo: findDirectorPhoto(director),
    description,
    knownFor: highlights.slice(0, 5).map((highlight) => ({
      title: highlight.entry.movie.title,
      url: moviePath(highlight.entry.movie.id),
    })),
  });

  return (
    <>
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
      <JsonLd data={personJsonLd} />
    </>
  );
}
