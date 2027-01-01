import {
  FESTIVAL_SERIES_META,
  type FestivalSeries,
} from "@/lib/festival-series";
import type { Festival, TrophyKey } from "@/data/festivals";
import type { MovieCredits } from "@/lib/credits";
import type { DirectorAwardRecord, DirectorEntry } from "@/lib/directors";
import type { MovieEntry, MovieWin } from "@/lib/movies";

/**
 * 검색(구글·네이버) 메타데이터와 구조화 데이터(JSON-LD) 도우미.
 *
 * - 화면/UI/CSS 와는 완전히 분리된 순수 문자열·객체 빌더만 둔다.
 * - `<title>`·`description`·Open Graph·Twitter Card·canonical 에 쓰는 문구와
 *   검색엔진용 JSON-LD(WebSite / Movie / Person / CollectionPage)를 여기서 만든다.
 * - 데이터에 없는 사실(없는 영어 제목·수상 기록 등)은 절대 만들어 넣지 않는다.
 */

export const SITE_URL = "https://www.awardseen.com";
export const SITE_NAME = "AWARDSEEN";
export const CONTACT_EMAIL = "master@awardseen.com";

/** SNS·카카오톡 공유 카드 (public/og-image.png · 1200×630) */
export const OG_IMAGE_ALT = "AWARDSEEN — 세계 영화제 수상작, 내가 몇 편 봤을까?";
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: OG_IMAGE_ALT,
};

/** 구조화 데이터(Organization.logo)용 512×512 PNG (public/logo.png · src/app/icon.svg 에서 변환) */
export const LOGO_PATH = "/logo.png";

/* -------------------------------------------------------------------------- */
/* URL · 경로                                                                  */
/* -------------------------------------------------------------------------- */

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}/${pathOrUrl.replace(/^\/+/, "")}`;
}

export function moviePath(id: string): string {
  return `${SITE_URL}/movie/${encodeURIComponent(id)}`;
}

export function actorPath(name: string): string {
  return `${SITE_URL}/actor/${encodeURIComponent(name)}`;
}

export function directorPath(slug: string): string {
  return `${SITE_URL}/director/${encodeURIComponent(slug)}`;
}

export function seriesPath(slug: string): string {
  return `${SITE_URL}/award/${encodeURIComponent(slug)}`;
}

export function festivalPath(id: string): string {
  return `${SITE_URL}/festival/${encodeURIComponent(id)}`;
}

export function journalPath(): string {
  return `${SITE_URL}/journal`;
}

export function journalPostPath(slug: string): string {
  return `${SITE_URL}/journal/${encodeURIComponent(slug)}`;
}

/* -------------------------------------------------------------------------- */
/* 영화제 순위 · 짧은 이름                                                      */
/* -------------------------------------------------------------------------- */

/**
 * 수상 이력을 요약할 때 어느 영화제를 먼저 보여 줄지 정하는 순서.
 * (아카데미·칸·베니스·베를린·BAFTA·골든글로브 → 기타 국제영화제 → 국내 주요 시상식 → 비평가상)
 */
const TROPHY_ORDER: TrophyKey[] = [
  "oscar",
  "cannes",
  "venice",
  "berlin",
  "bafta",
  "globes",
  "cesar",
  "goldenhorse",
  "jpacademy",
  "locarno",
  "annecy",
  "annie",
  "sundance",
  "tiff",
  "tokyo",
  "bluedragon",
  "baeksang",
  "daejong",
  "buil",
  "biff",
  "jiff",
  "bifan",
  "biaf",
  "siff",
  "kafcc",
  "nyfcc",
  "lafca",
  "alfs",
  "nsfc",
  "nbr",
];

const TROPHY_RANK = new Map<TrophyKey, number>(
  TROPHY_ORDER.map((trophy, index) => [trophy, index])
);

export function trophyRank(trophy: TrophyKey): number {
  return TROPHY_RANK.get(trophy) ?? TROPHY_ORDER.length;
}

const SERIES_SHORT_LABEL = new Map<TrophyKey, string>(
  FESTIVAL_SERIES_META.map((series) => [series.trophy, series.shortLabel])
);

/** 영화제 시리즈의 짧은 이름 (예: 아카데미 · BAFTA · 칸 · 청룡) */
export function seriesShortLabel(trophy: TrophyKey): string {
  return SERIES_SHORT_LABEL.get(trophy) ?? "";
}

/** 시리즈 제목에 덧붙일 널리 쓰이는 다른 이름 (오스카·베네치아·영평상) */
const SERIES_ALIAS: Record<string, string> = {
  oscar: "오스카",
  venice: "베네치아",
  kafcc: "영평상",
  annecy: "안시 애니메이션 영화제",
  biaf: "부천 애니메이션 영화제",
  annie: "애니 어워드",
  goldenhorse: "금마장 영화제",
  jpacademy: "일본 아카데미상",
  cesar: "세자르 영화상",
};

/* -------------------------------------------------------------------------- */
/* 문자열 도우미                                                                */
/* -------------------------------------------------------------------------- */

/** "남우주연상(라미 말렉)" → "남우주연상" · "감독상 (공동)" → "감독상" */
export function stripNameNotes(text: string): string {
  return (text || "")
    .replace(/\s*\([^()]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** 수상 내역 문자열("작품상 · 감독상") → 항목 배열 */
export function splitAwardItems(awards: string): string[] {
  return (awards || "")
    .split(" · ")
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * 검색 결과 스니펫 폭 추정치 — 한글 2, 라틴·숫자·공백·문장부호 1.
 * (한글 제목이 라틴 제목보다 약 두 배 넓은 구글 검색 결과 폭을 흉내 낸다)
 */
export function textWidth(text: string): number {
  let width = 0;
  for (const ch of text) {
    if (/\s/.test(ch)) width += 1;
    else if (/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(ch)) width += 2;
    else width += 1;
  }
  return width;
}

/** 메타 설명 목표 폭 (약 155~160 라틴 문자 분량) */
const DESCRIPTION_MAX_WIDTH = 164;
/** <title> 목표 폭 (약 60자 분량 · 구글 결과 제목 잘림 방지) */
const TITLE_MAX_WIDTH = 60;

function fitWidth(candidates: string[], maxWidth: number): string {
  for (const candidate of candidates) {
    if (candidate && textWidth(candidate) <= maxWidth) return candidate;
  }
  const last = candidates.filter(Boolean).pop() ?? "";
  // 어떤 경우에도 너무 길면 마지막 공백에서 자른다.
  let out = "";
  for (const ch of last) {
    if (textWidth(out + ch) > maxWidth) break;
    out += ch;
  }
  return out.trim();
}

/** "햄넷 (Hamnet)" 처럼 괄호 안에 영문 원제가 함께 있는 제목을 나눈다 */
export function splitDisplayTitle(title: string): {
  name: string;
  alternateName?: string;
} {
  const match = (title || "").match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  if (match && /[A-Za-z]/.test(match[2]) && match[1].trim()) {
    return { name: match[1].trim(), alternateName: match[2].trim() };
  }
  return { name: title };
}

/** 영화 제목 + 개봉 연도 — 제목에 이미 "(원제)"가 붙어 있으면 괄호 안에 연도를 함께 표기 */
export function movieTitleWithYear(title: string, year: number | null): string {
  if (year === null) return title;
  const match = (title || "").match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  if (match && /[A-Za-z]/.test(match[2]) && match[1].trim()) {
    return `${match[1].trim()} (${match[2].trim()} · ${year})`;
  }
  return `${title} (${year})`;
}

function yearSpan(years: number[]): string {
  if (years.length === 0) return "";
  const max = years[0];
  const min = years[years.length - 1];
  return min === max ? `${max}년` : `${min}~${max}년`;
}

/** JSON-LD 직렬화 — "</script>" 로 스크립트가 닫히지 않도록 "<" 를 모두 이스케이프한다 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/* -------------------------------------------------------------------------- */
/* 홈 (/)                                                                      */
/* -------------------------------------------------------------------------- */

export const HOME_TITLE = "AWARDSEEN — 오스카·칸·베니스·백상 등 영화제 수상작 총정리";

export function buildHomeDescription(seriesCount: number, movieCount: number): string {
  return `오스카(아카데미)·칸·베니스·베를린·백상예술대상 등 ${seriesCount}개 영화제·비평가상 수상작 ${movieCount.toLocaleString("ko-KR")}편을 연도별로 총정리. 본 영화를 체크하고 별점·한줄평으로 관람 기록을 남겨보세요.`;
}

export function buildHomeJsonLd(description: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: ["어워드 수상", "영화제 BEST"],
        description,
        inLanguage: "ko-KR",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        email: CONTACT_EMAIL,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(LOGO_PATH),
          width: 512,
          height: 512,
        },
      },
    ],
  };
}

/* -------------------------------------------------------------------------- */
/* 영화 상세 (/movie/[id])                                                     */
/* -------------------------------------------------------------------------- */

export function buildMovieTitle(movie: MovieEntry): string {
  const base = movieTitleWithYear(movie.title, movie.year);
  const full = movie.trailerId ? "수상 내역·감독·출연·예고편" : "수상 내역·감독·출연";
  const candidates = [
    `${base} — ${full} | ${SITE_NAME}`,
    `${base} — 수상 내역·감독·출연 | ${SITE_NAME}`,
    `${base} — 수상 내역 | ${SITE_NAME}`,
  ];
  for (const candidate of candidates) {
    if (textWidth(candidate) <= TITLE_MAX_WIDTH) return candidate;
  }
  // 제목 자체가 아주 긴 영화는 핵심(수상 내역)만 붙이고 그대로 둔다 (구글은 뒤에서 말줄임 처리)
  return candidates[candidates.length - 1];
}

/** 어느 수상 기록을 먼저 보여 줄지 — 영화제 순위 → 최근 연도 → 수상 부문 많은 순 */
function pickMovieWin(wins: MovieWin[]): MovieWin | undefined {
  return [...wins].sort(
    (a, b) =>
      trophyRank(a.trophy) - trophyRank(b.trophy) ||
      b.year - a.year ||
      b.awardCount - a.awardCount
  )[0];
}

export function buildMovieDescription(
  movie: MovieEntry,
  credits: MovieCredits | null,
  options: { trailer?: boolean; synopsis?: string | null } = {}
): string {
  const synopsis = (options.synopsis || "").trim();
  const titleYear = movieTitleWithYear(movie.title, movie.year);
  const directorText =
    movie.directors.length > 0
      ? `${movie.directors.map((director) => director.name).join("·")} 감독`
      : "";
  const cast = (credits?.cast ?? []).map((person) => person.name);

  const win = pickMovieWin(movie.wins);
  const awardFullParts: string[] = [];
  const awardShortParts: string[] = [];
  if (win) {
    const items = win.awardsList.slice(0, 2).join("·");
    const more = win.awardCount > 2 ? ` 등 ${win.awardCount}개 부문` : "";
    awardFullParts.push(`${win.shortTitle} ${items}${more} 수상`);
    awardShortParts.push(`${win.shortTitle} ${items}${more} 수상`);
    if (movie.totalEditions > 1) {
      awardFullParts.push(`총 ${movie.totalEditions}개 영화제 회차`);
    }
  }
  const awardFull = awardFullParts.length > 0 ? `${awardFullParts.join(" · ")}.` : "";
  const awardShort = awardShortParts.length > 0 ? `${awardShortParts.join(" · ")}.` : "";
  const tails = options.trailer
    ? ["수상 내역과 예고편을 확인하세요.", "수상 내역을 확인하세요."]
    : ["수상 내역을 확인하세요."];

  const candidates: string[] = [];
  // 짧은 줄거리가 있으면 메타 설명을 줄거리로 시작한다 (검색·광고 크롤러가 작품 내용을 바로 읽도록).
  if (synopsis) {
    for (const tail of tails) {
      candidates.push(`${synopsis} ${awardFull} ${tail}`.trim());
    }
    if (awardShort) candidates.push(`${synopsis} ${awardShort}`.trim());
    candidates.push(synopsis);
  }
  for (const castCount of [3, 2, 1, 0]) {
    const castText = cast.slice(0, castCount).join("·");
    const leadParts = [directorText, castText ? `${castText} 출연` : ""]
      .filter(Boolean)
      .join(", ");
    const lead = leadParts ? `${titleYear} — ${leadParts}` : titleYear;
    for (const tail of tails) {
      candidates.push(`${lead}. ${awardFull} ${tail}`.trim());
    }
    if (awardShort !== awardFull) {
      for (const tail of tails) {
        candidates.push(`${lead}. ${awardShort} ${tail}`.trim());
      }
    }
  }
  if (synopsis) {
    for (const candidate of candidates) {
      if (candidate && textWidth(candidate) <= DESCRIPTION_MAX_WIDTH) return candidate;
    }
    // 줄거리까지 모두 길면 줄거리만 폭에 맞게 줄여 쓴다 (줄거리가 설명에서 빠지지 않도록).
    const cut = fitWidth([synopsis], DESCRIPTION_MAX_WIDTH);
    return cut.length < synopsis.length ? `${cut.replace(/[\s,.…]+$/, "")}…` : cut;
  }
  return fitWidth(candidates, DESCRIPTION_MAX_WIDTH);
}

export function buildMovieJsonLd(
  movie: MovieEntry,
  description: string,
  actors: { name: string; url?: string }[]
): Record<string, unknown> {
  const canonical = moviePath(movie.id);
  const { name, alternateName } = splitDisplayTitle(movie.title);

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Movie",
    "@id": `${canonical}#movie`,
    url: canonical,
    name,
  };
  if (alternateName) data.alternateName = alternateName;
  if (movie.year !== null) data.datePublished = String(movie.year);
  data.description = description;
  data.inLanguage = "ko-KR";
  if ((movie.poster || "").trim()) data.image = absoluteUrl(movie.poster.trim());
  if (movie.directors.length > 0) {
    data.director = movie.directors.map((director) => ({
      "@type": "Person",
      name: director.name,
      url: absoluteUrl(director.href),
    }));
  }
  if (actors.length > 0) {
    data.actor = actors.map((person) =>
      person.url
        ? { "@type": "Person", name: person.name, url: person.url }
        : { "@type": "Person", name: person.name }
    );
  }
  if (movie.wins.length > 0) {
    data.award = movie.wins.map((win) => `${win.shortTitle} ${win.awardsText}`);
  }
  return data;
}

/* -------------------------------------------------------------------------- */
/* 감독 (/director/[slug]) · 배우 (/actor/[name])                              */
/* -------------------------------------------------------------------------- */

export type PersonKind = "actor" | "director";

export type FilmHighlight = {
  entry: DirectorEntry;
  /** 짧은 영화제 이름 (아카데미 · BAFTA · 칸 …) */
  festival: string;
  /** 대표 수상 부문 (남우주연상 · 작품상·감독상 …) */
  award: string;
  /** 수상 부문에 이 인물 이름이 적혀 있는지 */
  own: boolean;
  rank: number;
  records: number;
};

function recordAwardItems(record: DirectorAwardRecord): string[] {
  return splitAwardItems(record.awards);
}

/** "남우주연상(라미 말렉)" 또는 "...(엠마누엘 마키아 · 발렌틴 캉파뉴)" 에 이 이름이 있는지 */
function mentionsPerson(item: string, name: string): boolean {
  const target = (name || "").replace(/\s+/g, "");
  if (!target) return false;
  const groups = item.match(/\([^()]*\)/g) ?? [];
  return groups.some((group) =>
    group
      .slice(1, -1)
      .split("·")
      .some((part) => part.replace(/\s+/g, "") === target)
  );
}

function sortRecordsByPrestige(records: DirectorAwardRecord[]): DirectorAwardRecord[] {
  return [...records].sort(
    (a, b) =>
      trophyRank(a.trophy) - trophyRank(b.trophy) ||
      b.year - a.year ||
      b.date.localeCompare(a.date)
  );
}

/** 감독 페이지에서 앞세울 감독 관련 수상 (감독상·작품상·대상) */
function isDirectorAward(item: string): boolean {
  return /감독상|최우수작품상|작품상|대상/.test(item);
}

/** 이 인물 페이지에서 가장 먼저 보여 줄 영화·수상 요약 목록 (중요도 순) */
export function personHighlights(
  kind: PersonKind,
  name: string,
  entries: DirectorEntry[]
): FilmHighlight[] {
  const highlights: FilmHighlight[] = entries.map((entry) => {
    const records = sortRecordsByPrestige(entry.records);
    let ownRecord: DirectorAwardRecord | undefined;
    let ownItem: string | undefined;

    if (kind === "actor") {
      // 배우: 자기 이름이 적힌 수상(예: 남우주연상(라미 말렉))이 있으면 그 기록을 우선한다.
      for (const record of records) {
        const item = recordAwardItems(record).find((award) =>
          mentionsPerson(award, name)
        );
        if (item) {
          ownRecord = record;
          ownItem = item;
          break;
        }
      }
    } else {
      // 감독: 감독상·작품상·대상이 있는 기록을 조금 우선하되, 영화제 격이 높은 기록(칸 그랑프리 등)은 그대로 앞선다.
      const ranked = records
        .map((record) => {
          const items = recordAwardItems(record);
          const relevant = items.some(
            (award) => isDirectorAward(award) || mentionsPerson(award, name)
          );
          return {
            record,
            score: trophyRank(record.trophy) - (relevant ? 3 : 0),
            relevant,
            awardCount: items.length,
          };
        })
        .sort(
          (a, b) =>
            a.score - b.score ||
            Number(b.relevant) - Number(a.relevant) ||
            b.awardCount - a.awardCount ||
            b.record.year - a.record.year
        );
      ownRecord = ranked[0]?.record;
    }

    const record = ownRecord ?? records[0];
    if (!record) {
      return {
        entry,
        festival: "",
        award: "",
        own: false,
        rank: TROPHY_ORDER.length,
        records: 0,
      };
    }
    const items = recordAwardItems(record);
    const own = items.find((award) => mentionsPerson(award, name));

    let award: string;
    if (kind === "actor") {
      award = stripNameNotes(ownItem ?? items[0] ?? "");
    } else {
      const preferred = items.filter(
        (item) => isDirectorAward(item) || mentionsPerson(item, name)
      );
      const labels = (preferred.length > 0 ? preferred : items).slice(0, 2);
      award = labels.map(stripNameNotes).filter(Boolean).join("·");
    }

    return {
      entry,
      festival: seriesShortLabel(record.trophy),
      award,
      own: Boolean(own),
      rank: trophyRank(record.trophy),
      records: entry.records.length,
    };
  });

  return highlights.sort((a, b) => {
    if (kind === "actor") {
      if (a.own !== b.own) return a.own ? -1 : 1;
      return (
        a.rank - b.rank ||
        b.records - a.records ||
        (b.entry.year ?? 0) - (a.entry.year ?? 0)
      );
    }
    return (
      a.rank - b.rank ||
      b.records - a.records ||
      (a.own !== b.own ? (a.own ? -1 : 1) : 0) ||
      (b.entry.year ?? 0) - (a.entry.year ?? 0)
    );
  });
}

function formatHighlight(highlight: FilmHighlight): string {
  const title = highlight.entry.movie.title;
  // "부천 초이스 작품상"처럼 수상 이름이 이미 영화제 이름으로 시작하면 짧은 이름을 붙이지 않는다.
  const festival =
    highlight.festival && !highlight.award.startsWith(highlight.festival)
      ? highlight.festival
      : "";
  const awardText = [festival, highlight.award].filter(Boolean).join(" ");
  return awardText ? `${title}(${awardText})` : title;
}

export function buildPersonTitle(
  kind: PersonKind,
  name: string,
  total: number
): string {
  if (kind === "actor") {
    return `${name} — 출연 수상작 ${total}편·수상 이력 | ${SITE_NAME}`;
  }
  return `${name} 감독 — 역대 수상작 ${total}편·필모그래피 | ${SITE_NAME}`;
}

export function buildPersonDescription(
  kind: PersonKind,
  name: string,
  total: number,
  years: number[],
  highlights: FilmHighlight[]
): string {
  const span = yearSpan(years);
  const lead =
    kind === "actor"
      ? `배우 ${name}의 출연 수상작 ${total}편`
      : `${name} 감독의 영화제 수상작 ${total}편`;
  const tails =
    kind === "actor"
      ? [
          `${span ? `${span} ` : ""}수상작을 연도별로 모아보고 본 영화를 체크하세요.`,
          `${span ? `${span} ` : ""}수상작을 연도별로 모아보세요.`,
        ]
      : [
          `${span ? `${span} ` : ""}수상 이력과 필모그래피를 연도별로 모아보고 본 영화를 체크하세요.`,
          `${span ? `${span} ` : ""}수상 이력과 필모그래피를 연도별로 모아보세요.`,
        ];

  const candidates: string[] = [];
  for (const count of [3, 2, 1]) {
    const picked = highlights.slice(0, count);
    if (picked.length === 0) break;
    const rest = total > picked.length ? ` 외 ${total - picked.length}편` : "";
    const list = `${picked.map(formatHighlight).join(", ")}${rest}`;
    for (const tail of tails) {
      candidates.push(`${lead} — ${list}. ${tail}`);
    }
  }
  candidates.push(`${lead}. ${tails[0]}`);
  return fitWidth(candidates, DESCRIPTION_MAX_WIDTH);
}

export function buildPersonJsonLd(input: {
  kind: PersonKind;
  name: string;
  canonical: string;
  photo?: string;
  description: string;
  knownFor: { title: string; url: string }[];
}): Record<string, unknown> {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${input.canonical}#person`,
    url: input.canonical,
    name: input.name,
    jobTitle: input.kind === "actor" ? "배우" : "영화 감독",
    description: input.description,
    mainEntityOfPage: { "@type": "WebPage", "@id": input.canonical },
  };
  if (input.photo) data.image = absoluteUrl(input.photo);
  if (input.knownFor.length > 0) {
    data.knownFor = input.knownFor.map((item) => ({
      "@type": "Movie",
      name: item.title,
      url: item.url,
    }));
  }
  return data;
}

/* -------------------------------------------------------------------------- */
/* 영화제 시리즈 (/award/[series])                                              */
/* -------------------------------------------------------------------------- */

export function buildSeriesTitle(series: FestivalSeries): string {
  const alias = SERIES_ALIAS[series.slug];
  const name = `${series.name}${alias ? `(${alias})` : ""}`;
  return fitWidth(
    [
      `${name} — 역대 수상작 총정리 | ${SITE_NAME}`,
      `${name} — 수상작 총정리 | ${SITE_NAME}`,
      `${name} — 수상작 | ${SITE_NAME}`,
    ],
    TITLE_MAX_WIDTH
  );
}

export function buildSeriesDescription(series: FestivalSeries): string {
  const range = series.years.length > 0 ? `${yearSpan(series.years)} ` : "";
  const head = `${range}${series.name} 역대 수상작 ${series.total}편을 연도별로 총정리.`;
  const middle = `${series.description}.`;
  const latestEdition = series.editions.find(
    (edition) => edition.year === series.years[0]
  );
  const latestMovies = latestEdition
    ? latestEdition.movies.slice(0, 3).map((movie) => movie.title)
    : [];
  const tails = [" 본 영화를 체크하며 관람 기록을 남겨보세요.", " 본 영화를 체크해 보세요."];

  const candidates: string[] = [];
  for (const count of [3, 2, 1]) {
    const titles = latestMovies.slice(0, count);
    if (titles.length === 0) break;
    const latest = ` 최신 ${series.years[0]}년 수상작은 ${titles.join("·")} 등.`;
    for (const tail of tails) candidates.push(`${head} ${middle}${latest}${tail}`);
    candidates.push(`${head} ${middle}${latest}`);
  }
  for (const tail of tails) candidates.push(`${head} ${middle}${tail}`);
  candidates.push(`${head} ${middle}`.trim());
  return fitWidth(candidates, DESCRIPTION_MAX_WIDTH);
}

export function buildSeriesJsonLd(
  series: FestivalSeries,
  description: string
): Record<string, unknown> {
  const canonical = seriesPath(series.slug);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonical}#collection`,
    url: canonical,
    name: `${series.name} 역대 수상작`,
    description,
    inLanguage: "ko-KR",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    about: {
      "@type": "Thing",
      name: series.name,
      description: series.description,
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 저널 (/journal · /journal/[slug])                                           */
/* -------------------------------------------------------------------------- */

export const JOURNAL_TITLE = `저널 — 영화제·시상식 읽을거리 | ${SITE_NAME}`;
export const JOURNAL_DESCRIPTION =
  "칸·베니스·베를린부터 아카데미·골든글로브·비평가상까지, AWARDSEEN에 수록된 수상 기록을 바탕으로 쓴 영화제·시상식 가이드와 해설.";

export function buildJournalArticleTitle(title: string): string {
  const withSite = `${title} | ${SITE_NAME}`;
  // 제목이 길면 사이트 이름을 붙이지 않고 원제를 그대로 둔다 (중간에 잘라 말줄임하지 않는다)
  return textWidth(withSite) <= TITLE_MAX_WIDTH ? withSite : title;
}

/** 저널 목록 CollectionPage + ItemList 구조화 데이터 */
export function buildJournalListJsonLd(
  articles: { slug: string; title: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${journalPath()}#collection`,
    url: journalPath(),
    name: "저널",
    description: JOURNAL_DESCRIPTION,
    inLanguage: "ko-KR",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: journalPostPath(article.slug),
        name: article.title,
      })),
    },
  };
}

/** Article 구조화 데이터 — headline·날짜·발행자·대표 이미지 */
export function buildJournalArticleJsonLd(input: {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  canonical: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${input.canonical}#article`,
    url: input.canonical,
    headline: input.title,
    description: input.description,
    articleSection: input.category,
    datePublished: input.publishedAt,
    dateModified: input.publishedAt,
    inLanguage: "ko-KR",
    author: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(LOGO_PATH),
        width: 512,
        height: 512,
      },
    },
    image: absoluteUrl(OG_IMAGE.url),
    mainEntityOfPage: { "@type": "WebPage", "@id": input.canonical },
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 영화제 회차 (/festival/[id])                                                 */
/* -------------------------------------------------------------------------- */

function compactAwards(awards: string): string {
  return splitAwardItems(awards).map(stripNameNotes).filter(Boolean).join("·");
}

export function buildFestivalTitle(festival: Festival): string {
  return fitWidth(
    [
      `${festival.shortTitle} (${festival.year}) — 수상작·수상 내역 | ${SITE_NAME}`,
      `${festival.shortTitle} — 수상작·수상 내역 | ${SITE_NAME}`,
      `${festival.shortTitle} — 수상 내역 | ${SITE_NAME}`,
    ],
    TITLE_MAX_WIDTH
  );
}

export function buildFestivalDescription(festival: Festival): string {
  const movies = festival.movies;
  const tails = [
    "수상 부문과 수상작을 한눈에 보고 본 영화를 체크하세요.",
    "수상작과 수상 내역을 모아보세요.",
    "",
  ];
  const candidates: string[] = [];
  for (const count of [3, 2, 1]) {
    const picked = movies.slice(0, count).map((movie) => {
      const awards = compactAwards(movie.awards);
      return awards ? `${movie.title}(${awards})` : movie.title;
    });
    if (picked.length === 0) break;
    for (const tail of tails) {
      const body = `${festival.subtitle} 수상작 ${movies.length}편 — ${picked.join(", ")}.`;
      candidates.push(tail ? `${body} ${tail}` : body);
    }
  }
  candidates.push(`${festival.subtitle} 수상작 ${movies.length}편. ${tails[0]}`);
  return fitWidth(candidates, DESCRIPTION_MAX_WIDTH);
}

export function buildFestivalJsonLd(
  festival: Festival,
  description: string
): Record<string, unknown> {
  const canonical = festivalPath(festival.id);
  const editionName = festival.subtitle.split(" · ")[0].trim();
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonical}#collection`,
    url: canonical,
    name: `${festival.shortTitle} 수상작`,
    description,
    inLanguage: "ko-KR",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    about: {
      "@type": "Thing",
      name: editionName,
    },
    temporalCoverage: String(festival.year),
  };
}

