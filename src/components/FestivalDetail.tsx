"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Festival } from "@/data/festivals";
import {
  providerLabel,
  rememberPendingMovie,
  startOAuthLogin,
  type OAuthProvider,
} from "@/lib/auth-client";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { ArrowLeftIcon, CheckIcon } from "./icons";
import LoginModal, { type LoginNotice } from "./LoginModal";

type Props = {
  festival: Festival;
  initialWatched: string[];
  isLoggedIn: boolean;
};

type Filter = "all" | "unwatched" | "watched";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "unwatched", label: "안 본 영화" },
  { key: "watched", label: "본 영화" },
];

export default function FestivalDetail({
  festival,
  initialWatched,
  isLoggedIn,
}: Props) {
  const [watched, setWatched] = useState<Set<string>>(
    () => new Set(initialWatched)
  );
  const [filter, setFilter] = useState<Filter>("all");
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  // 로그인 유도 모달
  const [modalMovieId, setModalMovieId] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginNotice, setLoginNotice] = useState<LoginNotice>(null);

  const doneCount = useMemo(
    () => festival.movies.filter((m) => watched.has(m.id)).length,
    [festival.movies, watched]
  );

  const filteredMovies = useMemo(() => {
    return festival.movies.filter((m) => {
      const w = watched.has(m.id);
      if (filter === "watched") return w;
      if (filter === "unwatched") return !w;
      return true;
    });
  }, [festival.movies, filter, watched]);

  const modalMovie = modalMovieId
    ? festival.movies.find((m) => m.id === modalMovieId)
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

  return (
    <>
      <div className="detail-top">
        <Link href="/" className="back-btn" aria-label="영화제 목록으로">
          <ArrowLeftIcon className="glyph" />
        </Link>
        <div className="detail-head">
          <h1 className="detail-title">{festival.title}</h1>
          <p className="detail-sub">{festival.subtitle}</p>
        </div>
        <div className="total-badge">
          {isLoggedIn
            ? `${doneCount} / ${festival.movies.length} 봄`
            : `${festival.movies.length}편`}
        </div>
      </div>

      <div className="filter-row">
        <div className="filter-chips" role="group" aria-label="영화 필터">
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              className={`chip${filter === key ? " active" : ""}`}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        {!isLoggedIn && (
          <Link
            href="/me"
            className="login-pill"
            aria-label="로그인하고 내 기록 저장"
          >
            3초 로그인
          </Link>
        )}
      </div>

      <div className="movie-grid">
        {filteredMovies.length === 0 ? (
          <div className="empty-msg">
            {filter === "watched"
              ? "아직 본 영화로 체크한 작품이 없어요."
              : "이 영화제 수상작을 모두 봤어요!"}
          </div>
        ) : (
          filteredMovies.map((m) => {
            const w = watched.has(m.id);
            const busy = pendingIds.has(m.id);
            return (
              <div key={m.id} className={`movie-card${w ? " watched" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="poster"
                  src={`/${m.poster}`}
                  alt={`${m.title} 포스터`}
                  loading="lazy"
                />
                <div className="movie-body">
                  <div>
                    <h3 className="movie-title">{m.title}</h3>
                    <p className="movie-awards">{m.awards}</p>
                    <p className="movie-meta">{m.meta}</p>
                  </div>
                  <button
                    type="button"
                    className={`check-btn${w ? " watched" : ""}`}
                    aria-pressed={w}
                    disabled={busy}
                    aria-busy={busy}
                    onClick={() => toggleWatched(m.id)}
                  >
                    <CheckIcon />
                    <span>{w ? "본 영화" : "봤다면 체크"}</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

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
