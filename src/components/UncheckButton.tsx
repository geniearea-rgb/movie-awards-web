"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useT } from "@/lib/i18n";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { removeFromWatchedSnapshot } from "@/lib/watched-sync";
import { CheckCircleIcon } from "./icons";

type Props = {
  movieId: string;
  movieTitle: string;
};

/**
 * /me "내가 본 영화" 리스트의 체크 해제 버튼.
 * - 다른 페이지의 `✔ 본 영화` 토글 버튼(`.state-btn.watched`)과 같은 디자인
 *   (다크 pill + #15FF00 초록 체크 원 + 초록 텍스트)으로 표시한다.
 * - 높이는 같은 줄의 별점 배지 · 연필 한줄평 버튼과 같은 32px 로 맞춘다.
 * - 누르면 watched_movies 에서 해당 영화를 지우고 router.refresh() 로 /me 를 갱신한다.
 */
export default function UncheckButton({ movieId, movieTitle }: Props) {
  const router = useRouter();
  const t = useT();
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
        className="state-btn watched me-watch-btn"
        onClick={handleUncheck}
        disabled={busy}
        aria-busy={busy}
        aria-pressed={true}
        aria-label={t("{title} 본 영화 체크 해제", { title: movieTitle })}
        title={t("클릭하면 본 영화에서 해제")}
      >
        <CheckCircleIcon className="state-btn-icon" />
        <span>{busy ? t("해제 중…") : t("본 영화")}</span>
      </button>
      {error && (
        <span className="uncheck-error" role="alert">
          {t(error)}
        </span>
      )}
    </div>
  );
}
