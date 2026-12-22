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

/**
 * 홈 요청마다 서버(`src/app/page.tsx`)가 새로 뽑는 섹션 셔플 시드 (uint32).
 * 영화제별 17개 섹션 · 감독별 섹션의 위아래 순서를 새로고침마다 바꾸는 데 쓴다.
 */
export function pickRandomShuffleSeed(): number {
  return Math.floor(Math.random() * 0x1_0000_0000) >>> 0;
}

/**
 * mulberry32 — 같은 시드에 대해 항상 같은 난수 순서를 내는 결정론적 PRNG.
 * 서버 SSR과 클라이언트 하이드레이션이 완전히 같은 섹션 순서를 만들도록 쓴다.
 */
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates 셔플 — 원본 배열은 그대로 두고 새 배열을 반환한다 */
export function shuffleWithRandom<T>(
  items: readonly T[],
  random: () => number
): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

/** 시드 기반 결정론적 셔플 — SSR HTML과 클라이언트 초기 렌더가 항상 같은 순서다 */
export function shuffleWithSeed<T>(items: readonly T[], seed: number): T[] {
  return shuffleWithRandom(items, createSeededRandom(seed));
}
