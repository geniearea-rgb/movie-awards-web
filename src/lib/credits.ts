import CREDITS_JSON from "@/data/credits.json";

/**
 * 영화 상세 페이지(`/movie/[id]`)의 감독·주연 배우 원형 프로필 정보.
 *
 * 출처: Wikidata / Wikimedia Commons (CC·퍼블릭 도메인) 공개 데이터만 사용한다.
 * (TMDB 데이터·이미지는 사용하지 않는다.)
 * - `src/data/credits.json` 은 영화 ID → { directors, cast } 맵.
 * - 감독 이름은 기존 `movies[].directors` 와 같은 표기이며, 사진이 있으면
 *   `/people/<QID>.jpg` (Commons P18 썸네일을 160px JPEG 로 변환해 로컬 저장) 경로를 갖는다.
 * - 사진이 없는 인물은 photo 필드가 없고, 화면에서 이니셜 아바타로 대체한다.
 */
export type CreditPerson = {
  /** 화면 표시 이름 (한국어 라벨 우선, 없으면 영어 라벨) */
  name: string;
  /** public/ 기준 프로필 사진 경로 (예: "/people/Q484400.jpg") — 없으면 이니셜 아바타 */
  photo?: string;
};

export type MovieCredits = {
  directors: CreditPerson[];
  cast: CreditPerson[];
};

const CREDITS = CREDITS_JSON as Record<string, MovieCredits>;

/** 영화 ID 로 감독·출연 크레딧 조회 (없으면 null → 섹션 숨김) */
export function getMovieCredits(movieId: string): MovieCredits | null {
  const entry = CREDITS[movieId];
  if (!entry) return null;
  if (entry.directors.length === 0 && entry.cast.length === 0) return null;
  return entry;
}
