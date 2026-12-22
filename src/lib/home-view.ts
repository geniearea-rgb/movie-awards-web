/**
 * 홈 하단 수상작 보드 보기 모드 3종.
 *
 * - `year`     : 연도별 (기존) — 2026 → … 연도 섹션, 섹션 안에는 그 해 영화제 회차 카드
 * - `festival` : 영화제별 — 17개 영화제 시리즈 순서, 섹션 안은 최신 연도순 회차 카드
 * - `director` : 감독별 — 수상작이 많은 감독 우선, 섹션 안은 최신 개봉 연도순 영화 포스터 카드
 *
 * 홈 진입·새로고침 때마다 서버(`src/app/page.tsx`)가 셋 중 하나를 랜덤으로 골라
 * `HomeBoard` 의 `initialMode` 로 내려 줘 SSR·하이드레이션 결과가 항상 같고 깜빡임이 없다.
 */

export type HomeViewMode = "year" | "festival" | "director";

export const HOME_VIEW_MODES: HomeViewMode[] = ["year", "festival", "director"];

/** 섹션 헤더에 나열하는 탭 순서·라벨 */
export const HOME_VIEW_MODE_TABS: { key: HomeViewMode; label: string }[] = [
  { key: "year", label: "연도별" },
  { key: "festival", label: "영화제별" },
  { key: "director", label: "감독별" },
];

/**
 * "전체" 보기에서 처음(그리고 `더 보기` 한 번에) 펼쳐 보여 주는 섹션 수.
 * 한 번에 수백 장 이미지를 쏟아붓지 않도록 모드별 기본 노출량을 나눠 둔다.
 */
export const HOME_MODE_PAGE_SIZE: Record<HomeViewMode, number> = {
  year: 5,
  festival: 5,
  director: 10,
};

export function isHomeViewMode(value: unknown): value is HomeViewMode {
  return value === "year" || value === "festival" || value === "director";
}

/** 홈 진입/새로고침마다 3개 모드 중 하나를 균등 랜덤으로 고른다 */
export function pickRandomHomeViewMode(): HomeViewMode {
  return HOME_VIEW_MODES[Math.floor(Math.random() * HOME_VIEW_MODES.length)];
}
