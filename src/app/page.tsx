import HomeBoard from "@/components/HomeBoard";
import { findMovie } from "@/data/festivals";
import { isAdminEmail } from "@/lib/admin";
import { pickRandomHomeViewMode, pickRandomShuffleSeed } from "@/lib/home-view";
import { getMovieRatings } from "@/lib/ratings";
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

  // 홈 진입·새로고침마다 하단 수상작 보드(연도별/영화제별) 중 하나를 랜덤으로 고른다.
  // force-dynamic 페이지라 매 요청 서버에서 새로 고르고, 그 값을 초기 상태로 내려 주어
  // 서버 HTML 과 클라이언트 하이드레이션이 항상 같다(하이드레이션 불일치·깜빡임 없음).
  const initialMode = pickRandomHomeViewMode();
  // 영화제별 섹션 위아래 순서를 새로고침마다 섞는 시드 — 이 요청에서 함께 뽑아 내려 주고,
  // 클라이언트는 같은 시드로 결정론적 셔플을 다시 계산해 SSR HTML과 순서가 100% 같다.
  const shuffleSeed = pickRandomShuffleSeed();

  return (
    <HomeBoard
      initialMode={initialMode}
      shuffleSeed={shuffleSeed}
      initialWatched={watchedIds}
      initialRatings={ratings}
      isLoggedIn={user !== null}
      isAdmin={isAdminEmail(user?.email)}
      displayName={user ? getUserDisplayName(user) : ""}
      avatarUrl={user ? getUserAvatarUrl(user) : null}
      authError={auth_error ? authErrorText(auth_error) : null}
      savedTitle={savedTitle}
      saveFailed={saveFailed}
    />
  );
}
