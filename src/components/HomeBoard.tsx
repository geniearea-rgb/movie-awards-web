"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  getAllMovieIds,
  getFestivalYears,
  getFestivalsSorted,
  TROPHY_IMAGES,
  type Festival,
} from "@/data/festivals";
import { searchMovies } from "@/lib/search";
import {
  providerLabel,
  rememberPendingMovie,
  startOAuthLogin,
  type OAuthProvider,
} from "@/lib/auth-client";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { CheckIcon, ChevronDownIcon, GoldTrophyIcon } from "./icons";
import LoginModal, { type LoginNotice } from "./LoginModal";
import SignOutButton from "./SignOutButton";

type Props = {
  initialWatched: string[];
  isLoggedIn: boolean;
  displayName: string;
  authError?: string | null;
};

function DonutGauge({ done, total }: { done: number; total: number }) {
  const size = 48;
  const stroke = 5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0;
  const dash = circumference * ratio;

  return (
    <div className="gauge" aria-hidden="true">
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#404040"
          strokeWidth={stroke}
        />
        {ratio > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#00E600"
            strokeWidth={stroke}
            strokeDasharray={`${dash} ${circumference - dash}`}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )}
      </svg>
      <span className="gauge-label">
        <span className="gauge-done">{done}</span>/{total}
      </span>
    </div>
  );
}

function FestivalCard({
  festival,
  done,
  total,
}: {
  festival: Festival;
  done: number;
  total: number;
}) {
  const trophy = TROPHY_IMAGES[festival.trophy];

  return (
    <Link
      href={`/festival/${festival.id}`}
      className={`festival-card${total > 0 && done === total ? " all-done" : ""}`}
      aria-label={`${festival.shortTitle} ${festival.date}, ${total}편 중 ${done}편 봄`}
    >
      <div className="festival-card-top">
        <h3 className="festival-card-title">{festival.shortTitle}</h3>
        <p className="festival-card-date">{festival.date}</p>
      </div>
      <DonutGauge done={done} total={total} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="festival-trophy"
        src={trophy.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
    </Link>
  );
}

export default function HomeBoard({
  initialWatched,
  isLoggedIn,
  displayName,
  authError,
}: Props) {
  const sortedFestivals = useMemo(() => getFestivalsSorted(), []);
  const years = useMemo(() => getFestivalYears(), []);
  const allMovieIds = useMemo(() => getAllMovieIds(), []);

  const [watched, setWatched] = useState<Set<string>>(
    () => new Set(initialWatched)
  );
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [toast, setToast] = useState<string | null>(null);

  // 로그인 유도 모달
  const [modalMovieId, setModalMovieId] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginNotice, setLoginNotice] = useState<LoginNotice>(null);

  const safeQuery = query.trim();
  const isSearching = safeQuery.length > 0;
  const searchResults = useMemo(
    () => (isSearching ? searchMovies(safeQuery) : []),
    [safeQuery, isSearching]
  );

  const watchedCount = useMemo(
    () => allMovieIds.filter((id) => watched.has(id)).length,
    [allMovieIds, watched]
  );

  const activeYear = years.includes(Number(yearFilter)) ? yearFilter : "all";
  const visibleYears =
    activeYear === "all" ? years : years.filter((y) => String(y) === activeYear);

  const modalMovie = modalMovieId
    ? sortedFestivals
        .flatMap((f) => f.movies)
        .find((m) => m.id === modalMovieId)
    : undefined;

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // OAuth 페이지에서 뒤로 돌아왔을 때 버튼이 잠긴 채 남지 않도록
  useEffect(() => {
    const onPageShow = () => setLoginBusy(false);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  function openLoginModal(movieId: string) {
    setLoginNotice(null);
    setLoginBusy(false);
    setModalMovieId(movieId);
  }

  function closeLoginModal() {
    if (loginBusy) return;
    setModalMovieId(null);
    setLoginNotice(null);
  }

  async function handleLogin(provider: OAuthProvider) {
    if (!modalMovieId) return;

    // 방금 누르려던 영화를 기억해 두고 OAuth 진행
    rememberPendingMovie(modalMovieId);
    setLoginNotice(null);
    setLoginBusy(true);

    const result = await startOAuthLogin(provider);
    if (result.ok) {
      // 브라우저가 공급자 로그인 화면으로 이동한다. 성공 후 /auth/callback → /me 흐름.
      return;
    }

    setLoginBusy(false);
    if (result.reason === "not_configured") {
      setLoginNotice({ kind: "config" });
    } else {
      setLoginNotice({
        kind: "error",
        text: `로그인 창을 열지 못했어요. Supabase Authentication에서 ${providerLabel(
          provider
        )} 로그인이 켜져 있는지 확인해 주세요. (${result.message})`,
      });
    }
  }

  async function toggleWatched(movieId: string) {
    if (!isLoggedIn) {
      openLoginModal(movieId);
      return;
    }
    if (pendingIds.has(movieId)) return;

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setToast("Supabase가 연결되지 않아 기록을 저장할 수 없어요.");
      return;
    }

    const wasWatched = watched.has(movieId);

    // 먼저 화면에 반영하고, 실패하면 되돌린다.
    setWatched((prev) => {
      const next = new Set(prev);
      if (wasWatched) next.delete(movieId);
      else next.add(movieId);
      return next;
    });
    setPendingIds((prev) => new Set(prev).add(movieId));

    const revert = () => {
      setWatched((prev) => {
        const next = new Set(prev);
        if (wasWatched) next.add(movieId);
        else next.delete(movieId);
        return next;
      });
    };

    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      const userId = userData.user?.id;

      if (userError || !userId) {
        revert();
        setToast("로그인이 만료됐어요. 다시 로그인해 주세요.");
        openLoginModal(movieId);
        return;
      }

      if (wasWatched) {
        const { error } = await supabase
          .from("watched_movies")
          .delete()
          .eq("user_id", userId)
          .eq("movie_id", movieId);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("watched_movies")
          .upsert(
            { user_id: userId, movie_id: movieId },
            { onConflict: "user_id,movie_id", ignoreDuplicates: true }
          );
        if (error) throw error;
      }
    } catch (err) {
      console.error("[watched_movies] save failed:", err);
      revert();
      setToast("저장에 실패했어요. 잠시 후 다시 시도해 주세요.");
    } finally {
      setPendingIds((prev) => {
        const next = new Set(prev);
        next.delete(movieId);
        return next;
      });
    }
  }

  const searchMovieCount = searchResults.length;
  const searchFestivalHitCount = searchResults.reduce(
    (sum, result) => sum + result.hits.length,
    0
  );

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand" aria-label="어워드 수상 홈으로">
            <GoldTrophyIcon className="brand-icon" />
            <span className="brand-name">어워드 수상</span>
          </Link>

          <div className="topbar-actions">
            <div className="search-field">
              <input
                className="search-input"
                type="text"
                inputMode="search"
                enterKeyHint="search"
                placeholder="검색"
                aria-label="영화 제목, 감독, 수상 내역 검색"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setQuery("");
                }}
                autoComplete="off"
                spellCheck={false}
              />
              {query.length > 0 && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="검색어 지우기"
                  onClick={() => setQuery("")}
                >
                  ×
                </button>
              )}
            </div>

            {isLoggedIn ? (
              <div className="user-area">
                <span className="total-badge">
                  {watchedCount} / {allMovieIds.length} 봄
                </span>
                <Link
                  href="/me"
                  className="avatar-btn"
                  aria-label="내 기록 보기"
                  title={`${displayName} 님의 내 기록`}
                >
                  {displayName.slice(0, 1)}
                </Link>
                <SignOutButton />
              </div>
            ) : (
              <Link href="/me" className="login-cta">
                로그인
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="wrap home-wrap">
        {authError && (
          <div className="banner error" role="alert">
            {authError}
          </div>
        )}

        {isSearching ? (
          <section aria-label="검색 결과">
            <div className="section-head">
              <h2 className="section-heading">
                &lsquo;{safeQuery}&rsquo; 검색 결과
                <span className="search-count">
                  {searchMovieCount}편 · {searchFestivalHitCount}개 수상
                </span>
              </h2>
            </div>

            {searchResults.length === 0 ? (
              <div className="empty-msg">
                &lsquo;{safeQuery}&rsquo;에 맞는 수상작이 없어요.
                <br />
                영화 제목·감독·수상 내역으로 다시 검색해 보세요.
              </div>
            ) : (
              <div className="search-list">
                {searchResults.map(({ movie, hits }) => {
                  const w = watched.has(movie.id);
                  const busy = pendingIds.has(movie.id);
                  return (
                    <article
                      key={movie.id}
                      className={`search-card${w ? " watched" : ""}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="search-poster"
                        src={`/${movie.poster}`}
                        alt={`${movie.title} 포스터`}
                        loading="lazy"
                      />
                      <div className="search-body">
                        <div className="search-head">
                          <div className="search-title-wrap">
                            <h3 className="search-title">{movie.title}</h3>
                            <p className="search-meta">{movie.meta}</p>
                          </div>
                          <button
                            type="button"
                            className={`check-btn${w ? " watched" : ""}`}
                            aria-pressed={w}
                            disabled={busy}
                            aria-busy={busy}
                            onClick={() => toggleWatched(movie.id)}
                          >
                            <CheckIcon />
                            <span>{w ? "본 영화" : "봤다면 체크"}</span>
                          </button>
                        </div>

                        <ul className="search-hits">
                          {hits.map(({ festival, movie: festivalMovie }) => (
                            <li key={festival.id}>
                              <Link
                                href={`/festival/${festival.id}`}
                                className="search-hit"
                              >
                                <span className="search-hit-head">
                                  <span className="search-hit-name">
                                    {festival.shortTitle}
                                  </span>
                                  <span className="search-hit-date">
                                    {festival.date}
                                  </span>
                                </span>
                                <span className="search-hit-awards">
                                  {festivalMovie.awards}
                                </span>
                                <span className="search-hit-go">
                                  영화제 보기 →
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <>
            {visibleYears.map((year, index) => {
              const festivals = sortedFestivals.filter((f) => f.year === year);
              return (
                <section key={year} className="year-section">
                  <div className="section-head">
                    <h2 className="section-heading">{year} 수상작</h2>
                    {index === 0 && (
                      <div className="year-filter">
                        <select
                          className="year-select"
                          aria-label="연도 선택"
                          value={activeYear}
                          onChange={(event) =>
                            setYearFilter(event.target.value)
                          }
                        >
                          <option value="all">전체</option>
                          {years.map((y) => (
                            <option key={y} value={String(y)}>
                              {y}
                            </option>
                          ))}
                        </select>
                        <ChevronDownIcon className="year-select-caret" />
                      </div>
                    )}
                  </div>

                  <div className="festival-grid">
                    {festivals.map((festival) => {
                      const done = festival.movies.filter((m) =>
                        watched.has(m.id)
                      ).length;
                      return (
                        <FestivalCard
                          key={festival.id}
                          festival={festival}
                          done={done}
                          total={festival.movies.length}
                        />
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {!isLoggedIn && (
              <p className="home-foot">
                로그인 없이 구경할 수 있어요. 본 영화를 체크하면 Google·Kakao
                3초 로그인 뒤 내 계정에 저장돼요.
              </p>
            )}
          </>
        )}
      </main>

      <LoginModal
        open={modalMovieId !== null}
        movieTitle={modalMovie?.title}
        busy={loginBusy}
        notice={loginNotice}
        onClose={closeLoginModal}
        onLogin={handleLogin}
      />

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
