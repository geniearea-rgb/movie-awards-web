import {
  FESTIVALS,
  type Festival,
  type Movie,
  type TrophyKey,
} from "@/data/festivals";
import { getMovieCredits } from "@/lib/credits";
import { formatAwards, parseDirectors, slugifyDirectorName } from "@/lib/meta";

/**
 * 감독별 수상작 페이지(`/director/[slug]`) 데이터 도우미.
 *
 * `src/data/festivals.ts` 의 회차별 영화 항목을 영화 ID 기준으로 모아
 *  - 같은 영화가 여러 영화제에서 수상해도 1편으로 합치고(모든 수상 기록을 보관),
 *  - 공동 감독(" · ", ",")은 이름마다 따로 감독 페이지를 만든다.
 * 기존 영화·영화제 ID와 데이터는 읽기만 한다.
 */

export type DirectorAwardRecord = {
  festivalId: string;
  /** 예: "92회 아카데미 시상식" */
  festivalShortTitle: string;
  trophy: TrophyKey;
  /** 시상 연도 (수상 내역 최신순 정렬 기준) */
  year: number;
  /** 시상 연월 "YYYY.MM" */
  date: string;
  /** 원본 수상 내역 ("작품상 · 감독상") */
  awards: string;
  /** 표시용 수상 내역 ("작품상, 감독상") */
  awardsText: string;
};

export type DirectorEntry = {
  movie: Movie;
  /** 영화 개봉 연도 — 연도 섹션·연도 필터 기준 (meta에 없으면 최신 시상 연도) */
  year: number | null;
  /** 이 영화가 수상한 모든 영화제 기록 (시상 연도 최신순) */
  records: DirectorAwardRecord[];
  /** 포스터 폴백(TypoPoster)에 쓰는 대표 회차 (가장 최근 수상 기록) */
  primary: {
    id: string;
    shortTitle: string;
    date: string;
    trophy: TrophyKey;
  };
};

export type Director = {
  /** URL 슬러그 (`/director/{slug}`) */
  slug: string;
  /** 감독 이름 (데이터 표기 그대로) */
  name: string;
  /** 이 감독의 수상작 (개봉 연도 최신순) */
  entries: DirectorEntry[];
  /** 수상작이 있는 개봉 연도 (내림차순) */
  years: number[];
  /** 고유 수상작 수 — 같은 영화가 여러 영화제에서 수상해도 1편 */
  total: number;
};

type MovieAwardRecord = { festival: Festival; movie: Movie };

/** 영화 ID → 이 영화가 수상한 모든 회차 */
const RECORDS_BY_MOVIE = new Map<string, MovieAwardRecord[]>();
for (const festival of FESTIVALS) {
  for (const movie of festival.movies) {
    const list = RECORDS_BY_MOVIE.get(movie.id);
    if (list) list.push({ festival, movie });
    else RECORDS_BY_MOVIE.set(movie.id, [{ festival, movie }]);
  }
}

/** 수상 기록 정렬: 시상 연도 최신순 → 시상 연월 최신순 */
function compareRecords(a: MovieAwardRecord, b: MovieAwardRecord): number {
  if (a.festival.year !== b.festival.year) {
    return b.festival.year - a.festival.year;
  }
  const byDate = (b.festival.date || "").localeCompare(a.festival.date || "");
  if (byDate !== 0) return byDate;
  return a.festival.id.localeCompare(b.festival.id);
}

function compareEntries(a: DirectorEntry, b: DirectorEntry): number {
  const ya = a.year ?? 0;
  const yb = b.year ?? 0;
  if (ya !== yb) return yb - ya;
  const da = a.records[0]?.date ?? "";
  const db = b.records[0]?.date ?? "";
  if (da !== db) return db.localeCompare(da);
  return a.movie.title.localeCompare(b.movie.title, "ko");
}

type PendingDirector = { name: string; entries: DirectorEntry[] };

const pending = new Map<string, PendingDirector>();

for (const [, rawRecords] of RECORDS_BY_MOVIE) {
  const records = [...rawRecords].sort(compareRecords);
  const parsedList = records.map(({ movie }) => parseDirectors(movie.meta));
  const names = parsedList.find((p) => p.names.length > 0)?.names ?? [];
  // 감독 정보가 없는 영화("감독 정보 없음")는 감독 페이지를 만들지 않는다.
  if (names.length === 0) continue;

  // 회차마다 개봉 연도 표기가 다르면 가장 이른 연도를 쓴다 (예: 부러진 화살 2011/2012 표기 혼재)
  const metaYears = parsedList
    .map((p) => Number(p.year))
    .filter((n) => Number.isInteger(n) && n > 0);
  const releaseYear =
    metaYears.length > 0 ? Math.min(...metaYears) : records[0].festival.year;

  const primaryRecord = records[0];
  const entry: DirectorEntry = {
    movie: primaryRecord.movie,
    year: releaseYear,
    records: records.map(({ festival, movie }) => ({
      festivalId: festival.id,
      festivalShortTitle: festival.shortTitle,
      trophy: festival.trophy,
      year: festival.year,
      date: festival.date,
      awards: movie.awards,
      awardsText: formatAwards(movie.awards),
    })),
    primary: {
      id: primaryRecord.festival.id,
      shortTitle: primaryRecord.festival.shortTitle,
      date: primaryRecord.festival.date,
      trophy: primaryRecord.festival.trophy,
    },
  };

  for (const name of names) {
    let director = pending.get(name);
    if (!director) {
      director = { name, entries: [] };
      pending.set(name, director);
    }
    director.entries.push(entry);
  }
}

const takenSlugs = new Set<string>();

/** 전체 감독 (이름 가나다순). 슬러그는 결정적이며 충돌 시 -2, -3 을 붙인다. */
export const DIRECTORS: Director[] = [...pending.values()]
  .sort((a, b) => a.name.localeCompare(b.name, "ko"))
  .map((pendingDirector) => {
    const entries = [...pendingDirector.entries].sort(compareEntries);
    const base = slugifyDirectorName(pendingDirector.name) || "director";
    let slug = base;
    let suffix = 2;
    while (takenSlugs.has(slug.toLowerCase())) {
      slug = `${base}-${suffix}`;
      suffix += 1;
    }
    takenSlugs.add(slug.toLowerCase());
    const years = Array.from(
      new Set(entries.map((e) => e.year).filter((y): y is number => y !== null))
    ).sort((a, b) => b - a);
    return {
      slug,
      name: pendingDirector.name,
      entries,
      years,
      total: entries.length,
    };
  });

const DIRECTOR_BY_SLUG = new Map<string, Director>();
const DIRECTOR_BY_NAME = new Map<string, Director>();
for (const director of DIRECTORS) {
  DIRECTOR_BY_SLUG.set(director.slug.toLowerCase(), director);
  DIRECTOR_BY_NAME.set(director.name, director);
}

/**
 * URL 슬러그로 감독 찾기.
 * Next.js가 넘겨준 값이 이미 디코딩되어 있을 수도, 퍼센트 인코딩 그대로일 수도 있고
 * macOS·iOS에서 NFD(자모 분리)로 정규화될 수도 있어 모두 같은 감독으로 찾는다.
 */
export function getDirectorBySlug(slug: string): Director | undefined {
  if (!slug) return undefined;
  const candidates = new Set<string>();
  const add = (value: string) => {
    if (!value) return;
    candidates.add(value);
    candidates.add(value.normalize("NFC"));
  };
  add(slug);
  try {
    add(decodeURIComponent(slug));
  } catch {
    // 잘못된 인코딩이면 원본으로만 찾는다.
  }
  for (const candidate of candidates) {
    const bySlug = DIRECTOR_BY_SLUG.get(candidate.toLowerCase());
    if (bySlug) return bySlug;
  }
  for (const candidate of candidates) {
    const normalized = slugifyDirectorName(candidate).toLowerCase();
    const bySlug = DIRECTOR_BY_SLUG.get(normalized);
    if (bySlug) return bySlug;
  }
  return undefined;
}

/** 이름으로 감독 찾기 (예: "봉준호") */
export function getDirectorByName(name: string): Director | undefined {
  return DIRECTOR_BY_NAME.get(name.trim());
}

/**
 * credits.json 에서 이 감독의 프로필 사진(위키미디어 공용 160px)을 찾는다 — 없으면 undefined.
 * (감독 페이지 OG 이미지·Person JSON-LD·빈약 페이지 판정에 함께 쓴다)
 */
export function getDirectorPhoto(director: Director): string | undefined {
  for (const entry of director.entries) {
    const credits = getMovieCredits(entry.movie.id);
    const match = credits?.directors.find(
      (person) => person.name === director.name && person.photo
    );
    if (match?.photo) return match.photo;
  }
  return undefined;
}

/**
 * 검색에 내놓기엔 내용이 빈약한 감독 페이지 — 수상작이 1편뿐이고 프로필 사진도 없는 경우.
 *
 * 이런 페이지는 영화 상세 페이지와 거의 같은 내용(포스터 1장 · 수상 1줄)이 중복되고
 * 고유 정보가 사실상 감독 이름 하나뿐이라, 검색 색인 가치가 낮다.
 * → `/director/[slug]` 메타는 `noindex, follow` 로 두고, `sitemap.xml` 에서도 뺀다.
 *   (수상작 2편 이상인 감독·사진이 있는 감독은 그대로 색인·사이트맵 유지)
 */
export function isThinDirector(director: Director): boolean {
  return director.total <= 1 && !getDirectorPhoto(director);
}
