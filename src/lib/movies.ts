import {
  FESTIVALS,
  type Festival,
  type Movie,
  type TrophyKey,
} from "@/data/festivals";
import { getTrailerId } from "@/data/trailers";
import { FESTIVAL_SERIES_META } from "@/lib/festival-series";
import {
  directorHref,
  formatAwards,
  parseDirectors,
  parseMeta,
  slugifyDirectorName,
} from "@/lib/meta";

/**
 * 영화별 상세 페이지(`/movie/[id]`) 데이터 도우미.
 *
 * `src/data/festivals.ts` 의 회차별 영화 항목을 기존 `movie.id` 기준으로 집계한다.
 * - 같은 영화가 여러 영화제에서 수상해도 1편으로 묶고 모든 수상 기록을 최신순으로 보관한다.
 * - 기존 영화·영화제 ID와 데이터는 읽기만 하며 절대 변경하지 않는다(Supabase 체크 기록 호환).
 * - 감독 표시는 기존 `parseDirectors` / `parseMeta`, 수상 내역 표시는 `formatAwards` 를 재사용한다.
 */

export type MovieWin = {
  /** 영화제 회차 ID (예: "oscar-22") — `/festival/{festivalId}` 링크 */
  festivalId: string;
  /** 영화제 시리즈 슬러그 (예: "oscar") — `/award/{series}` */
  series: string;
  /** 영화제 시리즈 이름 (예: "아카데미 시상식") */
  seriesName: string;
  /** 회차 제목 (예: "22 아카데미 시상식") */
  festivalTitle: string;
  /** 짧은 회차 제목 (예: "94회 아카데미 시상식") */
  shortTitle: string;
  /** 원본 부제 (예: "제94회 아카데미 시상식 · 2022.03") */
  subtitle: string;
  /** 시상 연월 "YYYY.MM" */
  date: string;
  /** 시상 연도 */
  year: number;
  trophy: TrophyKey;
  /** 원본 수상 내역 ("작품상 · 감독상") */
  awards: string;
  /** 수상 부문 목록 (["작품상", "감독상"]) */
  awardsList: string[];
  /** 알약·한 줄 표시용 ("작품상, 감독상") */
  awardsText: string;
  /** 수상 부문 수 */
  awardCount: number;
};

export type MovieDirector = {
  /** 감독 이름 (데이터 표기 그대로) */
  name: string;
  /** 감독 페이지 URL 슬러그 */
  slug: string;
  /** 감독 페이지 경로 (`/director/{slug}`, 퍼센트 인코딩 포함) */
  href: string;
};

/** 포스터 폴백(TypoPoster)에 넘기는 대표 회차 정보 */
export type MoviePosterFestival = {
  id: string;
  shortTitle: string;
  date: string;
  trophy: TrophyKey;
};

export type SameDirectorMovie = {
  id: string;
  title: string;
  meta: string;
  poster: string;
  /** 개봉 연도 (meta 마지막 "YYYY") */
  year: number | null;
  /** Poster 컴포넌트용 대표 영화 항목 */
  movie: Movie;
  /** Poster 컴포넌트용 대표 회차 (가장 최근 수상) */
  festival: MoviePosterFestival;
  /** 이 영화가 수상한 영화제 회차 수 */
  winCount: number;
  /** 수상한 영화제 시리즈 수 */
  festivalCount: number;
};

export type MovieEntry = {
  id: string;
  title: string;
  /** "감독 · 연도" 원문 */
  meta: string;
  /** public/ 기준 포스터 경로 (비어 있으면 타이포그래피 포스터) */
  poster: string;
  /** 개봉 연도 (meta 의 4자리 연도, 없으면 null) */
  year: number | null;
  /** 대표 회차의 원본 영화 항목 (Poster 컴포넌트·폴백용) */
  movie: Movie;
  /** 대표 회차 (가장 최근 수상) — Poster 폴백용 */
  primary: MoviePosterFestival;
  /** 기존 parseMeta 결과의 감독 표시 문구 ("봉준호 감독") */
  directorDisplay: string;
  /** 개별 감독 목록 (공동 감독이면 2명 이상) */
  directors: MovieDirector[];
  /** 이 영화가 수상한 모든 영화제 회차 (시상 연도·시상일 최신순) */
  wins: MovieWin[];
  /** 수상한 고유 영화제(시리즈) 수 */
  totalFestivals: number;
  /** 수상한 영화제 회차 수 (= wins.length) */
  totalEditions: number;
  /** 수상 부문 수 합계 */
  totalAwardMentions: number;
  /** 같은 감독의 다른 수상작 (최대 10편, 자기 자신 제외) */
  sameDirectorMovies: SameDirectorMovie[];
  /** 공식 YouTube 예고편 videoId (없으면 undefined) */
  trailerId?: string;
};

type RawRecord = { festival: Festival; movie: Movie };

/** 영화 ID → 이 영화가 등장한 모든 회차 (데이터 등장 순서) */
const RAW_BY_ID = new Map<string, RawRecord[]>();
for (const festival of FESTIVALS) {
  for (const movie of festival.movies) {
    const list = RAW_BY_ID.get(movie.id);
    if (list) list.push({ festival, movie });
    else RAW_BY_ID.set(movie.id, [{ festival, movie }]);
  }
}

/** 트로피 키 → 영화제 시리즈 (슬러그·이름) */
const SERIES_BY_TROPHY = new Map<TrophyKey, { slug: string; name: string }>(
  FESTIVAL_SERIES_META.map(
    (series) =>
      [series.trophy, { slug: series.slug, name: series.name }] as const
  )
);

/** 수상 기록 정렬: 시상 연도 최신순 → 시상 연월 최신순 → 회차 ID */
function compareRecords(a: RawRecord, b: RawRecord): number {
  if (a.festival.year !== b.festival.year) {
    return b.festival.year - a.festival.year;
  }
  const byDate = (b.festival.date || "").localeCompare(a.festival.date || "");
  if (byDate !== 0) return byDate;
  return a.festival.id.localeCompare(b.festival.id);
}

function splitAwards(awards: string): string[] {
  return (awards || "")
    .split(" · ")
    .map((part) => part.trim())
    .filter(Boolean);
}

function parseYear(text: string): number | null {
  const n = Number(text);
  return Number.isInteger(n) && n > 0 ? n : null;
}

/** 같은 감독의 다른 수상작 정렬: 개봉 연도 최신순 → 수상 회차 많은 순 → 제목 */
function compareSameDirector(a: SameDirectorMovie, b: SameDirectorMovie): number {
  const ya = a.year ?? 0;
  const yb = b.year ?? 0;
  if (ya !== yb) return yb - ya;
  if (a.winCount !== b.winCount) return b.winCount - a.winCount;
  return a.title.localeCompare(b.title, "ko");
}

const MAX_SAME_DIRECTOR = 10;

/** 1단계 — 영화 ID별 기본 집계 (sameDirectorMovies 는 전체 목록을 만든 뒤 채운다) */
type PendingMovie = Omit<MovieEntry, "sameDirectorMovies">;

const PENDING_MOVIES: PendingMovie[] = [];
const PENDING_BY_ID = new Map<string, PendingMovie>();

for (const [id, rawRecords] of RAW_BY_ID) {
  const records = [...rawRecords].sort(compareRecords);
  const primaryRecord = records[0];
  const movie = primaryRecord.movie;
  const parsed = parseDirectors(movie.meta);
  const { director: directorDisplay, year: metaYearText } = parseMeta(movie.meta);

  const wins: MovieWin[] = records.map(({ festival, movie: entry }) => {
    const series =
      SERIES_BY_TROPHY.get(festival.trophy) ?? {
        slug: festival.trophy,
        name: festival.trophy,
      };
    const awardsList = splitAwards(entry.awards);
    return {
      festivalId: festival.id,
      series: series.slug,
      seriesName: series.name,
      festivalTitle: festival.title,
      shortTitle: festival.shortTitle,
      subtitle: festival.subtitle,
      date: festival.date,
      year: festival.year,
      trophy: festival.trophy,
      awards: entry.awards,
      awardsList,
      awardsText: formatAwards(entry.awards),
      awardCount: awardsList.length,
    };
  });

  const directors: MovieDirector[] = parsed.names.map((name) => {
    const slug = slugifyDirectorName(name);
    return { name, slug, href: directorHref(name) };
  });

  const pending: PendingMovie = {
    id,
    title: movie.title,
    meta: movie.meta,
    poster: movie.poster,
    year: parseYear(metaYearText),
    movie,
    primary: {
      id: primaryRecord.festival.id,
      shortTitle: primaryRecord.festival.shortTitle,
      date: primaryRecord.festival.date,
      trophy: primaryRecord.festival.trophy,
    },
    directorDisplay,
    directors,
    wins,
    totalFestivals: new Set(wins.map((win) => win.series)).size,
    totalEditions: wins.length,
    totalAwardMentions: wins.reduce((sum, win) => sum + win.awardCount, 0),
    trailerId: getTrailerId(id),
  };

  PENDING_MOVIES.push(pending);
  PENDING_BY_ID.set(id, pending);
}

/** 감독 이름 → 이 감독의 수상작 ID 목록 */
const MOVIE_IDS_BY_DIRECTOR = new Map<string, string[]>();
for (const entry of PENDING_MOVIES) {
  for (const director of entry.directors) {
    const list = MOVIE_IDS_BY_DIRECTOR.get(director.name);
    if (list) list.push(entry.id);
    else MOVIE_IDS_BY_DIRECTOR.set(director.name, [entry.id]);
  }
}

function toSameDirectorItem(entry: PendingMovie): SameDirectorMovie {
  return {
    id: entry.id,
    title: entry.title,
    meta: entry.meta,
    poster: entry.poster,
    year: entry.year,
    movie: entry.movie,
    festival: entry.primary,
    winCount: entry.totalEditions,
    festivalCount: entry.totalFestivals,
  };
}

/** 2단계 — 같은 감독의 다른 수상작 목록을 채운 최종 영화 목록 (데이터 등장 순서) */
export const MOVIES: MovieEntry[] = PENDING_MOVIES.map((entry) => {
  const relatedIds = new Set<string>();
  for (const director of entry.directors) {
    for (const movieId of MOVIE_IDS_BY_DIRECTOR.get(director.name) ?? []) {
      if (movieId !== entry.id) relatedIds.add(movieId);
    }
  }
  const sameDirectorMovies = [...relatedIds]
    .map((movieId) => PENDING_BY_ID.get(movieId))
    .filter((item): item is PendingMovie => item !== undefined)
    .map(toSameDirectorItem)
    .sort(compareSameDirector)
    .slice(0, MAX_SAME_DIRECTOR);

  return { ...entry, sameDirectorMovies };
});

const MOVIE_BY_ID = new Map(MOVIES.map((entry) => [entry.id, entry] as const));

/** 전체 고유 영화 ID (데이터 등장 순서, 1,837편) */
export function getAllMovieIds(): string[] {
  return Array.from(RAW_BY_ID.keys());
}

/**
 * 영화 ID 로 상세 집계 찾기.
 * Next.js 가 넘겨준 값이 이미 디코딩되어 있을 수도, 퍼센트 인코딩 그대로일 수도 있어 둘 다 찾는다.
 */
export function getMovieById(id: string): MovieEntry | undefined {
  if (!id) return undefined;
  const direct = MOVIE_BY_ID.get(id);
  if (direct) return direct;
  try {
    return MOVIE_BY_ID.get(decodeURIComponent(id));
  } catch {
    return undefined;
  }
}

/** 영화 상세 페이지 경로 (`/movie/{id}`, 퍼센트 인코딩 포함) */
export function movieHref(id: string): string {
  return `/movie/${encodeURIComponent(id)}`;
}
