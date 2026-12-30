"use client";

import { useEffect, useState } from "react";
import type { Festival, Movie } from "@/data/festivals";
import { localizeFestivalText, useLang, useT } from "@/lib/i18n";
import {
  localizeDirectorDisplay,
  localizeMovieTitle,
  useEnData,
} from "@/lib/i18n-data";
import { parseMeta } from "@/lib/meta";
import SafePosterImg from "./SafePosterImg";

/** 포스터 폴백(TypoPoster)에 필요한 회차 정보만 요구한다 (감독 페이지는 가벼운 대표 회차를 넘긴다) */
export type PosterFestival = Pick<
  Festival,
  "id" | "shortTitle" | "date" | "trophy"
>;

type Props = {
  movie: Movie;
  festival: PosterFestival;
  className?: string;
  /** 카드 배경처럼 포스터 안의 문구를 줄여야 하는 곳 */
  variant?: "poster" | "background";
  eager?: boolean;
};

/**
 * 영화 포스터.
 * - 2025~2026: public/posters/ 의 로컬 이미지
 * - 2000~2024: public/posters/{영화 id}.jpg 로컬 이미지
 * - poster가 비어 있거나 이미지를 못 불러오면(onError) SafePosterImg 가
 *   최대 3번 자동 재시도(?r=1·2·3)하고, 그래도 실패하면 다크 시네마틱
 *   타이포그래피 포스터를 대신 그려 깨진 이미지가 절대 보이지 않게 한다.
 */
export default function Poster({
  movie,
  festival,
  className = "",
  variant = "poster",
  eager = false,
}: Props) {
  const t = useT();
  const { lang } = useLang();
  const { core } = useEnData();
  const [failed, setFailed] = useState(false);
  const raw = (movie.poster || "").trim();
  const src = raw
    ? /^(https?:)?\/\//.test(raw) || raw.startsWith("/")
      ? raw
      : `/${raw}`
    : "";
  const title = localizeMovieTitle(movie.id, movie.title, lang, core);

  // 다른 작품으로 바뀌면(같은 인스턴스 재사용) 폴백 상태를 되돌린다
  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <TypoPoster
        movie={movie}
        festival={festival}
        className={className}
        variant={variant}
      />
    );
  }

  return (
    <SafePosterImg
      src={src}
      alt={t("{title} 포스터", { title })}
      className={`poster-img ${className}`}
      eager={eager}
      surface={variant === "background"}
      onFailed={() => setFailed(true)}
    />
  );
}

export function TypoPoster({
  movie,
  festival,
  className = "",
  variant = "poster",
}: {
  movie: Movie;
  festival: PosterFestival;
  className?: string;
  variant?: "poster" | "background";
}) {
  const { lang } = useLang();
  const { core } = useEnData();
  const t = useT();
  const { director, year } = parseMeta(movie.meta);
  const title = localizeMovieTitle(movie.id, movie.title, lang, core);
  const directorText = localizeDirectorDisplay(director, lang, core);
  const awards = (movie.awards || "")
    .split(" · ")
    .map((a) => a.trim())
    .filter(Boolean);
  const shownAwards =
    lang === "en" && core
      ? awards
          .map((tok) => core.awards[tok.normalize("NFC").trim()] ?? tok)
          .slice(0, 2)
      : awards.slice(0, 2);

  return (
    <div
      className={`typo-poster trophy-${festival.trophy}${
        variant === "background" ? " as-bg" : ""
      } ${className}`}
      role="img"
      aria-label={t("{title} 포스터", { title })}
    >
      <span className="typo-poster-glow" aria-hidden="true" />
      <div className="typo-poster-top">
        <span className="typo-poster-fest">
          {localizeFestivalText(festival.shortTitle, lang)}
        </span>
        <span className="typo-poster-date">{festival.date}</span>
      </div>
      <div className="typo-poster-body">
        <h3 className="typo-poster-title">{title}</h3>
        <p className="typo-poster-credit">
          {directorText}
          {year ? ` · ${year}` : ""}
        </p>
      </div>
      <div className="typo-poster-foot">
        {shownAwards.map((a, i) => (
          <span key={i} className="typo-poster-award">
            {a}
          </span>
        ))}
      </div>
      {year && (
        <span className="typo-poster-watermark" aria-hidden="true">
          {year}
        </span>
      )}
    </div>
  );
}
