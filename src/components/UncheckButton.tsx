"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { removeFromWatchedSnapshot } from "@/lib/watched-sync";

type Props = {
  movieId: string;
  movieTitle: string;
};

export default function UncheckButton({ movieId, movieTitle }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUncheck() {
    if (busy) return;

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase 연결이 없어요.");
      return;
    }

    setBusy(true);
    setError(null);
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      const userId = userData.user?.id;
      if (userError || !userId) {
        setError("로그인이 풀렸어요. 다시 로그인해 주세요.");
        return;
      }

      const { error: deleteError } = await supabase
        .from("watched_movies")
        .delete()
        .eq("user_id", userId)
        .eq("movie_id", movieId);

      if (deleteError) throw deleteError;
      removeFromWatchedSnapshot(movieId);
      router.refresh();
    } catch (err) {
      console.error("[watched_movies] delete failed:", err);
      setError("체크 해제에 실패했어요. 다시 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="uncheck-wrap">
      <button
        type="button"
        className="uncheck-btn"
        onClick={handleUncheck}
        disabled={busy}
        aria-label={`${movieTitle} 체크 해제`}
      >
        {busy ? "해제 중..." : "체크 해제"}
      </button>
      {error && (
        <span className="uncheck-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
