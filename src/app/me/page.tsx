import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import FloatingBackButton from "@/components/FloatingBackButton";
import Poster from "@/components/Poster";
import SignOutButton from "@/components/SignOutButton";
import UncheckButton from "@/components/UncheckButton";
import { ArrowLeftIcon } from "@/components/icons";
import {
  FESTIVALS,
  findMovie,
  getAllMovieIds,
  getFestivalsSorted,
  type Festival,
  type Movie,
} from "@/data/festivals";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  getUserDisplayName,
  getWatchedMovieIds,
} from "@/lib/watched";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "내 기록 · 어워드 수상",
};

type MePageProps = {
  searchParams: Promise<{ checked?: string; save?: string }>;
};

export default async function MePage({ searchParams }: MePageProps) {
  const { checked, save } = await searchParams;

  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);

  if (!user) {
    redirect("/login");
  }

  const displayName = getUserDisplayName(user);
  const watchedIds = await getWatchedMovieIds(supabase, user.id);
  const watched = new Set(watchedIds);

  const allMovieIds = getAllMovieIds();
  const doneUnique = allMovieIds.filter((id) => watched.has(id)).length;
  const totalUnique = allMovieIds.length;
  const totalPct =
    totalUnique > 0 ? Math.round((doneUnique / totalUnique) * 100) : 0;

  const sortedFestivals = getFestivalsSorted();

  const festivalProgress = sortedFestivals.map((festival) => {
    const done = festival.movies.filter((m) => watched.has(m.id)).length;
    const total = festival.movies.length;
    return {
      festival,
      done,
      total,
      pct: total > 0 ? Math.round((done / total) * 100) : 0,
    };
  });

  const yearGroups: {
    year: number;
    done: number;
    total: number;
    items: typeof festivalProgress;
  }[] = [];
  for (const item of festivalProgress) {
    const year = item.festival.year;
    const existing = yearGroups.find((g) => g.year === year);
    if (existing) {
      existing.done += item.done;
      existing.total += item.total;
      existing.items.push(item);
    } else {
      yearGroups.push({
        year,
        done: item.done,
        total: item.total,
        items: [item],
      });
    }
  }

  // 본 영화를 한 번만 나오게 묶고, 어느 영화제에 올랐는지 함께 표시
  const watchedMovies: { movie: Movie; festivals: Festival[] }[] = [];
  const seen = new Set<string>();
  for (const festival of sortedFestivals) {
    for (const movie of festival.movies) {
      if (!watched.has(movie.id) || seen.has(movie.id)) continue;
      seen.add(movie.id);
      const inFestivals = sortedFestivals.filter((f) =>
        f.movies.some((m) => m.id === movie.id)
      );
      watchedMovies.push({ movie, festivals: inFestivals });
    }
  }

  const savedMovie = checked ? findMovie(checked) : undefined;
  const saveFailed = save === "error";
  const savedOk =
    !saveFailed && savedMovie !== undefined && watched.has(savedMovie.movie.id);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="detail-brand">
            <Link href="/" className="back-link back-link-icon" aria-label="영화제 목록으로">
              <ArrowLeftIcon className="glyph" />
            </Link>
            <h1 className="detail-title">내 기록</h1>
          </div>
          <div className="topbar-actions">
            <SignOutButton />
          </div>
        </div>
      </header>

      <main className="wrap me-wrap">
        {savedOk && savedMovie && (
          <div className="banner success" role="status">
            <span>
              방금 누른 <strong>&lsquo;{savedMovie.movie.title}&rsquo;</strong>를
              내 기록에 저장했어요!
            </span>
            <Link href={`/festival/${savedMovie.festival.id}`}>
              영화제 계속 보기 →
            </Link>
          </div>
        )}

        {saveFailed && (
          <div className="banner error" role="alert">
            로그인은 됐지만 방금 누른 영화를 저장하지 못했어요. Supabase SQL
            Editor에서 <code>supabase/schema.sql</code>을 실행했는지 확인한 뒤
            영화제 화면에서 다시 체크해 주세요.
          </div>
        )}

        <section className="summary-card" aria-label="전체 진행률">
          <div className="summary-top">
            <div>
              <div className="summary-label">
                {displayName} 님의 수상작 정복률
              </div>
              <div className="summary-count">
                <span className="summary-done">{doneUnique}</span> /{" "}
                {totalUnique}편
              </div>
            </div>
            <div className="summary-pct">{totalPct}%</div>
          </div>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${totalPct}%` }} />
          </div>
        </section>

        <h2 className="section-title">
          내가 본 영화
          <span className="section-count">{watchedMovies.length}편</span>
        </h2>

        {watchedMovies.length === 0 ? (
          <div className="empty-msg">
            아직 체크한 영화가 없어요.
            <br />
            영화제를 골라 본 영화를 체크해 보세요!
            <br />
            <Link href="/" className="empty-link">
              영화제 보러 가기
            </Link>
          </div>
        ) : (
          <div className="me-movie-list">
            {watchedMovies.map(({ movie, festivals }) => (
              <div key={movie.id} className="movie-card watched">
                <div className="me-poster">
                  <Poster movie={movie} festival={festivals[0]} />
                </div>
                <div className="movie-body">
                  <div>
                    <h3 className="movie-title">{movie.title}</h3>
                    <p className="movie-meta">{movie.meta}</p>
                    <p className="me-fest-tags">
                      {festivals.map((f) => (
                        <span key={f.id} className="me-fest-tag">
                          {f.shortTitle}
                        </span>
                      ))}
                    </p>
                  </div>
                  <UncheckButton movieId={movie.id} movieTitle={movie.title} />
                </div>
              </div>
            ))}
          </div>
        )}

        <h2 className="section-title">
          영화제별 진행률
          <span className="section-count">{FESTIVALS.length}개 영화제</span>
        </h2>

        <div className="year-progress-list">
          {yearGroups.map((group) => (
            <details
              key={group.year}
              className="year-progress"
              open={group.done > 0 || group.year >= 2025}
            >
              <summary className="year-progress-summary">
                <span className="year-progress-title">
                  {group.year} 수상작
                </span>
                <span className="year-progress-count">
                  <span
                    className={
                      group.done > 0
                        ? "year-progress-done"
                        : "year-progress-zero"
                    }
                  >
                    {group.done}
                  </span>
                  {" / "}
                  {group.total}편
                </span>
              </summary>
              <div className="board-list">
                {group.items.map(({ festival, done, total, pct }) => {
                  const allDone = total > 0 && done === total;
                  return (
                    <Link
                      key={festival.id}
                      href={`/festival/${festival.id}`}
                      className="board-row"
                    >
                      <div className="board-info">
                        <div className="board-title">
                          {festival.shortTitle}
                        </div>
                        <div className="board-sub">{festival.subtitle}</div>
                        <div className="row-progress" aria-hidden="true">
                          <span style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                      <div className="board-right">
                        <span
                          className={`count-pill${allDone ? " all-done" : ""}`}
                        >
                          <span
                            className={`count-done${
                              done > 0 ? " has-watched" : ""
                            }`}
                          >
                            {done}
                          </span>{" "}
                          / {total}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </details>
          ))}
        </div>
      </main>

      <FloatingBackButton />
    </>
  );
}
