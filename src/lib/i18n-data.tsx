"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getFestivalsSorted, type Festival } from "@/data/festivals";
import { localizeFestivalText, useLang, type Lang } from "@/lib/i18n";
import { formatAwards, parseDirectors, parseMeta, UNKNOWN_DIRECTOR } from "@/lib/meta";
import { normalizeQuery, type SearchHit, type SearchResult } from "@/lib/search";

/**
 * AWARDSEEN 2단계 — 영문 콘텐츠 번역 데이터(제목·인물·수상명·줄거리)의 지연 로딩.
 *
 * - `public/data/en/core.json` (영화 제목 · 인물 영문명 · 수상 부문 영문 토큰) 과
 *   `public/data/en/synopses.json` (영화 ID → 영문 줄거리) 은 정적 JSON 이고,
 *   `lang === "en"` 일 때만 브라우저가 가져온다(한국어 모드에서는 요청 자체가 없다).
 * - 한 번 가져온 데이터는 메모리 캐시 + 중복 요청 방지(같은 Promise 공유)로 재사용한다.
 * - 영문 데이터를 아직 못 가져온 순간에는 기존 한국어 문자열을 그대로 그려
 *   화면이 비지 않게 하고, 도착하면 그 자리에서 영문으로 바뀐다.
 * - 원본 데이터(`festivals.ts` · `credits.json` · `synopses.json`)와 URL 은 건드리지 않는다.
 */

export type EnCore = {
  titles: Record<string, string>;
  people: Record<string, string>;
  awards: Record<string, string>;
};

export type EnSynopses = Record<string, string>;

const CORE_URL = "/data/en/core.json";
const SYN_URL = "/data/en/synopses.json";

let corePromise: Promise<EnCore | null> | null = null;
let synPromise: Promise<EnSynopses | null> | null = null;

/** 영문 핵심 데이터(제목·인물·수상명) 로딩 — 프로세스(탭)당 한 번만 요청한다. */
export function loadEnCore(): Promise<EnCore | null> {
  if (!corePromise) {
    corePromise = fetch(CORE_URL, { cache: "force-cache" })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((json) => {
        if (json && typeof json === "object" && json.titles && json.people && json.awards) {
          return json as EnCore;
        }
        return null;
      });
  }
  return corePromise;
}

/** 영문 줄거리 로딩 — 영문 모드에서 영화 상세를 열 때만(또는 검색 등에서) 부른다. */
export function loadEnSynopses(): Promise<EnSynopses | null> {
  if (!synPromise) {
    synPromise = fetch(SYN_URL, { cache: "force-cache" })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
      .then((json) => (json && typeof json === "object" ? (json as EnSynopses) : null));
  }
  return synPromise;
}

type EnDataValue = {
  core: EnCore | null;
  synopses: EnSynopses | null;
  /** 영문 줄거리 파일을 필요할 때 한 번만 내려받게 한다 */
  ensureSynopses: () => void;
};

const EnDataContext = createContext<EnDataValue>({
  core: null,
  synopses: null,
  ensureSynopses: () => {},
});

export function EnDataProvider({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  const [core, setCore] = useState<EnCore | null>(null);
  const [synopses, setSynopses] = useState<EnSynopses | null>(null);
  const synRequestedRef = useRef(false);

  // ENG 로 전환(또는 영문 브라우저 첫 방문)될 때만 core.json 을 가져온다.
  useEffect(() => {
    if (lang !== "en" || core) return;
    let alive = true;
    loadEnCore().then((next) => {
      if (alive && next) setCore(next);
    });
    return () => {
      alive = false;
    };
  }, [lang, core]);

  const ensureSynopses = useCallback(() => {
    if (synRequestedRef.current || synopses) return;
    synRequestedRef.current = true;
    loadEnSynopses().then((next) => {
      if (next) setSynopses(next);
      else synRequestedRef.current = false;
    });
  }, [synopses]);

  const value = useMemo<EnDataValue>(
    () => ({ core, synopses, ensureSynopses }),
    [core, synopses, ensureSynopses]
  );

  return <EnDataContext.Provider value={value}>{children}</EnDataContext.Provider>;
}

export function useEnData(): EnDataValue {
  return useContext(EnDataContext);
}

/* ============================================================
   조회 도우미 (순수 함수) — ko 이거나 영문 데이터가 아직 없으면 원문 그대로
   ============================================================ */

const norm = (value: string) => value.normalize("NFC").trim();

/** 영화 제목 — 영문 모드에서 영문 제목이 있으면 그것, 없으면 원래 제목 */
export function localizeMovieTitle(
  movieId: string,
  koTitle: string,
  lang: Lang,
  core: EnCore | null
): string {
  if (lang !== "en" || !core) return koTitle;
  return core.titles[movieId] ?? koTitle;
}

/** 인물 이름 — 영문 모드에서 영문명이 있으면 그것, 없으면 원래 이름 */
export function localizePersonName(
  name: string,
  lang: Lang,
  core: EnCore | null
): string {
  if (lang !== "en" || !core) return name;
  return core.people[norm(name)] ?? name;
}

/** 수상 부문 토큰 하나 ("여우조연상(제니퍼 허드슨)" → "Best Supporting Actress (Jennifer Hudson)") */
export function localizeAwardToken(
  token: string,
  lang: Lang,
  core: EnCore | null
): string {
  if (lang !== "en" || !core) return token;
  return core.awards[norm(token)] ?? token;
}

/** 수상 내역 문자열을 UI 가 쓰는 그대로(”, ”로 이어 붙임) 영문화한다. */
export function localizeAwardsText(
  rawAwards: string,
  lang: Lang,
  core: EnCore | null
): string {
  if (lang !== "en" || !core) return formatAwards(rawAwards);
  return (rawAwards || "")
    .split(" · ")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((token) => core.awards[norm(token)] ?? token)
    .join(", ");
}

/** 수상 내역 원문("작품상 · 감독상")의 구분자까지 유지한 채 영문화 — 히어로 배너용 */
export function localizeAwardsRaw(
  rawAwards: string,
  lang: Lang,
  core: EnCore | null
): string {
  if (lang !== "en" || !core) return rawAwards;
  return (rawAwards || "")
    .split(" · ")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((token) => core.awards[norm(token)] ?? token)
    .join(" · ");
}

/** "나홍진 감독" / "매기 강 · 크리스 애펠한스 감독" → 영문 ("Na Hong-jin", "Maggie Kang · Chris Appelhans") */
export function localizeDirectorDisplay(
  display: string,
  lang: Lang,
  core: EnCore | null
): string {
  if (lang !== "en" || !core) return display;
  if (display === UNKNOWN_DIRECTOR) return "Director unknown";
  const base = display.replace(/\s*감독$/, "").trim();
  return base
    .split(/\s*[·,]\s*/)
    .map((name) => name.trim())
    .filter(Boolean)
    .map((name) => core.people[norm(name)] ?? name)
    .join(" · ");
}

/** 감독 이름 목록을 영문으로 */
export function localizeDirectorNames(
  names: string[],
  lang: Lang,
  core: EnCore | null
): string[] {
  if (lang !== "en" || !core) return names;
  return names.map((name) => core.people[norm(name)] ?? name);
}

/**
 * 영문 검색 — 영문 제목·영문 감독명·영문 수상명·영문 영화제명(및 연도)과 대조한다.
 * 한국어 검색어를 입력한 경우를 위해 원문 제목·수상명도 함께 대조한다(기존 검색과 동일한 fallback).
 */
export function searchMoviesEn(
  rawQuery: string,
  core: EnCore | null
): SearchResult[] {
  const query = normalizeQuery(rawQuery);
  if (!query) return [];

  const festivals = getFestivalsSorted();
  const results: SearchResult[] = [];
  const byMovieId = new Map<string, SearchResult>();

  const festivalEnText = (festival: Festival) =>
    normalizeQuery(
      `${localizeFestivalText(festival.shortTitle, "en")} ${localizeFestivalText(
        festival.title,
        "en"
      )} ${localizeFestivalText(festival.subtitle, "en")} ${festival.date} ${
        festival.year
      }`
    );

  const festivalKoText = (festival: Festival) =>
    normalizeQuery(
      `${festival.shortTitle} ${festival.title} ${festival.subtitle} ${festival.date}`
    );

  for (const festival of festivals) {
    const festivalMatched =
      festivalEnText(festival).includes(query) ||
      festivalKoText(festival).includes(query);
    for (const festivalMovie of festival.movies) {
      const { names, year } = parseDirectors(festivalMovie.meta);
      const directorEn = (core ? localizeDirectorNames(names, "en", core) : names).join(" ");
      const titleEn = core?.titles[festivalMovie.id] ?? "";
      const awardsEn = core
        ? (festivalMovie.awards || "")
            .split(" · ")
            .map((part) => part.trim())
            .filter(Boolean)
            .map((token) => core.awards[norm(token)] ?? token)
            .join(" ")
        : "";
      const haystack = normalizeQuery(
        `${titleEn} ${festivalMovie.title} ${directorEn} ${festivalMovie.meta} ${awardsEn} ${festivalMovie.awards} ${year}`
      );
      if (!festivalMatched && !haystack.includes(query)) continue;

      let result = byMovieId.get(festivalMovie.id);
      if (!result) {
        result = { movie: festivalMovie, hits: [] };
        byMovieId.set(festivalMovie.id, result);
        results.push(result);
      }
      result.hits.push({ festival, movie: festivalMovie } as SearchHit);
    }
  }
  return results;
}

/** parseMeta 결과에서 연도만 뽑는 기존 유틸 호출을 감싼다 */
export function movieMetaYear(meta: string): string {
  return parseMeta(meta).year;
}
