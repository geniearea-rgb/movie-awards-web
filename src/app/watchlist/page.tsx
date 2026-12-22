import type { Metadata } from "next";
import WatchlistDetail, {
  type WatchlistItem,
} from "@/components/WatchlistDetail";
import type { PosterFestival } from "@/components/Poster";
import { getAllMovieIds, getFestivalsSorted } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { getMovieRatings, type RatingMap } from "@/lib/ratings";
import { getMovieReviews, type ReviewMap } from "@/lib/reviews";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getWatchedMovieIds,
} from "@/lib/watched";
import { getWatchlistState, type WatchlistState } from "@/lib/watchlist";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "보고싶은 영화 · AWARDSEEN",
  alternates: { canonical: "/watchlist" },
};

/**
 * /watchlist — 「보고싶은 영화」 페이지.
 * 로그인 사용자가 찜하기(bookmark) 해 둔 영화를 /festival/[id] 와 같은 5열 포스터 그리드로 보여 준다.
 * - 비로그인 접근은 /login 으로 보내지 않고 빈 상태(총 0편) 미리보기를 그대로 보여 준다.
 *   이때 DB·로컬 캐시는 읽지 않으며 쓰기(찜·별점·한줄평·본 영화)는 훅/컨트롤이 /login 으로 보낸다.
 * - watchlist 테이블이 아직 없으면(SQL 미실행) 안내 문구 폴백을 보여 준다.
 */
export default async function WatchlistPage() {
  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const isLoggedIn = user !== null;

  // 비로그인: 어떤 사용자의 기록도 조회하지 않고 모두 빈 값으로 내린다.
  const [watchlistState, watchedIds, ratings, reviews]: [
    WatchlistState,
    string[],
    RatingMap,
    ReviewMap
  ] = user
    ? await Promise.all([
        getWatchlistState(supabase, user.id),
        getWatchedMovieIds(supabase, user.id),
        getMovieRatings(supabase, user.id),
        getMovieReviews(supabase, user.id),
      ])
    : [{ ids: [], missingTable: false, error: false }, [], {}, {}];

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
      isAdmin={isAdminEmail(user?.email)}
      isLoggedIn={isLoggedIn}
    />
  );
}
