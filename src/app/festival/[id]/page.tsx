import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FestivalDetail from "@/components/FestivalDetail";
import { FESTIVALS, getAllMovieIds, getFestival } from "@/data/festivals";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getUserAvatarUrl,
  getUserDisplayName,
  getWatchedMovieIds,
} from "@/lib/watched";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const festival = getFestival(id);
  if (!festival) return { title: "어워드 수상" };
  return {
    title: `${festival.shortTitle} · 어워드 수상`,
    description: `${festival.subtitle} 수상작 ${festival.movies.length}편을 포스터로 모아 보고 본 영화를 체크하세요.`,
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

  const festivalMovieIds = new Set(festival.movies.map((m) => m.id));
  const festivalWatched = watchedIds.filter((movieId) =>
    festivalMovieIds.has(movieId)
  );

  const allMovieIds = new Set(getAllMovieIds());
  const initialOverallDone = watchedIds.filter((movieId) =>
    allMovieIds.has(movieId)
  ).length;

  return (
    <FestivalDetail
      festival={festival}
      initialWatched={festivalWatched}
      initialOverallDone={initialOverallDone}
      overallTotal={allMovieIds.size}
      isLoggedIn={user !== null}
      displayName={user ? getUserDisplayName(user) : ""}
      avatarUrl={user ? getUserAvatarUrl(user) : null}
    />
  );
}
