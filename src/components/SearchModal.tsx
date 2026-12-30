"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { localizeFestivalText, useLang, useT } from "@/lib/i18n";
import {
  localizeAwardsText,
  localizeMovieTitle,
  searchMoviesEn,
  useEnData,
} from "@/lib/i18n-data";
import { movieHref } from "@/lib/movies";
import type { RatingMap } from "@/lib/ratings";
import { searchMovies } from "@/lib/search";
import { CheckCircleIcon, CircleIcon, CloseIcon, SearchIcon } from "./icons";
import DirectorNames from "./DirectorNames";
import Poster from "./Poster";
import RatingControl from "./RatingControl";

type Props = {
  open: boolean;
  onClose: () => void;
  watched: Set<string>;
  pendingIds: Set<string>;
  onToggle: (movieId: string) => void;
  ratings: RatingMap;
  ratingPendingIds: Set<string>;
  onRate: (movieId: string, rating: number) => void;
  isLoggedIn: boolean;
  /** 영화제 상세로 이동하기 직전 호출 (홈 스크롤 위치 저장용) */
  onOpenFestival?: () => void;
};

const SUGGESTIONS_KO = ["청룡", "황금종려상", "봉준호", "아카데미", "2024"];
/** 영문 모드 제안 검색어 — 영문 제목·영화제·수상명·감독명·연도로 바로 결과가 나오는 것들 */
const SUGGESTIONS_EN = ["Parasite", "Cannes", "Best Picture", "Na Hong-jin", "2026"];

export default function SearchModal({
  open,
  onClose,
  watched,
  pendingIds,
  onToggle,
  ratings,
  ratingPendingIds,
  onRate,
  isLoggedIn,
  onOpenFestival,
}: Props) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { lang } = useLang();
  const t = useT();
  const { core } = useEnData();
  const suggestions = lang === "en" ? SUGGESTIONS_EN : SUGGESTIONS_KO;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  const safeQuery = query.trim();
  const results = useMemo(
    () =>
      open && safeQuery
        ? lang === "en"
          ? searchMoviesEn(safeQuery, core)
          : searchMovies(safeQuery)
        : [],
    [open, safeQuery, lang, core]
  );
  const hitCount = results.reduce((sum, r) => sum + r.hits.length, 0);

  if (!open) return null;

  return (
    <div
      className="search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t("수상작 검색")}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="search-sheet">
        <div className="search-bar">
          <SearchIcon className="search-bar-icon" />
          <input
            ref={inputRef}
            className="search-input"
            type="text"
            inputMode="search"
            enterKeyHint="search"
            placeholder={t("영화 제목, 감독, 영화제, 수상명 검색")}
            aria-label={t("영화 제목, 감독, 영화제, 수상명 검색")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          {query.length > 0 && (
            <button
              type="button"
              className="search-clear"
              aria-label={t("검색어 지우기")}
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            >
              <CloseIcon className="search-clear-icon" />
            </button>
          )}
          <button
            type="button"
            className="search-close"
            aria-label={t("검색 닫기")}
            onClick={onClose}
          >
            {t("닫기")}
          </button>
        </div>

        {safeQuery ? (
          <div className="search-results">
            <p className="search-summary" role="status">
              {t("‘{q}’ 검색 결과 · {n}편 / {m}개 수상", {
                q: safeQuery,
                n: results.length,
                m: hitCount,
              })}
            </p>
            {results.length === 0 ? (
              <div className="empty-msg">
                {t("‘{q}’에 맞는 수상작이 없어요.", { q: safeQuery })}
                <br />
                {t("영화 제목·감독·영화제·수상명으로 다시 검색해 보세요.")}
              </div>
            ) : (
              results.map(({ movie, hits }) => {
                const w = watched.has(movie.id);
                const busy = pendingIds.has(movie.id);
                const title = localizeMovieTitle(movie.id, movie.title, lang, core);
                return (
                  <article
                    key={movie.id}
                    className={`search-result${w ? " watched" : ""}`}
                  >
                    <Link
                      href={movieHref(movie.id)}
                      className="search-result-poster"
                      aria-label={t("{title} 상세 보기", { title })}
                      onClick={() => {
                        onOpenFestival?.();
                        onClose();
                      }}
                    >
                      <Poster movie={movie} festival={hits[0].festival} />
                    </Link>
                    <div className="search-result-body">
                      <div className="search-result-head">
                        <div className="search-result-title-wrap">
                          <h3 className="search-result-title">
                            <Link
                              href={movieHref(movie.id)}
                              className="search-result-title-link"
                              onClick={() => {
                                onOpenFestival?.();
                                onClose();
                              }}
                            >
                              {title}
                            </Link>
                          </h3>
                          <p className="search-result-meta">
                            <DirectorNames
                              meta={movie.meta}
                              showYear
                              onNavigate={onClose}
                            />
                          </p>
                        </div>
                        <div className="search-result-actions">
                          <RatingControl
                            variant="inline"
                            movieId={movie.id}
                            movieTitle={title}
                            rating={ratings[movie.id]}
                            onRate={onRate}
                            isLoggedIn={isLoggedIn}
                            busy={ratingPendingIds.has(movie.id)}
                          />
                          <button
                            type="button"
                            className={`state-btn state-btn-sm${w ? " watched" : ""}`}
                            aria-pressed={w}
                            disabled={busy}
                            aria-busy={busy}
                            onClick={() => onToggle(movie.id)}
                          >
                            {w ? (
                              <CheckCircleIcon className="state-btn-icon" />
                            ) : (
                              <CircleIcon className="state-btn-icon state-btn-icon-off" />
                            )}
                            <span>{w ? t("본 영화") : t("안 본 영화")}</span>
                          </button>
                        </div>
                      </div>

                      <ul className="search-hits">
                        {hits.map(({ festival, movie: festivalMovie }) => (
                          <li key={festival.id}>
                            <Link
                              href={`/festival/${festival.id}`}
                              className="search-hit"
                              onClick={() => {
                                onOpenFestival?.();
                                onClose();
                              }}
                            >
                              <span className="search-hit-head">
                                <span className="search-hit-fest">
                                  {localizeFestivalText(
                                    festival.shortTitle,
                                    lang
                                  )}
                                </span>
                                <span className="search-hit-date">
                                  {festival.date}
                                </span>
                              </span>
                              <span className="search-hit-awards">
                                {localizeAwardsText(festivalMovie.awards, lang, core)}
                              </span>
                              <span className="search-hit-go">
                                {t("영화제 보기 →")}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        ) : (
          <div className="search-empty">
            <p className="search-empty-text">
              {t(
                "보고 싶은 수상작을 찾아보세요. 영화 제목·감독·영화제·수상명으로 검색할 수 있어요."
              )}
            </p>
            <div className="search-suggestions">
              {suggestions.map((word) => (
                <button
                  key={word}
                  type="button"
                  className="search-suggestion"
                  onClick={() => {
                    setQuery(word);
                    inputRef.current?.focus();
                  }}
                >
                  {word}
                </button>
              ))}
            </div>
            {!isLoggedIn && (
              <p className="search-empty-note">
                {t(
                  "로그인하면 검색 결과에서 바로 ‘본 영화’ 체크와 별점을 남길 수 있어요."
                )}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
