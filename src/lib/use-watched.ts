"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { rememberPendingMovie } from "@/lib/auth-client";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

/**
 * 본 영화 체크 상태 + Supabase(watched_movies) 저장.
 * - 비로그인 상태에서 체크하면 누른 영화(ma_pending_movie)를 기억하고 /login으로 이동
 * - 로그인 상태에서는 기존과 동일하게 watched_movies에 upsert / delete
 */
export function useWatched(initialWatched: string[], isLoggedIn: boolean) {
  const router = useRouter();
  const [watched, setWatched] = useState<Set<string>>(
    () => new Set(initialWatched)
  );
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function toggleWatched(movieId: string) {
    if (!isLoggedIn) {
      // 방금 누른 영화를 기억해 두고 로그인 페이지로 이동 → Google 로그인 → /auth/callback에서 자동 저장
      rememberPendingMovie(movieId);
      router.push("/login");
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
        rememberPendingMovie(movieId);
        router.push("/login");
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

  return { watched, pendingIds, toggleWatched, toast, setToast };
}
