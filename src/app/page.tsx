import HomeBoard from "@/components/HomeBoard";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getCurrentUser, getUserDisplayName, getWatchedMovieIds } from "@/lib/watched";

export const dynamic = "force-dynamic";

type HomePageProps = {
  searchParams: Promise<{ auth_error?: string }>;
};

function authErrorText(code: string): string {
  if (code === "cancelled") return "로그인이 취소됐어요. 다시 시도해 주세요.";
  if (code === "config") {
    return "아직 Supabase 환경변수가 설정되지 않았어요. 설정 방법은 README.md를 확인해 주세요.";
  }
  return "로그인에 실패했어요. 잠시 후 다시 시도해 주세요.";
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { auth_error } = await searchParams;

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const watchedIds = await getWatchedMovieIds(supabase, user?.id ?? null);

  return (
    <HomeBoard
      initialWatched={watchedIds}
      isLoggedIn={user !== null}
      displayName={user ? getUserDisplayName(user) : ""}
      authError={auth_error ? authErrorText(auth_error) : null}
    />
  );
}
