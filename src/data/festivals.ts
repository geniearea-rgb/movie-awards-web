// 영화제별 수상작 데이터
// 원본: mini-apps/movie-awards/data.js (수기 정리 데이터)

export type Movie = {
  id: string;
  title: string;
  meta: string;
  awards: string;
  poster: string;
};

export type TrophyKey =
  | "bluedragon"
  | "buil"
  | "venice"
  | "cannes"
  | "baeksang"
  | "oscar"
  | "berlin"
  | "globes";

export type Festival = {
  id: string;
  /** 기존 제목 (상세·내 기록 화면) 예: "26 청룡영화제" */
  title: string;
  /** 기존 부제 예: "제47회 청룡영화상 · 2026.11" */
  subtitle: string;
  /** 카드에 표시하는 짧은 제목: "{회차}회 {영화제명}" 예: "47회 청룡영화제" */
  shortTitle: string;
  /** 수상 연월 "YYYY.MM" 예: "2026.11" */
  date: string;
  /** 연도별 섹션 구분용 */
  year: number;
  /** 카드 우측 하단 트로피 일러스트 종류 */
  trophy: TrophyKey;
  movies: Movie[];
};

/** public/trophies/ 의 트로피 일러스트 (검은 배경 PNG, 카드에서 screen 블렌드로 합성) */
export const TROPHY_IMAGES: Record<
  TrophyKey,
  { src: string; alt: string }
> = {
  bluedragon: { src: "/trophies/bluedragon.png", alt: "청룡 트로피" },
  buil: { src: "/trophies/buil.png", alt: "부일 트로피" },
  venice: { src: "/trophies/venice.png", alt: "황금사자 트로피" },
  cannes: { src: "/trophies/cannes.png", alt: "황금종려 트로피" },
  baeksang: { src: "/trophies/baeksang.png", alt: "백상 트로피" },
  oscar: { src: "/trophies/oscar.png", alt: "오스카 트로피" },
  berlin: { src: "/trophies/berlin.png", alt: "황금곰 트로피" },
  globes: { src: "/trophies/globes.png", alt: "골든글로브 트로피" },
};

export const FESTIVALS: Festival[] = [
  {
    "id": "bluedragon-26",
    "title": "26 청룡영화제",
    "subtitle": "제47회 청룡영화상 · 2026.11",
    "shortTitle": "47회 청룡영화제",
    "date": "2026.11",
    "year": 2026,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "hope",
        "title": "호프",
        "meta": "나홍진 감독 · 2026",
        "awards": "최우수작품상 · 촬영조명상",
        "poster": "posters/hope.jpg"
      },
      {
        "id": "possible_love",
        "title": "가능한 사랑",
        "meta": "이창동 감독 · 2026",
        "awards": "남우주연상(설경구) · 여우주연상(전도연) · 여우조연상 · 각본상",
        "poster": "posters/possible_love.jpg"
      },
      {
        "id": "world_owner",
        "title": "세계의 주인",
        "meta": "윤가은 감독 · 2025",
        "awards": "감독상 · 신인여우상(서수빈)",
        "poster": "posters/world_owner.jpg"
      },
      {
        "id": "king_warden",
        "title": "왕과 사는 남자",
        "meta": "장항준 감독 · 2026",
        "awards": "최다관객상 · 신인남우상(박지훈)",
        "poster": "posters/king_warden.jpg"
      },
      {
        "id": "colony",
        "title": "군체",
        "meta": "연상호 감독 · 2026",
        "awards": "남우조연상(구교환)",
        "poster": "posters/colony.jpg"
      },
      {
        "id": "good_news",
        "title": "굿뉴스",
        "meta": "변성현 감독 · 2025",
        "awards": "편집상 · 미술상",
        "poster": "posters/good_news.jpg"
      },
      {
        "id": "humint",
        "title": "휴민트",
        "meta": "류승완 감독 · 2026",
        "awards": "기술상",
        "poster": "posters/humint.jpg"
      },
      {
        "id": "pavane",
        "title": "파반느",
        "meta": "이종필 감독 · 2026",
        "awards": "음악상",
        "poster": "posters/pavane.jpg"
      },
      {
        "id": "gyeongju",
        "title": "경주기행",
        "meta": "김미조 감독 · 2026",
        "awards": "신인감독상",
        "poster": "posters/gyeongju.jpg"
      }
    ]
  },
  {
    "id": "buil-26",
    "title": "26 부일영화상",
    "subtitle": "제35회 부일영화상 · 2026.10",
    "shortTitle": "35회 부일영화상",
    "date": "2026.10",
    "year": 2026,
    "trophy": "buil",
    "movies": [
      {
        "id": "world_owner",
        "title": "세계의 주인",
        "meta": "윤가은 감독 · 2025",
        "awards": "최우수작품상 · 여우주연상(서수빈)",
        "poster": "posters/world_owner.jpg"
      },
      {
        "id": "hope",
        "title": "호프",
        "meta": "나홍진 감독 · 2026",
        "awards": "최우수감독상 · 남우조연상 · 촬영상 등 5관왕",
        "poster": "posters/hope.jpg"
      },
      {
        "id": "king_warden",
        "title": "왕과 사는 남자",
        "meta": "장항준 감독 · 2026",
        "awards": "남우주연상(유해진) · 올해의 스타상",
        "poster": "posters/king_warden.jpg"
      },
      {
        "id": "no_other_choice",
        "title": "어쩔수가없다",
        "meta": "박찬욱 감독 · 2025",
        "awards": "여우조연상(염혜란)",
        "poster": "posters/no_other_choice.jpg"
      },
      {
        "id": "film_3670",
        "title": "3670",
        "meta": "박준호 감독 · 2025",
        "awards": "신인남자연기상(조유현)",
        "poster": "posters/film_3670.jpg"
      },
      {
        "id": "good_news",
        "title": "굿뉴스",
        "meta": "변성현 감독 · 2025",
        "awards": "각본상",
        "poster": "posters/good_news.jpg"
      },
      {
        "id": "pavane",
        "title": "파반느",
        "meta": "이종필 감독 · 2026",
        "awards": "음악상",
        "poster": "posters/pavane.jpg"
      }
    ]
  },
  {
    "id": "venice-26",
    "title": "26 베니스 국제영화제",
    "subtitle": "제83회 베네치아 국제영화제 · 2026.09",
    "shortTitle": "83회 베니스 국제영화제",
    "date": "2026.09",
    "year": 2026,
    "trophy": "venice",
    "movies": [
      {
        "id": "woman_unknown",
        "title": "우먼 언노운 (Kvinde ukendt)",
        "meta": "메이 엘-투키 감독 · 2026",
        "awards": "황금사자상 · 볼피컵 여우주연상",
        "poster": "posters/woman_unknown.jpg"
      },
      {
        "id": "possible_love",
        "title": "가능한 사랑",
        "meta": "이창동 감독 · 2026",
        "awards": "은사자상 심사위원대상 · 국제비평가협회상",
        "poster": "posters/possible_love.jpg"
      }
    ]
  },
  {
    "id": "cannes-26",
    "title": "26 칸 영화제",
    "subtitle": "제79회 칸 국제영화제 · 2026.05",
    "shortTitle": "79회 칸 영화제",
    "date": "2026.05",
    "year": 2026,
    "trophy": "cannes",
    "movies": [
      {
        "id": "fjord",
        "title": "피오르드 (Fjord)",
        "meta": "크리스티안 문주 감독 · 2026",
        "awards": "황금종려상",
        "poster": "posters/fjord.jpg"
      },
      {
        "id": "minotaur",
        "title": "미노타우로스 (Minotaure)",
        "meta": "안드레이 즈비아긴체프 감독 · 2026",
        "awards": "심사위원대상",
        "poster": "posters/minotaur.jpg"
      },
      {
        "id": "fatherland",
        "title": "파더랜드 (Fatherland)",
        "meta": "파베우 파블리코프스키 감독 · 2026",
        "awards": "감독상 (공동)",
        "poster": "posters/fatherland.jpg"
      },
      {
        "id": "la_bola_negra",
        "title": "라 볼라 네그라 (La Bola Negra)",
        "meta": "하비에르 칼보 · 하비에르 암브로시 · 2026",
        "awards": "감독상 (공동)",
        "poster": "posters/la_bola_negra.jpg"
      },
      {
        "id": "coward",
        "title": "카워드 (Coward)",
        "meta": "루카스 돈트 감독 · 2026",
        "awards": "남우주연상(엠마누엘 마키아 · 발렌틴 캉파뉴)",
        "poster": "posters/coward.jpg"
      }
    ]
  },
  {
    "id": "baeksang-26",
    "title": "26 백상예술대상",
    "subtitle": "제62회 백상예술대상 영화부문 · 2026.05",
    "shortTitle": "62회 백상예술대상",
    "date": "2026.05",
    "year": 2026,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "king_warden",
        "title": "왕과 사는 남자",
        "meta": "장항준 감독 · 2026",
        "awards": "영화 대상(유해진) · 남자신인상 · 임팩트 어워드",
        "poster": "posters/king_warden.jpg"
      },
      {
        "id": "no_other_choice",
        "title": "어쩔수가없다",
        "meta": "박찬욱 감독 · 2025",
        "awards": "작품상 · 남자조연상(이성민)",
        "poster": "posters/no_other_choice.jpg"
      },
      {
        "id": "world_owner",
        "title": "세계의 주인",
        "meta": "윤가은 감독 · 2025",
        "awards": "감독상 · 여자신인상(서수빈)",
        "poster": "posters/world_owner.jpg"
      },
      {
        "id": "the_ugly",
        "title": "얼굴",
        "meta": "연상호 감독 · 2025",
        "awards": "남자최우수연기상(박정민)",
        "poster": "posters/the_ugly.jpg"
      },
      {
        "id": "once_we_were_us",
        "title": "만약에 우리",
        "meta": "김도영 감독 · 2025",
        "awards": "여자최우수연기상(문가영)",
        "poster": "posters/once_we_were_us.jpg"
      },
      {
        "id": "humint",
        "title": "휴민트",
        "meta": "류승완 감독 · 2026",
        "awards": "여자조연상(신세경)",
        "poster": "posters/humint.jpg"
      },
      {
        "id": "good_news",
        "title": "굿뉴스",
        "meta": "변성현 감독 · 2025",
        "awards": "각본상",
        "poster": "posters/good_news.jpg"
      },
      {
        "id": "pavane",
        "title": "파반느",
        "meta": "이종필 감독 · 2026",
        "awards": "예술상",
        "poster": "posters/pavane.jpg"
      },
      {
        "id": "film_3670",
        "title": "3670",
        "meta": "박준호 감독 · 2025",
        "awards": "신인감독상",
        "poster": "posters/film_3670.jpg"
      }
    ]
  },
  {
    "id": "oscar-26",
    "title": "26 아카데미 시상식",
    "subtitle": "제98회 오스카 · 2026.03",
    "shortTitle": "98회 아카데미 시상식",
    "date": "2026.03",
    "year": 2026,
    "trophy": "oscar",
    "movies": [
      {
        "id": "one_battle",
        "title": "원 배틀 애프터 어나더",
        "meta": "폴 토마스 앤더슨 감독 · 2025",
        "awards": "작품상 · 감독상 · 남우조연상(숀 펜) 등 6관왕",
        "poster": "posters/one_battle.jpg"
      },
      {
        "id": "sinners",
        "title": "씨너스: 죄인들",
        "meta": "라이언 쿠글러 감독 · 2025",
        "awards": "남우주연상(마이클 B. 조던) · 각본상 · 음악상 · 촬영상",
        "poster": "posters/sinners.jpg"
      },
      {
        "id": "hamnet",
        "title": "햄넷 (Hamnet)",
        "meta": "클로이 자오 감독 · 2025",
        "awards": "여우주연상(제시 버클리)",
        "poster": "posters/hamnet.jpg"
      },
      {
        "id": "kpop_demon",
        "title": "케이팝 데몬 헌터스",
        "meta": "매기 강 · 크리스 애펠한스 · 2025",
        "awards": "장편애니메이션상 · 주제가상(Golden)",
        "poster": "posters/kpop_demon.jpg"
      },
      {
        "id": "frankenstein",
        "title": "프랑켄슈타인",
        "meta": "기예르모 델 토로 감독 · 2025",
        "awards": "미술상 · 의상상 · 분장상",
        "poster": "posters/frankenstein.jpg"
      },
      {
        "id": "sentimental_value",
        "title": "센티멘탈 밸류",
        "meta": "요아킴 트리에 감독 · 2025",
        "awards": "국제장편영화상 (노르웨이)",
        "poster": "posters/sentimental_value.jpg"
      }
    ]
  },
  {
    "id": "berlin-26",
    "title": "26 베를린 국제영화제",
    "subtitle": "제76회 베를리날레 · 2026.02",
    "shortTitle": "76회 베를린 국제영화제",
    "date": "2026.02",
    "year": 2026,
    "trophy": "berlin",
    "movies": [
      {
        "id": "yellow_letters",
        "title": "옐로우 레터스 (Gelbe Briefe)",
        "meta": "일커 차탁 감독 · 2026",
        "awards": "황금곰상 (최우수작품상)",
        "poster": "posters/yellow_letters.jpg"
      },
      {
        "id": "rose",
        "title": "로즈 (Rose)",
        "meta": "마르쿠스 슐라인처 감독 · 2026",
        "awards": "은곰상 주연상(산드라 휠러)",
        "poster": "posters/rose.jpg"
      },
      {
        "id": "bill_evans",
        "title": "에브리바디 딕스 빌 에반스",
        "meta": "그랜트 지 감독 · 2026",
        "awards": "은곰상 감독상",
        "poster": "posters/bill_evans.jpg"
      }
    ]
  },
  {
    "id": "globes-26",
    "title": "26 골든글로브 시상식",
    "subtitle": "제83회 골든글로브 · 2026.01",
    "shortTitle": "83회 골든글로브",
    "date": "2026.01",
    "year": 2026,
    "trophy": "globes",
    "movies": [
      {
        "id": "hamnet",
        "title": "햄넷 (Hamnet)",
        "meta": "클로이 자오 감독 · 2025",
        "awards": "드라마 작품상 · 여우주연상(제시 버클리)",
        "poster": "posters/hamnet.jpg"
      },
      {
        "id": "one_battle",
        "title": "원 배틀 애프터 어나더",
        "meta": "폴 토마스 앤더슨 감독 · 2025",
        "awards": "뮤지컬·코미디 작품상 · 감독상 · 각본상 등 4관왕",
        "poster": "posters/one_battle.jpg"
      },
      {
        "id": "kpop_demon",
        "title": "케이팝 데몬 헌터스",
        "meta": "매기 강 · 크리스 애펠한스 · 2025",
        "awards": "장편애니메이션상 · 주제가상(Golden)",
        "poster": "posters/kpop_demon.jpg"
      },
      {
        "id": "sinners",
        "title": "씨너스: 죄인들",
        "meta": "라이언 쿠글러 감독 · 2025",
        "awards": "음악상 · 박스오피스 성과상",
        "poster": "posters/sinners.jpg"
      },
      {
        "id": "marty_supreme",
        "title": "마티 슈프림",
        "meta": "조쉬 사프디 감독 · 2025",
        "awards": "남우주연상(티모시 샬라메)",
        "poster": "posters/marty_supreme.jpg"
      },
      {
        "id": "sentimental_value",
        "title": "센티멘탈 밸류",
        "meta": "요아킴 트리에 감독 · 2025",
        "awards": "남우조연상(스텔란 스카르스고르드)",
        "poster": "posters/sentimental_value.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-25",
    "title": "25 청룡영화제",
    "subtitle": "제46회 청룡영화상 · 2025.11",
    "shortTitle": "46회 청룡영화제",
    "date": "2025.11",
    "year": 2025,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "no_other_choice",
        "title": "어쩔수가없다",
        "meta": "박찬욱 감독 · 2025",
        "awards": "최우수작품상 · 감독상 · 여우주연상(손예진) · 남우조연상 등 6관왕",
        "poster": "posters/no_other_choice.jpg"
      },
      {
        "id": "harbin",
        "title": "하얼빈",
        "meta": "우민호 감독 · 2024",
        "awards": "남우주연상(현빈) · 촬영조명상",
        "poster": "posters/harbin.jpg"
      },
      {
        "id": "zombie_daughter",
        "title": "좀비딸",
        "meta": "필감성 감독 · 2025",
        "awards": "한국영화 최다관객상",
        "poster": "posters/zombie_daughter.jpg"
      }
    ]
  }
];

export function getFestival(id: string): Festival | undefined {
  return FESTIVALS.find((f) => f.id === id);
}

export function getAllMovieIds(): string[] {
  const seen = new Set<string>();
  for (const f of FESTIVALS) {
    for (const m of f.movies) seen.add(m.id);
  }
  return Array.from(seen);
}

export function findMovie(movieId: string): { movie: Movie; festival: Festival } | undefined {
  for (const festival of FESTIVALS) {
    const movie = festival.movies.find((m) => m.id === movieId);
    if (movie) return { movie, festival };
  }
  return undefined;
}

/** 연도 내림차순(같은 연도면 최신 수상일 순)으로 정렬한 영화제 목록 */
export function getFestivalsSorted(): Festival[] {
  return [...FESTIVALS].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return b.date.localeCompare(a.date);
  });
}

/** 데이터에 있는 수상 연도 목록 (내림차순) 예: [2026, 2025] */
export function getFestivalYears(): number[] {
  const years = new Set<number>();
  for (const festival of FESTIVALS) years.add(festival.year);
  return Array.from(years).sort((a, b) => b - a);
}
