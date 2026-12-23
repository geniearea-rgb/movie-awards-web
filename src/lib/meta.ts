/** 데이터에 감독 이름이 없을 때 meta에 들어 있는 값 */
export const UNKNOWN_DIRECTOR = "감독 정보 없음";

/**
 * 영화 meta 문자열("나홍진 감독 · 2026", "매기 강 · 크리스 애펠한스 · 2025")을
 * 감독 표시용 이름과 개봉 연도로 나눈다.
 */
export function parseMeta(meta: string): { director: string; year: string } {
  const parts = (meta || "")
    .split(" · ")
    .map((part) => part.trim())
    .filter(Boolean);

  let year = "";
  if (parts.length > 0 && /^\d{4}$/.test(parts[parts.length - 1])) {
    year = parts[parts.length - 1];
    parts.pop();
  }

  let director = parts.join(" · ");
  // 예전 데이터에 남아 있던 "감독 정보 없음 감독" 표기도 "감독 정보 없음"으로 정리
  if (director === `${UNKNOWN_DIRECTOR} 감독`) {
    director = UNKNOWN_DIRECTOR;
  }
  if (director && director !== UNKNOWN_DIRECTOR && !director.endsWith("감독")) {
    director = `${director} 감독`;
  }
  return { director, year };
}

/** 수상 내역 문자열을 알약 배지에는 쉼표로 이어 준다. */
export function formatAwards(awards: string): string {
  return (awards || "")
    .split(" · ")
    .map((part) => part.trim())
    .filter(Boolean)
    .join(", ");
}

export type ParsedDirectors = {
  /** 개별 감독 이름 (공동 감독이면 2명 이상). 감독 정보가 없으면 빈 배열 */
  names: string[];
  /** 카드 메타에 쓰는 기존 표시 문자열 ("나홍진 감독", "매기 강 · 크리스 애펠한스 감독") */
  display: string;
  /** 개봉 연도 4자리 (없으면 "") */
  year: string;
  /** 감독 정보가 없는 항목인지 */
  unknown: boolean;
};

/**
 * meta 문자열에서 공동 감독(" · ", ",")을 개별 이름으로 나눈다.
 * display 는 기존 parseMeta 결과와 100% 같은 문자열이라 화면 문구는 그대로 유지된다.
 */
export function parseDirectors(meta: string): ParsedDirectors {
  const { director, year } = parseMeta(meta);
  const base = director.replace(/\s*감독$/, "").trim();
  if (!base || base === UNKNOWN_DIRECTOR) {
    return { names: [], display: director, year, unknown: true };
  }
  const names = base
    .split(/\s*[·,]\s*/)
    .map((name) => name.trim())
    .filter(Boolean);
  return { names, display: director, year, unknown: false };
}

/**
 * 감독 이름 → URL 슬러그 (`/director/{slug}`).
 * 한글은 그대로 두고(브라우저·Next.js가 퍼센트 인코딩), 공백·문장부호는 "-" 로 바꾼다.
 * 결정적(deterministic) 변환이며, 데이터의 감독 이름 808명 사이에 충돌이 없다.
 */
export function slugifyDirectorName(name: string): string {
  return name
    .normalize("NFC")
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

/** 감독 이름 → 감독 페이지 경로 (퍼센트 인코딩 포함) */
export function directorHref(name: string): string {
  return `/director/${encodeURIComponent(slugifyDirectorName(name))}`;
}

/** 배우 이름 → 배우 페이지 경로 (`/actor/{이름}`, 퍼센트 인코딩 포함) */
export function actorHref(name: string): string {
  return `/actor/${encodeURIComponent((name || "").normalize("NFC").trim())}`;
}
