import type { Metadata } from "next";
import { redirect } from "next/navigation";
import WatchlistDetail, {
  type WatchlistItem,
} from "@/components/WatchlistDetail";
import type { PosterFestival } from "@/components/Poster";
import { getAllMovieIds, getFestivalsSorted } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { getMovieRatings } from "@/lib/ratings";
import { getMovieReviews } from "@/lib/reviews";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getWatchedMovieIds,
} from "@/lib/watched";
import { getWatchlistState } from "@/lib/watchlist";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "보고싶은 영화 · AWARDSEEN",
  alternates: { canonical: "/watchlist" },
};

/**
 * /watchlist — 「보고싶은 영화」 페이지.
 * 로그인 사용자가 찜하기(bookmark) 해 둔 영화를 /festival/[id] 와 같은 5열 포스터 그리드로 보여 준다.
 * - 비로그인 접근은 /login 으로 보낸다.
 * - watchlist 테이블이 아직 없으면(SQL 미실행) 안내 문구 폴백을 보여 준다.
 */
export default async function WatchlistPage() {
  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);

  if (!user) {
    redirect("/login");
  }

  const [watchlistState, watchedIds, ratings, reviews] = await Promise.all([
    getWatchlistState(supabase, user.id),
    getWatchedMovieIds(supabase, user.id),
    getMovieRatings(supabase, user.id),
    getMovieReviews(supabase, user.id),
  ]);

  const allMovieIds = new Set(getAllMovieIds());
  const validWatchlist = watchlistState.ids.filter((id) => allMovieIds.has(id));
  const validWatched = watchedIds.filter((id) => allMovieIds.has(id));

  // 찜한 영화를 영화제 카드 순서대로 1편씩 (같은 영화가 여러 영화제에 있어도 1장으로 묶고,
  // 가장 최근 회차의 수상 내역을 대표로 보여 준다).
  const sortedFestivals = getFestivalsSorted();
  const watchlistIdSet = new Set(validWatchlist);
  const seen = new Set<string>();
  const items: WatchlistItem[] = [];
  if (watchlistIdSet.size > 0) {
    for (const festival of sortedFestivals) {
      for (const movie of festival.movies) {
        if (!watchlistIdSet.has(movie.id) || seen.has(movie.id)) continue;
        seen.add(movie.id);
        const lightFestival: PosterFestival = {
          id: festival.id,
          shortTitle: festival.shortTitle,
          date: festival.date,
          trophy: festival.trophy,
        };
        items.push({ movie, festival: lightFestival });
      }
    }
  }

  return (
    <WatchlistDetail
      items={items}
      initialWatchlist={validWatchlist}
      initialWatched={validWatched}
      initialRatings={ratings}
      initialReviews={reviews}
      missingTable={watchlistState.missingTable}
      isAdmin={isAdminEmail(user.email)}
    />
  );
}
