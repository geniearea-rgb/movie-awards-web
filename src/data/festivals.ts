// 영화제별 수상작 데이터
// - 2025~2026: 원본 mini-apps/movie-awards/data.js (수기 정리 데이터). 영화·영화제 ID는 변경 금지(Supabase watched_movies 호환).
// - 2000~2024: 위키백과(한국어·영어) 수상자 목록과 위키데이터(감독·개봉연도)를 대조해 생성한 실제 수상 기록.
//   · 청룡영화상: 최우수작품상·감독상·남우주연상·여우주연상
//   · 부일영화상: 최우수작품상·최우수감독상·남우주연상·여우주연상 (2008년 제17회 부활 이후 ~ 2024)
//   · 백상예술대상(영화부문): 영화 대상·작품상·감독상·남자최우수연기상·여자최우수연기상
//   · 칸: 황금종려상·그랑프리·감독상 / 베니스: 황금사자상·심사위원대상·감독상 / 베를린: 황금곰상·심사위원대상·감독상
//   · 아카데미: 작품상·감독상·남우주연상·여우주연상 / 골든글로브: 드라마 작품상·뮤지컬·코미디 작품상·감독상
// - 포스터: 2025~2026 수기 데이터 31장 + 2000~2024 476편(고유 영화) 모두 public/posters/ 로컬 JPEG.
//   · 2000~2024 포스터는 위키백과(영어·한국어·기타 언어판) 문서 대표 이미지, 일부는 TMDB에서 받아
//     가로 320px·JPEG 품질 74로 리사이즈했다. poster가 비거나 로드에 실패하면 Poster.tsx가
//     타이포그래피 포스터로 대체한다.

export type Movie = {
  id: string;
  title: string;
  /** "감독 · 연도" 예: "나홍진 감독 · 2026" */
  meta: string;
  awards: string;
  /** public/ 기준 포스터 경로. 비어 있으면 타이포그래피 포스터로 표시 */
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
  },
  {
    "id": "bluedragon-24",
    "title": "24 청룡영화제",
    "subtitle": "제45회 청룡영화상 · 2024.11",
    "shortTitle": "45회 청룡영화제",
    "date": "2024.11",
    "year": 2024,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "12_12_the_day_2023",
        "title": "서울의 봄",
        "meta": "김성수 감독 · 2023",
        "awards": "최우수작품상 · 남우주연상(황정민)",
        "poster": "posters/12_12_the_day_2023.jpg"
      },
      {
        "id": "exhuma_2024",
        "title": "파묘",
        "meta": "장재현 감독 · 2024",
        "awards": "감독상 · 여우주연상(김고은)",
        "poster": "posters/exhuma_2024.jpg"
      }
    ]
  },
  {
    "id": "buil-24",
    "title": "24 부일영화상",
    "subtitle": "제33회 부일영화상 · 2024.10",
    "shortTitle": "33회 부일영화상",
    "date": "2024.10",
    "year": 2024,
    "trophy": "buil",
    "movies": [
      {
        "id": "revolver_2024",
        "title": "리볼버",
        "meta": "오승욱 감독 · 2024",
        "awards": "최우수작품상",
        "poster": "posters/revolver_2024.jpg"
      },
      {
        "id": "12_12_the_day_2023",
        "title": "서울의 봄",
        "meta": "김성수 감독 · 2023",
        "awards": "최우수감독상 · 남우주연상(정우성)",
        "poster": "posters/12_12_the_day_2023.jpg"
      },
      {
        "id": "q117418298_2023",
        "title": "정순",
        "meta": "정지혜 감독 · 2023",
        "awards": "여우주연상(김금순)",
        "poster": "posters/q117418298_2023.jpg"
      }
    ]
  },
  {
    "id": "venice-24",
    "title": "24 베니스 국제영화제",
    "subtitle": "제81회 베네치아 국제영화제 · 2024.09",
    "shortTitle": "81회 베니스 국제영화제",
    "date": "2024.09",
    "year": 2024,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_room_next_door_2024",
        "title": "룸 넥스트 도어",
        "meta": "페드로 알모도바르 감독 · 2024",
        "awards": "황금사자상",
        "poster": "posters/the_room_next_door_2024.jpg"
      },
      {
        "id": "vermiglio_2024",
        "title": "베르밀리오",
        "meta": "Maura Delpero 감독 · 2024",
        "awards": "심사위원대상",
        "poster": "posters/vermiglio_2024.jpg"
      },
      {
        "id": "the_brutalist_2024",
        "title": "브루탈리스트",
        "meta": "브레이디 코베이 감독 · 2024",
        "awards": "감독상",
        "poster": "posters/the_brutalist_2024.jpg"
      }
    ]
  },
  {
    "id": "cannes-24",
    "title": "24 칸 영화제",
    "subtitle": "제77회 칸 국제영화제 · 2024.05",
    "shortTitle": "77회 칸 영화제",
    "date": "2024.05",
    "year": 2024,
    "trophy": "cannes",
    "movies": [
      {
        "id": "anora_2024",
        "title": "아노라",
        "meta": "션 베이커 감독 · 2024",
        "awards": "황금종려상",
        "poster": "posters/anora_2024.jpg"
      },
      {
        "id": "all_we_imagine_as_light_2024",
        "title": "빛으로 상상하는 모든 것",
        "meta": "파얄 카파디아 감독 · 2024",
        "awards": "그랑프리",
        "poster": "posters/all_we_imagine_as_light_2024.jpg"
      },
      {
        "id": "grand_tour_2024",
        "title": "Grand Tour",
        "meta": "미겔 고메스 감독 · 2024",
        "awards": "감독상",
        "poster": "posters/grand_tour_2024.jpg"
      }
    ]
  },
  {
    "id": "baeksang-24",
    "title": "24 백상예술대상",
    "subtitle": "제60회 백상예술대상 영화부문 · 2024.05",
    "shortTitle": "60회 백상예술대상",
    "date": "2024.05",
    "year": 2024,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "12_12_the_day_2023",
        "title": "서울의 봄",
        "meta": "김성수 감독 · 2023",
        "awards": "영화 대상(김성수) · 작품상 · 남자최우수연기상(황정민)",
        "poster": "posters/12_12_the_day_2023.jpg"
      },
      {
        "id": "exhuma_2024",
        "title": "파묘",
        "meta": "장재현 감독 · 2024",
        "awards": "감독상 · 여자최우수연기상(김고은)",
        "poster": "posters/exhuma_2024.jpg"
      }
    ]
  },
  {
    "id": "oscar-24",
    "title": "24 아카데미 시상식",
    "subtitle": "제96회 오스카 · 2024.03",
    "shortTitle": "96회 아카데미 시상식",
    "date": "2024.03",
    "year": 2024,
    "trophy": "oscar",
    "movies": [
      {
        "id": "oppenheimer_2023",
        "title": "오펜하이머",
        "meta": "크리스토퍼 놀런 감독 · 2023",
        "awards": "작품상 · 감독상 · 남우주연상(킬리언 머피)",
        "poster": "posters/oppenheimer_2023.jpg"
      },
      {
        "id": "poor_things_2023",
        "title": "가여운 것들",
        "meta": "요르고스 란티모스 감독 · 2023",
        "awards": "여우주연상(엠마 스톤)",
        "poster": "posters/poor_things_2023.jpg"
      }
    ]
  },
  {
    "id": "berlin-24",
    "title": "24 베를린 국제영화제",
    "subtitle": "제74회 베를리날레 · 2024.02",
    "shortTitle": "74회 베를린 국제영화제",
    "date": "2024.02",
    "year": 2024,
    "trophy": "berlin",
    "movies": [
      {
        "id": "dahomey_2024",
        "title": "다호메이",
        "meta": "마티 디오프 감독 · 2024",
        "awards": "황금곰상",
        "poster": "posters/dahomey_2024.jpg"
      },
      {
        "id": "a_traveler_s_needs_2024",
        "title": "여행자의 필요",
        "meta": "홍상수 감독 · 2024",
        "awards": "심사위원대상",
        "poster": "posters/a_traveler_s_needs_2024.jpg"
      },
      {
        "id": "pepe_2024",
        "title": "Pepe",
        "meta": "Nelson Carlo de Los Santos Arias 감독 · 2024",
        "awards": "감독상",
        "poster": "posters/pepe_2024.jpg"
      }
    ]
  },
  {
    "id": "globes-24",
    "title": "24 골든글로브 시상식",
    "subtitle": "제81회 골든글로브 · 2024.01",
    "shortTitle": "81회 골든글로브",
    "date": "2024.01",
    "year": 2024,
    "trophy": "globes",
    "movies": [
      {
        "id": "oppenheimer_2023",
        "title": "오펜하이머",
        "meta": "크리스토퍼 놀런 감독 · 2023",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/oppenheimer_2023.jpg"
      },
      {
        "id": "poor_things_2023",
        "title": "가여운 것들",
        "meta": "요르고스 란티모스 감독 · 2023",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/poor_things_2023.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-23",
    "title": "23 청룡영화제",
    "subtitle": "제44회 청룡영화상 · 2023.11",
    "shortTitle": "44회 청룡영화제",
    "date": "2023.11",
    "year": 2023,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "smugglers_2023",
        "title": "밀수",
        "meta": "류승완 감독 · 2023",
        "awards": "최우수작품상",
        "poster": "posters/smugglers_2023.jpg"
      },
      {
        "id": "concrete_utopia_2023",
        "title": "콘크리트 유토피아",
        "meta": "엄태화 감독 · 2023",
        "awards": "감독상 · 남우주연상(이병헌)",
        "poster": "posters/concrete_utopia_2023.jpg"
      },
      {
        "id": "sleep_2023",
        "title": "잠",
        "meta": "유재선 감독 · 2023",
        "awards": "여우주연상(정유미)",
        "poster": "posters/sleep_2023.jpg"
      }
    ]
  },
  {
    "id": "buil-23",
    "title": "23 부일영화상",
    "subtitle": "제32회 부일영화상 · 2023.10",
    "shortTitle": "32회 부일영화상",
    "date": "2023.10",
    "year": 2023,
    "trophy": "buil",
    "movies": [
      {
        "id": "concrete_utopia_2023",
        "title": "콘크리트 유토피아",
        "meta": "엄태화 감독 · 2023",
        "awards": "최우수작품상 · 남우주연상(이병헌)",
        "poster": "posters/concrete_utopia_2023.jpg"
      },
      {
        "id": "next_sohee_2023",
        "title": "다음 소희",
        "meta": "정주리 감독 · 2023",
        "awards": "최우수감독상",
        "poster": "posters/next_sohee_2023.jpg"
      },
      {
        "id": "q130598081_2023",
        "title": "비닐하우스",
        "meta": "이솔희 감독 · 2023",
        "awards": "여우주연상(김서형)",
        "poster": "posters/q130598081_2023.jpg"
      }
    ]
  },
  {
    "id": "venice-23",
    "title": "23 베니스 국제영화제",
    "subtitle": "제80회 베네치아 국제영화제 · 2023.09",
    "shortTitle": "80회 베니스 국제영화제",
    "date": "2023.09",
    "year": 2023,
    "trophy": "venice",
    "movies": [
      {
        "id": "poor_things_2023",
        "title": "가여운 것들",
        "meta": "요르고스 란티모스 감독 · 2023",
        "awards": "황금사자상",
        "poster": "posters/poor_things_2023.jpg"
      },
      {
        "id": "evil_does_not_exist_2023",
        "title": "악은 존재하지 않는다",
        "meta": "하마구치 류스케 감독 · 2023",
        "awards": "심사위원대상",
        "poster": "posters/evil_does_not_exist_2023.jpg"
      },
      {
        "id": "io_capitano_2023",
        "title": "이오 카피타노",
        "meta": "마테오 가로네 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/io_capitano_2023.jpg"
      }
    ]
  },
  {
    "id": "cannes-23",
    "title": "23 칸 영화제",
    "subtitle": "제76회 칸 국제영화제 · 2023.05",
    "shortTitle": "76회 칸 영화제",
    "date": "2023.05",
    "year": 2023,
    "trophy": "cannes",
    "movies": [
      {
        "id": "anatomy_of_a_fall_2023",
        "title": "추락의 해부",
        "meta": "쥐스틴 트리에 감독 · 2023",
        "awards": "황금종려상",
        "poster": "posters/anatomy_of_a_fall_2023.jpg"
      },
      {
        "id": "the_zone_of_interest_2023",
        "title": "더 존 오브 인터레스트",
        "meta": "조너선 글레이저 감독 · 2023",
        "awards": "그랑프리",
        "poster": "posters/the_zone_of_interest_2023.jpg"
      },
      {
        "id": "the_taste_of_things_2023",
        "title": "프렌치 수프",
        "meta": "쩐아잉흥 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/the_taste_of_things_2023.jpg"
      }
    ]
  },
  {
    "id": "baeksang-23",
    "title": "23 백상예술대상",
    "subtitle": "제59회 백상예술대상 영화부문 · 2023.04",
    "shortTitle": "59회 백상예술대상",
    "date": "2023.04",
    "year": 2023,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "decision_to_leave_2022",
        "title": "헤어질 결심",
        "meta": "박찬욱 감독 · 2022",
        "awards": "영화 대상 · 감독상 · 여자최우수연기상(탕웨이)",
        "poster": "posters/decision_to_leave_2022.jpg"
      },
      {
        "id": "the_night_owl_2022",
        "title": "올빼미",
        "meta": "안태진 감독 · 2022",
        "awards": "작품상 · 남자최우수연기상(류준열)",
        "poster": "posters/the_night_owl_2022.jpg"
      }
    ]
  },
  {
    "id": "oscar-23",
    "title": "23 아카데미 시상식",
    "subtitle": "제95회 오스카 · 2023.03",
    "shortTitle": "95회 아카데미 시상식",
    "date": "2023.03",
    "year": 2023,
    "trophy": "oscar",
    "movies": [
      {
        "id": "everything_everywhere_all_at_once_2022",
        "title": "에브리씽 에브리웨어 올 앤 원스",
        "meta": "대니얼 콴, 대니얼 샤이너트 감독 · 2022",
        "awards": "작품상 · 감독상 · 여우주연상(양자경)",
        "poster": "posters/everything_everywhere_all_at_once_2022.jpg"
      },
      {
        "id": "the_whale_2022",
        "title": "더 웨일",
        "meta": "대런 아로노프스키 감독 · 2022",
        "awards": "남우주연상(브렌던 프레이저)",
        "poster": "posters/the_whale_2022.jpg"
      }
    ]
  },
  {
    "id": "berlin-23",
    "title": "23 베를린 국제영화제",
    "subtitle": "제73회 베를리날레 · 2023.02",
    "shortTitle": "73회 베를린 국제영화제",
    "date": "2023.02",
    "year": 2023,
    "trophy": "berlin",
    "movies": [
      {
        "id": "on_the_adamant_2023",
        "title": "아다망에서",
        "meta": "니콜라 필리베르 감독 · 2023",
        "awards": "황금곰상",
        "poster": "posters/on_the_adamant_2023.jpg"
      },
      {
        "id": "afire_2023",
        "title": "어파이어",
        "meta": "크리스티안 페촐트 감독 · 2023",
        "awards": "심사위원대상",
        "poster": "posters/afire_2023.jpg"
      },
      {
        "id": "the_plough_2023",
        "title": "The Plough",
        "meta": "필리프 가렐 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/the_plough_2023.jpg"
      }
    ]
  },
  {
    "id": "globes-23",
    "title": "23 골든글로브 시상식",
    "subtitle": "제80회 골든글로브 · 2023.01",
    "shortTitle": "80회 골든글로브",
    "date": "2023.01",
    "year": 2023,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_fabelmans_2022",
        "title": "더 파벨만스",
        "meta": "스티븐 스필버그 감독 · 2022",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/the_fabelmans_2022.jpg"
      },
      {
        "id": "the_banshees_of_inisherin_2022",
        "title": "더 밴쉬즈 오브 이니셔린",
        "meta": "마틴 맥도나 감독 · 2022",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/the_banshees_of_inisherin_2022.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-22",
    "title": "22 청룡영화제",
    "subtitle": "제43회 청룡영화상 · 2022.11",
    "shortTitle": "43회 청룡영화제",
    "date": "2022.11",
    "year": 2022,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "decision_to_leave_2022",
        "title": "헤어질 결심",
        "meta": "박찬욱 감독 · 2022",
        "awards": "최우수작품상 · 감독상 · 남우주연상(박해일) · 여우주연상(탕웨이)",
        "poster": "posters/decision_to_leave_2022.jpg"
      }
    ]
  },
  {
    "id": "buil-22",
    "title": "22 부일영화상",
    "subtitle": "제31회 부일영화상 · 2022.10",
    "shortTitle": "31회 부일영화상",
    "date": "2022.10",
    "year": 2022,
    "trophy": "buil",
    "movies": [
      {
        "id": "decision_to_leave_2022",
        "title": "헤어질 결심",
        "meta": "박찬욱 감독 · 2022",
        "awards": "최우수작품상 · 남우주연상(박해일) · 여우주연상(탕웨이)",
        "poster": "posters/decision_to_leave_2022.jpg"
      },
      {
        "id": "hansan_rising_dragon_2022",
        "title": "한산: 용의 출현",
        "meta": "김한민 감독 · 2022",
        "awards": "최우수감독상",
        "poster": "posters/hansan_rising_dragon_2022.jpg"
      }
    ]
  },
  {
    "id": "venice-22",
    "title": "22 베니스 국제영화제",
    "subtitle": "제79회 베네치아 국제영화제 · 2022.09",
    "shortTitle": "79회 베니스 국제영화제",
    "date": "2022.09",
    "year": 2022,
    "trophy": "venice",
    "movies": [
      {
        "id": "all_the_beauty_and_the_bloodshed_2022",
        "title": "모든 아름다움과 유혈사태",
        "meta": "로라 포이트러스 감독 · 2022",
        "awards": "황금사자상",
        "poster": "posters/all_the_beauty_and_the_bloodshed_2022.jpg"
      },
      {
        "id": "saint_omer_2022",
        "title": "생토메르",
        "meta": "알리스 디오프 감독 · 2022",
        "awards": "심사위원대상",
        "poster": "posters/saint_omer_2022.jpg"
      },
      {
        "id": "bones_and_all_2022",
        "title": "본즈 & 올",
        "meta": "루카 구아다니노 감독 · 2022",
        "awards": "감독상",
        "poster": "posters/bones_and_all_2022.jpg"
      }
    ]
  },
  {
    "id": "cannes-22",
    "title": "22 칸 영화제",
    "subtitle": "제75회 칸 국제영화제 · 2022.05",
    "shortTitle": "75회 칸 영화제",
    "date": "2022.05",
    "year": 2022,
    "trophy": "cannes",
    "movies": [
      {
        "id": "triangle_of_sadness_2022",
        "title": "슬픔의 삼각형",
        "meta": "루벤 외스틀룬드 감독 · 2022",
        "awards": "황금종려상",
        "poster": "posters/triangle_of_sadness_2022.jpg"
      },
      {
        "id": "close_2022",
        "title": "클로즈",
        "meta": "뤼카스 돈트 감독 · 2022",
        "awards": "그랑프리",
        "poster": "posters/close_2022.jpg"
      },
      {
        "id": "stars_at_noon_2022",
        "title": "한낮의 별",
        "meta": "클레르 드니 감독 · 2022",
        "awards": "그랑프리",
        "poster": "posters/stars_at_noon_2022.jpg"
      },
      {
        "id": "decision_to_leave_2022",
        "title": "헤어질 결심",
        "meta": "박찬욱 감독 · 2022",
        "awards": "감독상",
        "poster": "posters/decision_to_leave_2022.jpg"
      }
    ]
  },
  {
    "id": "baeksang-22",
    "title": "22 백상예술대상",
    "subtitle": "제58회 백상예술대상 영화부문 · 2022.05",
    "shortTitle": "58회 백상예술대상",
    "date": "2022.05",
    "year": 2022,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "escape_from_mogadishu_2021",
        "title": "모가디슈",
        "meta": "류승완 감독 · 2021",
        "awards": "영화 대상(류승완) · 작품상",
        "poster": "posters/escape_from_mogadishu_2021.jpg"
      },
      {
        "id": "kingmaker_2022",
        "title": "킹메이커",
        "meta": "변성현 감독 · 2022",
        "awards": "감독상 · 남자최우수연기상(설경구)",
        "poster": "posters/kingmaker_2022.jpg"
      },
      {
        "id": "in_front_of_your_face_2021",
        "title": "당신 얼굴 앞에서",
        "meta": "홍상수 감독 · 2021",
        "awards": "여자최우수연기상(이혜영)",
        "poster": "posters/in_front_of_your_face_2021.jpg"
      }
    ]
  },
  {
    "id": "oscar-22",
    "title": "22 아카데미 시상식",
    "subtitle": "제94회 오스카 · 2022.03",
    "shortTitle": "94회 아카데미 시상식",
    "date": "2022.03",
    "year": 2022,
    "trophy": "oscar",
    "movies": [
      {
        "id": "coda_2021",
        "title": "Q104686893",
        "meta": "샨 헤이더 감독 · 2021",
        "awards": "작품상",
        "poster": "posters/coda_2021.jpg"
      },
      {
        "id": "the_power_of_the_dog_2021",
        "title": "파워 오브 도그",
        "meta": "제인 캠피언 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/the_power_of_the_dog_2021.jpg"
      },
      {
        "id": "king_richard_2021",
        "title": "킹 리차드",
        "meta": "Reinaldo Marcus Green 감독 · 2021",
        "awards": "남우주연상(윌 스미스)",
        "poster": "posters/king_richard_2021.jpg"
      },
      {
        "id": "the_eyes_of_tammy_faye_2021",
        "title": "타미 페이의 눈",
        "meta": "마이클 쇼월터 감독 · 2021",
        "awards": "여우주연상(제시카 채스테인)",
        "poster": "posters/the_eyes_of_tammy_faye_2021.jpg"
      }
    ]
  },
  {
    "id": "berlin-22",
    "title": "22 베를린 국제영화제",
    "subtitle": "제72회 베를리날레 · 2022.02",
    "shortTitle": "72회 베를린 국제영화제",
    "date": "2022.02",
    "year": 2022,
    "trophy": "berlin",
    "movies": [
      {
        "id": "alcarras_2022",
        "title": "Alcarràs",
        "meta": "Carla Simón 감독 · 2022",
        "awards": "황금곰상",
        "poster": "posters/alcarras_2022.jpg"
      },
      {
        "id": "the_novelist_s_film_2022",
        "title": "소설가의 영화",
        "meta": "홍상수 감독 · 2022",
        "awards": "심사위원대상",
        "poster": "posters/the_novelist_s_film_2022.jpg"
      },
      {
        "id": "both_sides_of_the_blade_2022",
        "title": "파이어",
        "meta": "클레르 드니 감독 · 2022",
        "awards": "감독상",
        "poster": "posters/both_sides_of_the_blade_2022.jpg"
      }
    ]
  },
  {
    "id": "globes-22",
    "title": "22 골든글로브 시상식",
    "subtitle": "제79회 골든글로브 · 2022.01",
    "shortTitle": "79회 골든글로브",
    "date": "2022.01",
    "year": 2022,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_power_of_the_dog_2021",
        "title": "파워 오브 도그",
        "meta": "제인 캠피언 감독 · 2021",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/the_power_of_the_dog_2021.jpg"
      },
      {
        "id": "west_side_story_2021",
        "title": "웨스트 사이드 스토리",
        "meta": "스티븐 스필버그 감독 · 2021",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/west_side_story_2021.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-21",
    "title": "21 청룡영화제",
    "subtitle": "제42회 청룡영화상 · 2021.11",
    "shortTitle": "42회 청룡영화제",
    "date": "2021.11",
    "year": 2021,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "escape_from_mogadishu_2021",
        "title": "모가디슈",
        "meta": "류승완 감독 · 2021",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/escape_from_mogadishu_2021.jpg"
      },
      {
        "id": "the_book_of_fish_2021",
        "title": "자산어보",
        "meta": "이준익 감독 · 2021",
        "awards": "남우주연상(설경구)",
        "poster": "posters/the_book_of_fish_2021.jpg"
      },
      {
        "id": "three_sisters_2021",
        "title": "세자매",
        "meta": "이승원 감독 · 2021",
        "awards": "여우주연상(문소리)",
        "poster": "posters/three_sisters_2021.jpg"
      }
    ]
  },
  {
    "id": "buil-21",
    "title": "21 부일영화상",
    "subtitle": "제30회 부일영화상 · 2021.10",
    "shortTitle": "30회 부일영화상",
    "date": "2021.10",
    "year": 2021,
    "trophy": "buil",
    "movies": [
      {
        "id": "escape_from_mogadishu_2021",
        "title": "모가디슈",
        "meta": "류승완 감독 · 2021",
        "awards": "최우수작품상",
        "poster": "posters/escape_from_mogadishu_2021.jpg"
      },
      {
        "id": "the_book_of_fish_2021",
        "title": "자산어보",
        "meta": "이준익 감독 · 2021",
        "awards": "최우수감독상",
        "poster": "posters/the_book_of_fish_2021.jpg"
      },
      {
        "id": "voice_of_silence_2020",
        "title": "소리도 없이",
        "meta": "홍의정 감독 · 2020",
        "awards": "남우주연상(유아인)",
        "poster": "posters/voice_of_silence_2020.jpg"
      },
      {
        "id": "the_call_2020",
        "title": "콜",
        "meta": "이충현 감독 · 2020",
        "awards": "여우주연상(전종서)",
        "poster": "posters/the_call_2020.jpg"
      }
    ]
  },
  {
    "id": "venice-21",
    "title": "21 베니스 국제영화제",
    "subtitle": "제78회 베네치아 국제영화제 · 2021.09",
    "shortTitle": "78회 베니스 국제영화제",
    "date": "2021.09",
    "year": 2021,
    "trophy": "venice",
    "movies": [
      {
        "id": "happening_2021",
        "title": "레벤느망",
        "meta": "오드리 디완 감독 · 2021",
        "awards": "황금사자상",
        "poster": "posters/happening_2021.jpg"
      },
      {
        "id": "the_hand_of_god_2021",
        "title": "신의 손",
        "meta": "파올로 소렌티노 감독 · 2021",
        "awards": "심사위원대상",
        "poster": "posters/the_hand_of_god_2021.jpg"
      },
      {
        "id": "the_power_of_the_dog_2021",
        "title": "파워 오브 도그",
        "meta": "제인 캠피언 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/the_power_of_the_dog_2021.jpg"
      }
    ]
  },
  {
    "id": "cannes-21",
    "title": "21 칸 영화제",
    "subtitle": "제74회 칸 국제영화제 · 2021.07",
    "shortTitle": "74회 칸 영화제",
    "date": "2021.07",
    "year": 2021,
    "trophy": "cannes",
    "movies": [
      {
        "id": "titane_2021",
        "title": "티탄",
        "meta": "줄리아 뒤쿠르노 감독 · 2021",
        "awards": "황금종려상",
        "poster": "posters/titane_2021.jpg"
      },
      {
        "id": "compartment_no_6_2021",
        "title": "6번 칸",
        "meta": "유호 쿠오스마넨 감독 · 2021",
        "awards": "그랑프리",
        "poster": "posters/compartment_no_6_2021.jpg"
      },
      {
        "id": "a_hero_2021",
        "title": "어 히어로",
        "meta": "아스가르 파르하디 감독 · 2021",
        "awards": "그랑프리",
        "poster": "posters/a_hero_2021.jpg"
      },
      {
        "id": "annette_2021",
        "title": "아네트",
        "meta": "레오스 카락스 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/annette_2021.jpg"
      }
    ]
  },
  {
    "id": "baeksang-21",
    "title": "21 백상예술대상",
    "subtitle": "제57회 백상예술대상 영화부문 · 2021.05",
    "shortTitle": "57회 백상예술대상",
    "date": "2021.05",
    "year": 2021,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_book_of_fish_2021",
        "title": "자산어보",
        "meta": "이준익 감독 · 2021",
        "awards": "영화 대상(이준익)",
        "poster": "posters/the_book_of_fish_2021.jpg"
      },
      {
        "id": "samjin_company_english_class_2020",
        "title": "삼진그룹 영어토익반",
        "meta": "이종필 감독 · 2020",
        "awards": "작품상",
        "poster": "posters/samjin_company_english_class_2020.jpg"
      },
      {
        "id": "voice_of_silence_2020",
        "title": "소리도 없이",
        "meta": "홍의정 감독 · 2020",
        "awards": "감독상 · 남자최우수연기상(유아인)",
        "poster": "posters/voice_of_silence_2020.jpg"
      },
      {
        "id": "the_call_2020",
        "title": "콜",
        "meta": "이충현 감독 · 2020",
        "awards": "여자최우수연기상(전종서)",
        "poster": "posters/the_call_2020.jpg"
      }
    ]
  },
  {
    "id": "oscar-21",
    "title": "21 아카데미 시상식",
    "subtitle": "제93회 오스카 · 2021.04",
    "shortTitle": "93회 아카데미 시상식",
    "date": "2021.04",
    "year": 2021,
    "trophy": "oscar",
    "movies": [
      {
        "id": "nomadland_2020",
        "title": "노마드랜드",
        "meta": "클로이 자오 감독 · 2020",
        "awards": "작품상 · 감독상 · 여우주연상(프랜시스 맥도먼드)",
        "poster": "posters/nomadland_2020.jpg"
      },
      {
        "id": "the_father_2020",
        "title": "더 파더",
        "meta": "플로리앙 젤레르 감독 · 2020",
        "awards": "남우주연상(앤서니 홉킨스)",
        "poster": "posters/the_father_2020.jpg"
      }
    ]
  },
  {
    "id": "berlin-21",
    "title": "21 베를린 국제영화제",
    "subtitle": "제71회 베를리날레 · 2021.02",
    "shortTitle": "71회 베를린 국제영화제",
    "date": "2021.02",
    "year": 2021,
    "trophy": "berlin",
    "movies": [
      {
        "id": "bad_luck_banging_or_loony_porn_2021",
        "title": "배드 럭 뱅잉 오어 루니 폰",
        "meta": "라두 주데 감독 · 2021",
        "awards": "황금곰상",
        "poster": "posters/bad_luck_banging_or_loony_porn_2021.jpg"
      },
      {
        "id": "wheel_of_fortune_and_fantasy_2021",
        "title": "우연과 상상",
        "meta": "하마구치 류스케 감독 · 2021",
        "awards": "심사위원대상",
        "poster": "posters/wheel_of_fortune_and_fantasy_2021.jpg"
      },
      {
        "id": "natural_light_2021",
        "title": "Natural Light",
        "meta": "Dénes Nagy 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/natural_light_2021.jpg"
      }
    ]
  },
  {
    "id": "globes-21",
    "title": "21 골든글로브 시상식",
    "subtitle": "제78회 골든글로브 · 2021.02",
    "shortTitle": "78회 골든글로브",
    "date": "2021.02",
    "year": 2021,
    "trophy": "globes",
    "movies": [
      {
        "id": "nomadland_2020",
        "title": "노마드랜드",
        "meta": "클로이 자오 감독 · 2020",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/nomadland_2020.jpg"
      },
      {
        "id": "borat_subsequent_moviefilm_2020",
        "title": "보랏 속편",
        "meta": "제이슨 울리너 감독 · 2020",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/borat_subsequent_moviefilm_2020.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-20",
    "title": "20 청룡영화제",
    "subtitle": "제41회 청룡영화상 · 2020.11",
    "shortTitle": "41회 청룡영화제",
    "date": "2020.11",
    "year": 2020,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "the_man_standing_next_2020",
        "title": "남산의 부장들",
        "meta": "우민호 감독 · 2020",
        "awards": "최우수작품상",
        "poster": "posters/the_man_standing_next_2020.jpg"
      },
      {
        "id": "moonlit_winter_2019",
        "title": "윤희에게",
        "meta": "임대형 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/moonlit_winter_2019.jpg"
      },
      {
        "id": "voice_of_silence_2020",
        "title": "소리도 없이",
        "meta": "홍의정 감독 · 2020",
        "awards": "남우주연상(유아인)",
        "poster": "posters/voice_of_silence_2020.jpg"
      },
      {
        "id": "honest_candidate_2020",
        "title": "정직한 후보",
        "meta": "장유정 감독 · 2020",
        "awards": "여우주연상(라미란)",
        "poster": "posters/honest_candidate_2020.jpg"
      }
    ]
  },
  {
    "id": "buil-20",
    "title": "20 부일영화상",
    "subtitle": "제29회 부일영화상 · 2020.10",
    "shortTitle": "29회 부일영화상",
    "date": "2020.10",
    "year": 2020,
    "trophy": "buil",
    "movies": [
      {
        "id": "house_of_hummingbird_2018",
        "title": "벌새",
        "meta": "김보라 감독 · 2018",
        "awards": "최우수작품상",
        "poster": "posters/house_of_hummingbird_2018.jpg"
      },
      {
        "id": "tune_in_for_love_2019",
        "title": "유열의 음악앨범",
        "meta": "정지우 감독 · 2019",
        "awards": "최우수감독상",
        "poster": "posters/tune_in_for_love_2019.jpg"
      },
      {
        "id": "the_man_standing_next_2020",
        "title": "남산의 부장들",
        "meta": "우민호 감독 · 2020",
        "awards": "남우주연상(이병헌)",
        "poster": "posters/the_man_standing_next_2020.jpg"
      },
      {
        "id": "kim_ji_young_born_1982_2019",
        "title": "82년생 김지영",
        "meta": "김도영 감독 · 2019",
        "awards": "여우주연상(정유미)",
        "poster": "posters/kim_ji_young_born_1982_2019.jpg"
      }
    ]
  },
  {
    "id": "venice-20",
    "title": "20 베니스 국제영화제",
    "subtitle": "제77회 베네치아 국제영화제 · 2020.09",
    "shortTitle": "77회 베니스 국제영화제",
    "date": "2020.09",
    "year": 2020,
    "trophy": "venice",
    "movies": [
      {
        "id": "nomadland_2020",
        "title": "노마드랜드",
        "meta": "클로이 자오 감독 · 2020",
        "awards": "황금사자상",
        "poster": "posters/nomadland_2020.jpg"
      },
      {
        "id": "new_order_2020",
        "title": "뉴 오더",
        "meta": "미셸 프랑코 감독 · 2020",
        "awards": "심사위원대상",
        "poster": "posters/new_order_2020.jpg"
      },
      {
        "id": "wife_of_a_spy_2020",
        "title": "스파이의 아내",
        "meta": "구로사와 기요시 감독 · 2020",
        "awards": "감독상",
        "poster": "posters/wife_of_a_spy_2020.jpg"
      }
    ]
  },
  {
    "id": "baeksang-20",
    "title": "20 백상예술대상",
    "subtitle": "제56회 백상예술대상 영화부문 · 2020.06",
    "shortTitle": "56회 백상예술대상",
    "date": "2020.06",
    "year": 2020,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "영화 대상(봉준호) · 작품상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "house_of_hummingbird_2018",
        "title": "벌새",
        "meta": "김보라 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/house_of_hummingbird_2018.jpg"
      },
      {
        "id": "the_man_standing_next_2020",
        "title": "남산의 부장들",
        "meta": "우민호 감독 · 2020",
        "awards": "남자최우수연기상(이병헌)",
        "poster": "posters/the_man_standing_next_2020.jpg"
      },
      {
        "id": "birthday_2019",
        "title": "생일",
        "meta": "이종언 감독 · 2019",
        "awards": "여자최우수연기상(전도연)",
        "poster": "posters/birthday_2019.jpg"
      }
    ]
  },
  {
    "id": "oscar-20",
    "title": "20 아카데미 시상식",
    "subtitle": "제92회 오스카 · 2020.02",
    "shortTitle": "92회 아카데미 시상식",
    "date": "2020.02",
    "year": 2020,
    "trophy": "oscar",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "작품상 · 감독상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "joker_2019",
        "title": "조커",
        "meta": "토드 필립스 감독 · 2019",
        "awards": "남우주연상(호아킨 피닉스)",
        "poster": "posters/joker_2019.jpg"
      },
      {
        "id": "judy_2019",
        "title": "주디",
        "meta": "루퍼트 굴드 감독 · 2019",
        "awards": "여우주연상(러네이 젤위거)",
        "poster": "posters/judy_2019.jpg"
      }
    ]
  },
  {
    "id": "berlin-20",
    "title": "20 베를린 국제영화제",
    "subtitle": "제70회 베를리날레 · 2020.02",
    "shortTitle": "70회 베를린 국제영화제",
    "date": "2020.02",
    "year": 2020,
    "trophy": "berlin",
    "movies": [
      {
        "id": "there_is_no_evil_2020",
        "title": "사탄은 없다",
        "meta": "Mohammad Rasoulof 감독 · 2020",
        "awards": "황금곰상",
        "poster": "posters/there_is_no_evil_2020.jpg"
      },
      {
        "id": "never_rarely_sometimes_always_2020",
        "title": "네버 레얼리 썸타임즈 올웨이즈",
        "meta": "일라이자 히트먼 감독 · 2020",
        "awards": "심사위원대상",
        "poster": "posters/never_rarely_sometimes_always_2020.jpg"
      },
      {
        "id": "the_woman_who_ran_2020",
        "title": "도망친 여자",
        "meta": "홍상수 감독 · 2020",
        "awards": "감독상",
        "poster": "posters/the_woman_who_ran_2020.jpg"
      }
    ]
  },
  {
    "id": "globes-20",
    "title": "20 골든글로브 시상식",
    "subtitle": "제77회 골든글로브 · 2020.01",
    "shortTitle": "77회 골든글로브",
    "date": "2020.01",
    "year": 2020,
    "trophy": "globes",
    "movies": [
      {
        "id": "1917_2019",
        "title": "1917",
        "meta": "샘 멘디스 감독 · 2019",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/1917_2019.jpg"
      },
      {
        "id": "once_upon_a_time_in_hollywood_2019",
        "title": "원스 어폰 어 타임 인 할리우드",
        "meta": "쿠엔틴 타란티노 감독 · 2019",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/once_upon_a_time_in_hollywood_2019.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-19",
    "title": "19 청룡영화제",
    "subtitle": "제40회 청룡영화상 · 2019.11",
    "shortTitle": "40회 청룡영화제",
    "date": "2019.11",
    "year": 2019,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "최우수작품상 · 감독상 · 여우주연상(조여정)",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "innocent_witness_2019",
        "title": "증인",
        "meta": "이한 감독 · 2019",
        "awards": "남우주연상(정우성)",
        "poster": "posters/innocent_witness_2019.jpg"
      }
    ]
  },
  {
    "id": "buil-19",
    "title": "19 부일영화상",
    "subtitle": "제28회 부일영화상 · 2019.10",
    "shortTitle": "28회 부일영화상",
    "date": "2019.10",
    "year": 2019,
    "trophy": "buil",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "최우수작품상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "dark_figure_of_crime_2018",
        "title": "암수살인",
        "meta": "김태균 감독 · 2018",
        "awards": "최우수감독상",
        "poster": "posters/dark_figure_of_crime_2018.jpg"
      },
      {
        "id": "hotel_by_the_river_2018",
        "title": "강변호텔",
        "meta": "홍상수 감독 · 2018",
        "awards": "남우주연상(기주봉)",
        "poster": "posters/hotel_by_the_river_2018.jpg"
      },
      {
        "id": "birthday_2019",
        "title": "생일",
        "meta": "이종언 감독 · 2019",
        "awards": "여우주연상(전도연)",
        "poster": "posters/birthday_2019.jpg"
      }
    ]
  },
  {
    "id": "venice-19",
    "title": "19 베니스 국제영화제",
    "subtitle": "제76회 베네치아 국제영화제 · 2019.09",
    "shortTitle": "76회 베니스 국제영화제",
    "date": "2019.09",
    "year": 2019,
    "trophy": "venice",
    "movies": [
      {
        "id": "joker_2019",
        "title": "조커",
        "meta": "토드 필립스 감독 · 2019",
        "awards": "황금사자상",
        "poster": "posters/joker_2019.jpg"
      },
      {
        "id": "an_officer_and_a_spy_2019",
        "title": "장교와 스파이",
        "meta": "로만 폴란스키 감독 · 2019",
        "awards": "심사위원대상",
        "poster": "posters/an_officer_and_a_spy_2019.jpg"
      },
      {
        "id": "about_endlessness_2019",
        "title": "끝없음에 관하여",
        "meta": "로이 안데르손 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/about_endlessness_2019.jpg"
      }
    ]
  },
  {
    "id": "cannes-19",
    "title": "19 칸 영화제",
    "subtitle": "제72회 칸 국제영화제 · 2019.05",
    "shortTitle": "72회 칸 영화제",
    "date": "2019.05",
    "year": 2019,
    "trophy": "cannes",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "황금종려상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "atlantics_2019",
        "title": "애틀랜틱스",
        "meta": "마티 디오프 감독 · 2019",
        "awards": "그랑프리",
        "poster": "posters/atlantics_2019.jpg"
      },
      {
        "id": "young_ahmed_2019",
        "title": "영 아메드",
        "meta": "뤼크 다르덴, 장피에르 다르덴 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/young_ahmed_2019.jpg"
      }
    ]
  },
  {
    "id": "baeksang-19",
    "title": "19 백상예술대상",
    "subtitle": "제55회 백상예술대상 영화부문 · 2019.05",
    "shortTitle": "55회 백상예술대상",
    "date": "2019.05",
    "year": 2019,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "innocent_witness_2019",
        "title": "증인",
        "meta": "이한 감독 · 2019",
        "awards": "영화 대상(정우성)",
        "poster": "posters/innocent_witness_2019.jpg"
      },
      {
        "id": "the_spy_gone_north_2018",
        "title": "공작",
        "meta": "윤종빈 감독 · 2018",
        "awards": "작품상 · 남자최우수연기상(이성민)",
        "poster": "posters/the_spy_gone_north_2018.jpg"
      },
      {
        "id": "swing_kids_2018",
        "title": "스윙키즈",
        "meta": "강형철 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/swing_kids_2018.jpg"
      },
      {
        "id": "miss_baek_2018",
        "title": "미쓰백",
        "meta": "이지원 감독 · 2018",
        "awards": "여자최우수연기상(한지민)",
        "poster": "posters/miss_baek_2018.jpg"
      }
    ]
  },
  {
    "id": "oscar-19",
    "title": "19 아카데미 시상식",
    "subtitle": "제91회 오스카 · 2019.02",
    "shortTitle": "91회 아카데미 시상식",
    "date": "2019.02",
    "year": 2019,
    "trophy": "oscar",
    "movies": [
      {
        "id": "green_book_2018",
        "title": "그린 북",
        "meta": "피터 패럴리 감독 · 2018",
        "awards": "작품상",
        "poster": "posters/green_book_2018.jpg"
      },
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/roma_2018.jpg"
      },
      {
        "id": "bohemian_rhapsody_2018",
        "title": "보헤미안 랩소디",
        "meta": "브라이언 싱어 감독 · 2018",
        "awards": "남우주연상(라미 말렉)",
        "poster": "posters/bohemian_rhapsody_2018.jpg"
      },
      {
        "id": "the_favourite_2018",
        "title": "더 페이버릿: 여왕의 여자",
        "meta": "요르고스 란티모스 감독 · 2018",
        "awards": "여우주연상(올리비아 콜먼)",
        "poster": "posters/the_favourite_2018.jpg"
      }
    ]
  },
  {
    "id": "berlin-19",
    "title": "19 베를린 국제영화제",
    "subtitle": "제69회 베를리날레 · 2019.02",
    "shortTitle": "69회 베를린 국제영화제",
    "date": "2019.02",
    "year": 2019,
    "trophy": "berlin",
    "movies": [
      {
        "id": "synonyms_2019",
        "title": "시너님스",
        "meta": "나다브 라피드 감독 · 2019",
        "awards": "황금곰상",
        "poster": "posters/synonyms_2019.jpg"
      },
      {
        "id": "by_the_grace_of_god_2018",
        "title": "신의 은총으로",
        "meta": "프랑수아 오종 감독 · 2018",
        "awards": "심사위원대상",
        "poster": "posters/by_the_grace_of_god_2018.jpg"
      },
      {
        "id": "i_was_at_home_but_2019",
        "title": "I Was at Home, But …",
        "meta": "앙겔라 샤넬레크 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/i_was_at_home_but_2019.jpg"
      }
    ]
  },
  {
    "id": "globes-19",
    "title": "19 골든글로브 시상식",
    "subtitle": "제76회 골든글로브 · 2019.01",
    "shortTitle": "76회 골든글로브",
    "date": "2019.01",
    "year": 2019,
    "trophy": "globes",
    "movies": [
      {
        "id": "bohemian_rhapsody_2018",
        "title": "보헤미안 랩소디",
        "meta": "브라이언 싱어 감독 · 2018",
        "awards": "드라마 작품상",
        "poster": "posters/bohemian_rhapsody_2018.jpg"
      },
      {
        "id": "green_book_2018",
        "title": "그린 북",
        "meta": "피터 패럴리 감독 · 2018",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/green_book_2018.jpg"
      },
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/roma_2018.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-18",
    "title": "18 청룡영화제",
    "subtitle": "제39회 청룡영화상 · 2018.11",
    "shortTitle": "39회 청룡영화제",
    "date": "2018.11",
    "year": 2018,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "1987_when_the_day_comes_2017",
        "title": "1987",
        "meta": "장준환 감독 · 2017",
        "awards": "최우수작품상 · 남우주연상(김윤석)",
        "poster": "posters/1987_when_the_day_comes_2017.jpg"
      },
      {
        "id": "the_spy_gone_north_2018",
        "title": "공작",
        "meta": "윤종빈 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/the_spy_gone_north_2018.jpg"
      },
      {
        "id": "miss_baek_2018",
        "title": "미쓰백",
        "meta": "이지원 감독 · 2018",
        "awards": "여우주연상(한지민)",
        "poster": "posters/miss_baek_2018.jpg"
      }
    ]
  },
  {
    "id": "buil-18",
    "title": "18 부일영화상",
    "subtitle": "제27회 부일영화상 · 2018.10",
    "shortTitle": "27회 부일영화상",
    "date": "2018.10",
    "year": 2018,
    "trophy": "buil",
    "movies": [
      {
        "id": "the_spy_gone_north_2018",
        "title": "공작",
        "meta": "윤종빈 감독 · 2018",
        "awards": "최우수작품상 · 남우주연상(이성민)",
        "poster": "posters/the_spy_gone_north_2018.jpg"
      },
      {
        "id": "burning_2018",
        "title": "버닝",
        "meta": "이창동 감독 · 2018",
        "awards": "최우수감독상",
        "poster": "posters/burning_2018.jpg"
      },
      {
        "id": "herstory_2018",
        "title": "허스토리",
        "meta": "민규동 감독 · 2018",
        "awards": "여우주연상(김희애)",
        "poster": "posters/herstory_2018.jpg"
      }
    ]
  },
  {
    "id": "venice-18",
    "title": "18 베니스 국제영화제",
    "subtitle": "제75회 베네치아 국제영화제 · 2018.09",
    "shortTitle": "75회 베니스 국제영화제",
    "date": "2018.09",
    "year": 2018,
    "trophy": "venice",
    "movies": [
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "황금사자상",
        "poster": "posters/roma_2018.jpg"
      },
      {
        "id": "the_favourite_2018",
        "title": "더 페이버릿: 여왕의 여자",
        "meta": "요르고스 란티모스 감독 · 2018",
        "awards": "심사위원대상",
        "poster": "posters/the_favourite_2018.jpg"
      },
      {
        "id": "the_sisters_brothers_2018",
        "title": "시스터스 브라더스",
        "meta": "자크 오디아르 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/the_sisters_brothers_2018.jpg"
      }
    ]
  },
  {
    "id": "cannes-18",
    "title": "18 칸 영화제",
    "subtitle": "제71회 칸 국제영화제 · 2018.05",
    "shortTitle": "71회 칸 영화제",
    "date": "2018.05",
    "year": 2018,
    "trophy": "cannes",
    "movies": [
      {
        "id": "shoplifters_2018",
        "title": "어느 가족",
        "meta": "고레에다 히로카즈 감독 · 2018",
        "awards": "황금종려상",
        "poster": "posters/shoplifters_2018.jpg"
      },
      {
        "id": "blackkklansman_2018",
        "title": "블랙클랜스맨",
        "meta": "스파이크 리 감독 · 2018",
        "awards": "그랑프리",
        "poster": "posters/blackkklansman_2018.jpg"
      },
      {
        "id": "cold_war_2018",
        "title": "콜드 워",
        "meta": "파베우 파블리코프스키 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/cold_war_2018.jpg"
      }
    ]
  },
  {
    "id": "baeksang-18",
    "title": "18 백상예술대상",
    "subtitle": "제54회 백상예술대상 영화부문 · 2018.05",
    "shortTitle": "54회 백상예술대상",
    "date": "2018.05",
    "year": 2018,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "1987_when_the_day_comes_2017",
        "title": "1987",
        "meta": "장준환 감독 · 2017",
        "awards": "영화 대상 · 남자최우수연기상(김윤석)",
        "poster": "posters/1987_when_the_day_comes_2017.jpg"
      },
      {
        "id": "the_fortress_2017",
        "title": "남한산성",
        "meta": "황동혁 감독 · 2017",
        "awards": "작품상",
        "poster": "posters/the_fortress_2017.jpg"
      },
      {
        "id": "along_with_the_gods_the_two_worlds_2017",
        "title": "신과함께: 죄와 벌",
        "meta": "김용화 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/along_with_the_gods_the_two_worlds_2017.jpg"
      },
      {
        "id": "i_can_speak_2017",
        "title": "아이 캔 스피크",
        "meta": "김현석 감독 · 2017",
        "awards": "여자최우수연기상(나문희)",
        "poster": "posters/i_can_speak_2017.jpg"
      }
    ]
  },
  {
    "id": "oscar-18",
    "title": "18 아카데미 시상식",
    "subtitle": "제90회 오스카 · 2018.03",
    "shortTitle": "90회 아카데미 시상식",
    "date": "2018.03",
    "year": 2018,
    "trophy": "oscar",
    "movies": [
      {
        "id": "the_shape_of_water_2017",
        "title": "셰이프 오브 워터: 사랑의 모양",
        "meta": "기예르모 델 토로 감독 · 2017",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_shape_of_water_2017.jpg"
      },
      {
        "id": "darkest_hour_2017",
        "title": "다키스트 아워",
        "meta": "조 라이트 감독 · 2017",
        "awards": "남우주연상(게리 올드먼)",
        "poster": "posters/darkest_hour_2017.jpg"
      },
      {
        "id": "three_billboards_outside_ebbing_missouri_2017",
        "title": "쓰리 빌보드",
        "meta": "마틴 맥도나 감독 · 2017",
        "awards": "여우주연상(프랜시스 맥도먼드)",
        "poster": "posters/three_billboards_outside_ebbing_missouri_2017.jpg"
      }
    ]
  },
  {
    "id": "berlin-18",
    "title": "18 베를린 국제영화제",
    "subtitle": "제68회 베를리날레 · 2018.02",
    "shortTitle": "68회 베를린 국제영화제",
    "date": "2018.02",
    "year": 2018,
    "trophy": "berlin",
    "movies": [
      {
        "id": "touch_me_not_2018",
        "title": "터치 미 낫",
        "meta": "아디나 핀틸리에 감독 · 2018",
        "awards": "황금곰상",
        "poster": "posters/touch_me_not_2018.jpg"
      },
      {
        "id": "mug_2018",
        "title": "얼굴",
        "meta": "마우고자타 슈모프스카 감독 · 2018",
        "awards": "심사위원대상",
        "poster": "posters/mug_2018.jpg"
      },
      {
        "id": "isle_of_dogs_2018",
        "title": "아일 오브 독스",
        "meta": "웨스 앤더슨 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/isle_of_dogs_2018.jpg"
      }
    ]
  },
  {
    "id": "globes-18",
    "title": "18 골든글로브 시상식",
    "subtitle": "제75회 골든글로브 · 2018.01",
    "shortTitle": "75회 골든글로브",
    "date": "2018.01",
    "year": 2018,
    "trophy": "globes",
    "movies": [
      {
        "id": "three_billboards_outside_ebbing_missouri_2017",
        "title": "쓰리 빌보드",
        "meta": "마틴 맥도나 감독 · 2017",
        "awards": "드라마 작품상",
        "poster": "posters/three_billboards_outside_ebbing_missouri_2017.jpg"
      },
      {
        "id": "lady_bird_2017",
        "title": "레이디 버드",
        "meta": "그레타 거윅 감독 · 2017",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/lady_bird_2017.jpg"
      },
      {
        "id": "the_shape_of_water_2017",
        "title": "셰이프 오브 워터: 사랑의 모양",
        "meta": "기예르모 델 토로 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/the_shape_of_water_2017.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-17",
    "title": "17 청룡영화제",
    "subtitle": "제38회 청룡영화상 · 2017.11",
    "shortTitle": "38회 청룡영화제",
    "date": "2017.11",
    "year": 2017,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "a_taxi_driver_2017",
        "title": "택시운전사",
        "meta": "장훈 감독 · 2017",
        "awards": "최우수작품상 · 남우주연상(송강호)",
        "poster": "posters/a_taxi_driver_2017.jpg"
      },
      {
        "id": "i_can_speak_2017",
        "title": "아이 캔 스피크",
        "meta": "김현석 감독 · 2017",
        "awards": "감독상 · 여우주연상(나문희)",
        "poster": "posters/i_can_speak_2017.jpg"
      }
    ]
  },
  {
    "id": "buil-17",
    "title": "17 부일영화상",
    "subtitle": "제26회 부일영화상 · 2017.10",
    "shortTitle": "26회 부일영화상",
    "date": "2017.10",
    "year": 2017,
    "trophy": "buil",
    "movies": [
      {
        "id": "a_taxi_driver_2017",
        "title": "택시운전사",
        "meta": "장훈 감독 · 2017",
        "awards": "최우수작품상 · 남우주연상(송강호)",
        "poster": "posters/a_taxi_driver_2017.jpg"
      },
      {
        "id": "asura_the_city_of_madness_2016",
        "title": "아수라",
        "meta": "김성수 감독 · 2016",
        "awards": "최우수감독상",
        "poster": "posters/asura_the_city_of_madness_2016.jpg"
      },
      {
        "id": "the_bacchus_lady_2016",
        "title": "죽여주는 여자",
        "meta": "이재용 감독 · 2016",
        "awards": "여우주연상(윤여정)",
        "poster": "posters/the_bacchus_lady_2016.jpg"
      }
    ]
  },
  {
    "id": "venice-17",
    "title": "17 베니스 국제영화제",
    "subtitle": "제74회 베네치아 국제영화제 · 2017.09",
    "shortTitle": "74회 베니스 국제영화제",
    "date": "2017.09",
    "year": 2017,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_shape_of_water_2017",
        "title": "셰이프 오브 워터: 사랑의 모양",
        "meta": "기예르모 델 토로 감독 · 2017",
        "awards": "황금사자상",
        "poster": "posters/the_shape_of_water_2017.jpg"
      },
      {
        "id": "foxtrot_2017",
        "title": "폭스트롯",
        "meta": "사무엘 마오즈 감독 · 2017",
        "awards": "심사위원대상",
        "poster": "posters/foxtrot_2017.jpg"
      },
      {
        "id": "custody_2017",
        "title": "아직 끝나지 않았다",
        "meta": "그자비에 르그랑 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/custody_2017.jpg"
      }
    ]
  },
  {
    "id": "cannes-17",
    "title": "17 칸 영화제",
    "subtitle": "제70회 칸 국제영화제 · 2017.05",
    "shortTitle": "70회 칸 영화제",
    "date": "2017.05",
    "year": 2017,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_square_2017",
        "title": "더 스퀘어",
        "meta": "루벤 외스틀룬드 감독 · 2017",
        "awards": "황금종려상",
        "poster": "posters/the_square_2017.jpg"
      },
      {
        "id": "bpm_beats_per_minute_2017",
        "title": "120BPM",
        "meta": "로뱅 캉피요 감독 · 2017",
        "awards": "그랑프리",
        "poster": "posters/bpm_beats_per_minute_2017.jpg"
      },
      {
        "id": "the_beguiled_2017",
        "title": "매혹당한 사람들",
        "meta": "소피아 코폴라 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/the_beguiled_2017.jpg"
      }
    ]
  },
  {
    "id": "baeksang-17",
    "title": "17 백상예술대상",
    "subtitle": "제53회 백상예술대상 영화부문 · 2017.05",
    "shortTitle": "53회 백상예술대상",
    "date": "2017.05",
    "year": 2017,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_handmaiden_2016",
        "title": "아가씨",
        "meta": "박찬욱 감독 · 2016",
        "awards": "영화 대상(박찬욱)",
        "poster": "posters/the_handmaiden_2016.jpg"
      },
      {
        "id": "the_wailing_2016",
        "title": "곡성",
        "meta": "나홍진 감독 · 2016",
        "awards": "작품상",
        "poster": "posters/the_wailing_2016.jpg"
      },
      {
        "id": "the_age_of_shadows_2016",
        "title": "밀정",
        "meta": "김지운 감독 · 2016",
        "awards": "감독상 · 남자최우수연기상(송강호)",
        "poster": "posters/the_age_of_shadows_2016.jpg"
      },
      {
        "id": "the_last_princess_2016",
        "title": "덕혜옹주",
        "meta": "허진호 감독 · 2016",
        "awards": "여자최우수연기상(손예진)",
        "poster": "posters/the_last_princess_2016.jpg"
      }
    ]
  },
  {
    "id": "oscar-17",
    "title": "17 아카데미 시상식",
    "subtitle": "제89회 오스카 · 2017.02",
    "shortTitle": "89회 아카데미 시상식",
    "date": "2017.02",
    "year": 2017,
    "trophy": "oscar",
    "movies": [
      {
        "id": "moonlight_2016",
        "title": "문라이트",
        "meta": "배리 젱킨스 감독 · 2016",
        "awards": "작품상",
        "poster": "posters/moonlight_2016.jpg"
      },
      {
        "id": "la_la_land_2016",
        "title": "라라랜드",
        "meta": "데이미언 셔젤 감독 · 2016",
        "awards": "감독상 · 여우주연상(엠마 스톤)",
        "poster": "posters/la_la_land_2016.jpg"
      },
      {
        "id": "manchester_by_the_sea_2016",
        "title": "맨체스터 바이 더 씨",
        "meta": "케네스 로너건 감독 · 2016",
        "awards": "남우주연상(케이시 애플렉)",
        "poster": "posters/manchester_by_the_sea_2016.jpg"
      }
    ]
  },
  {
    "id": "berlin-17",
    "title": "17 베를린 국제영화제",
    "subtitle": "제67회 베를리날레 · 2017.02",
    "shortTitle": "67회 베를린 국제영화제",
    "date": "2017.02",
    "year": 2017,
    "trophy": "berlin",
    "movies": [
      {
        "id": "on_body_and_soul_2017",
        "title": "우리는 같은 꿈을 꾼다",
        "meta": "에네디 일디코 감독 · 2017",
        "awards": "황금곰상",
        "poster": "posters/on_body_and_soul_2017.jpg"
      },
      {
        "id": "felicite_2017",
        "title": "펠리시테",
        "meta": "Alain Gomis 감독 · 2017",
        "awards": "심사위원대상",
        "poster": "posters/felicite_2017.jpg"
      },
      {
        "id": "the_other_side_of_hope_2017",
        "title": "희망의 건너편",
        "meta": "아키 카우리스매키 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/the_other_side_of_hope_2017.jpg"
      }
    ]
  },
  {
    "id": "globes-17",
    "title": "17 골든글로브 시상식",
    "subtitle": "제74회 골든글로브 · 2017.01",
    "shortTitle": "74회 골든글로브",
    "date": "2017.01",
    "year": 2017,
    "trophy": "globes",
    "movies": [
      {
        "id": "moonlight_2016",
        "title": "문라이트",
        "meta": "배리 젱킨스 감독 · 2016",
        "awards": "드라마 작품상",
        "poster": "posters/moonlight_2016.jpg"
      },
      {
        "id": "la_la_land_2016",
        "title": "라라랜드",
        "meta": "데이미언 셔젤 감독 · 2016",
        "awards": "뮤지컬·코미디 작품상 · 감독상",
        "poster": "posters/la_la_land_2016.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-16",
    "title": "16 청룡영화제",
    "subtitle": "제37회 청룡영화상 · 2016.11",
    "shortTitle": "37회 청룡영화제",
    "date": "2016.11",
    "year": 2016,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "inside_men_2015",
        "title": "내부자들",
        "meta": "우민호 감독 · 2015",
        "awards": "최우수작품상 · 남우주연상(이병헌)",
        "poster": "posters/inside_men_2015.jpg"
      },
      {
        "id": "the_wailing_2016",
        "title": "곡성",
        "meta": "나홍진 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/the_wailing_2016.jpg"
      },
      {
        "id": "the_handmaiden_2016",
        "title": "아가씨",
        "meta": "박찬욱 감독 · 2016",
        "awards": "여우주연상(김민희)",
        "poster": "posters/the_handmaiden_2016.jpg"
      }
    ]
  },
  {
    "id": "buil-16",
    "title": "16 부일영화상",
    "subtitle": "제25회 부일영화상 · 2016.10",
    "shortTitle": "25회 부일영화상",
    "date": "2016.10",
    "year": 2016,
    "trophy": "buil",
    "movies": [
      {
        "id": "veteran_2015",
        "title": "베테랑",
        "meta": "류승완 감독 · 2015",
        "awards": "최우수작품상",
        "poster": "posters/veteran_2015.jpg"
      },
      {
        "id": "dongju_the_portrait_of_a_poet_2016",
        "title": "동주",
        "meta": "이준익 감독 · 2016",
        "awards": "최우수감독상",
        "poster": "posters/dongju_the_portrait_of_a_poet_2016.jpg"
      },
      {
        "id": "inside_men_2015",
        "title": "내부자들",
        "meta": "우민호 감독 · 2015",
        "awards": "남우주연상(이병헌)",
        "poster": "posters/inside_men_2015.jpg"
      },
      {
        "id": "the_truth_beneath_2016",
        "title": "비밀은 없다",
        "meta": "이경미 감독 · 2016",
        "awards": "여우주연상(손예진)",
        "poster": "posters/the_truth_beneath_2016.jpg"
      }
    ]
  },
  {
    "id": "venice-16",
    "title": "16 베니스 국제영화제",
    "subtitle": "제73회 베네치아 국제영화제 · 2016.09",
    "shortTitle": "73회 베니스 국제영화제",
    "date": "2016.09",
    "year": 2016,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_woman_who_left_2016",
        "title": "떠나간 여인",
        "meta": "라브 디아스 감독 · 2016",
        "awards": "황금사자상",
        "poster": "posters/the_woman_who_left_2016.jpg"
      },
      {
        "id": "nocturnal_animals_2016",
        "title": "녹터널 애니멀스",
        "meta": "톰 포드 감독 · 2016",
        "awards": "심사위원대상",
        "poster": "posters/nocturnal_animals_2016.jpg"
      },
      {
        "id": "the_untamed_2016",
        "title": "The Untamed",
        "meta": "아마트 에스칼란테 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/the_untamed_2016.jpg"
      },
      {
        "id": "paradise_2016",
        "title": "파라다이스",
        "meta": "안드레이 콘찰로프스키 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/paradise_2016.jpg"
      }
    ]
  },
  {
    "id": "cannes-16",
    "title": "16 칸 영화제",
    "subtitle": "제69회 칸 국제영화제 · 2016.05",
    "shortTitle": "69회 칸 영화제",
    "date": "2016.05",
    "year": 2016,
    "trophy": "cannes",
    "movies": [
      {
        "id": "i_daniel_blake_2016",
        "title": "나, 다니엘 블레이크",
        "meta": "켄 로치 감독 · 2016",
        "awards": "황금종려상",
        "poster": "posters/i_daniel_blake_2016.jpg"
      },
      {
        "id": "it_s_only_the_end_of_the_world_2016",
        "title": "단지 세상의 끝",
        "meta": "그자비에 돌란 감독 · 2016",
        "awards": "그랑프리",
        "poster": "posters/it_s_only_the_end_of_the_world_2016.jpg"
      },
      {
        "id": "graduation_2016",
        "title": "바칼로레아",
        "meta": "크리스티안 문지우 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/graduation_2016.jpg"
      },
      {
        "id": "personal_shopper_2016",
        "title": "퍼스널 쇼퍼",
        "meta": "올리비에 아사야스 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/personal_shopper_2016.jpg"
      }
    ]
  },
  {
    "id": "baeksang-16",
    "title": "16 백상예술대상",
    "subtitle": "제52회 백상예술대상 영화부문 · 2016.06",
    "shortTitle": "52회 백상예술대상",
    "date": "2016.06",
    "year": 2016,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_throne_2015",
        "title": "사도",
        "meta": "이준익 감독 · 2015",
        "awards": "영화 대상(이준익)",
        "poster": "posters/the_throne_2015.jpg"
      },
      {
        "id": "assassination_2015",
        "title": "암살",
        "meta": "최동훈 감독 · 2015",
        "awards": "작품상",
        "poster": "posters/assassination_2015.jpg"
      },
      {
        "id": "veteran_2015",
        "title": "베테랑",
        "meta": "류승완 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/veteran_2015.jpg"
      },
      {
        "id": "inside_men_2015",
        "title": "내부자들",
        "meta": "우민호 감독 · 2015",
        "awards": "남자최우수연기상(이병헌)",
        "poster": "posters/inside_men_2015.jpg"
      },
      {
        "id": "the_shameless_2015",
        "title": "무뢰한",
        "meta": "오승욱 감독 · 2015",
        "awards": "여자최우수연기상(전도연)",
        "poster": "posters/the_shameless_2015.jpg"
      }
    ]
  },
  {
    "id": "oscar-16",
    "title": "16 아카데미 시상식",
    "subtitle": "제88회 오스카 · 2016.02",
    "shortTitle": "88회 아카데미 시상식",
    "date": "2016.02",
    "year": 2016,
    "trophy": "oscar",
    "movies": [
      {
        "id": "spotlight_2015",
        "title": "스포트라이트",
        "meta": "토머스 매카시 감독 · 2015",
        "awards": "작품상",
        "poster": "posters/spotlight_2015.jpg"
      },
      {
        "id": "the_revenant_2015",
        "title": "더 레버넌트",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2015",
        "awards": "감독상 · 남우주연상(레오나르도 디카프리오)",
        "poster": "posters/the_revenant_2015.jpg"
      },
      {
        "id": "room_2015",
        "title": "룸",
        "meta": "레니 에이브러햄슨 감독 · 2015",
        "awards": "여우주연상(브리 라슨)",
        "poster": "posters/room_2015.jpg"
      }
    ]
  },
  {
    "id": "berlin-16",
    "title": "16 베를린 국제영화제",
    "subtitle": "제66회 베를리날레 · 2016.02",
    "shortTitle": "66회 베를린 국제영화제",
    "date": "2016.02",
    "year": 2016,
    "trophy": "berlin",
    "movies": [
      {
        "id": "fire_at_sea_2016",
        "title": "화염의 바다",
        "meta": "잔프랑코 로시 감독 · 2016",
        "awards": "황금곰상",
        "poster": "posters/fire_at_sea_2016.jpg"
      },
      {
        "id": "death_in_sarajevo_2016",
        "title": "사라예보의 죽음",
        "meta": "다니스 타노비치 감독 · 2016",
        "awards": "심사위원대상",
        "poster": "posters/death_in_sarajevo_2016.jpg"
      },
      {
        "id": "things_to_come_2016",
        "title": "다가오는 것들",
        "meta": "미아 한센뢰베 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/things_to_come_2016.jpg"
      }
    ]
  },
  {
    "id": "globes-16",
    "title": "16 골든글로브 시상식",
    "subtitle": "제73회 골든글로브 · 2016.01",
    "shortTitle": "73회 골든글로브",
    "date": "2016.01",
    "year": 2016,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_revenant_2015",
        "title": "더 레버넌트",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2015",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/the_revenant_2015.jpg"
      },
      {
        "id": "the_martian_2015",
        "title": "마션",
        "meta": "리들리 스콧 감독 · 2015",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/the_martian_2015.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-15",
    "title": "15 청룡영화제",
    "subtitle": "제36회 청룡영화상 · 2015.11",
    "shortTitle": "36회 청룡영화제",
    "date": "2015.11",
    "year": 2015,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "assassination_2015",
        "title": "암살",
        "meta": "최동훈 감독 · 2015",
        "awards": "최우수작품상",
        "poster": "posters/assassination_2015.jpg"
      },
      {
        "id": "veteran_2015",
        "title": "베테랑",
        "meta": "류승완 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/veteran_2015.jpg"
      },
      {
        "id": "the_throne_2015",
        "title": "사도",
        "meta": "이준익 감독 · 2015",
        "awards": "남우주연상(유아인)",
        "poster": "posters/the_throne_2015.jpg"
      },
      {
        "id": "alice_in_earnestland_2015",
        "title": "성실한 나라의 앨리스",
        "meta": "안국진 감독 · 2015",
        "awards": "여우주연상(이정현)",
        "poster": "posters/alice_in_earnestland_2015.jpg"
      }
    ]
  },
  {
    "id": "buil-15",
    "title": "15 부일영화상",
    "subtitle": "제24회 부일영화상 · 2015.10",
    "shortTitle": "24회 부일영화상",
    "date": "2015.10",
    "year": 2015,
    "trophy": "buil",
    "movies": [
      {
        "id": "the_shameless_2015",
        "title": "무뢰한",
        "meta": "오승욱 감독 · 2015",
        "awards": "최우수작품상 · 여우주연상(전도연)",
        "poster": "posters/the_shameless_2015.jpg"
      },
      {
        "id": "the_classified_file_2015",
        "title": "극비수사",
        "meta": "곽경택 감독 · 2015",
        "awards": "최우수감독상",
        "poster": "posters/the_classified_file_2015.jpg"
      },
      {
        "id": "assassination_2015",
        "title": "암살",
        "meta": "최동훈 감독 · 2015",
        "awards": "남우주연상(이정재)",
        "poster": "posters/assassination_2015.jpg"
      }
    ]
  },
  {
    "id": "venice-15",
    "title": "15 베니스 국제영화제",
    "subtitle": "제72회 베네치아 국제영화제 · 2015.09",
    "shortTitle": "72회 베니스 국제영화제",
    "date": "2015.09",
    "year": 2015,
    "trophy": "venice",
    "movies": [
      {
        "id": "from_afar_2015",
        "title": "먼 곳으로부터",
        "meta": "Lorenzo Vigas 감독 · 2015",
        "awards": "황금사자상",
        "poster": "posters/from_afar_2015.jpg"
      },
      {
        "id": "anomalisa_2015",
        "title": "아노말리사",
        "meta": "찰리 코프먼, 듀크 존슨 감독 · 2015",
        "awards": "심사위원대상",
        "poster": "posters/anomalisa_2015.jpg"
      },
      {
        "id": "the_clan_2015",
        "title": "클랜",
        "meta": "파블로 트라페로 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/the_clan_2015.jpg"
      }
    ]
  },
  {
    "id": "cannes-15",
    "title": "15 칸 영화제",
    "subtitle": "제68회 칸 국제영화제 · 2015.05",
    "shortTitle": "68회 칸 영화제",
    "date": "2015.05",
    "year": 2015,
    "trophy": "cannes",
    "movies": [
      {
        "id": "dheepan_2015",
        "title": "디판",
        "meta": "자크 오디아르 감독 · 2015",
        "awards": "황금종려상",
        "poster": "posters/dheepan_2015.jpg"
      },
      {
        "id": "son_of_saul_2015",
        "title": "사울의 아들",
        "meta": "네메시 옐레시 라슬로 감독 · 2015",
        "awards": "그랑프리",
        "poster": "posters/son_of_saul_2015.jpg"
      },
      {
        "id": "the_assassin_2015",
        "title": "자객 섭은낭",
        "meta": "허우샤오셴 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/the_assassin_2015.jpg"
      }
    ]
  },
  {
    "id": "baeksang-15",
    "title": "15 백상예술대상",
    "subtitle": "제51회 백상예술대상 영화부문 · 2015.05",
    "shortTitle": "51회 백상예술대상",
    "date": "2015.05",
    "year": 2015,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_admiral_roaring_currents_2014",
        "title": "명량",
        "meta": "김한민 감독 · 2014",
        "awards": "영화 대상(최민식)",
        "poster": "posters/the_admiral_roaring_currents_2014.jpg"
      },
      {
        "id": "revivre_2014",
        "title": "화장",
        "meta": "임권택 감독 · 2014",
        "awards": "작품상",
        "poster": "posters/revivre_2014.jpg"
      },
      {
        "id": "a_hard_day_2014",
        "title": "끝까지 간다",
        "meta": "김성훈 감독 · 2014",
        "awards": "감독상 · 남자최우수연기상(이선균 · 조진웅)",
        "poster": "posters/a_hard_day_2014.jpg"
      },
      {
        "id": "cart_2014",
        "title": "카트",
        "meta": "부지영 감독 · 2014",
        "awards": "여자최우수연기상(염정아)",
        "poster": "posters/cart_2014.jpg"
      }
    ]
  },
  {
    "id": "oscar-15",
    "title": "15 아카데미 시상식",
    "subtitle": "제87회 오스카 · 2015.02",
    "shortTitle": "87회 아카데미 시상식",
    "date": "2015.02",
    "year": 2015,
    "trophy": "oscar",
    "movies": [
      {
        "id": "birdman_2014",
        "title": "버드맨",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2014",
        "awards": "작품상 · 감독상",
        "poster": "posters/birdman_2014.jpg"
      },
      {
        "id": "the_theory_of_everything_2014",
        "title": "사랑에 대한 모든 것",
        "meta": "제임스 마시 감독 · 2014",
        "awards": "남우주연상(에디 레드메인)",
        "poster": "posters/the_theory_of_everything_2014.jpg"
      },
      {
        "id": "still_alice_2014",
        "title": "스틸 앨리스",
        "meta": "워시 웨스트모얼랜드, 리처드 글랫저 감독 · 2014",
        "awards": "여우주연상(줄리앤 무어)",
        "poster": "posters/still_alice_2014.jpg"
      }
    ]
  },
  {
    "id": "berlin-15",
    "title": "15 베를린 국제영화제",
    "subtitle": "제65회 베를리날레 · 2015.02",
    "shortTitle": "65회 베를린 국제영화제",
    "date": "2015.02",
    "year": 2015,
    "trophy": "berlin",
    "movies": [
      {
        "id": "taxi_2015",
        "title": "택시",
        "meta": "자파르 파나히 감독 · 2015",
        "awards": "황금곰상",
        "poster": "posters/taxi_2015.jpg"
      },
      {
        "id": "the_club_2015",
        "title": "더 클럽",
        "meta": "파블로 라라인 감독 · 2015",
        "awards": "심사위원대상",
        "poster": "posters/the_club_2015.jpg"
      },
      {
        "id": "body_2015",
        "title": "Body",
        "meta": "마우고자타 슈모프스카 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/body_2015.jpg"
      },
      {
        "id": "aferim_2015",
        "title": "아페림!",
        "meta": "라두 주데 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/aferim_2015.jpg"
      }
    ]
  },
  {
    "id": "globes-15",
    "title": "15 골든글로브 시상식",
    "subtitle": "제72회 골든글로브 · 2015.01",
    "shortTitle": "72회 골든글로브",
    "date": "2015.01",
    "year": 2015,
    "trophy": "globes",
    "movies": [
      {
        "id": "boyhood_2014",
        "title": "보이후드",
        "meta": "리처드 링클레이터 감독 · 2014",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/boyhood_2014.jpg"
      },
      {
        "id": "the_grand_budapest_hotel_2014",
        "title": "그랜드 부다페스트 호텔",
        "meta": "웨스 앤더슨 감독 · 2014",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/the_grand_budapest_hotel_2014.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-14",
    "title": "14 청룡영화제",
    "subtitle": "제35회 청룡영화상 · 2014.11",
    "shortTitle": "35회 청룡영화제",
    "date": "2014.11",
    "year": 2014,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "the_attorney_2013",
        "title": "변호인",
        "meta": "양우석 감독 · 2013",
        "awards": "최우수작품상 · 남우주연상(송강호)",
        "poster": "posters/the_attorney_2013.jpg"
      },
      {
        "id": "the_admiral_roaring_currents_2014",
        "title": "명량",
        "meta": "김한민 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/the_admiral_roaring_currents_2014.jpg"
      },
      {
        "id": "han_gong_ju_2013",
        "title": "한공주",
        "meta": "이수진 감독 · 2013",
        "awards": "여우주연상(천우희)",
        "poster": "posters/han_gong_ju_2013.jpg"
      }
    ]
  },
  {
    "id": "buil-14",
    "title": "14 부일영화상",
    "subtitle": "제23회 부일영화상 · 2014.10",
    "shortTitle": "23회 부일영화상",
    "date": "2014.10",
    "year": 2014,
    "trophy": "buil",
    "movies": [
      {
        "id": "the_admiral_roaring_currents_2014",
        "title": "명량",
        "meta": "김한민 감독 · 2014",
        "awards": "최우수작품상",
        "poster": "posters/the_admiral_roaring_currents_2014.jpg"
      },
      {
        "id": "our_sunhi_2013",
        "title": "우리 선희",
        "meta": "홍상수 감독 · 2013",
        "awards": "최우수감독상",
        "poster": "posters/our_sunhi_2013.jpg"
      },
      {
        "id": "the_attorney_2013",
        "title": "변호인",
        "meta": "양우석 감독 · 2013",
        "awards": "남우주연상(송강호)",
        "poster": "posters/the_attorney_2013.jpg"
      },
      {
        "id": "miss_granny_2014",
        "title": "수상한 그녀",
        "meta": "황동혁 감독 · 2014",
        "awards": "여우주연상(심은경)",
        "poster": "posters/miss_granny_2014.jpg"
      }
    ]
  },
  {
    "id": "venice-14",
    "title": "14 베니스 국제영화제",
    "subtitle": "제71회 베네치아 국제영화제 · 2014.09",
    "shortTitle": "71회 베니스 국제영화제",
    "date": "2014.09",
    "year": 2014,
    "trophy": "venice",
    "movies": [
      {
        "id": "a_pigeon_sat_on_a_branch_reflecting_on_existence_2014",
        "title": "비둘기, 가지에 앉아 존재를 성찰하다",
        "meta": "로이 안데르손 감독 · 2014",
        "awards": "황금사자상",
        "poster": "posters/a_pigeon_sat_on_a_branch_reflecting_on_existence_2014.jpg"
      },
      {
        "id": "the_look_of_silence_2014",
        "title": "침묵의 시선",
        "meta": "조슈아 오펜하이머 감독 · 2014",
        "awards": "심사위원대상",
        "poster": "posters/the_look_of_silence_2014.jpg"
      },
      {
        "id": "the_postman_s_white_nights_2014",
        "title": "더 포스트맨즈 화이트 나잇츠",
        "meta": "안드레이 콘찰로프스키 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/the_postman_s_white_nights_2014.jpg"
      }
    ]
  },
  {
    "id": "cannes-14",
    "title": "14 칸 영화제",
    "subtitle": "제67회 칸 국제영화제 · 2014.05",
    "shortTitle": "67회 칸 영화제",
    "date": "2014.05",
    "year": 2014,
    "trophy": "cannes",
    "movies": [
      {
        "id": "winter_sleep_2014",
        "title": "윈터 슬립",
        "meta": "누리 빌게 세일란 감독 · 2014",
        "awards": "황금종려상",
        "poster": "posters/winter_sleep_2014.jpg"
      },
      {
        "id": "the_wonders_2014",
        "title": "The Wonders",
        "meta": "알리체 로르바케르 감독 · 2014",
        "awards": "그랑프리",
        "poster": "posters/the_wonders_2014.jpg"
      },
      {
        "id": "foxcatcher_2014",
        "title": "폭스캐처",
        "meta": "베넷 밀러 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/foxcatcher_2014.jpg"
      }
    ]
  },
  {
    "id": "baeksang-14",
    "title": "14 백상예술대상",
    "subtitle": "제50회 백상예술대상 영화부문 · 2014.05",
    "shortTitle": "50회 백상예술대상",
    "date": "2014.05",
    "year": 2014,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_attorney_2013",
        "title": "변호인",
        "meta": "양우석 감독 · 2013",
        "awards": "영화 대상(송강호) · 작품상",
        "poster": "posters/the_attorney_2013.jpg"
      },
      {
        "id": "snowpiercer_2013",
        "title": "설국열차",
        "meta": "봉준호 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/snowpiercer_2013.jpg"
      },
      {
        "id": "hope_2013",
        "title": "소원",
        "meta": "이준익 감독 · 2013",
        "awards": "남자최우수연기상(설경구)",
        "poster": "posters/hope_2013.jpg"
      },
      {
        "id": "miss_granny_2014",
        "title": "수상한 그녀",
        "meta": "황동혁 감독 · 2014",
        "awards": "여자최우수연기상(심은경)",
        "poster": "posters/miss_granny_2014.jpg"
      }
    ]
  },
  {
    "id": "oscar-14",
    "title": "14 아카데미 시상식",
    "subtitle": "제86회 오스카 · 2014.03",
    "shortTitle": "86회 아카데미 시상식",
    "date": "2014.03",
    "year": 2014,
    "trophy": "oscar",
    "movies": [
      {
        "id": "12_years_a_slave_2013",
        "title": "노예 12년",
        "meta": "스티브 매퀸 감독 · 2013",
        "awards": "작품상",
        "poster": "posters/12_years_a_slave_2013.jpg"
      },
      {
        "id": "gravity_2013",
        "title": "그래비티",
        "meta": "알폰소 쿠아론 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/gravity_2013.jpg"
      },
      {
        "id": "dallas_buyers_club_2013",
        "title": "더 달라스 바이어스 클럽",
        "meta": "장 마크 발레 감독 · 2013",
        "awards": "남우주연상(매슈 매코너헤이)",
        "poster": "posters/dallas_buyers_club_2013.jpg"
      },
      {
        "id": "blue_jasmine_2013",
        "title": "블루 재스민",
        "meta": "우디 앨런 감독 · 2013",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/blue_jasmine_2013.jpg"
      }
    ]
  },
  {
    "id": "berlin-14",
    "title": "14 베를린 국제영화제",
    "subtitle": "제64회 베를리날레 · 2014.02",
    "shortTitle": "64회 베를린 국제영화제",
    "date": "2014.02",
    "year": 2014,
    "trophy": "berlin",
    "movies": [
      {
        "id": "black_coal_thin_ice_2014",
        "title": "백일염화",
        "meta": "댜오이난 감독 · 2014",
        "awards": "황금곰상",
        "poster": "posters/black_coal_thin_ice_2014.jpg"
      },
      {
        "id": "the_grand_budapest_hotel_2014",
        "title": "그랜드 부다페스트 호텔",
        "meta": "웨스 앤더슨 감독 · 2014",
        "awards": "심사위원대상",
        "poster": "posters/the_grand_budapest_hotel_2014.jpg"
      },
      {
        "id": "boyhood_2014",
        "title": "보이후드",
        "meta": "리처드 링클레이터 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/boyhood_2014.jpg"
      }
    ]
  },
  {
    "id": "globes-14",
    "title": "14 골든글로브 시상식",
    "subtitle": "제71회 골든글로브 · 2014.01",
    "shortTitle": "71회 골든글로브",
    "date": "2014.01",
    "year": 2014,
    "trophy": "globes",
    "movies": [
      {
        "id": "12_years_a_slave_2013",
        "title": "노예 12년",
        "meta": "스티브 매퀸 감독 · 2013",
        "awards": "드라마 작품상",
        "poster": "posters/12_years_a_slave_2013.jpg"
      },
      {
        "id": "american_hustle_2013",
        "title": "아메리칸 허슬",
        "meta": "데이비드 O. 러셀 감독 · 2013",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/american_hustle_2013.jpg"
      },
      {
        "id": "gravity_2013",
        "title": "그래비티",
        "meta": "알폰소 쿠아론 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/gravity_2013.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-13",
    "title": "13 청룡영화제",
    "subtitle": "제34회 청룡영화상 · 2013.11",
    "shortTitle": "34회 청룡영화제",
    "date": "2013.11",
    "year": 2013,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "hope_2013",
        "title": "소원",
        "meta": "이준익 감독 · 2013",
        "awards": "최우수작품상",
        "poster": "posters/hope_2013.jpg"
      },
      {
        "id": "snowpiercer_2013",
        "title": "설국열차",
        "meta": "봉준호 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/snowpiercer_2013.jpg"
      },
      {
        "id": "new_world_2013",
        "title": "신세계",
        "meta": "박훈정 감독 · 2013",
        "awards": "남우주연상(황정민)",
        "poster": "posters/new_world_2013.jpg"
      },
      {
        "id": "cold_eyes_2013",
        "title": "감시자들",
        "meta": "조의석 감독 · 2013",
        "awards": "여우주연상(한효주)",
        "poster": "posters/cold_eyes_2013.jpg"
      }
    ]
  },
  {
    "id": "buil-13",
    "title": "13 부일영화상",
    "subtitle": "제22회 부일영화상 · 2013.10",
    "shortTitle": "22회 부일영화상",
    "date": "2013.10",
    "year": 2013,
    "trophy": "buil",
    "movies": [
      {
        "id": "snowpiercer_2013",
        "title": "설국열차",
        "meta": "봉준호 감독 · 2013",
        "awards": "최우수작품상",
        "poster": "posters/snowpiercer_2013.jpg"
      },
      {
        "id": "the_berlin_file_2013",
        "title": "베를린",
        "meta": "류승완 감독 · 2013",
        "awards": "최우수감독상",
        "poster": "posters/the_berlin_file_2013.jpg"
      },
      {
        "id": "new_world_2013",
        "title": "신세계",
        "meta": "박훈정 감독 · 2013",
        "awards": "남우주연상(황정민)",
        "poster": "posters/new_world_2013.jpg"
      },
      {
        "id": "cold_eyes_2013",
        "title": "감시자들",
        "meta": "조의석 감독 · 2013",
        "awards": "여우주연상(한효주)",
        "poster": "posters/cold_eyes_2013.jpg"
      }
    ]
  },
  {
    "id": "venice-13",
    "title": "13 베니스 국제영화제",
    "subtitle": "제70회 베네치아 국제영화제 · 2013.09",
    "shortTitle": "70회 베니스 국제영화제",
    "date": "2013.09",
    "year": 2013,
    "trophy": "venice",
    "movies": [
      {
        "id": "sacro_gra_2013",
        "title": "성스러운 도로",
        "meta": "잔프랑코 로시 감독 · 2013",
        "awards": "황금사자상",
        "poster": "posters/sacro_gra_2013.jpg"
      },
      {
        "id": "stray_dogs_2013",
        "title": "떠돌이 개",
        "meta": "차이밍량 감독 · 2013",
        "awards": "심사위원대상",
        "poster": "posters/stray_dogs_2013.jpg"
      },
      {
        "id": "miss_violence_2013",
        "title": "은밀한 가족",
        "meta": "Alexandros Avranas 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/miss_violence_2013.jpg"
      }
    ]
  },
  {
    "id": "cannes-13",
    "title": "13 칸 영화제",
    "subtitle": "제66회 칸 국제영화제 · 2013.05",
    "shortTitle": "66회 칸 영화제",
    "date": "2013.05",
    "year": 2013,
    "trophy": "cannes",
    "movies": [
      {
        "id": "blue_is_the_warmest_colour_2013",
        "title": "가장 따뜻한 색, 블루",
        "meta": "압둘라티프 케시시 감독 · 2013",
        "awards": "황금종려상",
        "poster": "posters/blue_is_the_warmest_colour_2013.jpg"
      },
      {
        "id": "inside_llewyn_davis_2013",
        "title": "인사이드 르윈",
        "meta": "조엘 코엔, 이선 코엔 감독 · 2013",
        "awards": "그랑프리",
        "poster": "posters/inside_llewyn_davis_2013.jpg"
      },
      {
        "id": "heli_2013",
        "title": "헬리",
        "meta": "아마트 에스칼란테 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/heli_2013.jpg"
      }
    ]
  },
  {
    "id": "baeksang-13",
    "title": "13 백상예술대상",
    "subtitle": "제49회 백상예술대상 영화부문 · 2013.05",
    "shortTitle": "49회 백상예술대상",
    "date": "2013.05",
    "year": 2013,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "miracle_in_cell_no_7_2013",
        "title": "7번방의 선물",
        "meta": "이환경 감독 · 2013",
        "awards": "영화 대상(류승룡)",
        "poster": "posters/miracle_in_cell_no_7_2013.jpg"
      },
      {
        "id": "masquerade_2012",
        "title": "광해, 왕이 된 남자",
        "meta": "추창민 감독 · 2012",
        "awards": "작품상 · 감독상",
        "poster": "posters/masquerade_2012.jpg"
      },
      {
        "id": "the_berlin_file_2013",
        "title": "베를린",
        "meta": "류승완 감독 · 2013",
        "awards": "남자최우수연기상(하정우)",
        "poster": "posters/the_berlin_file_2013.jpg"
      },
      {
        "id": "very_ordinary_couple_2013",
        "title": "연애의 온도",
        "meta": "노덕 감독 · 2013",
        "awards": "여자최우수연기상(김민희)",
        "poster": "posters/very_ordinary_couple_2013.jpg"
      }
    ]
  },
  {
    "id": "oscar-13",
    "title": "13 아카데미 시상식",
    "subtitle": "제85회 오스카 · 2013.02",
    "shortTitle": "85회 아카데미 시상식",
    "date": "2013.02",
    "year": 2013,
    "trophy": "oscar",
    "movies": [
      {
        "id": "argo_2012",
        "title": "아르고",
        "meta": "벤 애플렉 감독 · 2012",
        "awards": "작품상",
        "poster": "posters/argo_2012.jpg"
      },
      {
        "id": "life_of_pi_2012",
        "title": "라이프 오브 파이",
        "meta": "리안 감독 · 2012",
        "awards": "감독상",
        "poster": "posters/life_of_pi_2012.jpg"
      },
      {
        "id": "lincoln_2012",
        "title": "링컨",
        "meta": "스티븐 스필버그 감독 · 2012",
        "awards": "남우주연상(다니엘 데이 루이스)",
        "poster": "posters/lincoln_2012.jpg"
      },
      {
        "id": "silver_linings_playbook_2012",
        "title": "실버 라이닝스 플레이북",
        "meta": "데이비드 O. 러셀 감독 · 2012",
        "awards": "여우주연상(제니퍼 로렌스)",
        "poster": "posters/silver_linings_playbook_2012.jpg"
      }
    ]
  },
  {
    "id": "berlin-13",
    "title": "13 베를린 국제영화제",
    "subtitle": "제63회 베를리날레 · 2013.02",
    "shortTitle": "63회 베를린 국제영화제",
    "date": "2013.02",
    "year": 2013,
    "trophy": "berlin",
    "movies": [
      {
        "id": "child_s_pose_2013",
        "title": "아들의 자리",
        "meta": "Călin Peter Netzer 감독 · 2013",
        "awards": "황금곰상",
        "poster": "posters/child_s_pose_2013.jpg"
      },
      {
        "id": "an_episode_in_the_life_of_an_iron_picker_2013",
        "title": "어느 남편의 부인 살리기",
        "meta": "다니스 타노비치 감독 · 2013",
        "awards": "심사위원대상",
        "poster": "posters/an_episode_in_the_life_of_an_iron_picker_2013.jpg"
      },
      {
        "id": "prince_avalanche_2013",
        "title": "프린스 아발란체",
        "meta": "데이비드 고든 그린 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/prince_avalanche_2013.jpg"
      }
    ]
  },
  {
    "id": "globes-13",
    "title": "13 골든글로브 시상식",
    "subtitle": "제70회 골든글로브 · 2013.01",
    "shortTitle": "70회 골든글로브",
    "date": "2013.01",
    "year": 2013,
    "trophy": "globes",
    "movies": [
      {
        "id": "argo_2012",
        "title": "아르고",
        "meta": "벤 애플렉 감독 · 2012",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/argo_2012.jpg"
      },
      {
        "id": "les_miserables_2012",
        "title": "레미제라블",
        "meta": "톰 후퍼 감독 · 2012",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/les_miserables_2012.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-12",
    "title": "12 청룡영화제",
    "subtitle": "제33회 청룡영화상 · 2012.11",
    "shortTitle": "33회 청룡영화제",
    "date": "2012.11",
    "year": 2012,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "pieta_2012",
        "title": "피에타",
        "meta": "김기덕 감독 · 2012",
        "awards": "최우수작품상",
        "poster": "posters/pieta_2012.jpg"
      },
      {
        "id": "broken_arrow_2012",
        "title": "부러진 화살",
        "meta": "정지영 감독 · 2012",
        "awards": "감독상",
        "poster": "posters/broken_arrow_2012.jpg"
      },
      {
        "id": "nameless_gangster_rules_of_the_time_2012",
        "title": "범죄와의 전쟁: 나쁜놈들 전성시대",
        "meta": "윤종빈 감독 · 2012",
        "awards": "남우주연상(최민식)",
        "poster": "posters/nameless_gangster_rules_of_the_time_2012.jpg"
      },
      {
        "id": "all_about_my_wife_2012",
        "title": "내 아내의 모든 것",
        "meta": "민규동 감독 · 2012",
        "awards": "여우주연상(임수정)",
        "poster": "posters/all_about_my_wife_2012.jpg"
      }
    ]
  },
  {
    "id": "buil-12",
    "title": "12 부일영화상",
    "subtitle": "제21회 부일영화상 · 2012.10",
    "shortTitle": "21회 부일영화상",
    "date": "2012.10",
    "year": 2012,
    "trophy": "buil",
    "movies": [
      {
        "id": "eungyo_2012",
        "title": "은교",
        "meta": "정지우 감독 · 2012",
        "awards": "최우수작품상",
        "poster": "posters/eungyo_2012.jpg"
      },
      {
        "id": "q16185044_2011",
        "title": "완득이",
        "meta": "이한 감독 · 2011",
        "awards": "최우수감독상",
        "poster": "posters/q16185044_2011.jpg"
      },
      {
        "id": "nameless_gangster_rules_of_the_time_2012",
        "title": "범죄와의 전쟁: 나쁜놈들 전성시대",
        "meta": "윤종빈 감독 · 2012",
        "awards": "남우주연상(최민식)",
        "poster": "posters/nameless_gangster_rules_of_the_time_2012.jpg"
      },
      {
        "id": "helpless_2012",
        "title": "화차",
        "meta": "변영주 감독 · 2012",
        "awards": "여우주연상(김민희)",
        "poster": "posters/helpless_2012.jpg"
      }
    ]
  },
  {
    "id": "venice-12",
    "title": "12 베니스 국제영화제",
    "subtitle": "제69회 베네치아 국제영화제 · 2012.09",
    "shortTitle": "69회 베니스 국제영화제",
    "date": "2012.09",
    "year": 2012,
    "trophy": "venice",
    "movies": [
      {
        "id": "pieta_2012",
        "title": "피에타",
        "meta": "김기덕 감독 · 2012",
        "awards": "황금사자상",
        "poster": "posters/pieta_2012.jpg"
      },
      {
        "id": "paradise_faith_2012",
        "title": "Paradise: Faith",
        "meta": "Ulrich Seidl 감독 · 2012",
        "awards": "심사위원대상",
        "poster": "posters/paradise_faith_2012.jpg"
      },
      {
        "id": "the_master_2012",
        "title": "더 마스터",
        "meta": "폴 토머스 앤더슨 감독 · 2012",
        "awards": "감독상",
        "poster": "posters/the_master_2012.jpg"
      }
    ]
  },
  {
    "id": "cannes-12",
    "title": "12 칸 영화제",
    "subtitle": "제65회 칸 국제영화제 · 2012.05",
    "shortTitle": "65회 칸 영화제",
    "date": "2012.05",
    "year": 2012,
    "trophy": "cannes",
    "movies": [
      {
        "id": "amour_2012",
        "title": "아무르",
        "meta": "미하엘 하네케 감독 · 2012",
        "awards": "황금종려상",
        "poster": "posters/amour_2012.jpg"
      },
      {
        "id": "reality_2012",
        "title": "리얼리티 : 꿈의 미로",
        "meta": "마테오 가로네 감독 · 2012",
        "awards": "그랑프리",
        "poster": "posters/reality_2012.jpg"
      },
      {
        "id": "post_tenebras_lux_2012",
        "title": "어둠 뒤에 빛이 있으라",
        "meta": "카를로스 레이가다스 감독 · 2012",
        "awards": "감독상",
        "poster": "posters/post_tenebras_lux_2012.jpg"
      }
    ]
  },
  {
    "id": "baeksang-12",
    "title": "12 백상예술대상",
    "subtitle": "제48회 백상예술대상 영화부문 · 2012.04",
    "shortTitle": "48회 백상예술대상",
    "date": "2012.04",
    "year": 2012,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "nameless_gangster_rules_of_the_time_2012",
        "title": "범죄와의 전쟁: 나쁜놈들 전성시대",
        "meta": "윤종빈 감독 · 2012",
        "awards": "영화 대상",
        "poster": "posters/nameless_gangster_rules_of_the_time_2012.jpg"
      },
      {
        "id": "broken_arrow_2012",
        "title": "부러진 화살",
        "meta": "정지영 감독 · 2011",
        "awards": "작품상 · 남자최우수연기상(안성기)",
        "poster": "posters/broken_arrow_2012.jpg"
      },
      {
        "id": "helpless_2012",
        "title": "화차",
        "meta": "변영주 감독 · 2012",
        "awards": "감독상",
        "poster": "posters/helpless_2012.jpg"
      },
      {
        "id": "dancing_queen_2012",
        "title": "댄싱퀸",
        "meta": "이석훈 감독 · 2012",
        "awards": "여자최우수연기상(엄정화)",
        "poster": "posters/dancing_queen_2012.jpg"
      }
    ]
  },
  {
    "id": "oscar-12",
    "title": "12 아카데미 시상식",
    "subtitle": "제84회 오스카 · 2012.02",
    "shortTitle": "84회 아카데미 시상식",
    "date": "2012.02",
    "year": 2012,
    "trophy": "oscar",
    "movies": [
      {
        "id": "the_artist_2011",
        "title": "아티스트",
        "meta": "미셸 하자나비시우스 감독 · 2011",
        "awards": "작품상 · 감독상 · 남우주연상(장 뒤자르댕)",
        "poster": "posters/the_artist_2011.jpg"
      },
      {
        "id": "the_iron_lady_2011",
        "title": "철의 여인",
        "meta": "필리다 로이드 감독 · 2011",
        "awards": "여우주연상(메릴 스트립)",
        "poster": "posters/the_iron_lady_2011.jpg"
      }
    ]
  },
  {
    "id": "berlin-12",
    "title": "12 베를린 국제영화제",
    "subtitle": "제62회 베를리날레 · 2012.02",
    "shortTitle": "62회 베를린 국제영화제",
    "date": "2012.02",
    "year": 2012,
    "trophy": "berlin",
    "movies": [
      {
        "id": "caesar_must_die_2012",
        "title": "시저는 죽어야 한다",
        "meta": "Paolo Taviani, 비토리오 타비아니 감독 · 2012",
        "awards": "황금곰상",
        "poster": "posters/caesar_must_die_2012.jpg"
      },
      {
        "id": "just_the_wind_2012",
        "title": "바람처럼",
        "meta": "베네덱 플리고프 감독 · 2012",
        "awards": "심사위원대상",
        "poster": "posters/just_the_wind_2012.jpg"
      },
      {
        "id": "barbara_2012",
        "title": "바르바라",
        "meta": "크리스티안 페촐트 감독 · 2012",
        "awards": "감독상",
        "poster": "posters/barbara_2012.jpg"
      }
    ]
  },
  {
    "id": "globes-12",
    "title": "12 골든글로브 시상식",
    "subtitle": "제69회 골든글로브 · 2012.01",
    "shortTitle": "69회 골든글로브",
    "date": "2012.01",
    "year": 2012,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_descendants_2011",
        "title": "디센던트",
        "meta": "알렉산더 페인 감독 · 2011",
        "awards": "드라마 작품상",
        "poster": "posters/the_descendants_2011.jpg"
      },
      {
        "id": "the_artist_2011",
        "title": "아티스트",
        "meta": "미셸 하자나비시우스 감독 · 2011",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/the_artist_2011.jpg"
      },
      {
        "id": "hugo_2011",
        "title": "휴고",
        "meta": "마틴 스코세이지 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/hugo_2011.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-11",
    "title": "11 청룡영화제",
    "subtitle": "제32회 청룡영화상 · 2011.11",
    "shortTitle": "32회 청룡영화제",
    "date": "2011.11",
    "year": 2011,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "the_unjust_2010",
        "title": "부당거래",
        "meta": "류승완 감독 · 2010",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/the_unjust_2010.jpg"
      },
      {
        "id": "war_of_the_arrows_2011",
        "title": "최종병기 활",
        "meta": "김한민 감독 · 2011",
        "awards": "남우주연상(박해일)",
        "poster": "posters/war_of_the_arrows_2011.jpg"
      },
      {
        "id": "blind_2011",
        "title": "블라인드",
        "meta": "안상훈 감독 · 2011",
        "awards": "여우주연상(김하늘)",
        "poster": "posters/blind_2011.jpg"
      }
    ]
  },
  {
    "id": "buil-11",
    "title": "11 부일영화상",
    "subtitle": "제20회 부일영화상 · 2011.10",
    "shortTitle": "20회 부일영화상",
    "date": "2011.10",
    "year": 2011,
    "trophy": "buil",
    "movies": [
      {
        "id": "the_front_line_2011",
        "title": "고지전",
        "meta": "장훈 감독 · 2011",
        "awards": "최우수작품상",
        "poster": "posters/the_front_line_2011.jpg"
      },
      {
        "id": "late_autumn_2011",
        "title": "만추",
        "meta": "김태용 감독 · 2011",
        "awards": "최우수감독상",
        "poster": "posters/late_autumn_2011.jpg"
      },
      {
        "id": "the_unjust_2010",
        "title": "부당거래",
        "meta": "류승완 감독 · 2010",
        "awards": "남우주연상(류승범)",
        "poster": "posters/the_unjust_2010.jpg"
      },
      {
        "id": "oki_s_movie_2010",
        "title": "옥희의 영화",
        "meta": "홍상수 감독 · 2010",
        "awards": "여우주연상(정유미)",
        "poster": "posters/oki_s_movie_2010.jpg"
      }
    ]
  },
  {
    "id": "venice-11",
    "title": "11 베니스 국제영화제",
    "subtitle": "제68회 베네치아 국제영화제 · 2011.09",
    "shortTitle": "68회 베니스 국제영화제",
    "date": "2011.09",
    "year": 2011,
    "trophy": "venice",
    "movies": [
      {
        "id": "faust_2011",
        "title": "파우스트",
        "meta": "알렉산드르 소쿠로프 감독 · 2011",
        "awards": "황금사자상",
        "poster": "posters/faust_2011.jpg"
      },
      {
        "id": "terraferma_2011",
        "title": "Terraferma",
        "meta": "에마누엘레 크리알레세 감독 · 2011",
        "awards": "심사위원대상",
        "poster": "posters/terraferma_2011.jpg"
      },
      {
        "id": "people_mountain_people_sea_2011",
        "title": "People Mountain People Sea",
        "meta": "차이 샹준 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/people_mountain_people_sea_2011.jpg"
      }
    ]
  },
  {
    "id": "cannes-11",
    "title": "11 칸 영화제",
    "subtitle": "제64회 칸 국제영화제 · 2011.05",
    "shortTitle": "64회 칸 영화제",
    "date": "2011.05",
    "year": 2011,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_tree_of_life_2011",
        "title": "트리 오브 라이프",
        "meta": "테런스 맬릭 감독 · 2011",
        "awards": "황금종려상",
        "poster": "posters/the_tree_of_life_2011.jpg"
      },
      {
        "id": "once_upon_a_time_in_anatolia_2011",
        "title": "원스 어폰 어 타임 인 아나톨리아",
        "meta": "누리 빌게 세일란 감독 · 2011",
        "awards": "그랑프리",
        "poster": "posters/once_upon_a_time_in_anatolia_2011.jpg"
      },
      {
        "id": "the_kid_with_a_bike_2011",
        "title": "자전거를 탄 소년",
        "meta": "뤼크 다르덴, 장피에르 다르덴 감독 · 2011",
        "awards": "그랑프리",
        "poster": "posters/the_kid_with_a_bike_2011.jpg"
      },
      {
        "id": "drive_2011",
        "title": "드라이브",
        "meta": "니콜라스 빈딩 레픈 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/drive_2011.jpg"
      }
    ]
  },
  {
    "id": "baeksang-11",
    "title": "11 백상예술대상",
    "subtitle": "제47회 백상예술대상 영화부문 · 2011.05",
    "shortTitle": "47회 백상예술대상",
    "date": "2011.05",
    "year": 2011,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "i_saw_the_devil_2010",
        "title": "악마를 보았다",
        "meta": "김지운 감독 · 2010",
        "awards": "영화 대상(이병헌)",
        "poster": "posters/i_saw_the_devil_2010.jpg"
      },
      {
        "id": "the_man_from_nowhere_2010",
        "title": "아저씨",
        "meta": "이정범 감독 · 2010",
        "awards": "작품상",
        "poster": "posters/the_man_from_nowhere_2010.jpg"
      },
      {
        "id": "poetry_2010",
        "title": "시",
        "meta": "이창동 감독 · 2010",
        "awards": "감독상",
        "poster": "posters/poetry_2010.jpg"
      },
      {
        "id": "the_yellow_sea_2010",
        "title": "황해",
        "meta": "나홍진 감독 · 2010",
        "awards": "남자최우수연기상(하정우)",
        "poster": "posters/the_yellow_sea_2010.jpg"
      },
      {
        "id": "late_autumn_2011",
        "title": "만추",
        "meta": "김태용 감독 · 2011",
        "awards": "여자최우수연기상(탕웨이)",
        "poster": "posters/late_autumn_2011.jpg"
      }
    ]
  },
  {
    "id": "oscar-11",
    "title": "11 아카데미 시상식",
    "subtitle": "제83회 오스카 · 2011.02",
    "shortTitle": "83회 아카데미 시상식",
    "date": "2011.02",
    "year": 2011,
    "trophy": "oscar",
    "movies": [
      {
        "id": "the_king_s_speech_2010",
        "title": "킹스 스피치",
        "meta": "톰 후퍼 감독 · 2010",
        "awards": "작품상 · 감독상 · 남우주연상(콜린 퍼스)",
        "poster": "posters/the_king_s_speech_2010.jpg"
      },
      {
        "id": "black_swan_2010",
        "title": "블랙 스완",
        "meta": "대런 아로노프스키 감독 · 2010",
        "awards": "여우주연상(내털리 포트먼)",
        "poster": "posters/black_swan_2010.jpg"
      }
    ]
  },
  {
    "id": "berlin-11",
    "title": "11 베를린 국제영화제",
    "subtitle": "제61회 베를리날레 · 2011.02",
    "shortTitle": "61회 베를린 국제영화제",
    "date": "2011.02",
    "year": 2011,
    "trophy": "berlin",
    "movies": [
      {
        "id": "a_separation_2011",
        "title": "씨민과 나데르의 별거",
        "meta": "아스가르 파르하디 감독 · 2011",
        "awards": "황금곰상",
        "poster": "posters/a_separation_2011.jpg"
      },
      {
        "id": "the_turin_horse_2011",
        "title": "토리노의 말",
        "meta": "벌라 타르, Ágnes Hranitzky 감독 · 2011",
        "awards": "심사위원대상",
        "poster": "posters/the_turin_horse_2011.jpg"
      },
      {
        "id": "sleeping_sickness_2011",
        "title": "Sleeping Sickness",
        "meta": "울리히 쾰러 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/sleeping_sickness_2011.jpg"
      }
    ]
  },
  {
    "id": "globes-11",
    "title": "11 골든글로브 시상식",
    "subtitle": "제68회 골든글로브 · 2011.01",
    "shortTitle": "68회 골든글로브",
    "date": "2011.01",
    "year": 2011,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_social_network_2010",
        "title": "소셜 네트워크",
        "meta": "데이비드 핀처 감독 · 2010",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "the_kids_are_all_right_2010",
        "title": "에브리바디 올라잇",
        "meta": "리사 촐로덴코 감독 · 2010",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/the_kids_are_all_right_2010.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-10",
    "title": "10 청룡영화제",
    "subtitle": "제31회 청룡영화상 · 2010.11",
    "shortTitle": "31회 청룡영화제",
    "date": "2010.11",
    "year": 2010,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "secret_reunion_2010",
        "title": "의형제",
        "meta": "장훈 감독 · 2010",
        "awards": "최우수작품상",
        "poster": "posters/secret_reunion_2010.jpg"
      },
      {
        "id": "moss_2010",
        "title": "이끼",
        "meta": "강우석 감독 · 2010",
        "awards": "감독상 · 남우주연상(정재영)",
        "poster": "posters/moss_2010.jpg"
      },
      {
        "id": "poetry_2010",
        "title": "시",
        "meta": "이창동 감독 · 2010",
        "awards": "여우주연상(윤정희)",
        "poster": "posters/poetry_2010.jpg"
      },
      {
        "id": "midnight_fm_2010",
        "title": "심야의 FM",
        "meta": "김상만 감독 · 2010",
        "awards": "여우주연상(수애)",
        "poster": "posters/midnight_fm_2010.jpg"
      }
    ]
  },
  {
    "id": "buil-10",
    "title": "10 부일영화상",
    "subtitle": "제19회 부일영화상 · 2010.10",
    "shortTitle": "19회 부일영화상",
    "date": "2010.10",
    "year": 2010,
    "trophy": "buil",
    "movies": [
      {
        "id": "poetry_2010",
        "title": "시",
        "meta": "이창동 감독 · 2010",
        "awards": "최우수작품상",
        "poster": "posters/poetry_2010.jpg"
      },
      {
        "id": "hahaha_2010",
        "title": "하하하",
        "meta": "홍상수 감독 · 2010",
        "awards": "최우수감독상 · 여우주연상(문소리)",
        "poster": "posters/hahaha_2010.jpg"
      },
      {
        "id": "moss_2010",
        "title": "이끼",
        "meta": "강우석 감독 · 2010",
        "awards": "남우주연상(정재영)",
        "poster": "posters/moss_2010.jpg"
      }
    ]
  },
  {
    "id": "venice-10",
    "title": "10 베니스 국제영화제",
    "subtitle": "제67회 베네치아 국제영화제 · 2010.09",
    "shortTitle": "67회 베니스 국제영화제",
    "date": "2010.09",
    "year": 2010,
    "trophy": "venice",
    "movies": [
      {
        "id": "somewhere_2010",
        "title": "썸웨어",
        "meta": "소피아 코폴라 감독 · 2010",
        "awards": "황금사자상",
        "poster": "posters/somewhere_2010.jpg"
      },
      {
        "id": "essential_killing_2010",
        "title": "특급 살인",
        "meta": "예지 스콜리모프스키 감독 · 2010",
        "awards": "심사위원대상",
        "poster": "posters/essential_killing_2010.jpg"
      },
      {
        "id": "the_last_circus_2010",
        "title": "광대를 위한 슬픈 발라드",
        "meta": "알렉스 데 라 이글레시아 감독 · 2010",
        "awards": "감독상",
        "poster": "posters/the_last_circus_2010.jpg"
      }
    ]
  },
  {
    "id": "cannes-10",
    "title": "10 칸 영화제",
    "subtitle": "제63회 칸 국제영화제 · 2010.05",
    "shortTitle": "63회 칸 영화제",
    "date": "2010.05",
    "year": 2010,
    "trophy": "cannes",
    "movies": [
      {
        "id": "uncle_boonmee_who_can_recall_his_past_lives_2010",
        "title": "엉클 분미",
        "meta": "아피찻퐁 위라세타쿤 감독 · 2010",
        "awards": "황금종려상",
        "poster": "posters/uncle_boonmee_who_can_recall_his_past_lives_2010.jpg"
      },
      {
        "id": "of_gods_and_men_2010",
        "title": "신과 인간",
        "meta": "그자비에 보부아 감독 · 2010",
        "awards": "그랑프리",
        "poster": "posters/of_gods_and_men_2010.jpg"
      },
      {
        "id": "on_tour_2010",
        "title": "On Tour",
        "meta": "마티외 아말릭 감독 · 2010",
        "awards": "감독상",
        "poster": "posters/on_tour_2010.jpg"
      }
    ]
  },
  {
    "id": "baeksang-10",
    "title": "10 백상예술대상",
    "subtitle": "제46회 백상예술대상 영화부문 · 2010.03",
    "shortTitle": "46회 백상예술대상",
    "date": "2010.03",
    "year": 2010,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "tidal_wave_2009",
        "title": "해운대",
        "meta": "윤제균 감독 · 2009",
        "awards": "영화 대상(윤제균)",
        "poster": "posters/tidal_wave_2009.jpg"
      },
      {
        "id": "take_off_2009",
        "title": "국가대표",
        "meta": "김용화 감독 · 2009",
        "awards": "작품상 · 남자최우수연기상(하정우)",
        "poster": "posters/take_off_2009.jpg"
      },
      {
        "id": "secret_reunion_2010",
        "title": "의형제",
        "meta": "장훈 감독 · 2010",
        "awards": "감독상",
        "poster": "posters/secret_reunion_2010.jpg"
      },
      {
        "id": "closer_to_heaven_2009",
        "title": "내 사랑 내 곁에",
        "meta": "박진표 감독 · 2009",
        "awards": "여자최우수연기상(하지원)",
        "poster": "posters/closer_to_heaven_2009.jpg"
      }
    ]
  },
  {
    "id": "oscar-10",
    "title": "10 아카데미 시상식",
    "subtitle": "제82회 오스카 · 2010.03",
    "shortTitle": "82회 아카데미 시상식",
    "date": "2010.03",
    "year": 2010,
    "trophy": "oscar",
    "movies": [
      {
        "id": "the_hurt_locker_2008",
        "title": "허트 로커",
        "meta": "캐스린 비글로 감독 · 2008",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_hurt_locker_2008.jpg"
      },
      {
        "id": "crazy_heart_2009",
        "title": "크레이지 하트",
        "meta": "스콧 쿠퍼 감독 · 2009",
        "awards": "남우주연상(제프 브리지스)",
        "poster": "posters/crazy_heart_2009.jpg"
      },
      {
        "id": "the_blind_side_2009",
        "title": "블라인드 사이드",
        "meta": "존 리 행콕 감독 · 2009",
        "awards": "여우주연상(샌드라 불럭)",
        "poster": "posters/the_blind_side_2009.jpg"
      }
    ]
  },
  {
    "id": "berlin-10",
    "title": "10 베를린 국제영화제",
    "subtitle": "제60회 베를리날레 · 2010.02",
    "shortTitle": "60회 베를린 국제영화제",
    "date": "2010.02",
    "year": 2010,
    "trophy": "berlin",
    "movies": [
      {
        "id": "honey_2010",
        "title": "허니",
        "meta": "세미 카플라노글루 감독 · 2010",
        "awards": "황금곰상",
        "poster": "posters/honey_2010.jpg"
      },
      {
        "id": "if_i_want_to_whistle_i_whistle_2010",
        "title": "휘파람을 불고 싶다",
        "meta": "Florin Șerban 감독 · 2010",
        "awards": "심사위원대상",
        "poster": "posters/if_i_want_to_whistle_i_whistle_2010.jpg"
      },
      {
        "id": "the_ghost_writer_2010",
        "title": "유령 작가",
        "meta": "로만 폴란스키 감독 · 2010",
        "awards": "감독상",
        "poster": "posters/the_ghost_writer_2010.jpg"
      }
    ]
  },
  {
    "id": "globes-10",
    "title": "10 골든글로브 시상식",
    "subtitle": "제67회 골든글로브 · 2010.01",
    "shortTitle": "67회 골든글로브",
    "date": "2010.01",
    "year": 2010,
    "trophy": "globes",
    "movies": [
      {
        "id": "avatar_2009",
        "title": "아바타",
        "meta": "제임스 카메론 감독 · 2009",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/avatar_2009.jpg"
      },
      {
        "id": "the_hangover_2009",
        "title": "더 행오버",
        "meta": "토드 필립스 감독 · 2009",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/the_hangover_2009.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-09",
    "title": "09 청룡영화제",
    "subtitle": "제30회 청룡영화상 · 2009.11",
    "shortTitle": "30회 청룡영화제",
    "date": "2009.11",
    "year": 2009,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "mother_2009",
        "title": "마더",
        "meta": "봉준호 감독 · 2009",
        "awards": "최우수작품상",
        "poster": "posters/mother_2009.jpg"
      },
      {
        "id": "take_off_2009",
        "title": "국가대표",
        "meta": "김용화 감독 · 2009",
        "awards": "감독상",
        "poster": "posters/take_off_2009.jpg"
      },
      {
        "id": "closer_to_heaven_2009",
        "title": "내 사랑 내 곁에",
        "meta": "박진표 감독 · 2009",
        "awards": "남우주연상(김명민) · 여우주연상(하지원)",
        "poster": "posters/closer_to_heaven_2009.jpg"
      }
    ]
  },
  {
    "id": "buil-09",
    "title": "09 부일영화상",
    "subtitle": "제18회 부일영화상 · 2009.10",
    "shortTitle": "18회 부일영화상",
    "date": "2009.10",
    "year": 2009,
    "trophy": "buil",
    "movies": [
      {
        "id": "mother_2009",
        "title": "마더",
        "meta": "봉준호 감독 · 2009",
        "awards": "최우수작품상 · 여우주연상(김혜자)",
        "poster": "posters/mother_2009.jpg"
      },
      {
        "id": "tidal_wave_2009",
        "title": "해운대",
        "meta": "윤제균 감독 · 2009",
        "awards": "최우수감독상",
        "poster": "posters/tidal_wave_2009.jpg"
      },
      {
        "id": "my_dear_enemy_2008",
        "title": "멋진 하루",
        "meta": "이윤기 감독 · 2008",
        "awards": "남우주연상(하정우)",
        "poster": "posters/my_dear_enemy_2008.jpg"
      }
    ]
  },
  {
    "id": "venice-09",
    "title": "09 베니스 국제영화제",
    "subtitle": "제66회 베네치아 국제영화제 · 2009.09",
    "shortTitle": "66회 베니스 국제영화제",
    "date": "2009.09",
    "year": 2009,
    "trophy": "venice",
    "movies": [
      {
        "id": "lebanon_2009",
        "title": "레바논",
        "meta": "사무엘 마오즈 감독 · 2009",
        "awards": "황금사자상",
        "poster": "posters/lebanon_2009.jpg"
      },
      {
        "id": "soul_kitchen_2009",
        "title": "소울 키친",
        "meta": "파티흐 아킨 감독 · 2009",
        "awards": "심사위원대상",
        "poster": "posters/soul_kitchen_2009.jpg"
      },
      {
        "id": "women_without_men_2009",
        "title": "Women Without Men",
        "meta": "시린 네샤트, Shoja Azari 감독 · 2009",
        "awards": "감독상",
        "poster": "posters/women_without_men_2009.jpg"
      }
    ]
  },
  {
    "id": "cannes-09",
    "title": "09 칸 영화제",
    "subtitle": "제62회 칸 국제영화제 · 2009.05",
    "shortTitle": "62회 칸 영화제",
    "date": "2009.05",
    "year": 2009,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_white_ribbon_2009",
        "title": "하얀 리본",
        "meta": "미하엘 하네케 감독 · 2009",
        "awards": "황금종려상",
        "poster": "posters/the_white_ribbon_2009.jpg"
      },
      {
        "id": "a_prophet_2009",
        "title": "예언자",
        "meta": "자크 오디아르 감독 · 2009",
        "awards": "그랑프리",
        "poster": "posters/a_prophet_2009.jpg"
      },
      {
        "id": "kinatay_2009",
        "title": "도살",
        "meta": "브릴란테 멘도사 감독 · 2009",
        "awards": "감독상",
        "poster": "posters/kinatay_2009.jpg"
      }
    ]
  },
  {
    "id": "baeksang-09",
    "title": "09 백상예술대상",
    "subtitle": "제45회 백상예술대상 영화부문 · 2009.02",
    "shortTitle": "45회 백상예술대상",
    "date": "2009.02",
    "year": 2009,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "public_enemy_returns_2008",
        "title": "강철중: 공공의 적 1-1",
        "meta": "강우석 감독 · 2008",
        "awards": "영화 대상(강우석)",
        "poster": "posters/public_enemy_returns_2008.jpg"
      },
      {
        "id": "viva_love_2008",
        "title": "경축! 우리 사랑",
        "meta": "오점균 감독 · 2008",
        "awards": "작품상",
        "poster": "posters/viva_love_2008.jpg"
      },
      {
        "id": "my_dear_enemy_2008",
        "title": "멋진 하루",
        "meta": "이윤기 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/my_dear_enemy_2008.jpg"
      },
      {
        "id": "a_frozen_flower_2008",
        "title": "쌍화점",
        "meta": "유하 감독 · 2008",
        "awards": "남자최우수연기상(주진모)",
        "poster": "posters/a_frozen_flower_2008.jpg"
      },
      {
        "id": "my_wife_got_married_2008",
        "title": "아내가 결혼했다",
        "meta": "정윤수 감독 · 2008",
        "awards": "여자최우수연기상(손예진)",
        "poster": "posters/my_wife_got_married_2008.jpg"
      }
    ]
  },
  {
    "id": "oscar-09",
    "title": "09 아카데미 시상식",
    "subtitle": "제81회 오스카 · 2009.02",
    "shortTitle": "81회 아카데미 시상식",
    "date": "2009.02",
    "year": 2009,
    "trophy": "oscar",
    "movies": [
      {
        "id": "slumdog_millionaire_2008",
        "title": "슬럼독 밀리어네어",
        "meta": "대니 보일, Loveleen Tandan 감독 · 2008",
        "awards": "작품상 · 감독상",
        "poster": "posters/slumdog_millionaire_2008.jpg"
      },
      {
        "id": "milk_2008",
        "title": "밀크",
        "meta": "거스 밴샌트 감독 · 2008",
        "awards": "남우주연상(숀 펜)",
        "poster": "posters/milk_2008.jpg"
      },
      {
        "id": "the_reader_2008",
        "title": "더 리더: 책 읽어주는 남자",
        "meta": "스티븐 돌드리 감독 · 2008",
        "awards": "여우주연상(케이트 윈슬렛)",
        "poster": "posters/the_reader_2008.jpg"
      }
    ]
  },
  {
    "id": "berlin-09",
    "title": "09 베를린 국제영화제",
    "subtitle": "제59회 베를리날레 · 2009.02",
    "shortTitle": "59회 베를린 국제영화제",
    "date": "2009.02",
    "year": 2009,
    "trophy": "berlin",
    "movies": [
      {
        "id": "the_milk_of_sorrow_2009",
        "title": "밀크 오브 소로우: 슬픈 모유",
        "meta": "클라우디아 요사 감독 · 2009",
        "awards": "황금곰상",
        "poster": "posters/the_milk_of_sorrow_2009.jpg"
      },
      {
        "id": "everyone_else_2009",
        "title": "Everyone Else",
        "meta": "마렌 아데 감독 · 2009",
        "awards": "심사위원대상",
        "poster": "posters/everyone_else_2009.jpg"
      },
      {
        "id": "giant_2009",
        "title": "Giant",
        "meta": "Adrián Biniez 감독 · 2009",
        "awards": "심사위원대상",
        "poster": "posters/giant_2009.jpg"
      },
      {
        "id": "about_elly_2009",
        "title": "어바웃 엘리",
        "meta": "아스가르 파르하디 감독 · 2009",
        "awards": "감독상",
        "poster": "posters/about_elly_2009.jpg"
      }
    ]
  },
  {
    "id": "globes-09",
    "title": "09 골든글로브 시상식",
    "subtitle": "제66회 골든글로브 · 2009.01",
    "shortTitle": "66회 골든글로브",
    "date": "2009.01",
    "year": 2009,
    "trophy": "globes",
    "movies": [
      {
        "id": "slumdog_millionaire_2008",
        "title": "슬럼독 밀리어네어",
        "meta": "대니 보일, Loveleen Tandan 감독 · 2008",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/slumdog_millionaire_2008.jpg"
      },
      {
        "id": "vicky_cristina_barcelona_2008",
        "title": "내 남자의 아내도 좋아",
        "meta": "우디 앨런 감독 · 2008",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/vicky_cristina_barcelona_2008.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-08",
    "title": "08 청룡영화제",
    "subtitle": "제29회 청룡영화상 · 2008.11",
    "shortTitle": "29회 청룡영화제",
    "date": "2008.11",
    "year": 2008,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "forever_the_moment_2008",
        "title": "우리 생애 최고의 순간",
        "meta": "임순례 감독 · 2008",
        "awards": "최우수작품상",
        "poster": "posters/forever_the_moment_2008.jpg"
      },
      {
        "id": "the_good_the_bad_the_weird_2008",
        "title": "좋은 놈, 나쁜 놈, 이상한 놈",
        "meta": "김지운 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/the_good_the_bad_the_weird_2008.jpg"
      },
      {
        "id": "the_chaser_2008",
        "title": "추격자",
        "meta": "나홍진 감독 · 2008",
        "awards": "남우주연상(김윤석)",
        "poster": "posters/the_chaser_2008.jpg"
      },
      {
        "id": "my_wife_got_married_2008",
        "title": "아내가 결혼했다",
        "meta": "정윤수 감독 · 2008",
        "awards": "여우주연상(손예진)",
        "poster": "posters/my_wife_got_married_2008.jpg"
      }
    ]
  },
  {
    "id": "buil-08",
    "title": "08 부일영화상",
    "subtitle": "제17회 부일영화상 · 2008.10",
    "shortTitle": "17회 부일영화상",
    "date": "2008.10",
    "year": 2008,
    "trophy": "buil",
    "movies": [
      {
        "id": "night_and_day_2008",
        "title": "밤과 낮",
        "meta": "홍상수 감독 · 2008",
        "awards": "최우수작품상",
        "poster": "posters/night_and_day_2008.jpg"
      },
      {
        "id": "the_chaser_2008",
        "title": "추격자",
        "meta": "나홍진 감독 · 2008",
        "awards": "최우수감독상 · 남우주연상(김윤석)",
        "poster": "posters/the_chaser_2008.jpg"
      },
      {
        "id": "q12590762_2008",
        "title": "님은 먼 곳에",
        "meta": "이준익 감독 · 2008",
        "awards": "여우주연상(수애)",
        "poster": "posters/q12590762_2008.jpg"
      }
    ]
  },
  {
    "id": "venice-08",
    "title": "08 베니스 국제영화제",
    "subtitle": "제65회 베네치아 국제영화제 · 2008.09",
    "shortTitle": "65회 베니스 국제영화제",
    "date": "2008.09",
    "year": 2008,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_wrestler_2008",
        "title": "더 레슬러",
        "meta": "대런 아로노프스키 감독 · 2008",
        "awards": "황금사자상",
        "poster": "posters/the_wrestler_2008.jpg"
      },
      {
        "id": "teza_2008",
        "title": "Teza",
        "meta": "Haile Gerima 감독 · 2008",
        "awards": "심사위원대상",
        "poster": "posters/teza_2008.jpg"
      },
      {
        "id": "paper_soldier_2008",
        "title": "Paper Soldier",
        "meta": "Aleksei Alekseivich German 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/paper_soldier_2008.jpg"
      }
    ]
  },
  {
    "id": "cannes-08",
    "title": "08 칸 영화제",
    "subtitle": "제61회 칸 국제영화제 · 2008.05",
    "shortTitle": "61회 칸 영화제",
    "date": "2008.05",
    "year": 2008,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_class_2008",
        "title": "클래스",
        "meta": "로랑 캉테 감독 · 2008",
        "awards": "황금종려상",
        "poster": "posters/the_class_2008.jpg"
      },
      {
        "id": "gomorrah_2008",
        "title": "고모라",
        "meta": "마테오 가로네 감독 · 2008",
        "awards": "그랑프리",
        "poster": "posters/gomorrah_2008.jpg"
      },
      {
        "id": "three_monkeys_2008",
        "title": "쓰리 몽키스",
        "meta": "누리 빌게 세일란 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/three_monkeys_2008.jpg"
      }
    ]
  },
  {
    "id": "baeksang-08",
    "title": "08 백상예술대상",
    "subtitle": "제44회 백상예술대상 영화부문 · 2008.04",
    "shortTitle": "44회 백상예술대상",
    "date": "2008.04",
    "year": 2008,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_chaser_2008",
        "title": "추격자",
        "meta": "나홍진 감독 · 2008",
        "awards": "영화 대상",
        "poster": "posters/the_chaser_2008.jpg"
      },
      {
        "id": "forever_the_moment_2008",
        "title": "우리 생애 최고의 순간",
        "meta": "임순례 감독 · 2008",
        "awards": "작품상",
        "poster": "posters/forever_the_moment_2008.jpg"
      },
      {
        "id": "secret_sunshine_2007",
        "title": "밀양",
        "meta": "이창동 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/secret_sunshine_2007.jpg"
      },
      {
        "id": "q12603629_2007",
        "title": "스카우트",
        "meta": "김현석 감독 · 2007",
        "awards": "남자최우수연기상(임창정)",
        "poster": "posters/q12603629_2007.jpg"
      },
      {
        "id": "hellcats_2008",
        "title": "뜨거운 것이 좋아",
        "meta": "권칠인 감독 · 2008",
        "awards": "여자최우수연기상(김민희)",
        "poster": "posters/hellcats_2008.jpg"
      }
    ]
  },
  {
    "id": "oscar-08",
    "title": "08 아카데미 시상식",
    "subtitle": "제80회 오스카 · 2008.02",
    "shortTitle": "80회 아카데미 시상식",
    "date": "2008.02",
    "year": 2008,
    "trophy": "oscar",
    "movies": [
      {
        "id": "no_country_for_old_men_2007",
        "title": "노인을 위한 나라는 없다",
        "meta": "조엘 코엔, 이선 코엔 감독 · 2007",
        "awards": "작품상 · 감독상",
        "poster": "posters/no_country_for_old_men_2007.jpg"
      },
      {
        "id": "there_will_be_blood_2007",
        "title": "데어 윌 비 블러드",
        "meta": "폴 토머스 앤더슨 감독 · 2007",
        "awards": "남우주연상(다니엘 데이 루이스)",
        "poster": "posters/there_will_be_blood_2007.jpg"
      },
      {
        "id": "la_vie_en_rose_2007",
        "title": "라 비 앙 로즈",
        "meta": "올리비에 다한 감독 · 2007",
        "awards": "여우주연상(마리옹 코티야르)",
        "poster": "posters/la_vie_en_rose_2007.jpg"
      }
    ]
  },
  {
    "id": "berlin-08",
    "title": "08 베를린 국제영화제",
    "subtitle": "제58회 베를리날레 · 2008.02",
    "shortTitle": "58회 베를린 국제영화제",
    "date": "2008.02",
    "year": 2008,
    "trophy": "berlin",
    "movies": [
      {
        "id": "elite_squad_2007",
        "title": "엘리트 스쿼드",
        "meta": "조제 파질랴 감독 · 2007",
        "awards": "황금곰상",
        "poster": "posters/elite_squad_2007.jpg"
      },
      {
        "id": "standard_operating_procedure_2008",
        "title": "Standard Operating Procedure",
        "meta": "에롤 모리스 감독 · 2008",
        "awards": "심사위원대상",
        "poster": "posters/standard_operating_procedure_2008.jpg"
      },
      {
        "id": "there_will_be_blood_2007",
        "title": "데어 윌 비 블러드",
        "meta": "폴 토머스 앤더슨 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/there_will_be_blood_2007.jpg"
      }
    ]
  },
  {
    "id": "globes-08",
    "title": "08 골든글로브 시상식",
    "subtitle": "제65회 골든글로브 · 2008.01",
    "shortTitle": "65회 골든글로브",
    "date": "2008.01",
    "year": 2008,
    "trophy": "globes",
    "movies": [
      {
        "id": "atonement_2007",
        "title": "어톤먼트",
        "meta": "조 라이트 감독 · 2007",
        "awards": "드라마 작품상",
        "poster": "posters/atonement_2007.jpg"
      },
      {
        "id": "sweeney_todd_the_demon_barber_of_fleet_street_2007",
        "title": "스위니 토드: 어느 잔혹한 이발사 이야기",
        "meta": "팀 버턴 감독 · 2007",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/sweeney_todd_the_demon_barber_of_fleet_street_2007.jpg"
      },
      {
        "id": "the_diving_bell_and_the_butterfly_2007",
        "title": "잠수종과 나비",
        "meta": "줄리언 슈나벨 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/the_diving_bell_and_the_butterfly_2007.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-07",
    "title": "07 청룡영화제",
    "subtitle": "제28회 청룡영화상 · 2007.11",
    "shortTitle": "28회 청룡영화제",
    "date": "2007.11",
    "year": 2007,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "the_show_must_go_on_2007",
        "title": "우아한 세계",
        "meta": "한재림 감독 · 2007",
        "awards": "최우수작품상 · 남우주연상(송강호)",
        "poster": "posters/the_show_must_go_on_2007.jpg"
      },
      {
        "id": "happiness_2007",
        "title": "행복",
        "meta": "허진호 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/happiness_2007.jpg"
      },
      {
        "id": "secret_sunshine_2007",
        "title": "밀양",
        "meta": "이창동 감독 · 2007",
        "awards": "여우주연상(전도연)",
        "poster": "posters/secret_sunshine_2007.jpg"
      }
    ]
  },
  {
    "id": "venice-07",
    "title": "07 베니스 국제영화제",
    "subtitle": "제64회 베네치아 국제영화제 · 2007.09",
    "shortTitle": "64회 베니스 국제영화제",
    "date": "2007.09",
    "year": 2007,
    "trophy": "venice",
    "movies": [
      {
        "id": "lust_caution_2007",
        "title": "색, 계",
        "meta": "리안 감독 · 2007",
        "awards": "황금사자상",
        "poster": "posters/lust_caution_2007.jpg"
      },
      {
        "id": "the_secret_of_the_grain_2007",
        "title": "생선 쿠스쿠스",
        "meta": "압둘라티프 케시시 감독 · 2007",
        "awards": "심사위원대상",
        "poster": "posters/the_secret_of_the_grain_2007.jpg"
      },
      {
        "id": "i_m_not_there_2007",
        "title": "아임 낫 데어",
        "meta": "토드 헤인즈 감독 · 2007",
        "awards": "심사위원대상",
        "poster": "posters/i_m_not_there_2007.jpg"
      },
      {
        "id": "redacted_2007",
        "title": "리댁티드",
        "meta": "브라이언 드 팔마 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/redacted_2007.jpg"
      }
    ]
  },
  {
    "id": "cannes-07",
    "title": "07 칸 영화제",
    "subtitle": "제60회 칸 국제영화제 · 2007.05",
    "shortTitle": "60회 칸 영화제",
    "date": "2007.05",
    "year": 2007,
    "trophy": "cannes",
    "movies": [
      {
        "id": "4_months_3_weeks_and_2_days_2007",
        "title": "4개월, 3주... 그리고 2일",
        "meta": "크리스티안 문지우 감독 · 2007",
        "awards": "황금종려상",
        "poster": "posters/4_months_3_weeks_and_2_days_2007.jpg"
      },
      {
        "id": "the_mourning_forest_2007",
        "title": "너를 보내는 숲",
        "meta": "가와세 나오미 감독 · 2007",
        "awards": "그랑프리",
        "poster": "posters/the_mourning_forest_2007.jpg"
      },
      {
        "id": "the_diving_bell_and_the_butterfly_2007",
        "title": "잠수종과 나비",
        "meta": "줄리언 슈나벨 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/the_diving_bell_and_the_butterfly_2007.jpg"
      }
    ]
  },
  {
    "id": "baeksang-07",
    "title": "07 백상예술대상",
    "subtitle": "제43회 백상예술대상 영화부문 · 2007.04",
    "shortTitle": "43회 백상예술대상",
    "date": "2007.04",
    "year": 2007,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "tazza_the_high_rollers_2006",
        "title": "타짜",
        "meta": "최동훈 감독 · 2006",
        "awards": "영화 대상 · 감독상",
        "poster": "posters/tazza_the_high_rollers_2006.jpg"
      },
      {
        "id": "the_host_2006",
        "title": "괴물",
        "meta": "봉준호 감독 · 2006",
        "awards": "작품상",
        "poster": "posters/the_host_2006.jpg"
      },
      {
        "id": "bloody_tie_2006",
        "title": "사생결단",
        "meta": "최호 감독 · 2006",
        "awards": "남자최우수연기상(류승범)",
        "poster": "posters/bloody_tie_2006.jpg"
      },
      {
        "id": "the_old_garden_2006",
        "title": "오래된 정원",
        "meta": "임상수 감독 · 2006",
        "awards": "여자최우수연기상(염정아)",
        "poster": "posters/the_old_garden_2006.jpg"
      }
    ]
  },
  {
    "id": "oscar-07",
    "title": "07 아카데미 시상식",
    "subtitle": "제79회 오스카 · 2007.02",
    "shortTitle": "79회 아카데미 시상식",
    "date": "2007.02",
    "year": 2007,
    "trophy": "oscar",
    "movies": [
      {
        "id": "the_departed_2006",
        "title": "디파티드",
        "meta": "마틴 스코세이지 감독 · 2006",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_departed_2006.jpg"
      },
      {
        "id": "the_last_king_of_scotland_2006",
        "title": "라스트 킹",
        "meta": "케빈 맥도널드 감독 · 2006",
        "awards": "남우주연상(포리스트 휘터커)",
        "poster": "posters/the_last_king_of_scotland_2006.jpg"
      },
      {
        "id": "the_queen_2006",
        "title": "더 퀸",
        "meta": "스티븐 프리어스 감독 · 2006",
        "awards": "여우주연상(헬렌 미렌)",
        "poster": "posters/the_queen_2006.jpg"
      }
    ]
  },
  {
    "id": "berlin-07",
    "title": "07 베를린 국제영화제",
    "subtitle": "제57회 베를리날레 · 2007.02",
    "shortTitle": "57회 베를린 국제영화제",
    "date": "2007.02",
    "year": 2007,
    "trophy": "berlin",
    "movies": [
      {
        "id": "tuya_s_marriage_2006",
        "title": "투야의 결혼",
        "meta": "왕취안안 감독 · 2006",
        "awards": "황금곰상",
        "poster": "posters/tuya_s_marriage_2006.jpg"
      },
      {
        "id": "the_other_2007",
        "title": "El otro",
        "meta": "Ariel Rotter 감독 · 2007",
        "awards": "심사위원대상",
        "poster": "posters/the_other_2007.jpg"
      },
      {
        "id": "beaufort_2007",
        "title": "보포트",
        "meta": "요세프 시다르 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/beaufort_2007.jpg"
      }
    ]
  },
  {
    "id": "globes-07",
    "title": "07 골든글로브 시상식",
    "subtitle": "제64회 골든글로브 · 2007.01",
    "shortTitle": "64회 골든글로브",
    "date": "2007.01",
    "year": 2007,
    "trophy": "globes",
    "movies": [
      {
        "id": "babel_2006",
        "title": "바벨",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2006",
        "awards": "드라마 작품상",
        "poster": "posters/babel_2006.jpg"
      },
      {
        "id": "dreamgirls_2006",
        "title": "드림걸즈",
        "meta": "빌 콘던 감독 · 2006",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/dreamgirls_2006.jpg"
      },
      {
        "id": "the_departed_2006",
        "title": "디파티드",
        "meta": "마틴 스코세이지 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/the_departed_2006.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-06",
    "title": "06 청룡영화제",
    "subtitle": "제27회 청룡영화상 · 2006.11",
    "shortTitle": "27회 청룡영화제",
    "date": "2006.11",
    "year": 2006,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "the_host_2006",
        "title": "괴물",
        "meta": "봉준호 감독 · 2006",
        "awards": "최우수작품상",
        "poster": "posters/the_host_2006.jpg"
      },
      {
        "id": "family_ties_2006",
        "title": "가족의 탄생",
        "meta": "김태용 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/family_ties_2006.jpg"
      },
      {
        "id": "radio_star_2006",
        "title": "라디오 스타",
        "meta": "이준익 감독 · 2006",
        "awards": "남우주연상(안성기 · 박중훈)",
        "poster": "posters/radio_star_2006.jpg"
      },
      {
        "id": "tazza_the_high_rollers_2006",
        "title": "타짜",
        "meta": "최동훈 감독 · 2006",
        "awards": "여우주연상(김혜수)",
        "poster": "posters/tazza_the_high_rollers_2006.jpg"
      }
    ]
  },
  {
    "id": "venice-06",
    "title": "06 베니스 국제영화제",
    "subtitle": "제63회 베네치아 국제영화제 · 2006.09",
    "shortTitle": "63회 베니스 국제영화제",
    "date": "2006.09",
    "year": 2006,
    "trophy": "venice",
    "movies": [
      {
        "id": "still_life_2006",
        "title": "스틸 라이프",
        "meta": "지아장커 감독 · 2006",
        "awards": "황금사자상",
        "poster": "posters/still_life_2006.jpg"
      },
      {
        "id": "dry_season_2006",
        "title": "Daratt",
        "meta": "무함마드 살레 아룬 감독 · 2006",
        "awards": "심사위원대상",
        "poster": "posters/dry_season_2006.jpg"
      },
      {
        "id": "private_fears_in_public_places_2006",
        "title": "Private Fears in Public Places",
        "meta": "알랭 레네 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/private_fears_in_public_places_2006.jpg"
      }
    ]
  },
  {
    "id": "cannes-06",
    "title": "06 칸 영화제",
    "subtitle": "제59회 칸 국제영화제 · 2006.05",
    "shortTitle": "59회 칸 영화제",
    "date": "2006.05",
    "year": 2006,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_wind_that_shakes_the_barley_2006",
        "title": "보리밭을 흔드는 바람",
        "meta": "켄 로치 감독 · 2006",
        "awards": "황금종려상",
        "poster": "posters/the_wind_that_shakes_the_barley_2006.jpg"
      },
      {
        "id": "flanders_2006",
        "title": "Flanders",
        "meta": "브뤼노 뒤몽 감독 · 2006",
        "awards": "그랑프리",
        "poster": "posters/flanders_2006.jpg"
      },
      {
        "id": "babel_2006",
        "title": "바벨",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/babel_2006.jpg"
      }
    ]
  },
  {
    "id": "baeksang-06",
    "title": "06 백상예술대상",
    "subtitle": "제42회 백상예술대상 영화부문 · 2006.04",
    "shortTitle": "42회 백상예술대상",
    "date": "2006.04",
    "year": 2006,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_king_and_the_clown_2005",
        "title": "왕의 남자",
        "meta": "이준익 감독 · 2005",
        "awards": "영화 대상",
        "poster": "posters/the_king_and_the_clown_2005.jpg"
      },
      {
        "id": "blood_rain_2005",
        "title": "혈의 누",
        "meta": "김대승 감독 · 2005",
        "awards": "작품상",
        "poster": "posters/blood_rain_2005.jpg"
      },
      {
        "id": "duelist_2005",
        "title": "형사 Duelist",
        "meta": "이명세 감독 · 2005",
        "awards": "감독상",
        "poster": "posters/duelist_2005.jpg"
      },
      {
        "id": "a_bittersweet_life_2005",
        "title": "달콤한 인생",
        "meta": "김지운 감독 · 2005",
        "awards": "남자최우수연기상(이병헌)",
        "poster": "posters/a_bittersweet_life_2005.jpg"
      },
      {
        "id": "lady_vengeance_2005",
        "title": "친절한 금자씨",
        "meta": "박찬욱 감독 · 2005",
        "awards": "여자최우수연기상(이영애)",
        "poster": "posters/lady_vengeance_2005.jpg"
      }
    ]
  },
  {
    "id": "oscar-06",
    "title": "06 아카데미 시상식",
    "subtitle": "제78회 오스카 · 2006.03",
    "shortTitle": "78회 아카데미 시상식",
    "date": "2006.03",
    "year": 2006,
    "trophy": "oscar",
    "movies": [
      {
        "id": "crash_2004",
        "title": "크래쉬",
        "meta": "폴 해기스 감독 · 2004",
        "awards": "작품상",
        "poster": "posters/crash_2004.jpg"
      },
      {
        "id": "brokeback_mountain_2005",
        "title": "브로크백 마운틴",
        "meta": "리안 감독 · 2005",
        "awards": "감독상",
        "poster": "posters/brokeback_mountain_2005.jpg"
      },
      {
        "id": "capote_2005",
        "title": "카포티",
        "meta": "베넷 밀러 감독 · 2005",
        "awards": "남우주연상(필립 시모어 호프먼)",
        "poster": "posters/capote_2005.jpg"
      },
      {
        "id": "walk_the_line_2005",
        "title": "앙코르",
        "meta": "제임스 맨골드 감독 · 2005",
        "awards": "여우주연상(리스 위더스푼)",
        "poster": "posters/walk_the_line_2005.jpg"
      }
    ]
  },
  {
    "id": "berlin-06",
    "title": "06 베를린 국제영화제",
    "subtitle": "제56회 베를리날레 · 2006.02",
    "shortTitle": "56회 베를린 국제영화제",
    "date": "2006.02",
    "year": 2006,
    "trophy": "berlin",
    "movies": [
      {
        "id": "grbavica_2006",
        "title": "그르바비차",
        "meta": "야스밀라 주바니치 감독 · 2006",
        "awards": "황금곰상",
        "poster": "posters/grbavica_2006.jpg"
      },
      {
        "id": "a_soap_2006",
        "title": "소프",
        "meta": "페르닐레 피셰르 크리스텐센 감독 · 2006",
        "awards": "심사위원대상",
        "poster": "posters/a_soap_2006.jpg"
      },
      {
        "id": "offside_2006",
        "title": "오프사이드",
        "meta": "자파르 파나히 감독 · 2006",
        "awards": "심사위원대상",
        "poster": "posters/offside_2006.jpg"
      },
      {
        "id": "the_road_to_guantanamo_2006",
        "title": "관타나모로 가는 길",
        "meta": "마이클 윈터보텀, 매트 화이트크로스 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/the_road_to_guantanamo_2006.jpg"
      }
    ]
  },
  {
    "id": "globes-06",
    "title": "06 골든글로브 시상식",
    "subtitle": "제63회 골든글로브 · 2006.01",
    "shortTitle": "63회 골든글로브",
    "date": "2006.01",
    "year": 2006,
    "trophy": "globes",
    "movies": [
      {
        "id": "brokeback_mountain_2005",
        "title": "브로크백 마운틴",
        "meta": "리안 감독 · 2005",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/brokeback_mountain_2005.jpg"
      },
      {
        "id": "walk_the_line_2005",
        "title": "앙코르",
        "meta": "제임스 맨골드 감독 · 2005",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/walk_the_line_2005.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-05",
    "title": "05 청룡영화제",
    "subtitle": "제26회 청룡영화상 · 2005.11",
    "shortTitle": "26회 청룡영화제",
    "date": "2005.11",
    "year": 2005,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "lady_vengeance_2005",
        "title": "친절한 금자씨",
        "meta": "박찬욱 감독 · 2005",
        "awards": "최우수작품상 · 여우주연상(이영애)",
        "poster": "posters/lady_vengeance_2005.jpg"
      },
      {
        "id": "you_are_my_sunshine_2005",
        "title": "너는 내 운명",
        "meta": "박진표 감독 · 2005",
        "awards": "감독상 · 남우주연상(황정민)",
        "poster": "posters/you_are_my_sunshine_2005.jpg"
      }
    ]
  },
  {
    "id": "venice-05",
    "title": "05 베니스 국제영화제",
    "subtitle": "제62회 베네치아 국제영화제 · 2005.09",
    "shortTitle": "62회 베니스 국제영화제",
    "date": "2005.09",
    "year": 2005,
    "trophy": "venice",
    "movies": [
      {
        "id": "brokeback_mountain_2005",
        "title": "브로크백 마운틴",
        "meta": "리안 감독 · 2005",
        "awards": "황금사자상",
        "poster": "posters/brokeback_mountain_2005.jpg"
      },
      {
        "id": "mary_2005",
        "title": "마리아",
        "meta": "에이블 페라라 감독 · 2005",
        "awards": "심사위원대상",
        "poster": "posters/mary_2005.jpg"
      },
      {
        "id": "regular_lovers_2005",
        "title": "Regular Lovers",
        "meta": "필리프 가렐 감독 · 2005",
        "awards": "감독상",
        "poster": "posters/regular_lovers_2005.jpg"
      }
    ]
  },
  {
    "id": "cannes-05",
    "title": "05 칸 영화제",
    "subtitle": "제58회 칸 국제영화제 · 2005.05",
    "shortTitle": "58회 칸 영화제",
    "date": "2005.05",
    "year": 2005,
    "trophy": "cannes",
    "movies": [
      {
        "id": "l_enfant_2005",
        "title": "더 차일드",
        "meta": "뤼크 다르덴, 장피에르 다르덴 감독 · 2005",
        "awards": "황금종려상",
        "poster": "posters/l_enfant_2005.jpg"
      },
      {
        "id": "broken_flowers_2005",
        "title": "브로큰 플라워",
        "meta": "짐 자무시 감독 · 2005",
        "awards": "그랑프리",
        "poster": "posters/broken_flowers_2005.jpg"
      },
      {
        "id": "cache_2005",
        "title": "히든",
        "meta": "미하엘 하네케 감독 · 2005",
        "awards": "감독상",
        "poster": "posters/cache_2005.jpg"
      }
    ]
  },
  {
    "id": "baeksang-05",
    "title": "05 백상예술대상",
    "subtitle": "제41회 백상예술대상 영화부문 · 2005.05",
    "shortTitle": "41회 백상예술대상",
    "date": "2005.05",
    "year": 2005,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "marathon_2005",
        "title": "말아톤",
        "meta": "정윤철 감독 · 2005",
        "awards": "영화 대상 · 남자최우수연기상(조승우)",
        "poster": "posters/marathon_2005.jpg"
      },
      {
        "id": "the_president_s_last_bang_2005",
        "title": "그때 그사람들",
        "meta": "임상수 감독 · 2005",
        "awards": "작품상",
        "poster": "posters/the_president_s_last_bang_2005.jpg"
      },
      {
        "id": "my_mother_the_mermaid_2004",
        "title": "인어공주",
        "meta": "박흥식 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/my_mother_the_mermaid_2004.jpg"
      },
      {
        "id": "q16220386_2004",
        "title": "얼굴 없는 미녀",
        "meta": "김인식 감독 · 2004",
        "awards": "여자최우수연기상(김혜수)",
        "poster": "posters/q16220386_2004.jpg"
      }
    ]
  },
  {
    "id": "oscar-05",
    "title": "05 아카데미 시상식",
    "subtitle": "제77회 오스카 · 2005.02",
    "shortTitle": "77회 아카데미 시상식",
    "date": "2005.02",
    "year": 2005,
    "trophy": "oscar",
    "movies": [
      {
        "id": "million_dollar_baby_2004",
        "title": "밀리언 달러 베이비",
        "meta": "클린트 이스트우드 감독 · 2004",
        "awards": "작품상 · 감독상 · 여우주연상(힐러리 스왱크)",
        "poster": "posters/million_dollar_baby_2004.jpg"
      },
      {
        "id": "ray_2004",
        "title": "레이",
        "meta": "테일러 핵퍼드 감독 · 2004",
        "awards": "남우주연상(제이미 폭스)",
        "poster": "posters/ray_2004.jpg"
      }
    ]
  },
  {
    "id": "berlin-05",
    "title": "05 베를린 국제영화제",
    "subtitle": "제55회 베를리날레 · 2005.02",
    "shortTitle": "55회 베를린 국제영화제",
    "date": "2005.02",
    "year": 2005,
    "trophy": "berlin",
    "movies": [
      {
        "id": "u_carmen_ekhayelitsha_2005",
        "title": "U-Carmen eKhayelitsha",
        "meta": "Mark Dornford-May 감독 · 2005",
        "awards": "황금곰상",
        "poster": "posters/u_carmen_ekhayelitsha_2005.jpg"
      },
      {
        "id": "peacock_2005",
        "title": "Peacock",
        "meta": "구장웨이 감독 · 2005",
        "awards": "심사위원대상",
        "poster": "posters/peacock_2005.jpg"
      },
      {
        "id": "sophie_scholl_the_final_days_2005",
        "title": "소피 숄의 마지막 날들",
        "meta": "마르크 로테문트 감독 · 2005",
        "awards": "감독상",
        "poster": "posters/sophie_scholl_the_final_days_2005.jpg"
      }
    ]
  },
  {
    "id": "globes-05",
    "title": "05 골든글로브 시상식",
    "subtitle": "제62회 골든글로브 · 2005.01",
    "shortTitle": "62회 골든글로브",
    "date": "2005.01",
    "year": 2005,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_aviator_2004",
        "title": "에비에이터",
        "meta": "마틴 스코세이지 감독 · 2004",
        "awards": "드라마 작품상",
        "poster": "posters/the_aviator_2004.jpg"
      },
      {
        "id": "sideways_2004",
        "title": "사이드웨이",
        "meta": "알렉산더 페인 감독 · 2004",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/sideways_2004.jpg"
      },
      {
        "id": "million_dollar_baby_2004",
        "title": "밀리언 달러 베이비",
        "meta": "클린트 이스트우드 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/million_dollar_baby_2004.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-04",
    "title": "04 청룡영화제",
    "subtitle": "제25회 청룡영화상 · 2004.11",
    "shortTitle": "25회 청룡영화제",
    "date": "2004.11",
    "year": 2004,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "silmido_2003",
        "title": "실미도",
        "meta": "강우석 감독 · 2003",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/silmido_2003.jpg"
      },
      {
        "id": "taegukgi_2004",
        "title": "태극기 휘날리며",
        "meta": "강제규 감독 · 2004",
        "awards": "남우주연상(장동건)",
        "poster": "posters/taegukgi_2004.jpg"
      },
      {
        "id": "someone_special_2004",
        "title": "아는 여자",
        "meta": "장진 감독 · 2004",
        "awards": "여우주연상(이나영)",
        "poster": "posters/someone_special_2004.jpg"
      }
    ]
  },
  {
    "id": "venice-04",
    "title": "04 베니스 국제영화제",
    "subtitle": "제61회 베네치아 국제영화제 · 2004.09",
    "shortTitle": "61회 베니스 국제영화제",
    "date": "2004.09",
    "year": 2004,
    "trophy": "venice",
    "movies": [
      {
        "id": "vera_drake_2004",
        "title": "베라 드레이크",
        "meta": "마이크 리 감독 · 2004",
        "awards": "황금사자상",
        "poster": "posters/vera_drake_2004.jpg"
      },
      {
        "id": "the_sea_inside_2004",
        "title": "씨 인사이드",
        "meta": "알레한드로 아메나바르 감독 · 2004",
        "awards": "심사위원대상",
        "poster": "posters/the_sea_inside_2004.jpg"
      },
      {
        "id": "3_iron_2004",
        "title": "빈 집",
        "meta": "김기덕 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/3_iron_2004.jpg"
      }
    ]
  },
  {
    "id": "cannes-04",
    "title": "04 칸 영화제",
    "subtitle": "제57회 칸 국제영화제 · 2004.05",
    "shortTitle": "57회 칸 영화제",
    "date": "2004.05",
    "year": 2004,
    "trophy": "cannes",
    "movies": [
      {
        "id": "11_2004",
        "title": "화씨 9/11",
        "meta": "마이클 무어 감독 · 2004",
        "awards": "황금종려상",
        "poster": "posters/11_2004.jpg"
      },
      {
        "id": "oldboy_2003",
        "title": "올드보이",
        "meta": "박찬욱 감독 · 2003",
        "awards": "그랑프리",
        "poster": "posters/oldboy_2003.jpg"
      },
      {
        "id": "exils_2004",
        "title": "추방된 사람들",
        "meta": "토니 가틀리프 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/exils_2004.jpg"
      }
    ]
  },
  {
    "id": "baeksang-04",
    "title": "04 백상예술대상",
    "subtitle": "제40회 백상예술대상 영화부문 · 2004.03",
    "shortTitle": "40회 백상예술대상",
    "date": "2004.03",
    "year": 2004,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "silmido_2003",
        "title": "실미도",
        "meta": "강우석 감독 · 2003",
        "awards": "영화 대상(강우석)",
        "poster": "posters/silmido_2003.jpg"
      },
      {
        "id": "taegukgi_2004",
        "title": "태극기 휘날리며",
        "meta": "강제규 감독 · 2004",
        "awards": "작품상",
        "poster": "posters/taegukgi_2004.jpg"
      },
      {
        "id": "oldboy_2003",
        "title": "올드보이",
        "meta": "박찬욱 감독 · 2003",
        "awards": "감독상 · 남자최우수연기상(최민식)",
        "poster": "posters/oldboy_2003.jpg"
      },
      {
        "id": "too_beautiful_to_lie_2004",
        "title": "그녀를 믿지 마세요",
        "meta": "배형준 감독 · 2004",
        "awards": "여자최우수연기상(김하늘)",
        "poster": "posters/too_beautiful_to_lie_2004.jpg"
      }
    ]
  },
  {
    "id": "oscar-04",
    "title": "04 아카데미 시상식",
    "subtitle": "제76회 오스카 · 2004.02",
    "shortTitle": "76회 아카데미 시상식",
    "date": "2004.02",
    "year": 2004,
    "trophy": "oscar",
    "movies": [
      {
        "id": "the_lord_of_the_rings_the_return_of_the_king_2003",
        "title": "반지의 제왕: 왕의 귀환",
        "meta": "피터 잭슨 감독 · 2003",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_lord_of_the_rings_the_return_of_the_king_2003.jpg"
      },
      {
        "id": "mystic_river_2003",
        "title": "미스틱 리버",
        "meta": "클린트 이스트우드 감독 · 2003",
        "awards": "남우주연상(숀 펜)",
        "poster": "posters/mystic_river_2003.jpg"
      },
      {
        "id": "monster_2003",
        "title": "몬스터",
        "meta": "패티 젱킨스 감독 · 2003",
        "awards": "여우주연상(샤를리즈 테론)",
        "poster": "posters/monster_2003.jpg"
      }
    ]
  },
  {
    "id": "berlin-04",
    "title": "04 베를린 국제영화제",
    "subtitle": "제54회 베를리날레 · 2004.02",
    "shortTitle": "54회 베를린 국제영화제",
    "date": "2004.02",
    "year": 2004,
    "trophy": "berlin",
    "movies": [
      {
        "id": "head_on_2004",
        "title": "미치고 싶을 때",
        "meta": "파티흐 아킨 감독 · 2004",
        "awards": "황금곰상",
        "poster": "posters/head_on_2004.jpg"
      },
      {
        "id": "lost_embrace_2003",
        "title": "Lost Embrace",
        "meta": "다니엘 부르만 감독 · 2003",
        "awards": "심사위원대상",
        "poster": "posters/lost_embrace_2003.jpg"
      },
      {
        "id": "samaritan_girl_2004",
        "title": "사마리아",
        "meta": "김기덕 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/samaritan_girl_2004.jpg"
      }
    ]
  },
  {
    "id": "globes-04",
    "title": "04 골든글로브 시상식",
    "subtitle": "제61회 골든글로브 · 2004.01",
    "shortTitle": "61회 골든글로브",
    "date": "2004.01",
    "year": 2004,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_lord_of_the_rings_the_return_of_the_king_2003",
        "title": "반지의 제왕: 왕의 귀환",
        "meta": "피터 잭슨 감독 · 2003",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/the_lord_of_the_rings_the_return_of_the_king_2003.jpg"
      },
      {
        "id": "lost_in_translation_2003",
        "title": "사랑도 통역이 되나요?",
        "meta": "소피아 코폴라 감독 · 2003",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/lost_in_translation_2003.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-03",
    "title": "03 청룡영화제",
    "subtitle": "제24회 청룡영화상 · 2003.11",
    "shortTitle": "24회 청룡영화제",
    "date": "2003.11",
    "year": 2003,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "spring_summer_fall_winter_and_spring_2003",
        "title": "봄 여름 가을 겨울 그리고 봄",
        "meta": "김기덕 감독 · 2003",
        "awards": "최우수작품상",
        "poster": "posters/spring_summer_fall_winter_and_spring_2003.jpg"
      },
      {
        "id": "oldboy_2003",
        "title": "올드보이",
        "meta": "박찬욱 감독 · 2003",
        "awards": "감독상 · 남우주연상(최민식)",
        "poster": "posters/oldboy_2003.jpg"
      },
      {
        "id": "singles_2003",
        "title": "싱글즈",
        "meta": "권칠인 감독 · 2003",
        "awards": "여우주연상(장진영)",
        "poster": "posters/singles_2003.jpg"
      }
    ]
  },
  {
    "id": "venice-03",
    "title": "03 베니스 국제영화제",
    "subtitle": "제60회 베네치아 국제영화제 · 2003.09",
    "shortTitle": "60회 베니스 국제영화제",
    "date": "2003.09",
    "year": 2003,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_return_2003",
        "title": "리턴",
        "meta": "안드레이 즈뱌긴체프 감독 · 2003",
        "awards": "황금사자상",
        "poster": "posters/the_return_2003.jpg"
      },
      {
        "id": "the_kite_2003",
        "title": "The Kite",
        "meta": "Randa Chahal Sabag 감독 · 2003",
        "awards": "심사위원대상",
        "poster": "posters/the_kite_2003.jpg"
      },
      {
        "id": "zatoichi_2003",
        "title": "자토이치",
        "meta": "기타노 다케시 감독 · 2003",
        "awards": "감독상",
        "poster": "posters/zatoichi_2003.jpg"
      }
    ]
  },
  {
    "id": "cannes-03",
    "title": "03 칸 영화제",
    "subtitle": "제56회 칸 국제영화제 · 2003.05",
    "shortTitle": "56회 칸 영화제",
    "date": "2003.05",
    "year": 2003,
    "trophy": "cannes",
    "movies": [
      {
        "id": "elephant_2003",
        "title": "엘리펀트",
        "meta": "거스 밴샌트 감독 · 2003",
        "awards": "황금종려상 · 감독상",
        "poster": "posters/elephant_2003.jpg"
      },
      {
        "id": "uzak_2002",
        "title": "우작",
        "meta": "누리 빌게 세일란 감독 · 2002",
        "awards": "그랑프리",
        "poster": "posters/uzak_2002.jpg"
      }
    ]
  },
  {
    "id": "baeksang-03",
    "title": "03 백상예술대상",
    "subtitle": "제39회 백상예술대상 영화부문 · 2003.03",
    "shortTitle": "39회 백상예술대상",
    "date": "2003.03",
    "year": 2003,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_way_home_2002",
        "title": "집으로...",
        "meta": "이정향 감독 · 2002",
        "awards": "영화 대상",
        "poster": "posters/the_way_home_2002.jpg"
      },
      {
        "id": "oasis_2002",
        "title": "오아시스",
        "meta": "이창동 감독 · 2002",
        "awards": "작품상 · 감독상",
        "poster": "posters/oasis_2002.jpg"
      },
      {
        "id": "jail_breakers_2002",
        "title": "광복절 특사",
        "meta": "김상진 감독 · 2002",
        "awards": "남자최우수연기상(차승원)",
        "poster": "posters/jail_breakers_2002.jpg"
      },
      {
        "id": "marriage_is_a_crazy_thing_2002",
        "title": "결혼은, 미친 짓이다",
        "meta": "유하 감독 · 2002",
        "awards": "여자최우수연기상(엄정화)",
        "poster": "posters/marriage_is_a_crazy_thing_2002.jpg"
      }
    ]
  },
  {
    "id": "oscar-03",
    "title": "03 아카데미 시상식",
    "subtitle": "제75회 오스카 · 2003.03",
    "shortTitle": "75회 아카데미 시상식",
    "date": "2003.03",
    "year": 2003,
    "trophy": "oscar",
    "movies": [
      {
        "id": "chicago_2002",
        "title": "시카고",
        "meta": "롭 마셜 감독 · 2002",
        "awards": "작품상",
        "poster": "posters/chicago_2002.jpg"
      },
      {
        "id": "the_pianist_2002",
        "title": "피아니스트 (The Pianist)",
        "meta": "로만 폴란스키 감독 · 2002",
        "awards": "감독상 · 남우주연상(에이드리언 브로디)",
        "poster": "posters/the_pianist_2002.jpg"
      },
      {
        "id": "the_hours_2002",
        "title": "디 아워스",
        "meta": "스티븐 돌드리 감독 · 2002",
        "awards": "여우주연상(니콜 키드먼)",
        "poster": "posters/the_hours_2002.jpg"
      }
    ]
  },
  {
    "id": "berlin-03",
    "title": "03 베를린 국제영화제",
    "subtitle": "제53회 베를리날레 · 2003.02",
    "shortTitle": "53회 베를린 국제영화제",
    "date": "2003.02",
    "year": 2003,
    "trophy": "berlin",
    "movies": [
      {
        "id": "in_this_world_2002",
        "title": "인 디스 월드",
        "meta": "마이클 윈터보텀 감독 · 2002",
        "awards": "황금곰상",
        "poster": "posters/in_this_world_2002.jpg"
      },
      {
        "id": "adaptation_2002",
        "title": "어댑테이션",
        "meta": "스파이크 존스 감독 · 2002",
        "awards": "심사위원대상",
        "poster": "posters/adaptation_2002.jpg"
      },
      {
        "id": "son_frere_2003",
        "title": "그의 형제",
        "meta": "파트리스 셰로 감독 · 2003",
        "awards": "감독상",
        "poster": "posters/son_frere_2003.jpg"
      }
    ]
  },
  {
    "id": "globes-03",
    "title": "03 골든글로브 시상식",
    "subtitle": "제60회 골든글로브 · 2003.01",
    "shortTitle": "60회 골든글로브",
    "date": "2003.01",
    "year": 2003,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_hours_2002",
        "title": "디 아워스",
        "meta": "스티븐 돌드리 감독 · 2002",
        "awards": "드라마 작품상",
        "poster": "posters/the_hours_2002.jpg"
      },
      {
        "id": "chicago_2002",
        "title": "시카고",
        "meta": "롭 마셜 감독 · 2002",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/chicago_2002.jpg"
      },
      {
        "id": "gangs_of_new_york_2002",
        "title": "갱스 오브 뉴욕",
        "meta": "마틴 스코세이지 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/gangs_of_new_york_2002.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-02",
    "title": "02 청룡영화제",
    "subtitle": "제23회 청룡영화상 · 2002.11",
    "shortTitle": "23회 청룡영화제",
    "date": "2002.11",
    "year": 2002,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "chi_hwa_seon_2002",
        "title": "취화선",
        "meta": "임권택 감독 · 2002",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/chi_hwa_seon_2002.jpg"
      },
      {
        "id": "public_enemy_2002",
        "title": "공공의 적",
        "meta": "강우석 감독 · 2002",
        "awards": "남우주연상(설경구)",
        "poster": "posters/public_enemy_2002.jpg"
      },
      {
        "id": "ardor_2002",
        "title": "밀애",
        "meta": "변영주 감독 · 2002",
        "awards": "여우주연상(김윤진)",
        "poster": "posters/ardor_2002.jpg"
      }
    ]
  },
  {
    "id": "venice-02",
    "title": "02 베니스 국제영화제",
    "subtitle": "제59회 베네치아 국제영화제 · 2002.09",
    "shortTitle": "59회 베니스 국제영화제",
    "date": "2002.09",
    "year": 2002,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_magdalene_sisters_2002",
        "title": "막달레나 시스터즈",
        "meta": "피터 멀런 감독 · 2002",
        "awards": "황금사자상",
        "poster": "posters/the_magdalene_sisters_2002.jpg"
      },
      {
        "id": "house_of_fools_2002",
        "title": "House of Fools",
        "meta": "안드레이 콘찰로프스키 감독 · 2002",
        "awards": "심사위원대상",
        "poster": "posters/house_of_fools_2002.jpg"
      },
      {
        "id": "oasis_2002",
        "title": "오아시스",
        "meta": "이창동 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/oasis_2002.jpg"
      }
    ]
  },
  {
    "id": "cannes-02",
    "title": "02 칸 영화제",
    "subtitle": "제55회 칸 국제영화제 · 2002.05",
    "shortTitle": "55회 칸 영화제",
    "date": "2002.05",
    "year": 2002,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_pianist_2002",
        "title": "피아니스트 (The Pianist)",
        "meta": "로만 폴란스키 감독 · 2002",
        "awards": "황금종려상",
        "poster": "posters/the_pianist_2002.jpg"
      },
      {
        "id": "the_man_without_a_past_2002",
        "title": "과거가 없는 남자",
        "meta": "아키 카우리스매키 감독 · 2002",
        "awards": "그랑프리",
        "poster": "posters/the_man_without_a_past_2002.jpg"
      },
      {
        "id": "chi_hwa_seon_2002",
        "title": "취화선",
        "meta": "임권택 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/chi_hwa_seon_2002.jpg"
      },
      {
        "id": "punch_drunk_love_2002",
        "title": "펀치 드렁크 러브",
        "meta": "폴 토머스 앤더슨 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/punch_drunk_love_2002.jpg"
      }
    ]
  },
  {
    "id": "baeksang-02",
    "title": "02 백상예술대상",
    "subtitle": "제38회 백상예술대상 영화부문 · 2002.03",
    "shortTitle": "38회 백상예술대상",
    "date": "2002.03",
    "year": 2002,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "public_enemy_2002",
        "title": "공공의 적",
        "meta": "강우석 감독 · 2002",
        "awards": "영화 대상(설경구)",
        "poster": "posters/public_enemy_2002.jpg"
      },
      {
        "id": "waikiki_brothers_2001",
        "title": "와이키키 브라더스",
        "meta": "임순례 감독 · 2001",
        "awards": "작품상",
        "poster": "posters/waikiki_brothers_2001.jpg"
      },
      {
        "id": "one_fine_spring_day_2001",
        "title": "봄날은 간다",
        "meta": "허진호 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/one_fine_spring_day_2001.jpg"
      },
      {
        "id": "bad_guy_2001",
        "title": "나쁜 남자",
        "meta": "김기덕 감독 · 2001",
        "awards": "남자최우수연기상(조재현)",
        "poster": "posters/bad_guy_2001.jpg"
      },
      {
        "id": "take_care_of_my_cat_2001",
        "title": "고양이를 부탁해",
        "meta": "정재은 감독 · 2001",
        "awards": "여자최우수연기상(배두나)",
        "poster": "posters/take_care_of_my_cat_2001.jpg"
      }
    ]
  },
  {
    "id": "oscar-02",
    "title": "02 아카데미 시상식",
    "subtitle": "제74회 오스카 · 2002.03",
    "shortTitle": "74회 아카데미 시상식",
    "date": "2002.03",
    "year": 2002,
    "trophy": "oscar",
    "movies": [
      {
        "id": "a_beautiful_mind_2001",
        "title": "뷰티풀 마인드",
        "meta": "론 하워드 감독 · 2001",
        "awards": "작품상 · 감독상",
        "poster": "posters/a_beautiful_mind_2001.jpg"
      },
      {
        "id": "training_day_2001",
        "title": "트레이닝 데이",
        "meta": "앤트완 퓨콰 감독 · 2001",
        "awards": "남우주연상(덴절 워싱턴)",
        "poster": "posters/training_day_2001.jpg"
      },
      {
        "id": "monster_s_ball_2001",
        "title": "몬스터 볼",
        "meta": "마르크 포르스터 감독 · 2001",
        "awards": "여우주연상(할리 베리)",
        "poster": "posters/monster_s_ball_2001.jpg"
      }
    ]
  },
  {
    "id": "berlin-02",
    "title": "02 베를린 국제영화제",
    "subtitle": "제52회 베를리날레 · 2002.02",
    "shortTitle": "52회 베를린 국제영화제",
    "date": "2002.02",
    "year": 2002,
    "trophy": "berlin",
    "movies": [
      {
        "id": "bloody_sunday_2002",
        "title": "블러디 선데이",
        "meta": "폴 그린그래스 감독 · 2002",
        "awards": "황금곰상",
        "poster": "posters/bloody_sunday_2002.jpg"
      },
      {
        "id": "spirited_away_2001",
        "title": "센과 치히로의 행방불명",
        "meta": "미야자키 하야오 감독 · 2001",
        "awards": "황금곰상",
        "poster": "posters/spirited_away_2001.jpg"
      },
      {
        "id": "grill_point_2002",
        "title": "Grill Point",
        "meta": "안드레아스 드레센 감독 · 2002",
        "awards": "심사위원대상",
        "poster": "posters/grill_point_2002.jpg"
      },
      {
        "id": "monday_morning_2002",
        "title": "Monday Morning",
        "meta": "오타르 이오셀리아니 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/monday_morning_2002.jpg"
      }
    ]
  },
  {
    "id": "globes-02",
    "title": "02 골든글로브 시상식",
    "subtitle": "제59회 골든글로브 · 2002.01",
    "shortTitle": "59회 골든글로브",
    "date": "2002.01",
    "year": 2002,
    "trophy": "globes",
    "movies": [
      {
        "id": "a_beautiful_mind_2001",
        "title": "뷰티풀 마인드",
        "meta": "론 하워드 감독 · 2001",
        "awards": "드라마 작품상",
        "poster": "posters/a_beautiful_mind_2001.jpg"
      },
      {
        "id": "moulin_rouge_2001",
        "title": "물랑 루즈",
        "meta": "배즈 루어먼 감독 · 2001",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/moulin_rouge_2001.jpg"
      },
      {
        "id": "gosford_park_2001",
        "title": "고스포드 파크",
        "meta": "로버트 올트먼 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/gosford_park_2001.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-01",
    "title": "01 청룡영화제",
    "subtitle": "제22회 청룡영화상 · 2001.11",
    "shortTitle": "22회 청룡영화제",
    "date": "2001.11",
    "year": 2001,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "one_fine_spring_day_2001",
        "title": "봄날은 간다",
        "meta": "허진호 감독 · 2001",
        "awards": "최우수작품상",
        "poster": "posters/one_fine_spring_day_2001.jpg"
      },
      {
        "id": "failan_2001",
        "title": "파이란",
        "meta": "송해성 감독 · 2001",
        "awards": "감독상 · 남우주연상(최민식)",
        "poster": "posters/failan_2001.jpg"
      },
      {
        "id": "sorum_2001",
        "title": "소름",
        "meta": "윤종찬 감독 · 2001",
        "awards": "여우주연상(장진영)",
        "poster": "posters/sorum_2001.jpg"
      }
    ]
  },
  {
    "id": "venice-01",
    "title": "01 베니스 국제영화제",
    "subtitle": "제58회 베네치아 국제영화제 · 2001.09",
    "shortTitle": "58회 베니스 국제영화제",
    "date": "2001.09",
    "year": 2001,
    "trophy": "venice",
    "movies": [
      {
        "id": "monsoon_wedding_2001",
        "title": "몬순 웨딩",
        "meta": "미라 나이어 감독 · 2001",
        "awards": "황금사자상",
        "poster": "posters/monsoon_wedding_2001.jpg"
      },
      {
        "id": "dog_days_2001",
        "title": "Dog Days",
        "meta": "Ulrich Seidl 감독 · 2001",
        "awards": "심사위원대상",
        "poster": "posters/dog_days_2001.jpg"
      },
      {
        "id": "secret_ballot_2001",
        "title": "비밀 투표",
        "meta": "Babak Payami 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/secret_ballot_2001.jpg"
      }
    ]
  },
  {
    "id": "cannes-01",
    "title": "01 칸 영화제",
    "subtitle": "제54회 칸 국제영화제 · 2001.05",
    "shortTitle": "54회 칸 영화제",
    "date": "2001.05",
    "year": 2001,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_son_s_room_2001",
        "title": "아들의 방",
        "meta": "난니 모레티 감독 · 2001",
        "awards": "황금종려상",
        "poster": "posters/the_son_s_room_2001.jpg"
      },
      {
        "id": "the_piano_teacher_2001",
        "title": "피아니스트 (The Piano Teacher)",
        "meta": "미하엘 하네케 감독 · 2001",
        "awards": "그랑프리",
        "poster": "posters/the_piano_teacher_2001.jpg"
      },
      {
        "id": "the_man_who_wasn_t_there_2001",
        "title": "그 남자는 거기 없었다",
        "meta": "조엘 코엔 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/the_man_who_wasn_t_there_2001.jpg"
      },
      {
        "id": "mulholland_drive_2001",
        "title": "멀홀랜드 드라이브",
        "meta": "데이비드 린치 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/mulholland_drive_2001.jpg"
      }
    ]
  },
  {
    "id": "baeksang-01",
    "title": "01 백상예술대상",
    "subtitle": "제37회 백상예술대상 영화부문 · 2001.03",
    "shortTitle": "37회 백상예술대상",
    "date": "2001.03",
    "year": 2001,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "libera_me_2000",
        "title": "리베라 메",
        "meta": "양윤호 감독 · 2000",
        "awards": "영화 대상 · 작품상 · 남자최우수연기상(최민수)",
        "poster": "posters/libera_me_2000.jpg"
      },
      {
        "id": "joint_security_area_2000",
        "title": "공동경비구역 JSA",
        "meta": "박찬욱 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/joint_security_area_2000.jpg"
      },
      {
        "id": "i_wish_i_had_a_wife_2001",
        "title": "나도 아내가 있었으면 좋겠다",
        "meta": "박흥식 감독 · 2001",
        "awards": "여자최우수연기상(전도연)",
        "poster": "posters/i_wish_i_had_a_wife_2001.jpg"
      }
    ]
  },
  {
    "id": "oscar-01",
    "title": "01 아카데미 시상식",
    "subtitle": "제73회 오스카 · 2001.03",
    "shortTitle": "73회 아카데미 시상식",
    "date": "2001.03",
    "year": 2001,
    "trophy": "oscar",
    "movies": [
      {
        "id": "gladiator_2000",
        "title": "글래디에이터",
        "meta": "리들리 스콧 감독 · 2000",
        "awards": "작품상 · 남우주연상(러셀 크로)",
        "poster": "posters/gladiator_2000.jpg"
      },
      {
        "id": "traffic_2000",
        "title": "트래픽",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/traffic_2000.jpg"
      },
      {
        "id": "erin_brockovich_2000",
        "title": "에린 브로코비치",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "여우주연상(줄리아 로버츠)",
        "poster": "posters/erin_brockovich_2000.jpg"
      }
    ]
  },
  {
    "id": "berlin-01",
    "title": "01 베를린 국제영화제",
    "subtitle": "제51회 베를리날레 · 2001.02",
    "shortTitle": "51회 베를린 국제영화제",
    "date": "2001.02",
    "year": 2001,
    "trophy": "berlin",
    "movies": [
      {
        "id": "intimacy_2001",
        "title": "정사",
        "meta": "파트리스 셰로 감독 · 2001",
        "awards": "황금곰상",
        "poster": "posters/intimacy_2001.jpg"
      },
      {
        "id": "beijing_bicycle_2001",
        "title": "17세의 자전거",
        "meta": "왕샤오솨이 감독 · 2001",
        "awards": "심사위원대상",
        "poster": "posters/beijing_bicycle_2001.jpg"
      },
      {
        "id": "betelnut_beauty_2001",
        "title": "Betelnut Beauty",
        "meta": "Lin Cheng-Sheng 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/betelnut_beauty_2001.jpg"
      }
    ]
  },
  {
    "id": "globes-01",
    "title": "01 골든글로브 시상식",
    "subtitle": "제58회 골든글로브 · 2001.01",
    "shortTitle": "58회 골든글로브",
    "date": "2001.01",
    "year": 2001,
    "trophy": "globes",
    "movies": [
      {
        "id": "gladiator_2000",
        "title": "글래디에이터",
        "meta": "리들리 스콧 감독 · 2000",
        "awards": "드라마 작품상",
        "poster": "posters/gladiator_2000.jpg"
      },
      {
        "id": "almost_famous_2000",
        "title": "올모스트 페이머스",
        "meta": "캐머런 크로 감독 · 2000",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/almost_famous_2000.jpg"
      },
      {
        "id": "crouching_tiger_hidden_dragon_2000",
        "title": "와호장룡",
        "meta": "리안 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/crouching_tiger_hidden_dragon_2000.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-00",
    "title": "00 청룡영화제",
    "subtitle": "제21회 청룡영화상 · 2000.11",
    "shortTitle": "21회 청룡영화제",
    "date": "2000.11",
    "year": 2000,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "joint_security_area_2000",
        "title": "공동경비구역 JSA",
        "meta": "박찬욱 감독 · 2000",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/joint_security_area_2000.jpg"
      },
      {
        "id": "peppermint_candy_2000",
        "title": "박하사탕",
        "meta": "이창동 감독 · 2000",
        "awards": "남우주연상(설경구)",
        "poster": "posters/peppermint_candy_2000.jpg"
      },
      {
        "id": "q21576755_2000",
        "title": "물고기자리",
        "meta": "김형태 감독 · 2000",
        "awards": "여우주연상(이미연)",
        "poster": "posters/q21576755_2000.jpg"
      }
    ]
  },
  {
    "id": "venice-00",
    "title": "00 베니스 국제영화제",
    "subtitle": "제57회 베네치아 국제영화제 · 2000.09",
    "shortTitle": "57회 베니스 국제영화제",
    "date": "2000.09",
    "year": 2000,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_circle_2000",
        "title": "써클",
        "meta": "자파르 파나히 감독 · 2000",
        "awards": "황금사자상",
        "poster": "posters/the_circle_2000.jpg"
      },
      {
        "id": "before_night_falls_2000",
        "title": "비포 나잇 폴스",
        "meta": "줄리언 슈나벨 감독 · 2000",
        "awards": "심사위원대상",
        "poster": "posters/before_night_falls_2000.jpg"
      },
      {
        "id": "uttara_2000",
        "title": "Uttara",
        "meta": "부다뎁 다스쿱타 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/uttara_2000.jpg"
      }
    ]
  },
  {
    "id": "cannes-00",
    "title": "00 칸 영화제",
    "subtitle": "제53회 칸 국제영화제 · 2000.05",
    "shortTitle": "53회 칸 영화제",
    "date": "2000.05",
    "year": 2000,
    "trophy": "cannes",
    "movies": [
      {
        "id": "dancer_in_the_dark_2000",
        "title": "어둠 속의 댄서",
        "meta": "라르스 폰 트리에르 감독 · 2000",
        "awards": "황금종려상",
        "poster": "posters/dancer_in_the_dark_2000.jpg"
      },
      {
        "id": "devils_on_the_doorstep_2000",
        "title": "귀신이 온다",
        "meta": "장원 감독 · 2000",
        "awards": "그랑프리",
        "poster": "posters/devils_on_the_doorstep_2000.jpg"
      },
      {
        "id": "yi_yi_2000",
        "title": "하나 그리고 둘",
        "meta": "에드워드 양 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/yi_yi_2000.jpg"
      }
    ]
  },
  {
    "id": "baeksang-00",
    "title": "00 백상예술대상",
    "subtitle": "제36회 백상예술대상 영화부문 · 2000.04",
    "shortTitle": "36회 백상예술대상",
    "date": "2000.04",
    "year": 2000,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "chunhyang_2000",
        "title": "춘향뎐",
        "meta": "임권택 감독 · 2000",
        "awards": "영화 대상 · 감독상",
        "poster": "posters/chunhyang_2000.jpg"
      },
      {
        "id": "q16176372_1999",
        "title": "간첩 리철진",
        "meta": "장진 감독 · 1999",
        "awards": "작품상",
        "poster": "posters/q16176372_1999.jpg"
      },
      {
        "id": "nowhere_to_hide_1999",
        "title": "인정사정 볼 것 없다",
        "meta": "이명세 감독 · 1999",
        "awards": "남자최우수연기상(박중훈)",
        "poster": "posters/nowhere_to_hide_1999.jpg"
      },
      {
        "id": "q12602936_1999",
        "title": "송어",
        "meta": "박종원 감독 · 1999",
        "awards": "여자최우수연기상(강수연)",
        "poster": "posters/q12602936_1999.jpg"
      }
    ]
  },
  {
    "id": "oscar-00",
    "title": "00 아카데미 시상식",
    "subtitle": "제72회 오스카 · 2000.03",
    "shortTitle": "72회 아카데미 시상식",
    "date": "2000.03",
    "year": 2000,
    "trophy": "oscar",
    "movies": [
      {
        "id": "american_beauty_1999",
        "title": "아메리칸 뷰티",
        "meta": "샘 멘디스 감독 · 1999",
        "awards": "작품상 · 감독상 · 남우주연상(케빈 스페이시)",
        "poster": "posters/american_beauty_1999.jpg"
      },
      {
        "id": "boys_don_t_cry_1999",
        "title": "소년은 울지 않는다",
        "meta": "킴벌리 피어스 감독 · 1999",
        "awards": "여우주연상(힐러리 스왱크)",
        "poster": "posters/boys_don_t_cry_1999.jpg"
      }
    ]
  },
  {
    "id": "berlin-00",
    "title": "00 베를린 국제영화제",
    "subtitle": "제50회 베를리날레 · 2000.02",
    "shortTitle": "50회 베를린 국제영화제",
    "date": "2000.02",
    "year": 2000,
    "trophy": "berlin",
    "movies": [
      {
        "id": "magnolia_1999",
        "title": "매그놀리아",
        "meta": "폴 토머스 앤더슨 감독 · 1999",
        "awards": "황금곰상",
        "poster": "posters/magnolia_1999.jpg"
      },
      {
        "id": "the_road_home_1999",
        "title": "집으로 가는 길",
        "meta": "장이머우 감독 · 1999",
        "awards": "심사위원대상",
        "poster": "posters/the_road_home_1999.jpg"
      },
      {
        "id": "man_on_the_moon_1999",
        "title": "맨 온 더 문",
        "meta": "밀로시 포르만 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/man_on_the_moon_1999.jpg"
      }
    ]
  },
  {
    "id": "globes-00",
    "title": "00 골든글로브 시상식",
    "subtitle": "제57회 골든글로브 · 2000.01",
    "shortTitle": "57회 골든글로브",
    "date": "2000.01",
    "year": 2000,
    "trophy": "globes",
    "movies": [
      {
        "id": "american_beauty_1999",
        "title": "아메리칸 뷰티",
        "meta": "샘 멘디스 감독 · 1999",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/american_beauty_1999.jpg"
      },
      {
        "id": "toy_story_2_1999",
        "title": "토이 스토리 2",
        "meta": "존 래시터, 리 언크리치, 애쉬 브래넌 감독 · 1999",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/toy_story_2_1999.jpg"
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
