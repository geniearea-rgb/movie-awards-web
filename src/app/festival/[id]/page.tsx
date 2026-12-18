import { notFound } from "next/navigation";
import type { Metadata } from "next";
import FestivalDetail from "@/components/FestivalDetail";
import { FESTIVALS, getFestival } from "@/data/festivals";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getCurrentUser, getWatchedMovieIds } from "@/lib/watched";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const festival = getFestival(id);
  if (!festival) return { title: "영화제 BEST" };
  return {
    title: `${festival.title} · 영화제 BEST`,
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

  return (
    <main className="wrap">
      <FestivalDetail
        festival={festival}
        initialWatched={festivalWatched}
        isLoggedIn={user !== null}
      />
    </main>
  );
}
