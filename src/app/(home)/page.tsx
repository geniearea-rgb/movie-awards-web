import HomeBoard from "@/components/HomeBoard";
import JsonLd from "@/components/JsonLd";
import { findMovie, getAllMovieIds } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { FESTIVAL_SERIES } from "@/lib/festival-series";
import { getMovieRatings } from "@/lib/ratings";
import { buildHomeDescription, buildHomeJsonLd } from "@/lib/seo";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getUserAvatarUrl,
  getUserDisplayName,
  getWatchedMovieIds,
} from "@/lib/watched";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type HomePageProps = {
  searchParams: Promise<{
    auth_error?: string;
    checked?: string;
    save?: string;
  }>;
};

function authErrorText(code: string): string {
  if (code === "cancelled") return "로그인이 취소됐어요. 다시 시도해 주세요.";
  if (code === "config") {
    return "아직 Supabase 환경변수가 설정되지 않았어요. 설정 방법은 README.md를 확인해 주세요.";
  }
  return "로그인에 실패했어요. 잠시 후 다시 시도해 주세요.";
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { auth_error, checked, save } = await searchParams;

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const watchedIds = await getWatchedMovieIds(supabase, user?.id ?? null);
  const ratings = await getMovieRatings(supabase, user?.id ?? null);

  // 로그인 직후 /auth/callback 에서 돌아올 때: 방금 누른 영화가 저장됐는지 배너로 알려 준다.
  const savedMovie = checked ? findMovie(checked) : undefined;
  const saveFailed = save === "error";
  const savedTitle =
    !saveFailed &&
    savedMovie !== undefined &&
    watchedIds.includes(savedMovie.movie.id)
      ? savedMovie.movie.title
      : null;

  // 홈(연도별 뷰) 랜덤 셔플 시드 — 이 페이지는 force-dynamic 이라 요청(새로고침)마다 서버에서
  // 새로 만든다. HomeBoard 는 이 시드로만 섞기 때문에 SSR HTML 과 하이드레이션 결과가 100% 같다.
  const homeShuffleSeed = Math.floor(Math.random() * 0x100000000) >>> 0;

  // 홈 구조화 데이터(WebSite·Organization) — 화면에는 보이지 않는 <script type="application/ld+json">
  const homeJsonLd = buildHomeJsonLd(
    buildHomeDescription(FESTIVAL_SERIES.length, getAllMovieIds().length)
  );

  return (
    <>
      <HomeBoard
        initialWatched={watchedIds}
        initialRatings={ratings}
        isLoggedIn={user !== null}
        isAdmin={isAdminEmail(user?.email)}
        displayName={user ? getUserDisplayName(user) : ""}
        avatarUrl={user ? getUserAvatarUrl(user) : null}
        authError={auth_error ? authErrorText(auth_error) : null}
        savedTitle={savedTitle}
        saveFailed={saveFailed}
        shuffleSeed={homeShuffleSeed}
      />
      <JsonLd data={homeJsonLd} />
    </>
  );
}
