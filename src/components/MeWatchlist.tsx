"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { parseMeta } from "@/lib/meta";
import { useLang, useT } from "@/lib/i18n";
import { localizeMovieTitle, useEnData } from "@/lib/i18n-data";
import { movieHref } from "@/lib/movies";
import { useWatched } from "@/lib/use-watched";
import { useWatchlist } from "@/lib/use-watchlist";
import DirectorNames from "./DirectorNames";
import Poster from "./Poster";
import WatchlistButton from "./WatchlistButton";
import { CheckCircleIcon, CircleIcon } from "./icons";
import type { MeMovieItem } from "./MeMovieList";

const INITIAL_VISIBLE = 15;
const PAGE_STEP = 20;

/**
 * /me "찜하기(나중에 볼 영화)" — 내가 본 영화 리스트와 같은 컴팩트 한 줄 리스트.
 * - 줄마다: 포스터·제목(영화가 실린 영화제 화면 `/festival/[id]` 로 이동) · 감독 · 연도
 * - 오른쪽 컨트롤: `본 영화` 체크/해제 pill · `찜 해제` pill(누르면 watchlist 에서 즉시 삭제)
 * - 찜 해제는 Supabase(watchlist) 삭제가 성공했을 때만 목록에서 사라지고,
 *   실패하면 그대로 남은 채 안내 토스트가 뜬다.
 */
export default function MeWatchlist({
  items,
  initialWatchlist,
  initialWatched,
}: {
  items: MeMovieItem[];
  initialWatchlist: string[];
  initialWatched: string[];
}) {
  const t = useT();
  const { lang } = useLang();
  const { core } = useEnData();
  const { watchlist, pendingIds, toggleWatchlist, toast } = useWatchlist(
    initialWatchlist,
    true
  );
  const {
    watched,
    pendingIds: watchedPendingIds,
    toggleWatched,
    toast: watchedToast,
  } = useWatched(initialWatched, true);

  const [visible, setVisible] = useState(INITIAL_VISIBLE);
  const activeToast = toast ?? watchedToast;

  const activeItems = useMemo(
    () => items.filter(({ movie }) => watchlist.has(movie.id)),
    [items, watchlist]
  );
  const paged = activeItems.slice(0, visible);
  const remaining = activeItems.length - paged.length;

  if (activeItems.length === 0) {
    return (
      <>
        <div className="me-list-empty">
          {t(
            "아직 찜한 영화가 없어요. 영화 카드 아래 책갈피 아이콘을 눌러 나중에 볼 영화를 모아 보세요."
          )}
        </div>
        {activeToast && (
          <div className="toast" role="status">
            {t(activeToast)}
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <ul className="me-row-list">
        {paged.map(({ movie, festival }) => {
          const year = parseMeta(movie.meta).year;
          const title = localizeMovieTitle(movie.id, movie.title, lang, core);
          const w = watched.has(movie.id);
          const watchedBusy = watchedPendingIds.has(movie.id);
          const watchBusy = pendingIds.has(movie.id);
          return (
            <li key={movie.id} className="me-row">
              <Link
                href={movieHref(movie.id)}
                className="me-row-poster"
                aria-label={t("{title} 상세 보기", { title })}
              >
                <Poster movie={movie} festival={festival} />
              </Link>

              <div className="me-row-main">
                <Link
                  href={movieHref(movie.id)}
                  className="me-row-title"
                  title={t("{title} 상세 보기", { title })}
                >
                  {title}
                </Link>
                <p className="me-row-director">
                  <DirectorNames meta={movie.meta} />
                </p>
              </div>

              <span
                className="me-row-year"
                aria-label={
                  year
                    ? t("{y}년 개봉", { y: year })
                    : t("개봉 연도 정보 없음")
                }
              >
                {year || "—"}
              </span>

              <div className="me-row-actions">
                <button
                  type="button"
                  className={`state-btn me-watch-btn${w ? " watched" : ""}`}
                  aria-pressed={w}
                  aria-label={
                    w
                      ? t("{title} 본 영화 체크 해제", { title })
                      : t("{title} 본 영화 체크", { title })
                  }
                  disabled={watchedBusy}
                  aria-busy={watchedBusy}
                  onClick={() => toggleWatched(movie.id)}
                >
                  {w ? (
                    <CheckCircleIcon className="state-btn-icon" />
                  ) : (
                    <CircleIcon className="state-btn-icon state-btn-icon-off" />
                  )}
                  <span>{w ? t("본 영화") : t("안 본 영화")}</span>
                </button>
                <WatchlistButton
                  variant="pill"
                  movieTitle={title}
                  active
                  busy={watchBusy}
                  onToggle={() => toggleWatchlist(movie.id)}
                />
              </div>
            </li>
          );
        })}
      </ul>

      {(remaining > 0 || visible > INITIAL_VISIBLE) && (
        <div className="me-more-row">
          {remaining > 0 && (
            <button
              type="button"
              className="me-more-btn"
              onClick={() =>
                setVisible((v) => Math.min(v + PAGE_STEP, activeItems.length))
              }
            >
              {t("더 보기 (+{n}편)", { n: Math.min(PAGE_STEP, remaining) })}
            </button>
          )}
          {visible > INITIAL_VISIBLE && (
            <button
              type="button"
              className="me-more-btn ghost"
              onClick={() => setVisible(INITIAL_VISIBLE)}
            >
              {t("접기")}
            </button>
          )}
        </div>
      )}

      {activeToast && (
        <div className="toast" role="status">
          {t(activeToast)}
        </div>
      )}
    </>
  );
}
