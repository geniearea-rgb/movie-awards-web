import CREDITS_JSON from "@/data/credits.json";
import type { DirectorEntry } from "@/lib/directors";
import type { CreditPerson, MovieCredits } from "@/lib/credits";
import { getMovieById, type MovieEntry } from "@/lib/movies";

/**
 * 배우별 출연 수상작 페이지(`/actor/[name]`) 데이터 도우미.
 *
 * `src/data/credits.json` 의 영화별 `cast` 를 배우 이름 기준으로 모아
 *  - 같은 배우가 한 영화에 두 번 나와도 1편으로 합치고(영화 ID 중복 제거),
 *  - 수상작 데이터(`src/lib/movies.ts`)에 실제로 있는 영화만 쓴다.
 *  - **출연 수상작이 2편 이상인 배우만** 페이지를 만들고 영화 상세에서 링크로 노출한다.
 *    (1편뿐인 배우는 기존처럼 링크 없는 원형 아바타)
 * 기존 영화·영화제 ID와 데이터는 읽기만 한다.
 */

export type Actor = {
  /** 배우 이름 — URL 경로의 값 그대로 (`/actor/{encodeURIComponent(name)}`) */
  name: string;
  /** public/ 기준 프로필 사진 경로 (예: "/people/Q38111.jpg") — 없으면 이니셜 아바타 */
  photo?: string;
  /** 출연 수상작 (개봉 연도 최신순) */
  entries: DirectorEntry[];
  /** 출연 수상작이 있는 개봉 연도 (내림차순) */
  years: number[];
  /** 고유 출연 수상작 수 — 같은 영화가 여러 영화제에서 수상해도 1편 */
  total: number;
};

const CREDITS = CREDITS_JSON as Record<string, MovieCredits>;

/** 배우 이름 → 출연 영화 ID(중복 제거) · 프로필 사진 후보(빈도순) */
type PendingActor = {
  name: string;
  movieIds: Set<string>;
  photoCounts: Map<string, number>;
};

const PENDING = new Map<string, PendingActor>();

for (const [movieId, entry] of Object.entries(CREDITS)) {
  const cast: CreditPerson[] = entry?.cast ?? [];
  for (const person of cast) {
    const name = (person.name || "").normalize("NFC").trim();
    if (!name) continue;
    let actor = PENDING.get(name);
    if (!actor) {
      actor = { name, movieIds: new Set(), photoCounts: new Map() };
      PENDING.set(name, actor);
    }
    actor.movieIds.add(movieId);
    const photo = (person.photo || "").trim();
    if (photo) {
      actor.photoCounts.set(photo, (actor.photoCounts.get(photo) ?? 0) + 1);
    }
  }
}

/** 영화 상세 데이터에서 감독 페이지와 같은 모양의 수상 기록 항목을 만든다 */
function toActorEntry(movie: MovieEntry): DirectorEntry {
  return {
    movie: movie.movie,
    year: movie.year ?? movie.wins[0]?.year ?? null,
    records: movie.wins.map((win) => ({
      festivalId: win.festivalId,
      festivalShortTitle: win.shortTitle,
      trophy: win.trophy,
      year: win.year,
      date: win.date,
      awards: win.awards,
      awardsText: win.awardsText,
    })),
    primary: {
      id: movie.primary.id,
      shortTitle: movie.primary.shortTitle,
      date: movie.primary.date,
      trophy: movie.primary.trophy,
    },
  };
}

function compareActorEntries(a: DirectorEntry, b: DirectorEntry): number {
  const ya = a.year ?? 0;
  const yb = b.year ?? 0;
  if (ya !== yb) return yb - ya;
  const da = a.records[0]?.date ?? "";
  const db = b.records[0]?.date ?? "";
  if (da !== db) return db.localeCompare(da);
  return a.movie.title.localeCompare(b.movie.title, "ko");
}

/** 가장 많이 쓰인 프로필 사진(동률이면 먼저 만난 사진) */
function pickPhoto(actor: PendingActor): string | undefined {
  let best: string | undefined;
  let bestCount = 0;
  for (const [photo, count] of actor.photoCounts) {
    if (count > bestCount) {
      best = photo;
      bestCount = count;
    }
  }
  return best;
}

/** 출연 수상작이 2편 이상인 배우의 페이지 데이터 */
export const ACTORS: Actor[] = [...PENDING.values()]
  .filter((actor) => actor.movieIds.size >= 2)
  .map((actor) => {
    const entries = [...actor.movieIds]
      .map((id) => getMovieById(id))
      .filter((movie): movie is MovieEntry => movie !== undefined)
      .map(toActorEntry)
      .sort(compareActorEntries);
    const years = Array.from(
      new Set(entries.map((e) => e.year).filter((y): y is number => y !== null))
    ).sort((a, b) => b - a);
    const photo = pickPhoto(actor);
    return {
      name: actor.name,
      ...(photo ? { photo } : {}),
      entries,
      years,
      total: entries.length,
    };
  })
  .filter((actor) => actor.total >= 2)
  .sort((a, b) => a.name.localeCompare(b.name, "ko"));

const ACTOR_BY_NAME = new Map<string, Actor>();
for (const actor of ACTORS) {
  ACTOR_BY_NAME.set(actor.name.normalize("NFC").toLowerCase(), actor);
}

/** 배우 이름 → 출연 수상작 편수 (페이지가 없는 배우도 포함) */
export function getActorFilmCount(name: string): number {
  const key = (name || "").normalize("NFC").trim();
  return PENDING.get(key)?.movieIds.size ?? 0;
}

/** 이 배우에게 상세 페이지(`/actor/[name]`)가 있는가 — 출연 수상작 2편 이상 */
export function hasActorPage(name: string): boolean {
  return getActorFilmCount(name) >= 2;
}

/**
 * URL 의 `[name]` 값으로 배우 찾기.
 * Next.js가 넘겨준 값이 이미 디코딩되어 있을 수도, 퍼센트 인코딩 그대로일 수도 있고
 * macOS·iOS에서 NFD(자모 분리)로 정규화될 수도 있어 모두 같은 배우로 찾는다.
 */
export function getActorByName(raw: string): Actor | undefined {
  if (!raw) return undefined;
  const candidates = new Set<string>();
  const add = (value: string) => {
    if (!value) return;
    candidates.add(value);
    candidates.add(value.normalize("NFC"));
  };
  add(raw);
  try {
    const decoded = decodeURIComponent(raw);
    add(decoded);
    candidates.add(decoded.normalize("NFC").trim());
  } catch {
    // 잘못된 인코딩이면 원본으로만 찾는다.
  }
  for (const candidate of candidates) {
    const found = ACTOR_BY_NAME.get(candidate.normalize("NFC").trim().toLowerCase());
    if (found) return found;
  }
  return undefined;
}
