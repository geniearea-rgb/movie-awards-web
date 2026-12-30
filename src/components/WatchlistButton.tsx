"use client";

import type { MouseEvent } from "react";
import { useT } from "@/lib/i18n";
import { BookmarkClockIcon } from "./icons";

type Props = {
  movieTitle: string;
  active: boolean;
  busy?: boolean;
  onToggle: () => void;
  /**
   * poster: 포스터 카드 아래 메타 영역 오른쪽 끝 (투명 배경 아이콘)
   * round:  감독 가로 카드 컨트롤 줄 (원형 다크 버튼)
   * pill:   /me 찜하기 리스트 (아이콘 + "찜 해제" 글자 pill)
   */
  variant?: "poster" | "round" | "pill";
};

/**
 * 찜하기(나중에 볼 영화) 버튼.
 * - 누르면 부모의 toggleWatchlist 로 넘긴다. 비로그인 클릭 시 훅에서 토글·저장 없이
 *   즉시 router.push("/login") 한다.
 * - 미찜: 밝은 라인 책갈피 + 시계 / 찜 완료: #ffbe0b 노란 액센트로 채움 (호버 시 살짝 밝아짐)
 */
export default function WatchlistButton({
  movieTitle,
  active,
  busy = false,
  onToggle,
  variant = "poster",
}: Props) {
  const t = useT();
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onToggle();
  };

  return (
    <button
      type="button"
      className={`watchlist-btn watchlist-btn-${variant}${active ? " active" : ""}`}
      aria-pressed={active}
      aria-label={
        active
          ? t("{title} 찜 해제", { title: movieTitle })
          : t("{title} 찜하기", { title: movieTitle })
      }
      title={active ? t("찜 해제") : t("나중에 볼 영화로 찜하기")}
      disabled={busy}
      aria-busy={busy}
      onClick={handleClick}
    >
      <BookmarkClockIcon className="watchlist-glyph" />
      {variant === "pill" && (
        <span className="watchlist-btn-label">
          {active ? t("찜 해제") : t("찜하기")}
        </span>
      )}
    </button>
  );
}
