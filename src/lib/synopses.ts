import SYNOPSES_JSON from "@/data/synopses.json";

/**
 * 영화 상세 페이지(`/movie/[id]`)의 아주 간단한 한두 문장 줄거리.
 *
 * - `src/data/synopses.json` 은 영화 ID → 짧은 한국어 줄거리(원문 저작물을 베끼지 않은
 *   새로 쓴 1~2문장 소개) 맵이다.
 * - 서버 컴포넌트(`src/app/movie/[id]/page.tsx`)에서만 읽어 `MovieDetail` 에 문자열 하나로
 *   넘기므로 홈·영화제 목록 등 다른 페이지의 클라이언트 번들에는 포함되지 않는다.
 * - 줄거리를 확인하지 못한 영화는 항목이 없으며, 화면에는 아무것도 표시하지 않는다.
 */
const SYNOPSES = SYNOPSES_JSON as Record<string, string>;

/** 영화 ID 로 짧은 줄거리 조회 (없으면 null) */
export function getMovieSynopsis(movieId: string): string | null {
  if (!movieId) return null;
  const text = SYNOPSES[movieId];
  if (typeof text !== "string") return null;
  const trimmed = text.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** 줄거리가 있는 영화 수 (관리·검증용) */
export function getSynopsisCount(): number {
  return Object.keys(SYNOPSES).length;
}
