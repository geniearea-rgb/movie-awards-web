import {
  FESTIVALS,
  TROPHY_IMAGES,
  type Festival,
  type Movie,
  type TrophyKey,
} from "@/data/festivals";

/**
 * 영화제 "시리즈"(연도별 회차를 묶은 하나의 영화제) 도우미.
 *
 * `src/data/festivals.ts` 의 FESTIVALS 는 회차 단위(예: "bluedragon-26", "bluedragon-25")라서
 * 홈 상단의 30개 영화제 스트립과 영화제별 연도 페이지(`/award/[series]`)에서는
 * 같은 trophy 키를 쓰는 회차들을 하나의 시리즈로 묶어 보여 준다.
 * 기존 영화·영화제 ID 는 그대로 두고 읽기만 한다.
 */

export type FestivalSeriesMeta = {
  /** URL 슬러그 (`/award/{slug}`) */
  slug: string;
  /** FESTIVALS[].trophy 와 연결되는 키 */
  trophy: TrophyKey;
  /** 상세 페이지 제목·접근성 라벨에 쓰는 이름 */
  name: string;
  /** 홈 30개 한 줄 스트립에 쓰는 짧은 이름 */
  shortLabel: string;
  /** 영화제 회차(`/festival/[id]`)·시리즈(`/award/[series]`) 페이지 상단 한 줄 소개 */
  description: string;
};

/** 홈 스트립에 나열하는 순서 (TROPHY_IMAGES 순서와 동일) */
export const FESTIVAL_SERIES_META: FestivalSeriesMeta[] = [
  {
    slug: "bluedragon",
    trophy: "bluedragon",
    name: "청룡영화상",
    shortLabel: "청룡",
    description: "한 해 한국영화의 성과를 결산하는 국내 대표 대중영화 시상식",
  },
  {
    slug: "buil",
    trophy: "buil",
    name: "부일영화상",
    shortLabel: "부일",
    description: "1958년 제정되어 부산에서 열리는 한국영화 시상식",
  },
  {
    slug: "venice",
    trophy: "venice",
    name: "베니스 국제영화제",
    shortLabel: "베니스",
    description: "세계에서 가장 오래된 국제영화제, 최고상은 황금사자상",
  },
  {
    slug: "cannes",
    trophy: "cannes",
    name: "칸 영화제",
    shortLabel: "칸",
    description: "프랑스 칸에서 열리는 세계 최고 권위의 국제영화제, 최고상은 황금종려상",
  },
  {
    slug: "baeksang",
    trophy: "baeksang",
    name: "백상예술대상",
    shortLabel: "백상",
    description: "한 해 방송·영화·연극을 아우르는 국내 종합 예술 시상식",
  },
  {
    slug: "oscar",
    trophy: "oscar",
    name: "아카데미 시상식",
    shortLabel: "아카데미",
    description: "미국 영화예술과학아카데미가 주최하는 세계 최고 권위의 영화상",
  },
  {
    slug: "berlin",
    trophy: "berlin",
    name: "베를린 국제영화제",
    shortLabel: "베를린",
    description: "독일 베를린에서 열리는 유럽 3대 국제영화제, 최고상은 황금곰상",
  },
  {
    slug: "globes",
    trophy: "globes",
    name: "골든글로브",
    shortLabel: "골든글로브",
    description: "외국인 기자단이 뽑는 미국 영화·드라마 시상식, 아카데미의 전초전",
  },
  {
    slug: "bafta",
    trophy: "bafta",
    name: "영국 BAFTA",
    shortLabel: "BAFTA",
    description: "영국 영화·텔레비전 예술아카데미가 주최하는 영화 시상식",
  },
  {
    slug: "daejong",
    trophy: "daejong",
    name: "대종상영화제",
    shortLabel: "대종상",
    description: "1962년 시작된 한국영화를 대상으로 하는 국내 대표 시상식",
  },
  {
    slug: "biff",
    trophy: "biff",
    name: "부산국제영화제",
    shortLabel: "부산국제",
    description: "매년 가을 부산에서 열리는 아시아 최대 규모의 국제영화제",
  },
  {
    slug: "sundance",
    trophy: "sundance",
    name: "선댄스 영화제",
    shortLabel: "선댄스",
    description: "미국 유타주에서 열리는 독립영화의 최대 축제, 신인 감독의 등용문",
  },
  {
    slug: "tiff",
    trophy: "tiff",
    name: "토론토 국제영화제",
    shortLabel: "토론토",
    description: "캐나다 토론토에서 열리는 세계 최대 규모의 관객 중심 국제영화제",
  },
  {
    slug: "tokyo",
    trophy: "tokyo",
    name: "도쿄 국제영화제",
    shortLabel: "도쿄",
    description: "일본 도쿄에서 열리는 아시아 대표 국제영화제, 최고상은 도쿄 그랑프리",
  },
  {
    slug: "jiff",
    trophy: "jiff",
    name: "전주국제영화제",
    shortLabel: "전주국제",
    description: "독립영화와 대안영화의 가치를 조명하는 전주의 국제영화제",
  },
  {
    slug: "bifan",
    trophy: "bifan",
    name: "부천국제판타스틱영화제",
    shortLabel: "부천국제",
    description: "부천에서 열리는 판타스틱·공포·SF 영화 중심의 국제영화제",
  },
  {
    slug: "siff",
    trophy: "siff",
    name: "서울독립영화제",
    shortLabel: "서울독립",
    description: "한국 독립영화의 신작과 신인 감독을 발굴하는 국내 대표 독립영화제",
  },
  {
    slug: "locarno",
    trophy: "locarno",
    name: "로카르노 국제영화제",
    shortLabel: "로카르노",
    description: "스위스 로카르노에서 열리는 국제영화제, 최고상은 황금표범상",
  },
  {
    slug: "kafcc",
    trophy: "kafcc",
    name: "한국영화평론가협회상",
    shortLabel: "영평상",
    description: "한국영화평론가협회가 수여하는 영화 비평상, 통칭 영평상",
  },
  {
    slug: "nyfcc",
    trophy: "nyfcc",
    name: "뉴욕 영화 비평가 협회상",
    shortLabel: "NYFCC",
    description: "뉴욕 영화 비평가 협회가 한 해 최고의 영화를 선정하는 비평가상",
  },
  {
    slug: "lafca",
    trophy: "lafca",
    name: "LA 영화 비평가 협회상",
    shortLabel: "LAFCA",
    description: "로스앤젤레스 영화 비평가 협회가 선정하는 연말 비평가상",
  },
  {
    slug: "alfs",
    trophy: "alfs",
    name: "런던 영화 비평가 협회상",
    shortLabel: "런던비평가",
    description: "런던 영화 비평가 협회가 한 해 최고의 영화에 수여하는 상",
  },
  {
    slug: "nsfc",
    trophy: "nsfc",
    name: "전미 비평가 협회상",
    shortLabel: "NSFC",
    description: "미국 전역의 영화 비평가들이 선정하는 최고 권위의 비평가상",
  },
  {
    slug: "nbr",
    trophy: "nbr",
    name: "전미 비평가 위원회상",
    shortLabel: "NBR",
    description: "1909년 설립된 미국 최초의 영화 비평 단체가 주는 상",
  },
  {
    slug: "annecy",
    trophy: "annecy",
    name: "안시 국제애니메이션영화제",
    shortLabel: "안시",
    description: "프랑스 안시에서 열리는 세계 최고 권위의 애니메이션 영화제, 최고상은 크리스탈 장편상",
  },
  {
    slug: "biaf",
    trophy: "biaf",
    name: "부천국제애니메이션페스티벌",
    shortLabel: "BIAF",
    description: "경기도 부천에서 열리는 국제 애니메이션 영화제, 아카데미 공인 영화제",
  },
  {
    slug: "annie",
    trophy: "annie",
    name: "애니상",
    shortLabel: "애니상",
    description: "미국 애니메이션 협회(ASIFA-Hollywood)가 주최하는 애니메이션 시상식, 통칭 애니 어워드",
  },
  {
    slug: "goldenhorse",
    trophy: "goldenhorse",
    name: "금마장 시상식",
    shortLabel: "금마장",
    description: "대만에서 열리는 중화권 최고 권위의 영화상, 작품상·감독상·남녀주연상 등 주요 수상작",
  },
  {
    slug: "jpacademy",
    trophy: "jpacademy",
    name: "일본아카데미상",
    shortLabel: "일본아카데미",
    description: "일본 영화 아카데미가 수여하는 일본 대표 영화상, 최우수 작품상·감독상·남녀주연상 등",
  },
  {
    slug: "cesar",
    trophy: "cesar",
    name: "세자르상",
    shortLabel: "세자르",
    description: "프랑스 영화예술아카데미가 수여하는 프랑스 대표 영화상, 작품상·감독상·남녀주연상 등",
  },
];

export type FestivalSeries = FestivalSeriesMeta & {
  /** public/trophies/ 트로피 이미지 (검은 배경 PNG · screen 블렌드용) */
  trophyImage: { src: string; alt: string };
  /** 최신 연도(같은 연도면 최신 수상일)부터 정렬한 회차들 */
  editions: Festival[];
  /** 이 시리즈의 수상 연도 (내림차순) */
  years: number[];
  /** 이 시리즈에 등록된 고유 영화 ID (여러 회차 중복 제거) */
  movieIds: string[];
  /** 고유 영화 수 — 스트립 카운터의 전체 값 */
  total: number;
};

function sortEditions(a: Festival, b: Festival): number {
  if (b.year !== a.year) return b.year - a.year;
  return b.date.localeCompare(a.date);
}

const ALL_SERIES: FestivalSeries[] = FESTIVAL_SERIES_META.map((meta) => {
  const editions = FESTIVALS.filter((f) => f.trophy === meta.trophy).sort(
    sortEditions
  );
  const years = Array.from(new Set(editions.map((e) => e.year))).sort(
    (a, b) => b - a
  );
  const seen = new Set<string>();
  for (const edition of editions) {
    for (const movie of edition.movies) seen.add(movie.id);
  }
  const movieIds = Array.from(seen);
  return {
    ...meta,
    trophyImage: TROPHY_IMAGES[meta.trophy],
    editions,
    years,
    movieIds,
    total: movieIds.length,
  };
});

const SERIES_BY_SLUG = new Map(
  ALL_SERIES.map((series) => [series.slug, series] as const)
);

const SERIES_BY_TROPHY = new Map(
  ALL_SERIES.map((series) => [series.trophy, series] as const)
);

/** 홈 스트립용 — 30개 영화제 시리즈 (고정 순서) */
export const FESTIVAL_SERIES: FestivalSeries[] = ALL_SERIES;

/** 슬러그로 시리즈 찾기 (`/award/[series]`) */
export function getSeries(slug: string): FestivalSeries | undefined {
  return SERIES_BY_SLUG.get(slug);
}

/** 트로피 키로 시리즈 찾기 (`/festival/[id]` 상단 한 줄 소개용) */
export function getSeriesByTrophy(
  trophy: TrophyKey
): FestivalSeries | undefined {
  return SERIES_BY_TROPHY.get(trophy);
}

export type SeriesMovieEntry = {
  movie: Movie;
  /** 이 영화가 수상한 회차 (포스터 폴백·타이포 포스터에 쓰임) */
  festival: Festival;
};

/** 특정 연도의 이 시리즈 수상작들 (회차 순) */
export function getSeriesYearEntries(
  series: FestivalSeries,
  year: number
): SeriesMovieEntry[] {
  const entries: SeriesMovieEntry[] = [];
  for (const edition of series.editions) {
    if (edition.year !== year) continue;
    for (const movie of edition.movies) {
      entries.push({ movie, festival: edition });
    }
  }
  return entries;
}

/** 시리즈 고유 영화 중 본 영화 수 (스트립의 `본 영화 / 전체`) */
export function countSeriesWatched(
  series: FestivalSeries,
  watched: Set<string>
): number {
  let done = 0;
  for (const id of series.movieIds) {
    if (watched.has(id)) done += 1;
  }
  return done;
}
