import Link from "next/link";
import { getAllMovieIds, FESTIVALS } from "@/data/festivals";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getCurrentUser, getUserDisplayName, getWatchedMovieIds } from "@/lib/watched";
import { ChevronRightIcon, TrophyIcon } from "@/components/icons";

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

  const watched = new Set(watchedIds);
  const allMovieIds = getAllMovieIds();
  const watchedTotal = allMovieIds.filter((id) => watched.has(id)).length;
  const displayName = user ? getUserDisplayName(user) : "";

  return (
    <main className="wrap">
      <header className="header">
        <div className="header-left">
          <TrophyIcon className="header-icon" />
          <div>
            <h1 className="title">영화제 BEST</h1>
            <p className="sub">
              영화제를 눌러 수상작을 확인하고 본 영화는 체크하세요
            </p>
          </div>
        </div>

        <div className="header-right">
          {user ? (
            <>
              <div className="total-badge">
                {watchedTotal} / {allMovieIds.length} 봄
              </div>
              <Link
                href="/me"
                className="avatar-btn"
                aria-label="내 기록 보기"
                title={`${displayName} 님의 내 기록`}
              >
                {displayName.slice(0, 1)}
              </Link>
            </>
          ) : (
            <Link href="/me" className="login-pill">
              로그인
            </Link>
          )}
        </div>
      </header>

      {auth_error && (
        <div className="banner error" role="alert">
          {authErrorText(auth_error)}
        </div>
      )}

      <div className="board-list">
        {FESTIVALS.map((festival) => {
          const done = festival.movies.filter((m) => watched.has(m.id)).length;
          const total = festival.movies.length;
          const allDone = total > 0 && done === total;
          const pct = total > 0 ? Math.round((done / total) * 100) : 0;

          return (
            <Link
              key={festival.id}
              href={`/festival/${festival.id}`}
              className="board-row"
            >
              <div className="board-info">
                <div className="board-title">{festival.title}</div>
                <div className="board-sub">{festival.subtitle}</div>
                {user && (
                  <div className="row-progress" aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                )}
              </div>
              <div className="board-right">
                <span className={`count-pill${allDone ? " all-done" : ""}`}>
                  {user ? (
                    <>
                      <span
                        className={`count-done${done > 0 ? " has-watched" : ""}`}
                      >
                        {done}
                      </span>{" "}
                      / {total}
                    </>
                  ) : (
                    <>{total}편</>
                  )}
                </span>
                <ChevronRightIcon className="glyph" />
              </div>
            </Link>
          );
        })}
      </div>

      {!user && (
        <p className="home-foot">
          로그인 없이 구경할 수 있어요. 본 영화를 체크하면 Google·Kakao 3초
          로그인 뒤 내 계정에 저장돼요.
        </p>
      )}
    </main>
  );
}
