// 영화제별 수상작 데이터 (1990~2026, 27개 영화제)
// - 영화·영화제 ID는 변경 금지(Supabase watched_movies 호환). 기존 ID는 그대로 두고 새 수상작만 덧붙였다.
// - 2025~2026: 원본 mini-apps/movie-awards/data.js (수기 정리 데이터)
// - 2000~2024: 위키백과(한국어·영어) 수상자 목록과 위키데이터(감독·개봉연도)를 대조해 생성한 실제 수상 기록.
//   · 청룡영화상: 최우수작품상·감독상·남우주연상·여우주연상 (+ 적은 회차는 조연상·각본상·신인상 보강)
//   · 부일영화상: 최우수작품상·최우수감독상·남우주연상·여우주연상 (2008년 제17회 부활 이후 ~ 2024)
//   · 백상예술대상(영화부문): 영화 대상·작품상·감독상·남자최우수연기상·여자최우수연기상 (+ 각본·신인상 보강)
//   · 칸: 황금종려상·그랑프리·감독상 / 베니스: 황금사자상·심사위원대상·감독상 / 베를린: 황금곰상·심사위원대상·감독상
//   · 아카데미: 작품상·감독상·남우주연상·여우주연상 / 골든글로브: 드라마 작품상·뮤지컬·코미디 작품상·감독상
//   · 영국 BAFTA: 작품상·감독상·남우주연상·여우주연상·남우조연상·여우조연상·각본상 (제53회 2000 ~ 제79회 2026)
//   · 대종상영화제: 작품상·감독상·남우주연상·여우주연상·남우조연상·여우조연상·신인감독상·각본상 (2000~2023, 2024~2026 미개최)
//   · 부산국제영화제: 대상·뉴 커런츠상·뉴 커런츠 특별언급·김지석상·심사위원특별상·감독상·남우주연상·FIPRESCI상·NETPAC상
//   · 로카르노 국제영화제(2026-12-23 추가, 43~79회=1990~2026 · 2020년 73회 특별판 제외): 황금표범상·심사위원특별상·감독상·남우주연상·여우주연상·연기상·심사위원 특별언급 (1990년대는 은표범상·동표범상·동표범상 연기상, 1997년 관객상)
//     · 로카르노 데이터 출처: 영문 위키백과 개별 회차 문서의 Official Awards(International/Main Competition) 절, 크레딧·포스터는 위키데이터·위키백과 문서 이미지.
//   · 1차 핵심 비평가상 6종(2026-12-23 추가): 한국영화평론가협회상(영평상, 제10회 1990~제46회 2026)·뉴욕 영화 비평가 협회상(NYFCC, 제56~92회)·LA 영화 비평가 협회상(LAFCA, 제16~52회)·런던 영화 비평가 협회상(ALFS, 제11~46회)·전미 비평가 협회상(NSFC, 제25~60회)·전미 비평가 위원회상(NBR, 제62~98회)
//     · 국제 비평가 5부문: 작품상·감독상·남우주연상·여우주연상·외국어영화상 (LAFCA 2022~2026은 성중립 '주연상', NSFC 외국어영화상은 미수상 연도 있음) / 영평상 5부문: 최우수작품상·감독상·남우주연상·여우주연상·각본상 (1997 감독상·2006 여우주연상 등 원문에 없는 회차는 비움)
//     · 비평가상 데이터 출처: 영문·한국어 위키백과 부문별 수상자 목록(1990~2026) + 연간 문서(LAFCA 2022~2026 연기 부문·ALFS 2025 연간 문서). 크레딧·포스터는 위키데이터·위키백과 문서 이미지(비-TMDB).
//   · 애니메이션 영화제·시상식 3종(2026-12-26 추가): 안시 국제애니메이션영화제(annecy, 18~50회=1991~2026 · 2000년 제24회는 장편상 없음)·부천국제애니메이션페스티벌(BIAF, 17~28회=2015~2026)·애니상(annie, 20~53회=1992~2001·2003~2026)
//     · 안시: 크리스탈 장편상·심사위원상·관객상·심사위원 특별언급 (2010~2026은 프랑스어 위키백과 회차 문서의 Longs métrages 팔마레스 표, 1991~2009는 크리스탈 장편상만 · 2009년 메리와 맥스·코렐라인 공동 크리스탈)
//     · BIAF: 2015년 제17회부터 장편 경쟁(대상·심사위원상·우수상·관객상·심사위원 특별언급). 17~24회는 한국어 위키백과 회차 문서, 25~28회는 BIAF 공식 수상 발표·보도.
//     · 애니상: 장편애니메이션상(1992~)·독립장편상(2015~)·감독상(1996~)·각본상(1996~). 위키백과 부문별 수상자 목록(1990~2026) + 회차 문서 날짜(1992~2001년 11월, 2003년 이후 이듬해 초).
//     · 데이터 출처: 영문·한국어·프랑스어 위키백과와 Wikidata. 크레딧·포스터는 위키데이터·위키백과 문서 이미지(비-TMDB).
// - 1990~1999: 위키백과(한국어·영어) 수상자 목록 기반 추가. 청룡은 1990~99년 12월 개최, 대종상은 1998년 IMF로 미개최(제36회는 1999.4), 부산은 1996년 창설(제1회)부터, 부일영화상은 휴지기(1974~2007)로 없음.
//   · 아카데미·골든글로브·BAFTA에는 장편애니메이션상 수상작을 추가했다(아카데미 2001~, 골든글로브·BAFTA 2006~ / 이미 수상 목록에 있는 작품은 awards에 항목만 덧붙임).
// - 포스터: public/posters/ 로컬 JPEG. 2025~2026 주요 작품은 가로 400px, 그 외 200~320px JPEG.
//   poster가 비거나 로드에 실패하면 Poster.tsx가 타이포그래피 포스터로 대체한다.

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
  | "globes"
  | "bafta"
  | "daejong"
  | "biff"
  | "sundance"
  | "tiff"
  | "tokyo"
  | "jiff"
  | "bifan"
  | "siff"
  | "locarno"
  | "kafcc"
  | "nyfcc"
  | "lafca"
  | "alfs"
  | "nsfc"
  | "nbr"
  | "annecy"
  | "biaf"
  | "annie";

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
  bafta: { src: "/trophies/bafta.png", alt: "BAFTA 마스크 트로피" },
  daejong: { src: "/trophies/daejong.png", alt: "대종 트로피" },
  biff: { src: "/trophies/biff.png", alt: "부산국제영화제 트로피" },
  sundance: { src: "/trophies/sundance.png", alt: "선댄스 트로피" },
  tiff: { src: "/trophies/tiff.png", alt: "토론토 트로피" },
  tokyo: { src: "/trophies/tokyo.png", alt: "도쿄 트로피" },
  jiff: { src: "/trophies/jiff.png", alt: "전주 트로피" },
  bifan: { src: "/trophies/bifan.png", alt: "부천 트로피" },
  siff: { src: "/trophies/siff.png", alt: "서울독립 트로피" },
  locarno: { src: "/trophies/locarno.png", alt: "황금표범 트로피" },
  kafcc: { src: "/trophies/kafcc.png", alt: "한국영화평론가협회상 트로피" },
  nyfcc: { src: "/trophies/nyfcc.png", alt: "뉴욕 영화 비평가 협회상 트로피" },
  lafca: { src: "/trophies/lafca.png", alt: "LA 영화 비평가 협회상 트로피" },
  alfs: { src: "/trophies/alfs.png", alt: "런던 영화 비평가 협회상 트로피" },
  nsfc: { src: "/trophies/nsfc.png", alt: "전미 비평가 협회상 트로피" },
  nbr: { src: "/trophies/nbr.png", alt: "전미 비평가 위원회상 트로피" },
  annecy: { src: "/trophies/annecy.png", alt: "안시 크리스탈 트로피" },
  biaf: { src: "/trophies/biaf.png", alt: "부천국제애니메이션페스티벌 트로피" },
  annie: { src: "/trophies/annie.png", alt: "애니상 트로피" },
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
    "id": "biff-26",
    "title": "26 부산국제영화제",
    "subtitle": "제31회 부산국제영화제 · 2026.10",
    "shortTitle": "31회 부산국제영화제",
    "date": "2026.10",
    "year": 2026,
    "trophy": "biff",
    "movies": [
      {
        "id": "midday_meal_2026",
        "title": "Midday Meal",
        "meta": "마지드 마지디 감독 · 2026",
        "awards": "대상",
        "poster": "posters/midday_meal_2026.jpg"
      },
      {
        "id": "birds_in_the_dark_2026",
        "title": "Birds in the Dark",
        "meta": "Shashank Walia 감독 · 2026",
        "awards": "뉴 커런츠상",
        "poster": "posters/birds_in_the_dark_2026.jpg"
      },
      {
        "id": "beach_fictions_2026",
        "title": "Beach Fictions",
        "meta": "Lim Hayeon 감독 · 2026",
        "awards": "뉴 커런츠 특별언급",
        "poster": "posters/beach_fictions_2026.jpg"
      },
      {
        "id": "my_mother_2026",
        "title": "My Mother",
        "meta": "Eddie Cahyono 감독 · 2026",
        "awards": "심사위원특별상",
        "poster": "posters/my_mother_2026.jpg"
      },
      {
        "id": "to_be_ordinary_2026",
        "title": "To Be Ordinary",
        "meta": "Lee Yun-chan 감독 · 2026",
        "awards": "감독상",
        "poster": "posters/to_be_ordinary_2026.jpg"
      },
      {
        "id": "the_first_taste_of_loneliness_2026",
        "title": "The First Taste of Loneliness",
        "meta": "구유 감독 · 2026",
        "awards": "남우주연상(저우쉰)",
        "poster": "posters/the_first_taste_of_loneliness_2026.jpg"
      },
      {
        "id": "satoko_always_2026",
        "title": "Satoko Always",
        "meta": "오키타 슈이치 감독 · 2026",
        "awards": "남우주연상(Kashun Himeno)",
        "poster": "posters/satoko_always_2026.jpg"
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
      },
      {
        "id": "dau_2026",
        "title": "DAU",
        "meta": "일리야 흐르자노프스키 감독 · 2026",
        "awards": "감독상",
        "poster": "posters/dau_2026.jpg"
      },
      {
        "id": "wild_horse_nine_2026",
        "title": "와일드 호스 나인 (Wild Horse Nine)",
        "meta": "마틴 맥도나 감독 · 2026",
        "awards": "남우주연상(존 말코비치)",
        "poster": "posters/wild_horse_nine_2026.jpg"
      },
      {
        "id": "a_good_little_soldier_2026",
        "title": "착한 작은 병사 (Un bon petit soldat)",
        "meta": "스테판 브리제 감독 · 2026",
        "awards": "각본상",
        "poster": "posters/a_good_little_soldier_2026.jpg"
      },
      {
        "id": "naza_2026",
        "title": "NAZA",
        "meta": "유발 아브라함 · 레이첼 조르 감독 · 2026",
        "awards": "심사위원특별상",
        "poster": "posters/naza_2026.jpg"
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
    "id": "bafta-26",
    "title": "26 BAFTA 시상식",
    "subtitle": "제79회 영국 아카데미 시상식(BAFTA) · 2026.02",
    "shortTitle": "79회 BAFTA",
    "date": "2026.02",
    "year": 2026,
    "trophy": "bafta",
    "movies": [
      {
        "id": "one_battle",
        "title": "원 배틀 애프터 어나더",
        "meta": "폴 토마스 앤더슨 감독 · 2025",
        "awards": "작품상 · 감독상 · 남우조연상(숀 펜) · 각본상",
        "poster": "posters/one_battle.jpg"
      },
      {
        "id": "i_swear_2025",
        "title": "I Swear",
        "meta": "커크 존스 감독 · 2025",
        "awards": "남우주연상(로버트 아라마요)",
        "poster": "posters/i_swear_2025.jpg"
      },
      {
        "id": "hamnet",
        "title": "햄넷 (Hamnet)",
        "meta": "클로이 자오 감독 · 2025",
        "awards": "여우주연상(제시 버클리)",
        "poster": "posters/hamnet.jpg"
      },
      {
        "id": "sinners",
        "title": "씨너스: 죄인들",
        "meta": "라이언 쿠글러 감독 · 2025",
        "awards": "여우조연상(운미 모사쿠) · 각본상",
        "poster": "posters/sinners.jpg"
      },
      {
        "id": "zootopia_2_2025",
        "title": "주토피아 2",
        "meta": "바이런 하워드 · 재러드 부시 감독 · 2025",
        "awards": "장편애니메이션상",
        "poster": "posters/zootopia_2_2025.jpg"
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
    "id": "buil-25",
    "title": "25 부일영화상",
    "subtitle": "제34회 부일영화상 · 2025.09",
    "shortTitle": "34회 부일영화상",
    "date": "2025.09",
    "year": 2025,
    "trophy": "buil",
    "movies": [
      {
        "id": "house_of_the_seasons_2024",
        "title": "장손",
        "meta": "오정민 감독 · 2024",
        "awards": "최우수작품상",
        "poster": "posters/house_of_the_seasons_2024.jpg"
      },
      {
        "id": "yadang_2025",
        "title": "야당",
        "meta": "황병국 감독 · 2025",
        "awards": "최우수감독상",
        "poster": "posters/yadang_2025.jpg"
      },
      {
        "id": "the_match_2025",
        "title": "승부",
        "meta": "김형주 감독 · 2025",
        "awards": "남우주연상(이병헌)",
        "poster": "posters/the_match_2025.jpg"
      },
      {
        "id": "love_in_the_big_city_2024",
        "title": "대도시의 사랑법",
        "meta": "이언희 감독 · 2024",
        "awards": "여우주연상(김고은)",
        "poster": "posters/love_in_the_big_city_2024.jpg"
      },
      {
        "id": "uprising_2024",
        "title": "전, 란",
        "meta": "김상만 감독 · 2024",
        "awards": "남우조연상(박정민)",
        "poster": "posters/uprising_2024.jpg"
      },
      {
        "id": "the_land_of_morning_calm_2024",
        "title": "The Land of Morning Calm",
        "meta": "Park Yi-woong 감독 · 2024",
        "awards": "여우조연상(양희경) · 각본상",
        "poster": "posters/the_land_of_morning_calm_2024.jpg"
      },
      {
        "id": "victory_2024",
        "title": "빅토리",
        "meta": "박범수 감독 · 2024",
        "awards": "신인여자연기상(이혜리)",
        "poster": "posters/victory_2024.jpg"
      }
    ]
  },
  {
    "id": "biff-25",
    "title": "25 부산국제영화제",
    "subtitle": "제30회 부산국제영화제 · 2025.09",
    "shortTitle": "30회 부산국제영화제",
    "date": "2025.09",
    "year": 2025,
    "trophy": "biff",
    "movies": [
      {
        "id": "gloaming_in_luomu_2025",
        "title": "Gloaming in Luomu",
        "meta": "장률 감독 · 2025",
        "awards": "대상",
        "poster": "posters/gloaming_in_luomu_2025.jpg"
      },
      {
        "id": "en_route_to_2025",
        "title": "지우러 가는 길",
        "meta": "Yoo Jae-in 감독 · 2025",
        "awards": "뉴 커런츠상 · 남우주연상(이지원)",
        "poster": "posters/en_route_to_2025.jpg"
      },
      {
        "id": "funky_freaky_freaks_2025",
        "title": "충충충",
        "meta": "Han Chang-rok 감독 · 2025",
        "awards": "심사위원특별상",
        "poster": "posters/funky_freaky_freaks_2025.jpg"
      },
      {
        "id": "girl_2025",
        "title": "Girl",
        "meta": "서기 감독 · 2025",
        "awards": "감독상",
        "poster": "posters/girl_2025.jpg"
      },
      {
        "id": "baka_s_identity_2025",
        "title": "어리석은 자는 누구인가",
        "meta": "나가타 고토 감독 · 2025",
        "awards": "남우주연상(Takumi Kitamura, Ayano Go, Hayashi Yuta)",
        "poster": "posters/baka_s_identity_2025.jpg"
      }
    ]
  },
  {
    "id": "venice-25",
    "title": "25 베니스 국제영화제",
    "subtitle": "제82회 베네치아 국제영화제 · 2025.09",
    "shortTitle": "82회 베니스 국제영화제",
    "date": "2025.09",
    "year": 2025,
    "trophy": "venice",
    "movies": [
      {
        "id": "father_mother_sister_brother_2025",
        "title": "파더 마더 시스터 브라더",
        "meta": "짐 자무시 감독 · 2025",
        "awards": "황금사자상",
        "poster": "posters/father_mother_sister_brother_2025.jpg"
      },
      {
        "id": "the_voice_of_hind_rajab_2025",
        "title": "The Voice of Hind Rajab",
        "meta": "카우테르 벤 하니아 감독 · 2025",
        "awards": "심사위원대상",
        "poster": "posters/the_voice_of_hind_rajab_2025.jpg"
      },
      {
        "id": "below_the_clouds_2025",
        "title": "Below the Clouds",
        "meta": "잔프랑코 로시 감독 · 2025",
        "awards": "심사위원특별상",
        "poster": "posters/below_the_clouds_2025.jpg"
      },
      {
        "id": "the_smashing_machine_2025",
        "title": "더 스매싱 머신",
        "meta": "베니 샤프디 감독 · 2025",
        "awards": "감독상",
        "poster": "posters/the_smashing_machine_2025.jpg"
      },
      {
        "id": "la_grazia_2025",
        "title": "La grazia",
        "meta": "파올로 소렌티노 감독 · 2025",
        "awards": "남우주연상(토니 세르빌로)",
        "poster": "posters/la_grazia_2025.jpg"
      },
      {
        "id": "the_sun_rises_on_us_all_2025",
        "title": "The Sun Rises on Us All",
        "meta": "차이상쥔 감독 · 2025",
        "awards": "여우주연상(신즈레이)",
        "poster": "posters/the_sun_rises_on_us_all_2025.jpg"
      },
      {
        "id": "at_work_2025",
        "title": "At Work",
        "meta": "발레리 동젤리 감독 · 2025",
        "awards": "각본상",
        "poster": "posters/at_work_2025.jpg"
      }
    ]
  },
  {
    "id": "cannes-25",
    "title": "25 칸 영화제",
    "subtitle": "제78회 칸 국제영화제 · 2025.05",
    "shortTitle": "78회 칸 영화제",
    "date": "2025.05",
    "year": 2025,
    "trophy": "cannes",
    "movies": [
      {
        "id": "it_was_just_an_accident_2025",
        "title": "It Was Just an Accident",
        "meta": "자파르 파나히 감독 · 2025",
        "awards": "황금종려상",
        "poster": "posters/it_was_just_an_accident_2025.jpg"
      },
      {
        "id": "sentimental_value",
        "title": "센티멘탈 밸류",
        "meta": "요아킴 트리에 감독 · 2025",
        "awards": "그랑프리",
        "poster": "posters/sentimental_value.jpg"
      },
      {
        "id": "sirat_2025",
        "title": "시라트",
        "meta": "올리베르 라셰 감독 · 2025",
        "awards": "심사위원상 (공동)",
        "poster": "posters/sirat_2025.jpg"
      },
      {
        "id": "sound_of_falling_2025",
        "title": "사운드 오브 폴링",
        "meta": "마샤 실린스키 감독 · 2025",
        "awards": "심사위원상 (공동)",
        "poster": "posters/sound_of_falling_2025.jpg"
      },
      {
        "id": "the_secret_agent_2025",
        "title": "The Secret Agent",
        "meta": "클레베르 멘돈사 필류 감독 · 2025",
        "awards": "감독상 · 남우주연상(바그네르 모라)",
        "poster": "posters/the_secret_agent_2025.jpg"
      },
      {
        "id": "the_little_sister_2025",
        "title": "The Little Sister",
        "meta": "하프시아 헤르지 감독 · 2025",
        "awards": "여우주연상(나디아 멜리티)",
        "poster": "posters/the_little_sister_2025.jpg"
      },
      {
        "id": "young_mothers_2025",
        "title": "엄마의 시간",
        "meta": "다르덴 형제 감독 · 2025",
        "awards": "각본상",
        "poster": "posters/young_mothers_2025.jpg"
      }
    ]
  },
  {
    "id": "baeksang-25",
    "title": "25 백상예술대상",
    "subtitle": "제61회 백상예술대상 영화부문 · 2025.05",
    "shortTitle": "61회 백상예술대상",
    "date": "2025.05",
    "year": 2025,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "harbin",
        "title": "하얼빈",
        "meta": "우민호 감독 · 2024",
        "awards": "영화 대상(홍경표) · 작품상",
        "poster": "posters/harbin.jpg"
      },
      {
        "id": "revolver_2024",
        "title": "리볼버",
        "meta": "오승욱 감독 · 2024",
        "awards": "감독상 · 여자최우수연기상(전도연)",
        "poster": "posters/revolver_2024.jpg"
      },
      {
        "id": "pilot_2024",
        "title": "파일럿",
        "meta": "김한결 감독 · 2024",
        "awards": "남자최우수연기상(조정석)",
        "poster": "posters/pilot_2024.jpg"
      },
      {
        "id": "house_of_the_seasons_2024",
        "title": "장손",
        "meta": "오정민 감독 · 2024",
        "awards": "신인감독상",
        "poster": "posters/house_of_the_seasons_2024.jpg"
      },
      {
        "id": "uprising_2024",
        "title": "전, 란",
        "meta": "김상만 감독 · 2024",
        "awards": "각본상 · 남자신인연기상(정성일) · 예술상(음악)",
        "poster": "posters/uprising_2024.jpg"
      },
      {
        "id": "hear_me_our_summer_2024",
        "title": "청설",
        "meta": "조선호 감독 · 2024",
        "awards": "여자신인연기상(노윤서)",
        "poster": "posters/hear_me_our_summer_2024.jpg"
      },
      {
        "id": "a_normal_family_2024",
        "title": "보통의 가족",
        "meta": "허진호 감독 · 2024",
        "awards": "여자조연상(수현)",
        "poster": "posters/a_normal_family_2024.jpg"
      },
      {
        "id": "land_of_happiness_2024",
        "title": "행복의 나라",
        "meta": "추창민 감독 · 2024",
        "awards": "남자조연상(유재명)",
        "poster": "posters/land_of_happiness_2024.jpg"
      }
    ]
  },
  {
    "id": "oscar-25",
    "title": "25 아카데미 시상식",
    "subtitle": "제97회 오스카 · 2025.03",
    "shortTitle": "97회 아카데미 시상식",
    "date": "2025.03",
    "year": 2025,
    "trophy": "oscar",
    "movies": [
      {
        "id": "anora_2024",
        "title": "아노라",
        "meta": "션 베이커 감독 · 2024",
        "awards": "작품상 · 감독상 · 여우주연상(마이키 매디슨) · 각본상",
        "poster": "posters/anora_2024.jpg"
      },
      {
        "id": "the_brutalist_2024",
        "title": "브루탈리스트",
        "meta": "브레이디 코베이 감독 · 2024",
        "awards": "남우주연상(에이드리언 브로디)",
        "poster": "posters/the_brutalist_2024.jpg"
      },
      {
        "id": "a_real_pain_2024",
        "title": "리얼 페인",
        "meta": "제시 아이젠버그 감독 · 2024",
        "awards": "남우조연상(키런 컬킨)",
        "poster": "posters/a_real_pain_2024.jpg"
      },
      {
        "id": "emilia_perez_2024",
        "title": "에밀리아 페레스",
        "meta": "자크 오디아르 감독 · 2024",
        "awards": "여우조연상(조이 살다나)",
        "poster": "posters/emilia_perez_2024.jpg"
      },
      {
        "id": "conclave_2024",
        "title": "콘클라베",
        "meta": "에드바르트 베르거 감독 · 2024",
        "awards": "각본상",
        "poster": "posters/conclave_2024.jpg"
      },
      {
        "id": "flow_2024",
        "title": "플로우",
        "meta": "긴츠 질발로디스 감독 · 2024",
        "awards": "장편애니메이션상",
        "poster": "posters/flow_2024.jpg"
      },
      {
        "id": "i_m_still_here_2024",
        "title": "아임 스틸 히어",
        "meta": "월터 살레스 감독 · 2024",
        "awards": "국제장편영화상 (브라질)",
        "poster": "posters/i_m_still_here_2024.jpg"
      }
    ]
  },
  {
    "id": "bafta-25",
    "title": "25 BAFTA 시상식",
    "subtitle": "제78회 영국 아카데미 시상식(BAFTA) · 2025.02",
    "shortTitle": "78회 BAFTA",
    "date": "2025.02",
    "year": 2025,
    "trophy": "bafta",
    "movies": [
      {
        "id": "conclave_2024",
        "title": "콘클라베",
        "meta": "에드바르트 베르거 감독 · 2024",
        "awards": "작품상 · 각본상",
        "poster": "posters/conclave_2024.jpg"
      },
      {
        "id": "the_brutalist_2024",
        "title": "브루탈리스트",
        "meta": "브레이디 코베이 감독 · 2024",
        "awards": "감독상 · 남우주연상(에이드리언 브로디)",
        "poster": "posters/the_brutalist_2024.jpg"
      },
      {
        "id": "anora_2024",
        "title": "아노라",
        "meta": "션 베이커 감독 · 2024",
        "awards": "여우주연상(마이키 매디슨)",
        "poster": "posters/anora_2024.jpg"
      },
      {
        "id": "a_real_pain_2024",
        "title": "리얼 페인",
        "meta": "제시 아이젠버그 감독 · 2024",
        "awards": "남우조연상(키런 컬킨) · 각본상",
        "poster": "posters/a_real_pain_2024.jpg"
      },
      {
        "id": "emilia_perez_2024",
        "title": "에밀리아 페레스",
        "meta": "자크 오디아르 감독 · 2024",
        "awards": "여우조연상(조이 살다나)",
        "poster": "posters/emilia_perez_2024.jpg"
      },
      {
        "id": "wallace_gromit_vengeance_most_fowl_2024",
        "title": "월레스와 그로밋: 복수의 날개",
        "meta": "닉 파크 · Merlin Crossingham 감독 · 2024",
        "awards": "장편애니메이션상",
        "poster": "posters/wallace_gromit_vengeance_most_fowl_2024.jpg"
      }
    ]
  },
  {
    "id": "berlin-25",
    "title": "25 베를린 국제영화제",
    "subtitle": "제75회 베를리날레 · 2025.02",
    "shortTitle": "75회 베를린 국제영화제",
    "date": "2025.02",
    "year": 2025,
    "trophy": "berlin",
    "movies": [
      {
        "id": "dreams_sex_love_2025",
        "title": "Dreams (Sex Love)",
        "meta": "다그 요한 하우게루드 감독 · 2025",
        "awards": "황금곰상",
        "poster": "posters/dreams_sex_love_2025.jpg"
      },
      {
        "id": "the_blue_trail_2025",
        "title": "The Blue Trail",
        "meta": "가브리엘 마스카루 감독 · 2025",
        "awards": "심사위원대상",
        "poster": "posters/the_blue_trail_2025.jpg"
      },
      {
        "id": "living_the_land_2025",
        "title": "Living the Land",
        "meta": "훠멍 감독 · 2025",
        "awards": "은곰상 감독상",
        "poster": "posters/living_the_land_2025.jpg"
      },
      {
        "id": "if_i_had_legs_i_d_kick_you_2025",
        "title": "다리가 있다면 너를 걷어찰거야",
        "meta": "메리 브론스타인 감독 · 2025",
        "awards": "은곰상 주연상(로즈 번)",
        "poster": "posters/if_i_had_legs_i_d_kick_you_2025.jpg"
      },
      {
        "id": "blue_moon_2025",
        "title": "Blue Moon",
        "meta": "리처드 링클레이터 감독 · 2025",
        "awards": "은곰상 조연상(앤드루 스콧)",
        "poster": "posters/blue_moon_2025.jpg"
      },
      {
        "id": "the_message_2025",
        "title": "The Message",
        "meta": "이반 푼드 감독 · 2025",
        "awards": "심사위원상",
        "poster": "posters/the_message_2025.jpg"
      },
      {
        "id": "kontinental_2025",
        "title": "Kontinental '25",
        "meta": "라두 주데 감독 · 2025",
        "awards": "각본상",
        "poster": "posters/kontinental_2025.jpg"
      }
    ]
  },
  {
    "id": "globes-25",
    "title": "25 골든글로브 시상식",
    "subtitle": "제82회 골든글로브 · 2025.01",
    "shortTitle": "82회 골든글로브",
    "date": "2025.01",
    "year": 2025,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_brutalist_2024",
        "title": "브루탈리스트",
        "meta": "브레이디 코베이 감독 · 2024",
        "awards": "드라마 작품상 · 감독상 · 드라마 남우주연상(에이드리언 브로디)",
        "poster": "posters/the_brutalist_2024.jpg"
      },
      {
        "id": "emilia_perez_2024",
        "title": "에밀리아 페레스",
        "meta": "자크 오디아르 감독 · 2024",
        "awards": "뮤지컬·코미디 작품상 · 여우조연상(조이 살다나) · 비영어권 작품상",
        "poster": "posters/emilia_perez_2024.jpg"
      },
      {
        "id": "i_m_still_here_2024",
        "title": "아임 스틸 히어",
        "meta": "월터 살레스 감독 · 2024",
        "awards": "드라마 여우주연상(페르난다 토히스)",
        "poster": "posters/i_m_still_here_2024.jpg"
      },
      {
        "id": "a_different_man_2024",
        "title": "어 디프런트 맨",
        "meta": "애런 시킨 감독 · 2024",
        "awards": "뮤지컬·코미디 남우주연상(세바스찬 스탠)",
        "poster": "posters/a_different_man_2024.jpg"
      },
      {
        "id": "the_substance_2024",
        "title": "서브스턴스",
        "meta": "코랄리 파르자 감독 · 2024",
        "awards": "뮤지컬·코미디 여우주연상(데미 무어)",
        "poster": "posters/the_substance_2024.jpg"
      },
      {
        "id": "a_real_pain_2024",
        "title": "리얼 페인",
        "meta": "제시 아이젠버그 감독 · 2024",
        "awards": "남우조연상(키런 컬킨)",
        "poster": "posters/a_real_pain_2024.jpg"
      },
      {
        "id": "conclave_2024",
        "title": "콘클라베",
        "meta": "에드바르트 베르거 감독 · 2024",
        "awards": "각본상",
        "poster": "posters/conclave_2024.jpg"
      },
      {
        "id": "flow_2024",
        "title": "플로우",
        "meta": "긴츠 질발로디스 감독 · 2024",
        "awards": "장편애니메이션상",
        "poster": "posters/flow_2024.jpg"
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
      },
      {
        "id": "i_the_executioner_2024",
        "title": "베테랑 2",
        "meta": "류승완 감독 · 2024",
        "awards": "남우조연상(정해인)",
        "poster": "posters/i_the_executioner_2024.jpg"
      },
      {
        "id": "my_name_is_loh_kiwan_2024",
        "title": "로기완",
        "meta": "Kim Hee Jin 감독 · 2024",
        "awards": "여우조연상(이상희)",
        "poster": "posters/my_name_is_loh_kiwan_2024.jpg"
      },
      {
        "id": "q130598169",
        "title": "너와 나",
        "meta": "조현철 감독 · 2023",
        "awards": "각본상 · 신인감독상",
        "poster": "posters/q130598169.jpg"
      },
      {
        "id": "love_in_the_big_city_2024",
        "title": "대도시의 사랑법",
        "meta": "이언희 감독 · 2024",
        "awards": "신인남우상(노상현)",
        "poster": "posters/love_in_the_big_city_2024.jpg"
      },
      {
        "id": "q130598181",
        "title": "드라이브 (2024)",
        "meta": "박동희 감독 · 2024",
        "awards": "신인여우상(박주현)",
        "poster": "posters/q130598181.jpg"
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
    "id": "biff-24",
    "title": "24 부산국제영화제",
    "subtitle": "제29회 부산국제영화제 · 2024.10",
    "shortTitle": "29회 부산국제영화제",
    "date": "2024.10",
    "year": 2024,
    "trophy": "biff",
    "movies": [
      {
        "id": "the_land_of_morning_calm_2024",
        "title": "The Land of Morning Calm",
        "meta": "Park Yi-woong 감독 · 2024",
        "awards": "뉴 커런츠상",
        "poster": "posters/the_land_of_morning_calm_2024.jpg"
      },
      {
        "id": "ma_cry_of_silence_2024",
        "title": "MA - Cry of Silence",
        "meta": "The Maw Naing 감독 · 2024",
        "awards": "뉴 커런츠상",
        "poster": "posters/ma_cry_of_silence_2024.jpg"
      },
      {
        "id": "village_rockstars_2_2024",
        "title": "Village Rockstars 2",
        "meta": "Rima Das 감독 · 2024",
        "awards": "김지석상",
        "poster": "posters/village_rockstars_2_2024.jpg"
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
        "awards": "감독상 · 여자최우수연기상(김고은) · 신인남우상(이도현)",
        "poster": "posters/exhuma_2024.jpg"
      },
      {
        "id": "q10296691",
        "title": "괴인",
        "meta": "이정홍 감독 · 2022",
        "awards": "신인감독상",
        "poster": "posters/q10296691.jpg"
      },
      {
        "id": "hopeless_2023",
        "title": "화란",
        "meta": "김창훈 감독 · 2023",
        "awards": "신인여우상(김형서)",
        "poster": "posters/hopeless_2023.jpg"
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
        "awards": "작품상 · 감독상 · 남우주연상(킬리언 머피) · 남우조연상(로버트 다우니 주니어)",
        "poster": "posters/oppenheimer_2023.jpg"
      },
      {
        "id": "poor_things_2023",
        "title": "가여운 것들",
        "meta": "요르고스 란티모스 감독 · 2023",
        "awards": "여우주연상(엠마 스톤)",
        "poster": "posters/poor_things_2023.jpg"
      },
      {
        "id": "anatomy_of_a_fall_2023",
        "title": "추락의 해부",
        "meta": "쥐스틴 트리에 감독 · 2023",
        "awards": "각본상",
        "poster": "posters/anatomy_of_a_fall_2023.jpg"
      },
      {
        "id": "american_fiction_2023",
        "title": "아메리칸 픽션",
        "meta": "코드 제퍼슨 감독 · 2023",
        "awards": "각본상",
        "poster": "posters/american_fiction_2023.jpg"
      },
      {
        "id": "the_holdovers_2023",
        "title": "더 홀드오버스",
        "meta": "알렉산더 페인 감독 · 2023",
        "awards": "여우조연상(데이바인 조이 랜돌프)",
        "poster": "posters/the_holdovers_2023.jpg"
      },
      {
        "id": "the_boy_and_the_heron_2023",
        "title": "그대들은 어떻게 살 것인가",
        "meta": "미야자키 하야오 감독 · 2023",
        "awards": "장편애니메이션상",
        "poster": "posters/the_boy_and_the_heron_2023.jpg"
      }
    ]
  },
  {
    "id": "bafta-24",
    "title": "24 BAFTA 시상식",
    "subtitle": "제77회 영국 아카데미 시상식(BAFTA) · 2024.02",
    "shortTitle": "77회 BAFTA",
    "date": "2024.02",
    "year": 2024,
    "trophy": "bafta",
    "movies": [
      {
        "id": "oppenheimer_2023",
        "title": "오펜하이머",
        "meta": "크리스토퍼 놀런 감독 · 2023",
        "awards": "작품상 · 감독상 · 남우주연상(킬리언 머피) · 남우조연상(로버트 다우니 주니어)",
        "poster": "posters/oppenheimer_2023.jpg"
      },
      {
        "id": "poor_things_2023",
        "title": "가여운 것들",
        "meta": "요르고스 란티모스 감독 · 2023",
        "awards": "여우주연상(엠마 스톤)",
        "poster": "posters/poor_things_2023.jpg"
      },
      {
        "id": "the_holdovers_2023",
        "title": "더 홀드오버스",
        "meta": "알렉산더 페인 감독 · 2023",
        "awards": "여우조연상(데이바인 조이 랜돌프)",
        "poster": "posters/the_holdovers_2023.jpg"
      },
      {
        "id": "anatomy_of_a_fall_2023",
        "title": "추락의 해부",
        "meta": "쥐스틴 트리에 감독 · 2023",
        "awards": "각본상",
        "poster": "posters/anatomy_of_a_fall_2023.jpg"
      },
      {
        "id": "american_fiction_2023",
        "title": "아메리칸 픽션",
        "meta": "코드 제퍼슨 감독 · 2023",
        "awards": "각본상",
        "poster": "posters/american_fiction_2023.jpg"
      },
      {
        "id": "the_boy_and_the_heron_2023",
        "title": "그대들은 어떻게 살 것인가",
        "meta": "미야자키 하야오 감독 · 2023",
        "awards": "장편애니메이션상",
        "poster": "posters/the_boy_and_the_heron_2023.jpg"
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
        "awards": "드라마 작품상 · 감독상 · 남우조연상(로버트 다우니 주니어) · 드라마 남우주연상(킬리언 머피)",
        "poster": "posters/oppenheimer_2023.jpg"
      },
      {
        "id": "poor_things_2023",
        "title": "가여운 것들",
        "meta": "요르고스 란티모스 감독 · 2023",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 여우주연상(엠마 스톤)",
        "poster": "posters/poor_things_2023.jpg"
      },
      {
        "id": "anatomy_of_a_fall_2023",
        "title": "추락의 해부",
        "meta": "쥐스틴 트리에 감독 · 2023",
        "awards": "각본상",
        "poster": "posters/anatomy_of_a_fall_2023.jpg"
      },
      {
        "id": "the_holdovers_2023",
        "title": "더 홀드오버스",
        "meta": "알렉산더 페인 감독 · 2023",
        "awards": "여우조연상(데이바인 조이 랜돌프) · 뮤지컬·코미디 남우주연상(폴 지어마티)",
        "poster": "posters/the_holdovers_2023.jpg"
      },
      {
        "id": "killers_of_the_flower_moon_2023",
        "title": "플라워 킬링 문",
        "meta": "마틴 스코세이지 감독 · 2023",
        "awards": "드라마 여우주연상(릴리 글래드스턴)",
        "poster": "posters/killers_of_the_flower_moon_2023.jpg"
      },
      {
        "id": "the_boy_and_the_heron_2023",
        "title": "그대들은 어떻게 살 것인가",
        "meta": "미야자키 하야오 감독 · 2023",
        "awards": "장편애니메이션상",
        "poster": "posters/the_boy_and_the_heron_2023.jpg"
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
    "id": "daejong-23",
    "title": "23 대종상영화제",
    "subtitle": "제59회 대종상영화제 · 2023.11",
    "shortTitle": "59회 대종상영화제",
    "date": "2023.11",
    "year": 2023,
    "trophy": "daejong",
    "movies": [
      {
        "id": "concrete_utopia_2023",
        "title": "콘크리트 유토피아",
        "meta": "엄태화 감독 · 2023",
        "awards": "작품상 · 남우주연상(이병헌) · 여우조연상(김선영)",
        "poster": "posters/concrete_utopia_2023.jpg"
      },
      {
        "id": "smugglers_2023",
        "title": "밀수",
        "meta": "류승완 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/smugglers_2023.jpg"
      },
      {
        "id": "q130598081_2023",
        "title": "비닐하우스",
        "meta": "이솔희 감독 · 2023",
        "awards": "여우주연상(김서형)",
        "poster": "posters/q130598081_2023.jpg"
      },
      {
        "id": "cobweb_2023",
        "title": "거미집",
        "meta": "김지운 감독 · 2023",
        "awards": "남우조연상(오정세)",
        "poster": "posters/cobweb_2023.jpg"
      },
      {
        "id": "the_night_owl_2022",
        "title": "올빼미",
        "meta": "안태진 감독 · 2022",
        "awards": "신인감독상 · 각본상",
        "poster": "posters/the_night_owl_2022.jpg"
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
    "id": "biff-23",
    "title": "23 부산국제영화제",
    "subtitle": "제28회 부산국제영화제 · 2023.10",
    "shortTitle": "28회 부산국제영화제",
    "date": "2023.10",
    "year": 2023,
    "trophy": "biff",
    "movies": [
      {
        "id": "boli_the_wrestler_2023",
        "title": "Boli – The Wrestler",
        "meta": "Iqbal Chowdhury 감독 · 2023",
        "awards": "뉴 커런츠상",
        "poster": "posters/boli_the_wrestler_2023.jpg"
      },
      {
        "id": "september_1923_2023",
        "title": "September 1923",
        "meta": "모리 다쓰야 감독 · 2023",
        "awards": "뉴 커런츠상",
        "poster": "posters/september_1923_2023.jpg"
      },
      {
        "id": "paradise_2023",
        "title": "Paradise",
        "meta": "Prasanna Vithanage 감독 · 2023",
        "awards": "김지석상",
        "poster": "posters/paradise_2023.jpg"
      },
      {
        "id": "bride_abduction_2023",
        "title": "Bride Abduction",
        "meta": "Mirlan Abdikhalikov 감독 · 2023",
        "awards": "김지석상",
        "poster": "posters/bride_abduction_2023.jpg"
      },
      {
        "id": "that_summer_lie_2023",
        "title": "That Summer Lie",
        "meta": "Son Hyeon-rok 감독 · 2023",
        "awards": "FIPRESCI상",
        "poster": "posters/that_summer_lie_2023.jpg"
      },
      {
        "id": "solid_by_the_sea_2023",
        "title": "Solid by the Sea",
        "meta": "Patiparn Buntharik 감독 · 2023",
        "awards": "NETPAC상",
        "poster": "posters/solid_by_the_sea_2023.jpg"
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
        "awards": "작품상 · 남자최우수연기상(류준열) · 신인감독상",
        "poster": "posters/the_night_owl_2022.jpg"
      },
      {
        "id": "next_sohee_2023",
        "title": "다음 소희",
        "meta": "정주리 감독 · 2023",
        "awards": "각본상 · 신인여우상(김시은)",
        "poster": "posters/next_sohee_2023.jpg"
      },
      {
        "id": "christmas_carol_2022",
        "title": "크리스마스 캐럴",
        "meta": "김성수 감독 · 2022",
        "awards": "신인남우상(박진영)",
        "poster": "posters/christmas_carol_2022.jpg"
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
        "awards": "작품상 · 감독상 · 여우주연상(양자경) · 각본상 · 남우조연상(조너선 케 콴) · 여우조연상(제이미 리 커티스)",
        "poster": "posters/everything_everywhere_all_at_once_2022.jpg"
      },
      {
        "id": "the_whale_2022",
        "title": "더 웨일",
        "meta": "대런 아로노프스키 감독 · 2022",
        "awards": "남우주연상(브렌던 프레이저)",
        "poster": "posters/the_whale_2022.jpg"
      },
      {
        "id": "women_talking_2022",
        "title": "위민 토킹",
        "meta": "세라 폴리 감독 · 2022",
        "awards": "각본상",
        "poster": "posters/women_talking_2022.jpg"
      },
      {
        "id": "guillermo_del_toro_s_pinocchio_2022",
        "title": "피노키오",
        "meta": "기예르모 델 토로 · 마크 거스태프슨 감독 · 2022",
        "awards": "장편애니메이션상",
        "poster": "posters/guillermo_del_toro_s_pinocchio_2022.jpg"
      }
    ]
  },
  {
    "id": "bafta-23",
    "title": "23 BAFTA 시상식",
    "subtitle": "제76회 영국 아카데미 시상식(BAFTA) · 2023.02",
    "shortTitle": "76회 BAFTA",
    "date": "2023.02",
    "year": 2023,
    "trophy": "bafta",
    "movies": [
      {
        "id": "all_quiet_on_the_western_front_2022",
        "title": "서부 전선 이상 없다",
        "meta": "에드바르트 베르거 감독 · 2022",
        "awards": "작품상 · 감독상 · 각본상",
        "poster": "posters/all_quiet_on_the_western_front_2022.jpg"
      },
      {
        "id": "elvis_2022",
        "title": "엘비스",
        "meta": "배즈 루어먼 감독 · 2022",
        "awards": "남우주연상(오스틴 버틀러)",
        "poster": "posters/elvis_2022.jpg"
      },
      {
        "id": "tar_2022",
        "title": "타르",
        "meta": "토드 필드 감독 · 2022",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/tar_2022.jpg"
      },
      {
        "id": "the_banshees_of_inisherin_2022",
        "title": "더 밴쉬즈 오브 이니셔린",
        "meta": "마틴 맥도나 감독 · 2022",
        "awards": "남우조연상(배리 키오건) · 여우조연상(케리 콘던) · 각본상",
        "poster": "posters/the_banshees_of_inisherin_2022.jpg"
      },
      {
        "id": "guillermo_del_toro_s_pinocchio_2022",
        "title": "피노키오",
        "meta": "기예르모 델 토로 · 마크 거스태프슨 감독 · 2022",
        "awards": "장편애니메이션상",
        "poster": "posters/guillermo_del_toro_s_pinocchio_2022.jpg"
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
        "awards": "뮤지컬·코미디 작품상 · 각본상 · 뮤지컬·코미디 남우주연상(콜린 패럴)",
        "poster": "posters/the_banshees_of_inisherin_2022.jpg"
      },
      {
        "id": "everything_everywhere_all_at_once_2022",
        "title": "에브리씽 에브리웨어 올 앤 원스",
        "meta": "대니얼 콴, 대니얼 샤이너트 감독 · 2022",
        "awards": "남우조연상(조너선 케 콴) · 뮤지컬·코미디 여우주연상(양자경)",
        "poster": "posters/everything_everywhere_all_at_once_2022.jpg"
      },
      {
        "id": "black_panther_wakanda_forever_2022",
        "title": "블랙 팬서: 와칸다 포에버",
        "meta": "라이언 쿠글러 감독 · 2022",
        "awards": "여우조연상(앤절라 바셋)",
        "poster": "posters/black_panther_wakanda_forever_2022.jpg"
      },
      {
        "id": "elvis_2022",
        "title": "엘비스",
        "meta": "배즈 루어먼 감독 · 2022",
        "awards": "드라마 남우주연상(오스틴 버틀러)",
        "poster": "posters/elvis_2022.jpg"
      },
      {
        "id": "tar_2022",
        "title": "타르",
        "meta": "토드 필드 감독 · 2022",
        "awards": "드라마 여우주연상(케이트 블란쳇)",
        "poster": "posters/tar_2022.jpg"
      },
      {
        "id": "guillermo_del_toro_s_pinocchio_2022",
        "title": "피노키오",
        "meta": "기예르모 델 토로 · 마크 거스태프슨 감독 · 2022",
        "awards": "장편애니메이션상",
        "poster": "posters/guillermo_del_toro_s_pinocchio_2022.jpg"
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
        "awards": "최우수작품상 · 감독상 · 남우주연상(박해일) · 여우주연상(탕웨이) · 각본상",
        "poster": "posters/decision_to_leave_2022.jpg"
      },
      {
        "id": "hansan_rising_dragon_2022",
        "title": "한산: 용의 출현",
        "meta": "김한민 감독 · 2022",
        "awards": "남우조연상(변요한)",
        "poster": "posters/hansan_rising_dragon_2022.jpg"
      },
      {
        "id": "perhaps_love_2021",
        "title": "장르만 로맨스",
        "meta": "조은지 감독 · 2021",
        "awards": "여우조연상(오나라)",
        "poster": "posters/perhaps_love_2021.jpg"
      },
      {
        "id": "hunt_2022",
        "title": "헌트",
        "meta": "이정재 감독 · 2022",
        "awards": "신인감독상",
        "poster": "posters/hunt_2022.jpg"
      },
      {
        "id": "in_our_prime_2022",
        "title": "이상한 나라의 수학자",
        "meta": "박동훈 감독 · 2022",
        "awards": "신인남우상(김동휘)",
        "poster": "posters/in_our_prime_2022.jpg"
      },
      {
        "id": "the_girl_on_a_bulldozer_2022",
        "title": "불도저에 탄 소녀",
        "meta": "박이웅 감독 · 2022",
        "awards": "신인여우상(김혜윤)",
        "poster": "posters/the_girl_on_a_bulldozer_2022.jpg"
      }
    ]
  },
  {
    "id": "daejong-22",
    "title": "22 대종상영화제",
    "subtitle": "제58회 대종상영화제 · 2022.11",
    "shortTitle": "58회 대종상영화제",
    "date": "2022.11",
    "year": 2022,
    "trophy": "daejong",
    "movies": [
      {
        "id": "decision_to_leave_2022",
        "title": "헤어질 결심",
        "meta": "박찬욱 감독 · 2022",
        "awards": "작품상 · 남우주연상(박해일) · 각본상",
        "poster": "posters/decision_to_leave_2022.jpg"
      },
      {
        "id": "kingmaker_2022",
        "title": "킹메이커",
        "meta": "변성현 감독 · 2022",
        "awards": "감독상",
        "poster": "posters/kingmaker_2022.jpg"
      },
      {
        "id": "life_is_beautiful_2022",
        "title": "인생은 아름다워",
        "meta": "최국희 감독 · 2022",
        "awards": "여우주연상(염정아)",
        "poster": "posters/life_is_beautiful_2022.jpg"
      },
      {
        "id": "hansan_rising_dragon_2022",
        "title": "한산: 용의 출현",
        "meta": "김한민 감독 · 2022",
        "awards": "남우조연상(변요한)",
        "poster": "posters/hansan_rising_dragon_2022.jpg"
      },
      {
        "id": "confidential_assignment_2_international_2022",
        "title": "공조2: 인터내셔날",
        "meta": "이석훈 감독 · 2022",
        "awards": "여우조연상(윤아)",
        "poster": "posters/confidential_assignment_2_international_2022.jpg"
      },
      {
        "id": "the_girl_on_a_bulldozer_2022",
        "title": "불도저에 탄 소녀",
        "meta": "박이웅 감독 · 2022",
        "awards": "신인감독상",
        "poster": "posters/the_girl_on_a_bulldozer_2022.jpg"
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
      },
      {
        "id": "emergency_declaration_2022",
        "title": "비상선언",
        "meta": "한재림 감독 · 2022",
        "awards": "남우조연상(임시완)",
        "poster": "posters/emergency_declaration_2022.jpg"
      },
      {
        "id": "miracle_letters_to_the_president_2021",
        "title": "기적",
        "meta": "이장훈 감독 · 2021",
        "awards": "여우조연상(이수경)",
        "poster": "posters/miracle_letters_to_the_president_2021.jpg"
      },
      {
        "id": "q130597766",
        "title": "좋은 사람",
        "meta": "정욱 감독 · 2021",
        "awards": "각본상 · 신인남우상(이효제)",
        "poster": "posters/q130597766.jpg"
      },
      {
        "id": "hunt_2022",
        "title": "헌트",
        "meta": "이정재 감독 · 2022",
        "awards": "신인감독상",
        "poster": "posters/hunt_2022.jpg"
      },
      {
        "id": "ten_months_2021",
        "title": "십개월의 미래",
        "meta": "남궁선 감독 · 2021",
        "awards": "신인여우상(최성은)",
        "poster": "posters/ten_months_2021.jpg"
      }
    ]
  },
  {
    "id": "biff-22",
    "title": "22 부산국제영화제",
    "subtitle": "제27회 부산국제영화제 · 2022.10",
    "shortTitle": "27회 부산국제영화제",
    "date": "2022.10",
    "year": 2022,
    "trophy": "biff",
    "movies": [
      {
        "id": "a_wild_roomer_2022",
        "title": "a Wild Roomer",
        "meta": "Lee Jeong-hong 감독 · 2022",
        "awards": "뉴 커런츠상 · NETPAC상",
        "poster": "posters/a_wild_roomer_2022.jpg"
      },
      {
        "id": "shivamma_2022",
        "title": "Shivamma",
        "meta": "Jaishankar Aryar 감독 · 2022",
        "awards": "뉴 커런츠상",
        "poster": "posters/shivamma_2022.jpg"
      },
      {
        "id": "scent_of_wind_2022",
        "title": "Scent of Wind",
        "meta": "Seyed Hadi Mohaghegh 감독 · 2022",
        "awards": "김지석상",
        "poster": "posters/scent_of_wind_2022.jpg"
      },
      {
        "id": "alteration_2022",
        "title": "Alteration",
        "meta": "Yalkin Tuychiev 감독 · 2022",
        "awards": "김지석상",
        "poster": "posters/alteration_2022.jpg"
      },
      {
        "id": "thousand_and_one_nights_2022",
        "title": "천일야화",
        "meta": "Nao Kubota 감독 · 2022",
        "awards": "FIPRESCI상",
        "poster": "posters/thousand_and_one_nights_2022.jpg"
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
        "title": "코다",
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
      },
      {
        "id": "encanto_2021",
        "title": "엔칸토: 마법의 세계",
        "meta": "바이런 하워드 · 재러드 부시 · Charise Castro Smith 감독 · 2021",
        "awards": "장편애니메이션상",
        "poster": "posters/encanto_2021.jpg"
      }
    ]
  },
  {
    "id": "bafta-22",
    "title": "22 BAFTA 시상식",
    "subtitle": "제75회 영국 아카데미 시상식(BAFTA) · 2022.02",
    "shortTitle": "75회 BAFTA",
    "date": "2022.02",
    "year": 2022,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_power_of_the_dog_2021",
        "title": "파워 오브 도그",
        "meta": "제인 캠피언 감독 · 2021",
        "awards": "작품상 · 감독상",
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
        "id": "after_love_2021",
        "title": "사랑 후의 두 여자",
        "meta": "알림 칸 감독 · 2021",
        "awards": "여우주연상(조애나 스캔런)",
        "poster": "posters/after_love_2021.jpg"
      },
      {
        "id": "coda_2021",
        "title": "코다",
        "meta": "샨 헤이더 감독 · 2021",
        "awards": "남우조연상(트로이 코처) · 각본상",
        "poster": "posters/coda_2021.jpg"
      },
      {
        "id": "west_side_story_2021",
        "title": "웨스트 사이드 스토리",
        "meta": "스티븐 스필버그 감독 · 2021",
        "awards": "여우조연상(아리아나 더보즈)",
        "poster": "posters/west_side_story_2021.jpg"
      },
      {
        "id": "licorice_pizza_2021",
        "title": "리커리쉬 피자",
        "meta": "폴 토머스 앤더슨 감독 · 2021",
        "awards": "각본상",
        "poster": "posters/licorice_pizza_2021.jpg"
      },
      {
        "id": "encanto_2021",
        "title": "엔칸토: 마법의 세계",
        "meta": "바이런 하워드 · 재러드 부시 · Charise Castro Smith 감독 · 2021",
        "awards": "장편애니메이션상",
        "poster": "posters/encanto_2021.jpg"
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
        "awards": "드라마 작품상 · 감독상 · 남우조연상(코디 스밋맥피)",
        "poster": "posters/the_power_of_the_dog_2021.jpg"
      },
      {
        "id": "west_side_story_2021",
        "title": "웨스트 사이드 스토리",
        "meta": "스티븐 스필버그 감독 · 2021",
        "awards": "뮤지컬·코미디 작품상 · 여우조연상(아리아나 더보즈) · 뮤지컬·코미디 여우주연상(레이철 제글러)",
        "poster": "posters/west_side_story_2021.jpg"
      },
      {
        "id": "belfast_2021",
        "title": "벨파스트",
        "meta": "케네스 브래너 감독 · 2021",
        "awards": "각본상",
        "poster": "posters/belfast_2021.jpg"
      },
      {
        "id": "king_richard_2021",
        "title": "킹 리차드",
        "meta": "Reinaldo Marcus Green 감독 · 2021",
        "awards": "드라마 남우주연상(윌 스미스)",
        "poster": "posters/king_richard_2021.jpg"
      },
      {
        "id": "being_the_ricardos_2021",
        "title": "리카르도 가족으로 산다는 것",
        "meta": "에런 소킨 감독 · 2021",
        "awards": "드라마 여우주연상(니콜 키드먼)",
        "poster": "posters/being_the_ricardos_2021.jpg"
      },
      {
        "id": "tick_tick_boom_2021",
        "title": "틱, 틱... 붐!",
        "meta": "린마누엘 미란다 감독 · 2021",
        "awards": "뮤지컬·코미디 남우주연상(앤드루 가필드)",
        "poster": "posters/tick_tick_boom_2021.jpg"
      },
      {
        "id": "encanto_2021",
        "title": "엔칸토: 마법의 세계",
        "meta": "바이런 하워드 · 재러드 부시 · Charise Castro Smith 감독 · 2021",
        "awards": "장편애니메이션상",
        "poster": "posters/encanto_2021.jpg"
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
    "id": "biff-21",
    "title": "21 부산국제영화제",
    "subtitle": "제26회 부산국제영화제 · 2021.10",
    "shortTitle": "26회 부산국제영화제",
    "date": "2021.10",
    "year": 2021,
    "trophy": "biff",
    "movies": [
      {
        "id": "the_apartment_with_two_women_2021",
        "title": "The Apartment with Two Women",
        "meta": "김세인 감독 · 2021",
        "awards": "뉴 커런츠상 · NETPAC상",
        "poster": "posters/the_apartment_with_two_women_2021.jpg"
      },
      {
        "id": "farewell_my_hometown_2021",
        "title": "Farewell, My Hometown",
        "meta": "Wang Er Zhou 감독 · 2021",
        "awards": "뉴 커런츠상",
        "poster": "posters/farewell_my_hometown_2021.jpg"
      },
      {
        "id": "the_rapist_2021",
        "title": "레이피스트",
        "meta": "아파르나 센 감독 · 2021",
        "awards": "김지석상",
        "poster": "posters/the_rapist_2021.jpg"
      },
      {
        "id": "gensan_punch_2021",
        "title": "Gensan Punch",
        "meta": "브릴란테 멘도사 감독 · 2021",
        "awards": "김지석상",
        "poster": "posters/gensan_punch_2021.jpg"
      },
      {
        "id": "seire_2021",
        "title": "Seire",
        "meta": "Park Kang 감독 · 2021",
        "awards": "FIPRESCI상",
        "poster": "posters/seire_2021.jpg"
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
        "awards": "남우주연상(앤서니 홉킨스) · 각본상",
        "poster": "posters/the_father_2020.jpg"
      },
      {
        "id": "promising_young_woman_2020",
        "title": "프로미싱 영 우먼",
        "meta": "에머럴드 피넬 감독 · 2020",
        "awards": "각본상",
        "poster": "posters/promising_young_woman_2020.jpg"
      },
      {
        "id": "judas_and_the_black_messiah_2021",
        "title": "쥬다스와 블랙 메시아",
        "meta": "Shaka King 감독 · 2021",
        "awards": "남우조연상(대니얼 칼루야)",
        "poster": "posters/judas_and_the_black_messiah_2021.jpg"
      },
      {
        "id": "minari_2020",
        "title": "미나리",
        "meta": "정이삭 감독 · 2020",
        "awards": "여우조연상(Yuh-jung Youn)",
        "poster": "posters/minari_2020.jpg"
      },
      {
        "id": "soul_2020",
        "title": "소울",
        "meta": "피트 닥터 감독 · 2020",
        "awards": "장편애니메이션상",
        "poster": "posters/soul_2020.jpg"
      }
    ]
  },
  {
    "id": "bafta-21",
    "title": "21 BAFTA 시상식",
    "subtitle": "제74회 영국 아카데미 시상식(BAFTA) · 2021.02",
    "shortTitle": "74회 BAFTA",
    "date": "2021.02",
    "year": 2021,
    "trophy": "bafta",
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
        "awards": "남우주연상(앤서니 홉킨스) · 각본상",
        "poster": "posters/the_father_2020.jpg"
      },
      {
        "id": "judas_and_the_black_messiah_2021",
        "title": "쥬다스와 블랙 메시아",
        "meta": "Shaka King 감독 · 2021",
        "awards": "남우조연상(대니얼 칼루야)",
        "poster": "posters/judas_and_the_black_messiah_2021.jpg"
      },
      {
        "id": "minari_2020",
        "title": "미나리",
        "meta": "정이삭 감독 · 2020",
        "awards": "여우조연상(윤여정)",
        "poster": "posters/minari_2020.jpg"
      },
      {
        "id": "promising_young_woman_2020",
        "title": "프로미싱 영 우먼",
        "meta": "에머럴드 피넬 감독 · 2020",
        "awards": "각본상",
        "poster": "posters/promising_young_woman_2020.jpg"
      },
      {
        "id": "soul_2020",
        "title": "소울",
        "meta": "피트 닥터 감독 · 2020",
        "awards": "장편애니메이션상",
        "poster": "posters/soul_2020.jpg"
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
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 남우주연상(사샤 배런 코언)",
        "poster": "posters/borat_subsequent_moviefilm_2020.jpg"
      },
      {
        "id": "the_trial_of_the_chicago_7_2020",
        "title": "시카고 세븐의 재판",
        "meta": "에런 소킨 감독 · 2020",
        "awards": "각본상",
        "poster": "posters/the_trial_of_the_chicago_7_2020.jpg"
      },
      {
        "id": "judas_and_the_black_messiah_2021",
        "title": "쥬다스와 블랙 메시아",
        "meta": "Shaka King 감독 · 2021",
        "awards": "남우조연상(대니얼 칼루야)",
        "poster": "posters/judas_and_the_black_messiah_2021.jpg"
      },
      {
        "id": "the_mauritanian_2021",
        "title": "모리타니안",
        "meta": "케빈 맥도널드 감독 · 2021",
        "awards": "여우조연상(조디 포스터)",
        "poster": "posters/the_mauritanian_2021.jpg"
      },
      {
        "id": "ma_rainey_s_black_bottom_2020",
        "title": "마 레이니의 검은 엉덩이",
        "meta": "조지 C. 울프 감독 · 2020",
        "awards": "드라마 남우주연상(채드윅 보즈먼)",
        "poster": "posters/ma_rainey_s_black_bottom_2020.jpg"
      },
      {
        "id": "the_united_states_vs_billie_holiday_2021",
        "title": "빌리 홀리데이",
        "meta": "리 대니얼스 감독 · 2021",
        "awards": "드라마 여우주연상(앤드라 데이)",
        "poster": "posters/the_united_states_vs_billie_holiday_2021.jpg"
      },
      {
        "id": "i_care_a_lot_2020",
        "title": "퍼펙트 케어",
        "meta": "블레이크슨 감독 · 2020",
        "awards": "뮤지컬·코미디 여우주연상(로저먼드 파이크)",
        "poster": "posters/i_care_a_lot_2020.jpg"
      },
      {
        "id": "soul_2020",
        "title": "소울",
        "meta": "피트 닥터 감독 · 2020",
        "awards": "장편애니메이션상",
        "poster": "posters/soul_2020.jpg"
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
    "id": "biff-20",
    "title": "20 부산국제영화제",
    "subtitle": "제25회 부산국제영화제 · 2020.10",
    "shortTitle": "25회 부산국제영화제",
    "date": "2020.10",
    "year": 2020,
    "trophy": "biff",
    "movies": [
      {
        "id": "a_balance_2020",
        "title": "A Balance",
        "meta": "Harumoto Yujiro 감독 · 2020",
        "awards": "뉴 커런츠상",
        "poster": "posters/a_balance_2020.jpg"
      },
      {
        "id": "three_2020",
        "title": "3",
        "meta": "Ruslan Pak 감독 · 2020",
        "awards": "뉴 커런츠상",
        "poster": "posters/three_2020.jpg"
      },
      {
        "id": "drowning_in_holy_water_2020",
        "title": "Drowning in Holy Water",
        "meta": "Navid Mahmoudi 감독 · 2020",
        "awards": "김지석상",
        "poster": "posters/drowning_in_holy_water_2020.jpg"
      },
      {
        "id": "the_slaughterhouse_2020",
        "title": "The Slaughterhouse",
        "meta": "Abbas Amini 감독 · 2020",
        "awards": "김지석상",
        "poster": "posters/the_slaughterhouse_2020.jpg"
      },
      {
        "id": "summer_blur_2020",
        "title": "Summer Blur",
        "meta": "Han Shuai 감독 · 2020",
        "awards": "FIPRESCI상",
        "poster": "posters/summer_blur_2020.jpg"
      },
      {
        "id": "fighter_2020",
        "title": "FIGHTER",
        "meta": "Jéro Yun 감독 · 2020",
        "awards": "NETPAC상",
        "poster": "posters/fighter_2020.jpg"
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
    "id": "daejong-20",
    "title": "20 대종상영화제",
    "subtitle": "제56회 대종상영화제 · 2020.06",
    "shortTitle": "56회 대종상영화제",
    "date": "2020.06",
    "year": 2020,
    "trophy": "daejong",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "작품상 · 감독상 · 여우조연상(이정은) · 각본상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "ashfall_2019",
        "title": "백두산",
        "meta": "이해준 · 김병서 감독 · 2019",
        "awards": "남우주연상(이병헌)",
        "poster": "posters/ashfall_2019.jpg"
      },
      {
        "id": "kim_ji_young_born_1982_2019",
        "title": "82년생 김지영",
        "meta": "김도영 감독 · 2019",
        "awards": "여우주연상(정유미)",
        "poster": "posters/kim_ji_young_born_1982_2019.jpg"
      },
      {
        "id": "extreme_job_2019",
        "title": "극한직업",
        "meta": "이병헌 감독 · 2019",
        "awards": "남우조연상(진선규)",
        "poster": "posters/extreme_job_2019.jpg"
      },
      {
        "id": "house_of_hummingbird_2018",
        "title": "벌새",
        "meta": "김보라 감독 · 2018",
        "awards": "신인감독상",
        "poster": "posters/house_of_hummingbird_2018.jpg"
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
    "id": "bafta-20",
    "title": "20 BAFTA 시상식",
    "subtitle": "제73회 영국 아카데미 시상식(BAFTA) · 2020.02",
    "shortTitle": "73회 BAFTA",
    "date": "2020.02",
    "year": 2020,
    "trophy": "bafta",
    "movies": [
      {
        "id": "1917_2019",
        "title": "1917",
        "meta": "샘 멘디스 감독 · 2019",
        "awards": "작품상 · 감독상",
        "poster": "posters/1917_2019.jpg"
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
      },
      {
        "id": "once_upon_a_time_in_hollywood_2019",
        "title": "원스 어폰 어 타임 인 할리우드",
        "meta": "쿠엔틴 타란티노 감독 · 2019",
        "awards": "남우조연상(브래드 피트)",
        "poster": "posters/once_upon_a_time_in_hollywood_2019.jpg"
      },
      {
        "id": "marriage_story_2019",
        "title": "결혼 이야기",
        "meta": "노아 바움백 감독 · 2019",
        "awards": "여우조연상(로라 던)",
        "poster": "posters/marriage_story_2019.jpg"
      },
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "각본상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "jojo_rabbit_2019",
        "title": "조조 레빗",
        "meta": "타이카 와이티티 감독 · 2019",
        "awards": "각본상",
        "poster": "posters/jojo_rabbit_2019.jpg"
      },
      {
        "id": "klaus_2019",
        "title": "클라우스",
        "meta": "Sergio Pablos 감독 · 2019",
        "awards": "장편애니메이션상",
        "poster": "posters/klaus_2019.jpg"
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
      },
      {
        "id": "toy_story_4_2019",
        "title": "토이 스토리 4",
        "meta": "조시 쿨리 감독 · 2019",
        "awards": "장편애니메이션상",
        "poster": "posters/toy_story_4_2019.jpg"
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
        "awards": "뮤지컬·코미디 작품상 · 각본상 · 남우조연상(브래드 피트)",
        "poster": "posters/once_upon_a_time_in_hollywood_2019.jpg"
      },
      {
        "id": "marriage_story_2019",
        "title": "결혼 이야기",
        "meta": "노아 바움백 감독 · 2019",
        "awards": "여우조연상(로라 던)",
        "poster": "posters/marriage_story_2019.jpg"
      },
      {
        "id": "joker_2019",
        "title": "조커",
        "meta": "토드 필립스 감독 · 2019",
        "awards": "드라마 남우주연상(호아킨 피닉스)",
        "poster": "posters/joker_2019.jpg"
      },
      {
        "id": "judy_2019",
        "title": "주디",
        "meta": "루퍼트 굴드 감독 · 2019",
        "awards": "드라마 여우주연상(러네이 젤위거)",
        "poster": "posters/judy_2019.jpg"
      },
      {
        "id": "rocketman_2019",
        "title": "로켓맨",
        "meta": "덱스터 플레처 감독 · 2019",
        "awards": "뮤지컬·코미디 남우주연상(태런 에저턴)",
        "poster": "posters/rocketman_2019.jpg"
      },
      {
        "id": "the_farewell_2019",
        "title": "페어웰",
        "meta": "룰루 왕 감독 · 2019",
        "awards": "뮤지컬·코미디 여우주연상(아콰피나)",
        "poster": "posters/the_farewell_2019.jpg"
      },
      {
        "id": "missing_link_2019",
        "title": "잃어버린 세계를 찾아서",
        "meta": "크리스 버틀러 감독 · 2019",
        "awards": "장편애니메이션상",
        "poster": "posters/missing_link_2019.jpg"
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
        "awards": "최우수작품상 · 감독상 · 여우주연상(조여정) · 여우조연상(이정은)",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "innocent_witness_2019",
        "title": "증인",
        "meta": "이한 감독 · 2019",
        "awards": "남우주연상(정우성)",
        "poster": "posters/innocent_witness_2019.jpg"
      },
      {
        "id": "default_2018",
        "title": "국가부도의 날",
        "meta": "최국희 감독 · 2018",
        "awards": "남우조연상(조우진)",
        "poster": "posters/default_2018.jpg"
      },
      {
        "id": "house_of_hummingbird_2018",
        "title": "벌새",
        "meta": "김보라 감독 · 2018",
        "awards": "각본상",
        "poster": "posters/house_of_hummingbird_2018.jpg"
      },
      {
        "id": "exit_2019",
        "title": "엑시트",
        "meta": "이상근 감독 · 2019",
        "awards": "신인감독상",
        "poster": "posters/exit_2019.jpg"
      },
      {
        "id": "by_quantum_physics_a_nightlife_venture_2019",
        "title": "양자물리학",
        "meta": "이성태 감독 · 2019",
        "awards": "신인남우상(박해수)",
        "poster": "posters/by_quantum_physics_a_nightlife_venture_2019.jpg"
      },
      {
        "id": "another_child_2019",
        "title": "미성년",
        "meta": "김윤석 감독 · 2019",
        "awards": "신인여우상(김혜준)",
        "poster": "posters/another_child_2019.jpg"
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
    "id": "biff-19",
    "title": "19 부산국제영화제",
    "subtitle": "제24회 부산국제영화제 · 2019.10",
    "shortTitle": "24회 부산국제영화제",
    "date": "2019.10",
    "year": 2019,
    "trophy": "biff",
    "movies": [
      {
        "id": "haifa_street_2019",
        "title": "Haifa Street",
        "meta": "Mohanad Hayal 감독 · 2019",
        "awards": "뉴 커런츠상",
        "poster": "posters/haifa_street_2019.jpg"
      },
      {
        "id": "rom_2019",
        "title": "Rom",
        "meta": "Trần Thanh Huy 감독 · 2019",
        "awards": "뉴 커런츠상",
        "poster": "posters/rom_2019.jpg"
      },
      {
        "id": "circus_of_life_2019",
        "title": "Circus of Life",
        "meta": "Sarmad Sultan Khoosat 감독 · 2019",
        "awards": "김지석상",
        "poster": "posters/circus_of_life_2019.jpg"
      },
      {
        "id": "market_2019",
        "title": "마켓",
        "meta": "Pradip Kurbah 감독 · 2019",
        "awards": "김지석상",
        "poster": "posters/market_2019.jpg"
      },
      {
        "id": "running_to_the_sky_2019",
        "title": "달려라 소년",
        "meta": "미를란 압디칼리코프 감독 · 2019",
        "awards": "FIPRESCI상",
        "poster": "posters/running_to_the_sky_2019.jpg"
      },
      {
        "id": "moving_on_2019",
        "title": "Movin' On",
        "meta": "Yoon Dan-bi 감독 · 2019",
        "awards": "NETPAC상",
        "poster": "posters/moving_on_2019.jpg"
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
    "id": "bafta-19",
    "title": "19 BAFTA 시상식",
    "subtitle": "제72회 영국 아카데미 시상식(BAFTA) · 2019.02",
    "shortTitle": "72회 BAFTA",
    "date": "2019.02",
    "year": 2019,
    "trophy": "bafta",
    "movies": [
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "작품상 · 감독상",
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
        "awards": "여우주연상(올리비아 콜먼) · 여우조연상(레이철 바이스) · 각본상",
        "poster": "posters/the_favourite_2018.jpg"
      },
      {
        "id": "green_book_2018",
        "title": "그린 북",
        "meta": "피터 패럴리 감독 · 2018",
        "awards": "남우조연상(마허셜라 알리)",
        "poster": "posters/green_book_2018.jpg"
      },
      {
        "id": "blackkklansman_2018",
        "title": "블랙클랜스맨",
        "meta": "스파이크 리 감독 · 2018",
        "awards": "각본상",
        "poster": "posters/blackkklansman_2018.jpg"
      },
      {
        "id": "spider_man_into_the_spider_verse_2018",
        "title": "스파이더맨: 뉴 유니버스",
        "meta": "피터 램지 · 로드니 로스먼 · Bob Persichetti 감독 · 2018",
        "awards": "장편애니메이션상",
        "poster": "posters/spider_man_into_the_spider_verse_2018.jpg"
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
      },
      {
        "id": "spider_man_into_the_spider_verse_2018",
        "title": "스파이더맨: 뉴 유니버스",
        "meta": "피터 램지 · 로드니 로스먼 · Bob Persichetti 감독 · 2018",
        "awards": "장편애니메이션상",
        "poster": "posters/spider_man_into_the_spider_verse_2018.jpg"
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
      },
      {
        "id": "spider_man_into_the_spider_verse_2018",
        "title": "스파이더맨: 뉴 유니버스",
        "meta": "피터 램지 · 로드니 로스먼 · Bob Persichetti 감독 · 2018",
        "awards": "장편애니메이션상",
        "poster": "posters/spider_man_into_the_spider_verse_2018.jpg"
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
    "id": "daejong-18",
    "title": "18 대종상영화제",
    "subtitle": "제55회 대종상영화제 · 2018.11",
    "shortTitle": "55회 대종상영화제",
    "date": "2018.11",
    "year": 2018,
    "trophy": "daejong",
    "movies": [
      {
        "id": "burning_2018",
        "title": "버닝",
        "meta": "이창동 감독 · 2018",
        "awards": "작품상",
        "poster": "posters/burning_2018.jpg"
      },
      {
        "id": "1987_when_the_day_comes_2017",
        "title": "1987",
        "meta": "장준환 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/1987_when_the_day_comes_2017.jpg"
      },
      {
        "id": "the_spy_gone_north_2018",
        "title": "공작",
        "meta": "윤종빈 감독 · 2018",
        "awards": "남우주연상(황정민)",
        "poster": "posters/the_spy_gone_north_2018.jpg"
      },
      {
        "id": "i_can_speak_2017",
        "title": "아이 캔 스피크",
        "meta": "김현석 감독 · 2017",
        "awards": "여우주연상(나문희)",
        "poster": "posters/i_can_speak_2017.jpg"
      },
      {
        "id": "believer_2018",
        "title": "독전",
        "meta": "이해영 감독 · 2018",
        "awards": "남우조연상(김주혁) · 여우조연상(진서연)",
        "poster": "posters/believer_2018.jpg"
      },
      {
        "id": "microhabitat_2017",
        "title": "소공녀",
        "meta": "전고운 감독 · 2017",
        "awards": "신인감독상 · 각본상",
        "poster": "posters/microhabitat_2017.jpg"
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
    "id": "biff-18",
    "title": "18 부산국제영화제",
    "subtitle": "제23회 부산국제영화제 · 2018.10",
    "shortTitle": "23회 부산국제영화제",
    "date": "2018.10",
    "year": 2018,
    "trophy": "biff",
    "movies": [
      {
        "id": "clean_up_2018",
        "title": "Clean Up",
        "meta": "Kwon Man-ki 감독 · 2018",
        "awards": "뉴 커런츠상",
        "poster": "posters/clean_up_2018.jpg"
      },
      {
        "id": "savage_2018",
        "title": "Savage",
        "meta": "Cui Siwei 감독 · 2018",
        "awards": "뉴 커런츠상",
        "poster": "posters/savage_2018.jpg"
      },
      {
        "id": "the_rib_2018",
        "title": "The Rib",
        "meta": "장웨이 감독 · 2018",
        "awards": "김지석상",
        "poster": "posters/the_rib_2018.jpg"
      },
      {
        "id": "rona_azim_s_mother_2018",
        "title": "Rona, Azim's Mother",
        "meta": "Jamshid Mahmoudi 감독 · 2018",
        "awards": "김지석상",
        "poster": "posters/rona_azim_s_mother_2018.jpg"
      },
      {
        "id": "the_red_phallus_2018",
        "title": "The Red Phallus",
        "meta": "Tashi Gyeltshen 감독 · 2018",
        "awards": "FIPRESCI상",
        "poster": "posters/the_red_phallus_2018.jpg"
      },
      {
        "id": "house_of_hummingbird_2018",
        "title": "벌새",
        "meta": "김보라 감독 · 2018",
        "awards": "NETPAC상",
        "poster": "posters/house_of_hummingbird_2018.jpg"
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
      },
      {
        "id": "coco_2017",
        "title": "코코",
        "meta": "리 언크리치 · 에이드리언 몰리나 감독 · 2017",
        "awards": "장편애니메이션상",
        "poster": "posters/coco_2017.jpg"
      }
    ]
  },
  {
    "id": "bafta-18",
    "title": "18 BAFTA 시상식",
    "subtitle": "제71회 영국 아카데미 시상식(BAFTA) · 2018.02",
    "shortTitle": "71회 BAFTA",
    "date": "2018.02",
    "year": 2018,
    "trophy": "bafta",
    "movies": [
      {
        "id": "three_billboards_outside_ebbing_missouri_2017",
        "title": "쓰리 빌보드",
        "meta": "마틴 맥도나 감독 · 2017",
        "awards": "작품상 · 여우주연상(프랜시스 맥도먼드) · 남우조연상(샘 록웰) · 각본상",
        "poster": "posters/three_billboards_outside_ebbing_missouri_2017.jpg"
      },
      {
        "id": "the_shape_of_water_2017",
        "title": "셰이프 오브 워터: 사랑의 모양",
        "meta": "기예르모 델 토로 감독 · 2017",
        "awards": "감독상",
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
        "id": "i_tonya_2017",
        "title": "아이, 토냐",
        "meta": "크레이그 길레스피 감독 · 2017",
        "awards": "여우조연상(앨리슨 재니)",
        "poster": "posters/i_tonya_2017.jpg"
      },
      {
        "id": "call_me_by_your_name_2017",
        "title": "콜 미 바이 유어 네임",
        "meta": "루카 구아다니노 감독 · 2017",
        "awards": "각본상",
        "poster": "posters/call_me_by_your_name_2017.jpg"
      },
      {
        "id": "coco_2017",
        "title": "코코",
        "meta": "리 언크리치 · 에이드리언 몰리나 감독 · 2017",
        "awards": "장편애니메이션상",
        "poster": "posters/coco_2017.jpg"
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
      },
      {
        "id": "coco_2017",
        "title": "코코",
        "meta": "리 언크리치 · 에이드리언 몰리나 감독 · 2017",
        "awards": "장편애니메이션상",
        "poster": "posters/coco_2017.jpg"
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
      },
      {
        "id": "the_outlaws_2017",
        "title": "범죄도시",
        "meta": "강윤성 감독 · 2017",
        "awards": "남우조연상(진선규)",
        "poster": "posters/the_outlaws_2017.jpg"
      },
      {
        "id": "the_king_2017",
        "title": "더 킹",
        "meta": "한재림 감독 · 2017",
        "awards": "여우조연상(김소진)",
        "poster": "posters/the_king_2017.jpg"
      },
      {
        "id": "the_fortress_2017",
        "title": "남한산성",
        "meta": "황동혁 감독 · 2017",
        "awards": "각본상",
        "poster": "posters/the_fortress_2017.jpg"
      },
      {
        "id": "our_love_story_2016",
        "title": "연애담",
        "meta": "이현주 감독 · 2016",
        "awards": "신인감독상",
        "poster": "posters/our_love_story_2016.jpg"
      },
      {
        "id": "my_annoying_brother_2016",
        "title": "형",
        "meta": "권수경 감독 · 2016",
        "awards": "신인남우상(도경수)",
        "poster": "posters/my_annoying_brother_2016.jpg"
      },
      {
        "id": "anarchist_from_colony_2017",
        "title": "박열",
        "meta": "이준익 감독 · 2017",
        "awards": "신인여우상(최희서)",
        "poster": "posters/anarchist_from_colony_2017.jpg"
      }
    ]
  },
  {
    "id": "daejong-17",
    "title": "17 대종상영화제",
    "subtitle": "제54회 대종상영화제 · 2017.11",
    "shortTitle": "54회 대종상영화제",
    "date": "2017.11",
    "year": 2017,
    "trophy": "daejong",
    "movies": [
      {
        "id": "a_taxi_driver_2017",
        "title": "택시운전사",
        "meta": "장훈 감독 · 2017",
        "awards": "작품상",
        "poster": "posters/a_taxi_driver_2017.jpg"
      },
      {
        "id": "anarchist_from_colony_2017",
        "title": "박열",
        "meta": "이준익 감독 · 2017",
        "awards": "감독상 · 여우주연상(최희서)",
        "poster": "posters/anarchist_from_colony_2017.jpg"
      },
      {
        "id": "the_merciless_2017",
        "title": "불한당: 나쁜 놈들의 세상",
        "meta": "변성현 감독 · 2017",
        "awards": "남우주연상(설경구)",
        "poster": "posters/the_merciless_2017.jpg"
      },
      {
        "id": "the_king_2017",
        "title": "더 킹",
        "meta": "한재림 감독 · 2017",
        "awards": "남우조연상(배성우) · 여우조연상(김소진) · 각본상",
        "poster": "posters/the_king_2017.jpg"
      },
      {
        "id": "vanishing_time_a_boy_who_returned_2016",
        "title": "가려진 시간",
        "meta": "엄태화 감독 · 2016",
        "awards": "신인감독상",
        "poster": "posters/vanishing_time_a_boy_who_returned_2016.jpg"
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
    "id": "biff-17",
    "title": "17 부산국제영화제",
    "subtitle": "제22회 부산국제영화제 · 2017.10",
    "shortTitle": "22회 부산국제영화제",
    "date": "2017.10",
    "year": 2017,
    "trophy": "biff",
    "movies": [
      {
        "id": "after_my_death_2017",
        "title": "죄 많은 소녀",
        "meta": "김의석 감독 · 2017",
        "awards": "뉴 커런츠상",
        "poster": "posters/after_my_death_2017.jpg"
      },
      {
        "id": "blockage_2016",
        "title": "Blockage",
        "meta": "Mohsen Gharaei 감독 · 2016",
        "awards": "뉴 커런츠상",
        "poster": "posters/blockage_2016.jpg"
      },
      {
        "id": "malila_the_farewell_flower_2017",
        "title": "Malila: The Farewell Flower",
        "meta": "Anucha Boonyawatana 감독 · 2017",
        "awards": "김지석상",
        "poster": "posters/malila_the_farewell_flower_2017.jpg"
      },
      {
        "id": "the_scythian_lamb_2017",
        "title": "The Scythian Lamb",
        "meta": "요시다 다이하치 감독 · 2017",
        "awards": "김지석상",
        "poster": "posters/the_scythian_lamb_2017.jpg"
      },
      {
        "id": "last_child_2017",
        "title": "Last Child",
        "meta": "Shin Dong-seok 감독 · 2017",
        "awards": "FIPRESCI상",
        "poster": "posters/last_child_2017.jpg"
      },
      {
        "id": "february_2017",
        "title": "2월",
        "meta": "Kim Joong-hyun 감독 · 2017",
        "awards": "NETPAC상",
        "poster": "posters/february_2017.jpg"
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
    "id": "bafta-17",
    "title": "17 BAFTA 시상식",
    "subtitle": "제70회 영국 아카데미 시상식(BAFTA) · 2017.02",
    "shortTitle": "70회 BAFTA",
    "date": "2017.02",
    "year": 2017,
    "trophy": "bafta",
    "movies": [
      {
        "id": "la_la_land_2016",
        "title": "라라랜드",
        "meta": "데이미언 셔젤 감독 · 2016",
        "awards": "작품상 · 감독상 · 여우주연상(엠마 스톤)",
        "poster": "posters/la_la_land_2016.jpg"
      },
      {
        "id": "manchester_by_the_sea_2016",
        "title": "맨체스터 바이 더 씨",
        "meta": "케네스 로너건 감독 · 2016",
        "awards": "남우주연상(케이시 애플렉) · 각본상",
        "poster": "posters/manchester_by_the_sea_2016.jpg"
      },
      {
        "id": "lion_2015",
        "title": "라이언",
        "meta": "가스 데이비스 감독 · 2015",
        "awards": "남우조연상(데브 파텔) · 각본상",
        "poster": "posters/lion_2015.jpg"
      },
      {
        "id": "fences_2016",
        "title": "펜스",
        "meta": "덴절 워싱턴 감독 · 2016",
        "awards": "여우조연상(비올라 데이비스)",
        "poster": "posters/fences_2016.jpg"
      },
      {
        "id": "kubo_and_the_two_strings_2016",
        "title": "쿠보 앤 더 투 스트링스",
        "meta": "Travis Knight 감독 · 2016",
        "awards": "장편애니메이션상",
        "poster": "posters/kubo_and_the_two_strings_2016.jpg"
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
      },
      {
        "id": "zootopia_2016",
        "title": "주토피아",
        "meta": "바이런 하워드 · 리치 무어 · 재러드 부시 감독 · 2016",
        "awards": "장편애니메이션상",
        "poster": "posters/zootopia_2016.jpg"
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
        "awards": "뮤지컬·코미디 작품상 · 감독상 · 각본상 · 뮤지컬·코미디 남우주연상(라이언 고슬링) · 뮤지컬·코미디 여우주연상(엠마 스톤)",
        "poster": "posters/la_la_land_2016.jpg"
      },
      {
        "id": "nocturnal_animals_2016",
        "title": "녹터널 애니멀스",
        "meta": "톰 포드 감독 · 2016",
        "awards": "남우조연상(에런 테일러존슨)",
        "poster": "posters/nocturnal_animals_2016.jpg"
      },
      {
        "id": "fences_2016",
        "title": "펜스",
        "meta": "덴절 워싱턴 감독 · 2016",
        "awards": "여우조연상(바이올라 데이비스)",
        "poster": "posters/fences_2016.jpg"
      },
      {
        "id": "manchester_by_the_sea_2016",
        "title": "맨체스터 바이 더 씨",
        "meta": "케네스 로너건 감독 · 2016",
        "awards": "드라마 남우주연상(케이시 애플렉)",
        "poster": "posters/manchester_by_the_sea_2016.jpg"
      },
      {
        "id": "elle_2016",
        "title": "엘르",
        "meta": "파울 페르후번 감독 · 2016",
        "awards": "드라마 여우주연상(이자벨 위페르)",
        "poster": "posters/elle_2016.jpg"
      },
      {
        "id": "zootopia_2016",
        "title": "주토피아",
        "meta": "바이런 하워드 · 리치 무어 · 재러드 부시 감독 · 2016",
        "awards": "장편애니메이션상",
        "poster": "posters/zootopia_2016.jpg"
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
    "id": "daejong-16",
    "title": "16 대종상영화제",
    "subtitle": "제53회 대종상영화제 · 2016.11",
    "shortTitle": "53회 대종상영화제",
    "date": "2016.11",
    "year": 2016,
    "trophy": "daejong",
    "movies": [
      {
        "id": "inside_men_2015",
        "title": "내부자들",
        "meta": "우민호 감독 · 2015",
        "awards": "작품상 · 감독상 · 남우주연상(이병헌) · 각본상",
        "poster": "posters/inside_men_2015.jpg"
      },
      {
        "id": "the_last_princess_2016",
        "title": "덕혜옹주",
        "meta": "허진호 감독 · 2016",
        "awards": "여우주연상(손예진) · 여우조연상(라미란)",
        "poster": "posters/the_last_princess_2016.jpg"
      },
      {
        "id": "the_age_of_shadows_2016",
        "title": "밀정",
        "meta": "김지운 감독 · 2016",
        "awards": "남우조연상(엄태구)",
        "poster": "posters/the_age_of_shadows_2016.jpg"
      },
      {
        "id": "spirits_homecoming_2016",
        "title": "귀향",
        "meta": "조정래 감독 · 2016",
        "awards": "신인감독상",
        "poster": "posters/spirits_homecoming_2016.jpg"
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
    "id": "biff-16",
    "title": "16 부산국제영화제",
    "subtitle": "제21회 부산국제영화제 · 2016.10",
    "shortTitle": "21회 부산국제영화제",
    "date": "2016.10",
    "year": 2016,
    "trophy": "biff",
    "movies": [
      {
        "id": "the_donor_2016",
        "title": "The Donor",
        "meta": "Zang Qiwu 감독 · 2016",
        "awards": "뉴 커런츠상",
        "poster": "posters/the_donor_2016.jpg"
      },
      {
        "id": "knife_in_the_clear_water_2016",
        "title": "Knife in the Clear Water",
        "meta": "Wang Xuebo 감독 · 2016",
        "awards": "뉴 커런츠상",
        "poster": "posters/knife_in_the_clear_water_2016.jpg"
      },
      {
        "id": "white_ant_2016",
        "title": "White Ant",
        "meta": "Chu Hsien-che 감독 · 2016",
        "awards": "FIPRESCI상",
        "poster": "posters/white_ant_2016.jpg"
      },
      {
        "id": "merry_christmas_mr_mo_2017",
        "title": "메리 크리스마스 미스터 모",
        "meta": "임대형 감독 · 2017",
        "awards": "NETPAC상",
        "poster": "posters/merry_christmas_mr_mo_2017.jpg"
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
    "id": "bafta-16",
    "title": "16 BAFTA 시상식",
    "subtitle": "제69회 영국 아카데미 시상식(BAFTA) · 2016.02",
    "shortTitle": "69회 BAFTA",
    "date": "2016.02",
    "year": 2016,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_revenant_2015",
        "title": "더 레버넌트",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2015",
        "awards": "작품상 · 감독상 · 남우주연상(레오나르도 디카프리오)",
        "poster": "posters/the_revenant_2015.jpg"
      },
      {
        "id": "room_2015",
        "title": "룸",
        "meta": "레니 에이브러햄슨 감독 · 2015",
        "awards": "여우주연상(브리 라슨)",
        "poster": "posters/room_2015.jpg"
      },
      {
        "id": "bridge_of_spies_2015",
        "title": "스파이 브릿지",
        "meta": "스티븐 스필버그 감독 · 2015",
        "awards": "남우조연상(마크 라일런스)",
        "poster": "posters/bridge_of_spies_2015.jpg"
      },
      {
        "id": "steve_jobs_2015",
        "title": "스티브 잡스",
        "meta": "대니 보일 감독 · 2015",
        "awards": "여우조연상(케이트 윈슬렛)",
        "poster": "posters/steve_jobs_2015.jpg"
      },
      {
        "id": "spotlight_2015",
        "title": "스포트라이트",
        "meta": "토머스 매카시 감독 · 2015",
        "awards": "각본상",
        "poster": "posters/spotlight_2015.jpg"
      },
      {
        "id": "the_big_short_2015",
        "title": "빅쇼트",
        "meta": "애덤 매케이 감독 · 2015",
        "awards": "각본상",
        "poster": "posters/the_big_short_2015.jpg"
      },
      {
        "id": "inside_out_2015",
        "title": "인사이드 아웃",
        "meta": "피트 닥터 · 로니 델카르멘 감독 · 2015",
        "awards": "장편애니메이션상",
        "poster": "posters/inside_out_2015.jpg"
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
      },
      {
        "id": "inside_out_2015",
        "title": "인사이드 아웃",
        "meta": "피트 닥터 · 로니 델카르멘 감독 · 2015",
        "awards": "장편애니메이션상",
        "poster": "posters/inside_out_2015.jpg"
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
        "awards": "드라마 작품상 · 감독상 · 드라마 남우주연상(레오나르도 디카프리오)",
        "poster": "posters/the_revenant_2015.jpg"
      },
      {
        "id": "the_martian_2015",
        "title": "마션",
        "meta": "리들리 스콧 감독 · 2015",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 남우주연상(맷 데이먼)",
        "poster": "posters/the_martian_2015.jpg"
      },
      {
        "id": "steve_jobs_2015",
        "title": "스티브 잡스",
        "meta": "대니 보일 감독 · 2015",
        "awards": "각본상 · 여우조연상(케이트 윈슬렛)",
        "poster": "posters/steve_jobs_2015.jpg"
      },
      {
        "id": "creed_2015",
        "title": "크리드",
        "meta": "라이언 쿠글러 감독 · 2015",
        "awards": "남우조연상(실베스터 스탤론)",
        "poster": "posters/creed_2015.jpg"
      },
      {
        "id": "room_2015",
        "title": "룸",
        "meta": "레니 에이브러햄슨 감독 · 2015",
        "awards": "드라마 여우주연상(브리 라슨)",
        "poster": "posters/room_2015.jpg"
      },
      {
        "id": "joy_2015",
        "title": "조이",
        "meta": "데이비드 O. 러셀 감독 · 2015",
        "awards": "뮤지컬·코미디 여우주연상(제니퍼 로렌스)",
        "poster": "posters/joy_2015.jpg"
      },
      {
        "id": "inside_out_2015",
        "title": "인사이드 아웃",
        "meta": "피트 닥터 · 로니 델카르멘 감독 · 2015",
        "awards": "장편애니메이션상",
        "poster": "posters/inside_out_2015.jpg"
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
    "id": "daejong-15",
    "title": "15 대종상영화제",
    "subtitle": "제52회 대종상영화제 · 2015.11",
    "shortTitle": "52회 대종상영화제",
    "date": "2015.11",
    "year": 2015,
    "trophy": "daejong",
    "movies": [
      {
        "id": "ode_to_my_father_2014",
        "title": "국제시장",
        "meta": "윤제균 감독 · 2014",
        "awards": "작품상 · 감독상 · 남우주연상(황정민) · 남우조연상(오달수) · 각본상",
        "poster": "posters/ode_to_my_father_2014.jpg"
      },
      {
        "id": "assassination_2015",
        "title": "암살",
        "meta": "최동훈 감독 · 2015",
        "awards": "여우주연상(전지현)",
        "poster": "posters/assassination_2015.jpg"
      },
      {
        "id": "the_throne_2015",
        "title": "사도",
        "meta": "이준익 감독 · 2015",
        "awards": "여우조연상(김해숙)",
        "poster": "posters/the_throne_2015.jpg"
      },
      {
        "id": "the_beauty_inside_2015",
        "title": "뷰티 인사이드",
        "meta": "백종열 감독 · 2015",
        "awards": "신인감독상",
        "poster": "posters/the_beauty_inside_2015.jpg"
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
    "id": "biff-15",
    "title": "15 부산국제영화제",
    "subtitle": "제20회 부산국제영화제 · 2015.10",
    "shortTitle": "20회 부산국제영화제",
    "date": "2015.10",
    "year": 2015,
    "trophy": "biff",
    "movies": [
      {
        "id": "immortal_2015",
        "title": "Immortal",
        "meta": "Seyed Hadi Mohaghegh 감독 · 2015",
        "awards": "뉴 커런츠상 · FIPRESCI상",
        "poster": "posters/immortal_2015.jpg"
      },
      {
        "id": "walnut_tree_2015",
        "title": "Zhangak tal",
        "meta": "예를란 누르무함베토프 감독 · 2015",
        "awards": "뉴 커런츠상",
        "poster": "posters/walnut_tree_2015.jpg"
      },
      {
        "id": "communication_lies_2015",
        "title": "Communication & Lies",
        "meta": "Lee Seung-won 감독 · 2015",
        "awards": "NETPAC상",
        "poster": "posters/communication_lies_2015.jpg"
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
    "id": "bafta-15",
    "title": "15 BAFTA 시상식",
    "subtitle": "제68회 영국 아카데미 시상식(BAFTA) · 2015.02",
    "shortTitle": "68회 BAFTA",
    "date": "2015.02",
    "year": 2015,
    "trophy": "bafta",
    "movies": [
      {
        "id": "boyhood_2014",
        "title": "보이후드",
        "meta": "리처드 링클레이터 감독 · 2014",
        "awards": "작품상 · 감독상 · 여우조연상(퍼트리샤 아켓)",
        "poster": "posters/boyhood_2014.jpg"
      },
      {
        "id": "the_theory_of_everything_2014",
        "title": "사랑에 대한 모든 것",
        "meta": "제임스 마시 감독 · 2014",
        "awards": "남우주연상(에디 레드메인) · 각본상",
        "poster": "posters/the_theory_of_everything_2014.jpg"
      },
      {
        "id": "still_alice_2014",
        "title": "스틸 앨리스",
        "meta": "워시 웨스트모얼랜드, 리처드 글랫저 감독 · 2014",
        "awards": "여우주연상(줄리앤 무어)",
        "poster": "posters/still_alice_2014.jpg"
      },
      {
        "id": "whiplash_2014",
        "title": "위플래쉬",
        "meta": "데이미언 셔젤 감독 · 2014",
        "awards": "남우조연상(J. K. 시먼스)",
        "poster": "posters/whiplash_2014.jpg"
      },
      {
        "id": "the_grand_budapest_hotel_2014",
        "title": "그랜드 부다페스트 호텔",
        "meta": "웨스 앤더슨 감독 · 2014",
        "awards": "각본상",
        "poster": "posters/the_grand_budapest_hotel_2014.jpg"
      },
      {
        "id": "the_lego_movie_2014",
        "title": "레고 무비",
        "meta": "필 로드 · Christopher Miller 감독 · 2014",
        "awards": "장편애니메이션상",
        "poster": "posters/the_lego_movie_2014.jpg"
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
      },
      {
        "id": "big_hero_6_2014",
        "title": "빅 히어로",
        "meta": "크리스 윌리엄스 · 돈 홀 감독 · 2014",
        "awards": "장편애니메이션상",
        "poster": "posters/big_hero_6_2014.jpg"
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
        "awards": "드라마 작품상 · 감독상 · 여우조연상(퍼트리샤 아켓)",
        "poster": "posters/boyhood_2014.jpg"
      },
      {
        "id": "the_grand_budapest_hotel_2014",
        "title": "그랜드 부다페스트 호텔",
        "meta": "웨스 앤더슨 감독 · 2014",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/the_grand_budapest_hotel_2014.jpg"
      },
      {
        "id": "birdman_2014",
        "title": "버드맨",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2014",
        "awards": "각본상 · 뮤지컬·코미디 남우주연상(마이클 키튼)",
        "poster": "posters/birdman_2014.jpg"
      },
      {
        "id": "whiplash_2014",
        "title": "위플래쉬",
        "meta": "데이미언 셔젤 감독 · 2014",
        "awards": "남우조연상(J. K. 시먼스)",
        "poster": "posters/whiplash_2014.jpg"
      },
      {
        "id": "the_theory_of_everything_2014",
        "title": "사랑에 대한 모든 것",
        "meta": "제임스 마시 감독 · 2014",
        "awards": "드라마 남우주연상(에디 레드메인)",
        "poster": "posters/the_theory_of_everything_2014.jpg"
      },
      {
        "id": "still_alice_2014",
        "title": "스틸 앨리스",
        "meta": "워시 웨스트모얼랜드, 리처드 글랫저 감독 · 2014",
        "awards": "드라마 여우주연상(줄리앤 무어)",
        "poster": "posters/still_alice_2014.jpg"
      },
      {
        "id": "big_eyes_2014",
        "title": "빅 아이즈",
        "meta": "팀 버턴 감독 · 2014",
        "awards": "뮤지컬·코미디 여우주연상(에이미 애덤스)",
        "poster": "posters/big_eyes_2014.jpg"
      },
      {
        "id": "how_to_train_your_dragon_2_2014",
        "title": "드래곤 길들이기 2",
        "meta": "딘 드블로와 감독 · 2014",
        "awards": "장편애니메이션상",
        "poster": "posters/how_to_train_your_dragon_2_2014.jpg"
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
    "id": "daejong-14",
    "title": "14 대종상영화제",
    "subtitle": "제51회 대종상영화제 · 2014.11",
    "shortTitle": "51회 대종상영화제",
    "date": "2014.11",
    "year": 2014,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_admiral_roaring_currents_2014",
        "title": "명량",
        "meta": "김한민 감독 · 2014",
        "awards": "작품상 · 남우주연상(최민식)",
        "poster": "posters/the_admiral_roaring_currents_2014.jpg"
      },
      {
        "id": "a_hard_day_2014",
        "title": "끝까지 간다",
        "meta": "김성훈 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/a_hard_day_2014.jpg"
      },
      {
        "id": "the_pirates_2014",
        "title": "해적: 바다로 간 산적",
        "meta": "이석훈 감독 · 2014",
        "awards": "여우주연상(손예진) · 남우조연상(유해진)",
        "poster": "posters/the_pirates_2014.jpg"
      },
      {
        "id": "the_attorney_2013",
        "title": "변호인",
        "meta": "양우석 감독 · 2013",
        "awards": "여우조연상(김영애) · 신인감독상 · 각본상",
        "poster": "posters/the_attorney_2013.jpg"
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
    "id": "biff-14",
    "title": "14 부산국제영화제",
    "subtitle": "제19회 부산국제영화제 · 2014.10",
    "shortTitle": "19회 부산국제영화제",
    "date": "2014.10",
    "year": 2014,
    "trophy": "biff",
    "movies": [
      {
        "id": "end_of_winter_2014",
        "title": "철원기행",
        "meta": "Dae-hwan Kim 감독 · 2014",
        "awards": "뉴 커런츠상",
        "poster": "posters/end_of_winter_2014.jpg"
      },
      {
        "id": "what_s_the_time_in_your_world_2015",
        "title": "What's the Time in Your World?",
        "meta": "Safi Yazdanian 감독 · 2015",
        "awards": "FIPRESCI상",
        "poster": "posters/what_s_the_time_in_your_world_2015.jpg"
      },
      {
        "id": "socialphobia_2015",
        "title": "소셜포비아",
        "meta": "홍석재 감독 · 2015",
        "awards": "NETPAC상",
        "poster": "posters/socialphobia_2015.jpg"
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
      },
      {
        "id": "frozen_2013",
        "title": "겨울왕국",
        "meta": "크리스 벅 · 제니퍼 리 감독 · 2013",
        "awards": "장편애니메이션상",
        "poster": "posters/frozen_2013.jpg"
      }
    ]
  },
  {
    "id": "bafta-14",
    "title": "14 BAFTA 시상식",
    "subtitle": "제67회 영국 아카데미 시상식(BAFTA) · 2014.02",
    "shortTitle": "67회 BAFTA",
    "date": "2014.02",
    "year": 2014,
    "trophy": "bafta",
    "movies": [
      {
        "id": "12_years_a_slave_2013",
        "title": "노예 12년",
        "meta": "스티브 매퀸 감독 · 2013",
        "awards": "작품상 · 남우주연상(추이텔 에지오포)",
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
        "id": "blue_jasmine_2013",
        "title": "블루 재스민",
        "meta": "우디 앨런 감독 · 2013",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/blue_jasmine_2013.jpg"
      },
      {
        "id": "captain_phillips_2013",
        "title": "캡틴 필립스",
        "meta": "폴 그린그래스 감독 · 2013",
        "awards": "남우조연상(바카드 압디)",
        "poster": "posters/captain_phillips_2013.jpg"
      },
      {
        "id": "american_hustle_2013",
        "title": "아메리칸 허슬",
        "meta": "데이비드 O. 러셀 감독 · 2013",
        "awards": "여우조연상(제니퍼 로렌스) · 각본상",
        "poster": "posters/american_hustle_2013.jpg"
      },
      {
        "id": "philomena_2013",
        "title": "필로메나",
        "meta": "스티븐 프리어스 감독 · 2013",
        "awards": "각본상",
        "poster": "posters/philomena_2013.jpg"
      },
      {
        "id": "frozen_2013",
        "title": "겨울왕국",
        "meta": "크리스 벅 · 제니퍼 리 감독 · 2013",
        "awards": "장편애니메이션상",
        "poster": "posters/frozen_2013.jpg"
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
      },
      {
        "id": "frozen_2013",
        "title": "겨울왕국",
        "meta": "크리스 벅 · 제니퍼 리 감독 · 2013",
        "awards": "장편애니메이션상",
        "poster": "posters/frozen_2013.jpg"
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
    "id": "daejong-13",
    "title": "13 대종상영화제",
    "subtitle": "제50회 대종상영화제 · 2013.10",
    "shortTitle": "50회 대종상영화제",
    "date": "2013.10",
    "year": 2013,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_face_reader_2013",
        "title": "관상",
        "meta": "한재림 감독 · 2013",
        "awards": "작품상 · 감독상 · 남우주연상(송강호) · 남우조연상(조정석)",
        "poster": "posters/the_face_reader_2013.jpg"
      },
      {
        "id": "miracle_in_cell_no_7_2013",
        "title": "7번방의 선물",
        "meta": "이환경 감독 · 2013",
        "awards": "남우주연상(류승룡) · 각본상",
        "poster": "posters/miracle_in_cell_no_7_2013.jpg"
      },
      {
        "id": "montage_2013",
        "title": "몽타주",
        "meta": "Geun-seop Jeong 감독 · 2013",
        "awards": "여우주연상(엄정화)",
        "poster": "posters/montage_2013.jpg"
      },
      {
        "id": "a_werewolf_boy_2012",
        "title": "늑대소년",
        "meta": "조성희 감독 · 2012",
        "awards": "여우조연상(장영남)",
        "poster": "posters/a_werewolf_boy_2012.jpg"
      },
      {
        "id": "confession_of_murder_2012",
        "title": "내가 살인범이다",
        "meta": "정병길 감독 · 2012",
        "awards": "신인감독상",
        "poster": "posters/confession_of_murder_2012.jpg"
      }
    ]
  },
  {
    "id": "biff-13",
    "title": "13 부산국제영화제",
    "subtitle": "제18회 부산국제영화제 · 2013.10",
    "shortTitle": "18회 부산국제영화제",
    "date": "2013.10",
    "year": 2013,
    "trophy": "biff",
    "movies": [
      {
        "id": "pascha_2013",
        "title": "Pascha",
        "meta": "Ahn Sun-kyoung 감독 · 2013",
        "awards": "뉴 커런츠상",
        "poster": "posters/pascha_2013.jpg"
      },
      {
        "id": "remote_control_2013",
        "title": "Remote control",
        "meta": "Byamba Sakhya 감독 · 2013",
        "awards": "뉴 커런츠상",
        "poster": "posters/remote_control_2013.jpg"
      },
      {
        "id": "10_minutes_2013",
        "title": "10분",
        "meta": "이용승 감독 · 2013",
        "awards": "FIPRESCI상",
        "poster": "posters/10_minutes_2013.jpg"
      },
      {
        "id": "shuttlecock_2013",
        "title": "셔틀콕",
        "meta": "이유빈 감독 · 2013",
        "awards": "NETPAC상",
        "poster": "posters/shuttlecock_2013.jpg"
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
    "id": "bafta-13",
    "title": "13 BAFTA 시상식",
    "subtitle": "제66회 영국 아카데미 시상식(BAFTA) · 2013.02",
    "shortTitle": "66회 BAFTA",
    "date": "2013.02",
    "year": 2013,
    "trophy": "bafta",
    "movies": [
      {
        "id": "argo_2012",
        "title": "아르고",
        "meta": "벤 애플렉 감독 · 2012",
        "awards": "작품상 · 감독상",
        "poster": "posters/argo_2012.jpg"
      },
      {
        "id": "lincoln_2012",
        "title": "링컨",
        "meta": "스티븐 스필버그 감독 · 2012",
        "awards": "남우주연상(다니엘 데이 루이스)",
        "poster": "posters/lincoln_2012.jpg"
      },
      {
        "id": "amour_2012",
        "title": "아무르",
        "meta": "미하엘 하네케 감독 · 2012",
        "awards": "여우주연상(에마뉘엘 리바)",
        "poster": "posters/amour_2012.jpg"
      },
      {
        "id": "django_unchained_2012",
        "title": "장고: 분노의 추적자",
        "meta": "쿠엔틴 타란티노 감독 · 2012",
        "awards": "남우조연상(크리스토프 발츠) · 각본상",
        "poster": "posters/django_unchained_2012.jpg"
      },
      {
        "id": "les_miserables_2012",
        "title": "레미제라블",
        "meta": "톰 후퍼 감독 · 2012",
        "awards": "여우조연상(앤 해서웨이)",
        "poster": "posters/les_miserables_2012.jpg"
      },
      {
        "id": "silver_linings_playbook_2012",
        "title": "실버 라이닝스 플레이북",
        "meta": "데이비드 O. 러셀 감독 · 2012",
        "awards": "각본상",
        "poster": "posters/silver_linings_playbook_2012.jpg"
      },
      {
        "id": "brave_2012",
        "title": "메리다와 마법의 숲",
        "meta": "브렌다 채프먼 · 스티브 퍼셀 · 마크 앤드루스 감독 · 2012",
        "awards": "장편애니메이션상",
        "poster": "posters/brave_2012.jpg"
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
      },
      {
        "id": "brave_2012",
        "title": "메리다와 마법의 숲",
        "meta": "브렌다 채프먼 · 스티브 퍼셀 · 마크 앤드루스 감독 · 2012",
        "awards": "장편애니메이션상",
        "poster": "posters/brave_2012.jpg"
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
        "awards": "뮤지컬·코미디 작품상 · 여우조연상(앤 해서웨이) · 뮤지컬·코미디 남우주연상(휴 잭맨)",
        "poster": "posters/les_miserables_2012.jpg"
      },
      {
        "id": "django_unchained_2012",
        "title": "장고: 분노의 추적자",
        "meta": "쿠엔틴 타란티노 감독 · 2012",
        "awards": "각본상 · 남우조연상(크리스토프 발츠)",
        "poster": "posters/django_unchained_2012.jpg"
      },
      {
        "id": "lincoln_2012",
        "title": "링컨",
        "meta": "스티븐 스필버그 감독 · 2012",
        "awards": "드라마 남우주연상(다니엘 데이 루이스)",
        "poster": "posters/lincoln_2012.jpg"
      },
      {
        "id": "zero_dark_thirty_2012",
        "title": "빈라덴 암살작전 - 제로 다크 서티",
        "meta": "캐스린 비글로 감독 · 2012",
        "awards": "드라마 여우주연상(제시카 채스테인)",
        "poster": "posters/zero_dark_thirty_2012.jpg"
      },
      {
        "id": "silver_linings_playbook_2012",
        "title": "실버 라이닝스 플레이북",
        "meta": "데이비드 O. 러셀 감독 · 2012",
        "awards": "뮤지컬·코미디 여우주연상(제니퍼 로렌스)",
        "poster": "posters/silver_linings_playbook_2012.jpg"
      },
      {
        "id": "brave_2012",
        "title": "메리다와 마법의 숲",
        "meta": "브렌다 채프먼 · 스티브 퍼셀 · 마크 앤드루스 감독 · 2012",
        "awards": "장편애니메이션상",
        "poster": "posters/brave_2012.jpg"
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
    "id": "daejong-12",
    "title": "12 대종상영화제",
    "subtitle": "제49회 대종상영화제 · 2012.10",
    "shortTitle": "49회 대종상영화제",
    "date": "2012.10",
    "year": 2012,
    "trophy": "daejong",
    "movies": [
      {
        "id": "masquerade_2012",
        "title": "광해, 왕이 된 남자",
        "meta": "추창민 감독 · 2012",
        "awards": "작품상 · 감독상 · 남우주연상(이병헌) · 남우조연상(류승룡) · 각본상",
        "poster": "posters/masquerade_2012.jpg"
      },
      {
        "id": "pieta_2012",
        "title": "피에타",
        "meta": "김기덕 감독 · 2012",
        "awards": "여우주연상(조민수)",
        "poster": "posters/pieta_2012.jpg"
      },
      {
        "id": "the_thieves_2012",
        "title": "도둑들",
        "meta": "최동훈 감독 · 2012",
        "awards": "여우조연상(김해숙)",
        "poster": "posters/the_thieves_2012.jpg"
      },
      {
        "id": "hand_in_hand_2012",
        "title": "해로",
        "meta": "Choi Jong-tae 감독 · 2012",
        "awards": "신인감독상",
        "poster": "posters/hand_in_hand_2012.jpg"
      }
    ]
  },
  {
    "id": "biff-12",
    "title": "12 부산국제영화제",
    "subtitle": "제17회 부산국제영화제 · 2012.10",
    "shortTitle": "17회 부산국제영화제",
    "date": "2012.10",
    "year": 2012,
    "trophy": "biff",
    "movies": [
      {
        "id": "36_2012",
        "title": "36",
        "meta": "나와폰 탐롱라타나릿 감독 · 2012",
        "awards": "뉴 커런츠상 · FIPRESCI상",
        "poster": "posters/36_2012.jpg"
      },
      {
        "id": "kayan_2012",
        "title": "카얀",
        "meta": "Maryam Najafi 감독 · 2012",
        "awards": "뉴 커런츠상",
        "poster": "posters/kayan_2012.jpg"
      },
      {
        "id": "jiseul_2012",
        "title": "지슬: 끝나지 않은 세월 2",
        "meta": "오멸 감독 · 2012",
        "awards": "NETPAC상",
        "poster": "posters/jiseul_2012.jpg"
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
        "meta": "정지영 감독 · 2012",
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
    "id": "bafta-12",
    "title": "12 BAFTA 시상식",
    "subtitle": "제65회 영국 아카데미 시상식(BAFTA) · 2012.02",
    "shortTitle": "65회 BAFTA",
    "date": "2012.02",
    "year": 2012,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_artist_2011",
        "title": "아티스트",
        "meta": "미셸 하자나비시우스 감독 · 2011",
        "awards": "작품상 · 감독상 · 남우주연상(장 뒤자르댕) · 각본상",
        "poster": "posters/the_artist_2011.jpg"
      },
      {
        "id": "the_iron_lady_2011",
        "title": "철의 여인",
        "meta": "필리다 로이드 감독 · 2011",
        "awards": "여우주연상(메릴 스트립)",
        "poster": "posters/the_iron_lady_2011.jpg"
      },
      {
        "id": "beginners_2010",
        "title": "비기너스",
        "meta": "마이크 밀스 감독 · 2010",
        "awards": "남우조연상(크리스토퍼 플러머)",
        "poster": "posters/beginners_2010.jpg"
      },
      {
        "id": "the_help_2011",
        "title": "헬프",
        "meta": "테이트 테일러 감독 · 2011",
        "awards": "여우조연상(옥타비아 스펜서)",
        "poster": "posters/the_help_2011.jpg"
      },
      {
        "id": "tinker_tailor_soldier_spy_2011",
        "title": "팅커 테일러 솔저 스파이",
        "meta": "토마스 알프레드손 감독 · 2011",
        "awards": "각본상",
        "poster": "posters/tinker_tailor_soldier_spy_2011.jpg"
      },
      {
        "id": "rango_2011",
        "title": "랭고",
        "meta": "고어 버빈스키 감독 · 2011",
        "awards": "장편애니메이션상",
        "poster": "posters/rango_2011.jpg"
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
      },
      {
        "id": "midnight_in_paris_2011",
        "title": "미드나잇 인 파리",
        "meta": "우디 앨런 감독 · 2011",
        "awards": "각본상",
        "poster": "posters/midnight_in_paris_2011.jpg"
      },
      {
        "id": "the_descendants_2011",
        "title": "디센던트",
        "meta": "알렉산더 페인 감독 · 2011",
        "awards": "각본상",
        "poster": "posters/the_descendants_2011.jpg"
      },
      {
        "id": "beginners_2010",
        "title": "비기너스",
        "meta": "마이크 밀스 감독 · 2010",
        "awards": "남우조연상(크리스토퍼 플러머)",
        "poster": "posters/beginners_2010.jpg"
      },
      {
        "id": "the_help_2011",
        "title": "헬프",
        "meta": "테이트 테일러 감독 · 2011",
        "awards": "여우조연상(옥타비아 스펜서)",
        "poster": "posters/the_help_2011.jpg"
      },
      {
        "id": "rango_2011",
        "title": "랭고",
        "meta": "고어 버빈스키 감독 · 2011",
        "awards": "장편애니메이션상",
        "poster": "posters/rango_2011.jpg"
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
      },
      {
        "id": "the_adventures_of_tintin_2011",
        "title": "틴틴: 유니콘호의 비밀",
        "meta": "스티븐 스필버그 감독 · 2011",
        "awards": "장편애니메이션상",
        "poster": "posters/the_adventures_of_tintin_2011.jpg"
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
    "id": "daejong-11",
    "title": "11 대종상영화제",
    "subtitle": "제48회 대종상영화제 · 2011.10",
    "shortTitle": "48회 대종상영화제",
    "date": "2011.10",
    "year": 2011,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_front_line_2011",
        "title": "고지전",
        "meta": "장훈 감독 · 2011",
        "awards": "작품상",
        "poster": "posters/the_front_line_2011.jpg"
      },
      {
        "id": "sunny_2011",
        "title": "써니",
        "meta": "강형철 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/sunny_2011.jpg"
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
        "awards": "여우주연상(김하늘) · 각본상",
        "poster": "posters/blind_2011.jpg"
      },
      {
        "id": "the_yellow_sea_2010",
        "title": "황해",
        "meta": "나홍진 감독 · 2010",
        "awards": "남우조연상(조성하)",
        "poster": "posters/the_yellow_sea_2010.jpg"
      },
      {
        "id": "romantic_heaven_2011",
        "title": "로맨틱 헤븐",
        "meta": "장진 감독 · 2011",
        "awards": "여우조연상(심은경(Shim Eun Kyung))",
        "poster": "posters/romantic_heaven_2011.jpg"
      },
      {
        "id": "bleak_night_2010",
        "title": "파수꾼",
        "meta": "윤성현 감독 · 2010",
        "awards": "신인감독상",
        "poster": "posters/bleak_night_2010.jpg"
      }
    ]
  },
  {
    "id": "biff-11",
    "title": "11 부산국제영화제",
    "subtitle": "제16회 부산국제영화제 · 2011.10",
    "shortTitle": "16회 부산국제영화제",
    "date": "2011.10",
    "year": 2011,
    "trophy": "biff",
    "movies": [
      {
        "id": "mourning_2011",
        "title": "상",
        "meta": "Morteza Farshbaf 감독 · 2011",
        "awards": "뉴 커런츠상 · FIPRESCI상",
        "poster": "posters/mourning_2011.jpg"
      },
      {
        "id": "nino_2011",
        "title": "Nino",
        "meta": "Loy Arcenas 감독 · 2011",
        "awards": "뉴 커런츠상",
        "poster": "posters/nino_2011.jpg"
      },
      {
        "id": "the_king_of_pigs_2011",
        "title": "돼지의 왕",
        "meta": "연상호 감독 · 2011",
        "awards": "NETPAC상",
        "poster": "posters/the_king_of_pigs_2011.jpg"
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
    "id": "bafta-11",
    "title": "11 BAFTA 시상식",
    "subtitle": "제64회 영국 아카데미 시상식(BAFTA) · 2011.02",
    "shortTitle": "64회 BAFTA",
    "date": "2011.02",
    "year": 2011,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_king_s_speech_2010",
        "title": "킹스 스피치",
        "meta": "톰 후퍼 감독 · 2010",
        "awards": "작품상 · 남우주연상(콜린 퍼스) · 남우조연상(제프리 러시) · 여우조연상(헬레나 보넘 카터) · 각본상",
        "poster": "posters/the_king_s_speech_2010.jpg"
      },
      {
        "id": "the_social_network_2010",
        "title": "소셜 네트워크",
        "meta": "데이비드 핀처 감독 · 2010",
        "awards": "감독상 · 각본상",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "black_swan_2010",
        "title": "블랙 스완",
        "meta": "대런 아로노프스키 감독 · 2010",
        "awards": "여우주연상(내털리 포트먼)",
        "poster": "posters/black_swan_2010.jpg"
      },
      {
        "id": "toy_story_3_2010",
        "title": "토이 스토리 3",
        "meta": "리 언크리치 감독 · 2010",
        "awards": "장편애니메이션상",
        "poster": "posters/toy_story_3_2010.jpg"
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
        "awards": "작품상 · 감독상 · 남우주연상(콜린 퍼스) · 각본상",
        "poster": "posters/the_king_s_speech_2010.jpg"
      },
      {
        "id": "black_swan_2010",
        "title": "블랙 스완",
        "meta": "대런 아로노프스키 감독 · 2010",
        "awards": "여우주연상(내털리 포트먼)",
        "poster": "posters/black_swan_2010.jpg"
      },
      {
        "id": "the_social_network_2010",
        "title": "소셜 네트워크",
        "meta": "데이비드 핀처 감독 · 2010",
        "awards": "각본상",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "toy_story_3_2010",
        "title": "토이 스토리 3",
        "meta": "리 언크리치 감독 · 2010",
        "awards": "장편애니메이션상",
        "poster": "posters/toy_story_3_2010.jpg"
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
        "awards": "드라마 작품상 · 감독상 · 각본상",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "the_kids_are_all_right_2010",
        "title": "에브리바디 올라잇",
        "meta": "리사 촐로덴코 감독 · 2010",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 여우주연상(아네트 베닝)",
        "poster": "posters/the_kids_are_all_right_2010.jpg"
      },
      {
        "id": "the_fighter_2010",
        "title": "파이터",
        "meta": "데이비드 O. 러셀 감독 · 2010",
        "awards": "남우조연상(크리스천 베일) · 여우조연상(멀리사 리오)",
        "poster": "posters/the_fighter_2010.jpg"
      },
      {
        "id": "the_king_s_speech_2010",
        "title": "킹스 스피치",
        "meta": "톰 후퍼 감독 · 2010",
        "awards": "드라마 남우주연상(콜린 퍼스)",
        "poster": "posters/the_king_s_speech_2010.jpg"
      },
      {
        "id": "black_swan_2010",
        "title": "블랙 스완",
        "meta": "대런 아로노프스키 감독 · 2010",
        "awards": "드라마 여우주연상(내털리 포트먼)",
        "poster": "posters/black_swan_2010.jpg"
      },
      {
        "id": "barney_s_version_2010",
        "title": "세번째 사랑",
        "meta": "리차드 J. 루이스 감독 · 2010",
        "awards": "뮤지컬·코미디 남우주연상(폴 지어마티)",
        "poster": "posters/barney_s_version_2010.jpg"
      },
      {
        "id": "toy_story_3_2010",
        "title": "토이 스토리 3",
        "meta": "리 언크리치 감독 · 2010",
        "awards": "장편애니메이션상",
        "poster": "posters/toy_story_3_2010.jpg"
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
    "id": "daejong-10",
    "title": "10 대종상영화제",
    "subtitle": "제47회 대종상영화제 · 2010.10",
    "shortTitle": "47회 대종상영화제",
    "date": "2010.10",
    "year": 2010,
    "trophy": "daejong",
    "movies": [
      {
        "id": "poetry_2010",
        "title": "시",
        "meta": "이창동 감독 · 2010",
        "awards": "작품상 · 여우주연상(윤정희) · 각본상",
        "poster": "posters/poetry_2010.jpg"
      },
      {
        "id": "moss_2010",
        "title": "이끼",
        "meta": "강우석 감독 · 2010",
        "awards": "감독상",
        "poster": "posters/moss_2010.jpg"
      },
      {
        "id": "the_man_from_nowhere_2010",
        "title": "아저씨",
        "meta": "이정범 감독 · 2010",
        "awards": "남우주연상(원빈)",
        "poster": "posters/the_man_from_nowhere_2010.jpg"
      },
      {
        "id": "the_housemaid_2010",
        "title": "하녀",
        "meta": "임상수 감독 · 2010",
        "awards": "여우조연상(윤여정)",
        "poster": "posters/the_housemaid_2010.jpg"
      },
      {
        "id": "bedevilled_2010",
        "title": "김복남 살인사건의 전말",
        "meta": "장철수 감독 · 2010",
        "awards": "신인감독상",
        "poster": "posters/bedevilled_2010.jpg"
      }
    ]
  },
  {
    "id": "biff-10",
    "title": "10 부산국제영화제",
    "subtitle": "제15회 부산국제영화제 · 2010.10",
    "shortTitle": "15회 부산국제영화제",
    "date": "2010.10",
    "year": 2010,
    "trophy": "biff",
    "movies": [
      {
        "id": "the_journals_of_musan_2011",
        "title": "무산일기",
        "meta": "박정범 감독 · 2011",
        "awards": "뉴 커런츠상 · FIPRESCI상",
        "poster": "posters/the_journals_of_musan_2011.jpg"
      },
      {
        "id": "bleak_night_2010",
        "title": "파수꾼",
        "meta": "윤성현 감독 · 2010",
        "awards": "뉴 커런츠상",
        "poster": "posters/bleak_night_2010.jpg"
      },
      {
        "id": "dooman_river_2010",
        "title": "두만강",
        "meta": "장률 감독 · 2010",
        "awards": "NETPAC상",
        "poster": "posters/dooman_river_2010.jpg"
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
      },
      {
        "id": "up_2009",
        "title": "업",
        "meta": "피트 닥터 · 밥 피터슨 감독 · 2009",
        "awards": "장편애니메이션상",
        "poster": "posters/up_2009.jpg"
      }
    ]
  },
  {
    "id": "bafta-10",
    "title": "10 BAFTA 시상식",
    "subtitle": "제63회 영국 아카데미 시상식(BAFTA) · 2010.02",
    "shortTitle": "63회 BAFTA",
    "date": "2010.02",
    "year": 2010,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_hurt_locker_2008",
        "title": "허트 로커",
        "meta": "캐스린 비글로 감독 · 2008",
        "awards": "작품상 · 감독상 · 각본상",
        "poster": "posters/the_hurt_locker_2008.jpg"
      },
      {
        "id": "a_single_man_2009",
        "title": "싱글맨",
        "meta": "톰 포드 감독 · 2009",
        "awards": "남우주연상(콜린 퍼스)",
        "poster": "posters/a_single_man_2009.jpg"
      },
      {
        "id": "an_education_2009",
        "title": "언 애듀케이션",
        "meta": "로네 셰르피 감독 · 2009",
        "awards": "여우주연상(케리 멀리건)",
        "poster": "posters/an_education_2009.jpg"
      },
      {
        "id": "inglourious_basterds_2009",
        "title": "바스터즈: 거친 녀석들",
        "meta": "쿠엔틴 타란티노 감독 · 2009",
        "awards": "남우조연상(크리스토프 발츠)",
        "poster": "posters/inglourious_basterds_2009.jpg"
      },
      {
        "id": "precious_2009",
        "title": "프레셔스",
        "meta": "리 대니얼스 감독 · 2009",
        "awards": "여우조연상(모니크)",
        "poster": "posters/precious_2009.jpg"
      },
      {
        "id": "up_in_the_air_2009",
        "title": "인 디 에어",
        "meta": "제이슨 라이트먼 감독 · 2009",
        "awards": "각본상",
        "poster": "posters/up_in_the_air_2009.jpg"
      },
      {
        "id": "up_2009",
        "title": "업",
        "meta": "피트 닥터 · 밥 피터슨 감독 · 2009",
        "awards": "장편애니메이션상",
        "poster": "posters/up_2009.jpg"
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
      },
      {
        "id": "up_in_the_air_2009",
        "title": "인 디 에어",
        "meta": "제이슨 라이트먼 감독 · 2009",
        "awards": "각본상",
        "poster": "posters/up_in_the_air_2009.jpg"
      },
      {
        "id": "inglourious_basterds_2009",
        "title": "바스터즈: 거친 녀석들",
        "meta": "쿠엔틴 타란티노 감독 · 2009",
        "awards": "남우조연상(크리스토프 발츠)",
        "poster": "posters/inglourious_basterds_2009.jpg"
      },
      {
        "id": "precious_2009",
        "title": "프레셔스",
        "meta": "리 대니얼스 감독 · 2009",
        "awards": "여우조연상(모니크)",
        "poster": "posters/precious_2009.jpg"
      },
      {
        "id": "crazy_heart_2009",
        "title": "크레이지 하트",
        "meta": "스콧 쿠퍼 감독 · 2009",
        "awards": "드라마 남우주연상(제프 브리지스)",
        "poster": "posters/crazy_heart_2009.jpg"
      },
      {
        "id": "the_blind_side_2009",
        "title": "블라인드 사이드",
        "meta": "존 리 행콕 감독 · 2009",
        "awards": "드라마 여우주연상(샌드라 불럭)",
        "poster": "posters/the_blind_side_2009.jpg"
      },
      {
        "id": "sherlock_holmes_2009",
        "title": "셜록 홈즈",
        "meta": "가이 리치 감독 · 2009",
        "awards": "뮤지컬·코미디 남우주연상(로버트 다우니 주니어)",
        "poster": "posters/sherlock_holmes_2009.jpg"
      },
      {
        "id": "julie_julia_2009",
        "title": "줄리 & 줄리아",
        "meta": "노라 에프런 감독 · 2009",
        "awards": "뮤지컬·코미디 여우주연상(메릴 스트립)",
        "poster": "posters/julie_julia_2009.jpg"
      },
      {
        "id": "up_2009",
        "title": "업",
        "meta": "피트 닥터 · 밥 피터슨 감독 · 2009",
        "awards": "장편애니메이션상",
        "poster": "posters/up_2009.jpg"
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
    "id": "daejong-09",
    "title": "09 대종상영화제",
    "subtitle": "제46회 대종상영화제 · 2009.10",
    "shortTitle": "46회 대종상영화제",
    "date": "2009.10",
    "year": 2009,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_divine_weapon_2008",
        "title": "신기전",
        "meta": "김유진 감독 · 2008",
        "awards": "작품상",
        "poster": "posters/the_divine_weapon_2008.jpg"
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
        "awards": "남우주연상(김명민)",
        "poster": "posters/closer_to_heaven_2009.jpg"
      },
      {
        "id": "sunny_2008",
        "title": "님은 먼곳에",
        "meta": "이준익 감독 · 2008",
        "awards": "여우주연상(수애)",
        "poster": "posters/sunny_2008.jpg"
      },
      {
        "id": "mother_2009",
        "title": "마더",
        "meta": "봉준호 감독 · 2009",
        "awards": "남우조연상(진구)",
        "poster": "posters/mother_2009.jpg"
      },
      {
        "id": "poetry_2010",
        "title": "시",
        "meta": "이창동 감독 · 2010",
        "awards": "남우조연상(김희라)",
        "poster": "posters/poetry_2010.jpg"
      },
      {
        "id": "the_servant_2010",
        "title": "방자전",
        "meta": "김대우 감독 · 2010",
        "awards": "남우조연상(송새벽)",
        "poster": "posters/the_servant_2010.jpg"
      },
      {
        "id": "goodbye_mom_2009",
        "title": "애자",
        "meta": "정기훈 감독 · 2009",
        "awards": "여우조연상(김영애)",
        "poster": "posters/goodbye_mom_2009.jpg"
      },
      {
        "id": "the_scam_2009",
        "title": "작전",
        "meta": "이호재 감독 · 2009",
        "awards": "신인감독상",
        "poster": "posters/the_scam_2009.jpg"
      },
      {
        "id": "rough_cut_2008",
        "title": "영화는 영화다",
        "meta": "장훈 감독 · 2008",
        "awards": "각본상",
        "poster": "posters/rough_cut_2008.jpg"
      }
    ]
  },
  {
    "id": "biff-09",
    "title": "09 부산국제영화제",
    "subtitle": "제14회 부산국제영화제 · 2009.10",
    "shortTitle": "14회 부산국제영화제",
    "date": "2009.10",
    "year": 2009,
    "trophy": "biff",
    "movies": [
      {
        "id": "kick_off_2009",
        "title": "킥오프",
        "meta": "Shawkat Amin Korki 감독 · 2009",
        "awards": "뉴 커런츠상 · FIPRESCI상",
        "poster": "posters/kick_off_2009.jpg"
      },
      {
        "id": "i_m_in_trouble_2009",
        "title": "I'm in Trouble",
        "meta": "So Sang-min 감독 · 2009",
        "awards": "뉴 커런츠상",
        "poster": "posters/i_m_in_trouble_2009.jpg"
      },
      {
        "id": "paju_2009",
        "title": "파주",
        "meta": "박찬옥 감독 · 2009",
        "awards": "NETPAC상",
        "poster": "posters/paju_2009.jpg"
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
    "id": "bafta-09",
    "title": "09 BAFTA 시상식",
    "subtitle": "제62회 영국 아카데미 시상식(BAFTA) · 2009.02",
    "shortTitle": "62회 BAFTA",
    "date": "2009.02",
    "year": 2009,
    "trophy": "bafta",
    "movies": [
      {
        "id": "slumdog_millionaire_2008",
        "title": "슬럼독 밀리어네어",
        "meta": "대니 보일, Loveleen Tandan 감독 · 2008",
        "awards": "작품상 · 감독상 · 각본상",
        "poster": "posters/slumdog_millionaire_2008.jpg"
      },
      {
        "id": "the_wrestler_2008",
        "title": "더 레슬러",
        "meta": "대런 아로노프스키 감독 · 2008",
        "awards": "남우주연상(미키 루크)",
        "poster": "posters/the_wrestler_2008.jpg"
      },
      {
        "id": "the_reader_2008",
        "title": "더 리더: 책 읽어주는 남자",
        "meta": "스티븐 돌드리 감독 · 2008",
        "awards": "여우주연상(케이트 윈슬렛)",
        "poster": "posters/the_reader_2008.jpg"
      },
      {
        "id": "the_dark_knight_2008",
        "title": "다크 나이트",
        "meta": "크리스토퍼 놀런 감독 · 2008",
        "awards": "남우조연상(히스 레저)",
        "poster": "posters/the_dark_knight_2008.jpg"
      },
      {
        "id": "vicky_cristina_barcelona_2008",
        "title": "내 남자의 아내도 좋아",
        "meta": "우디 앨런 감독 · 2008",
        "awards": "여우조연상(페넬로페 크루스)",
        "poster": "posters/vicky_cristina_barcelona_2008.jpg"
      },
      {
        "id": "in_bruges_2008",
        "title": "킬러들의 도시",
        "meta": "마틴 맥도나 감독 · 2008",
        "awards": "각본상",
        "poster": "posters/in_bruges_2008.jpg"
      },
      {
        "id": "wall_e_2008",
        "title": "월-E",
        "meta": "앤드루 스탠턴 감독 · 2008",
        "awards": "장편애니메이션상",
        "poster": "posters/wall_e_2008.jpg"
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
      },
      {
        "id": "wall_e_2008",
        "title": "월-E",
        "meta": "앤드루 스탠턴 감독 · 2008",
        "awards": "장편애니메이션상",
        "poster": "posters/wall_e_2008.jpg"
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
        "awards": "드라마 작품상 · 감독상 · 각본상",
        "poster": "posters/slumdog_millionaire_2008.jpg"
      },
      {
        "id": "vicky_cristina_barcelona_2008",
        "title": "내 남자의 아내도 좋아",
        "meta": "우디 앨런 감독 · 2008",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/vicky_cristina_barcelona_2008.jpg"
      },
      {
        "id": "the_dark_knight_2008",
        "title": "다크 나이트",
        "meta": "크리스토퍼 놀런 감독 · 2008",
        "awards": "남우조연상(히스 레저)",
        "poster": "posters/the_dark_knight_2008.jpg"
      },
      {
        "id": "the_reader_2008",
        "title": "더 리더: 책 읽어주는 남자",
        "meta": "스티븐 돌드리 감독 · 2008",
        "awards": "여우조연상(케이트 윈슬렛)",
        "poster": "posters/the_reader_2008.jpg"
      },
      {
        "id": "the_wrestler_2008",
        "title": "더 레슬러",
        "meta": "대런 아로노프스키 감독 · 2008",
        "awards": "드라마 남우주연상(미키 루크)",
        "poster": "posters/the_wrestler_2008.jpg"
      },
      {
        "id": "revolutionary_road_2008",
        "title": "레볼루셔너리 로드",
        "meta": "샘 멘디스 감독 · 2008",
        "awards": "드라마 여우주연상(케이트 윈슬렛)",
        "poster": "posters/revolutionary_road_2008.jpg"
      },
      {
        "id": "in_bruges_2008",
        "title": "킬러들의 도시",
        "meta": "마틴 맥도나 감독 · 2008",
        "awards": "뮤지컬·코미디 남우주연상(콜린 패럴)",
        "poster": "posters/in_bruges_2008.jpg"
      },
      {
        "id": "happy_go_lucky_2008",
        "title": "해피 고 럭키",
        "meta": "마이크 리 감독 · 2008",
        "awards": "뮤지컬·코미디 여우주연상(샐리 호킨스)",
        "poster": "posters/happy_go_lucky_2008.jpg"
      },
      {
        "id": "wall_e_2008",
        "title": "월-E",
        "meta": "앤드루 스탠턴 감독 · 2008",
        "awards": "장편애니메이션상",
        "poster": "posters/wall_e_2008.jpg"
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
    "id": "daejong-08",
    "title": "08 대종상영화제",
    "subtitle": "제45회 대종상영화제 · 2008.10",
    "shortTitle": "45회 대종상영화제",
    "date": "2008.10",
    "year": 2008,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_chaser_2008",
        "title": "추격자",
        "meta": "나홍진 감독 · 2008",
        "awards": "작품상 · 감독상 · 남우주연상(김윤석)",
        "poster": "posters/the_chaser_2008.jpg"
      },
      {
        "id": "seven_days_2007",
        "title": "세븐 데이즈",
        "meta": "원신연 감독 · 2007",
        "awards": "여우주연상(김윤진)",
        "poster": "posters/seven_days_2007.jpg"
      },
      {
        "id": "wide_awake_2007",
        "title": "리턴 (Wide Awake)",
        "meta": "이규만 감독 · 2007",
        "awards": "남우조연상(유준상)",
        "poster": "posters/wide_awake_2007.jpg"
      },
      {
        "id": "open_city_2008",
        "title": "무방비 도시",
        "meta": "이상기 감독 · 2008",
        "awards": "여우조연상(김해숙)",
        "poster": "posters/open_city_2008.jpg"
      },
      {
        "id": "viva_love_2008",
        "title": "경축! 우리 사랑",
        "meta": "오점균 감독 · 2008",
        "awards": "신인감독상 · 각본상",
        "poster": "posters/viva_love_2008.jpg"
      }
    ]
  },
  {
    "id": "biff-08",
    "title": "08 부산국제영화제",
    "subtitle": "제13회 부산국제영화제 · 2008.10",
    "shortTitle": "13회 부산국제영화제",
    "date": "2008.10",
    "year": 2008,
    "trophy": "biff",
    "movies": [
      {
        "id": "land_of_scarecrows_2008",
        "title": "Land of Scarecrows",
        "meta": "노경태 감독 · 2008",
        "awards": "뉴 커런츠상",
        "poster": "posters/land_of_scarecrows_2008.jpg"
      },
      {
        "id": "naked_of_defenses_2008",
        "title": "Naked of Defenses",
        "meta": "Masahide Ichii 감독 · 2008",
        "awards": "뉴 커런츠상",
        "poster": "posters/naked_of_defenses_2008.jpg"
      },
      {
        "id": "jalainur_2008",
        "title": "자라이눠얼구",
        "meta": "Ye Zhao 감독 · 2008",
        "awards": "FIPRESCI상",
        "poster": "posters/jalainur_2008.jpg"
      },
      {
        "id": "members_of_the_funeral_2008",
        "title": "Members of the Funeral",
        "meta": "Baek Seung-bin 감독 · 2008",
        "awards": "NETPAC상",
        "poster": "posters/members_of_the_funeral_2008.jpg"
      },
      {
        "id": "treeless_mountain_2008",
        "title": "나무없는 산",
        "meta": "김소영 감독 · 2008",
        "awards": "NETPAC상",
        "poster": "posters/treeless_mountain_2008.jpg"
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
    "id": "bafta-08",
    "title": "08 BAFTA 시상식",
    "subtitle": "제61회 영국 아카데미 시상식(BAFTA) · 2008.02",
    "shortTitle": "61회 BAFTA",
    "date": "2008.02",
    "year": 2008,
    "trophy": "bafta",
    "movies": [
      {
        "id": "atonement_2007",
        "title": "어톤먼트",
        "meta": "조 라이트 감독 · 2007",
        "awards": "작품상",
        "poster": "posters/atonement_2007.jpg"
      },
      {
        "id": "no_country_for_old_men_2007",
        "title": "노인을 위한 나라는 없다",
        "meta": "조엘 코엔, 이선 코엔 감독 · 2007",
        "awards": "감독상 · 남우조연상(하비에르 바르뎀)",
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
      },
      {
        "id": "michael_clayton_2007",
        "title": "마이클 클레이튼",
        "meta": "토니 길로이 감독 · 2007",
        "awards": "여우조연상(틸다 스윈튼)",
        "poster": "posters/michael_clayton_2007.jpg"
      },
      {
        "id": "juno_2007",
        "title": "주노",
        "meta": "제이슨 라이트먼 감독 · 2007",
        "awards": "각본상",
        "poster": "posters/juno_2007.jpg"
      },
      {
        "id": "the_diving_bell_and_the_butterfly_2007",
        "title": "잠수종과 나비",
        "meta": "줄리언 슈나벨 감독 · 2007",
        "awards": "각본상",
        "poster": "posters/the_diving_bell_and_the_butterfly_2007.jpg"
      },
      {
        "id": "ratatouille_2007",
        "title": "라따뚜이",
        "meta": "브래드 버드 · 얀 핀카바 감독 · 2007",
        "awards": "장편애니메이션상",
        "poster": "posters/ratatouille_2007.jpg"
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
      },
      {
        "id": "ratatouille_2007",
        "title": "라따뚜이",
        "meta": "브래드 버드 · 얀 핀카바 감독 · 2007",
        "awards": "장편애니메이션상",
        "poster": "posters/ratatouille_2007.jpg"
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
      },
      {
        "id": "ratatouille_2007",
        "title": "라따뚜이",
        "meta": "브래드 버드 · 얀 핀카바 감독 · 2007",
        "awards": "장편애니메이션상",
        "poster": "posters/ratatouille_2007.jpg"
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
    "id": "daejong-07",
    "title": "07 대종상영화제",
    "subtitle": "제44회 대종상영화제 · 2007.10",
    "shortTitle": "44회 대종상영화제",
    "date": "2007.10",
    "year": 2007,
    "trophy": "daejong",
    "movies": [
      {
        "id": "family_ties_2006",
        "title": "가족의 탄생",
        "meta": "김태용 감독 · 2006",
        "awards": "작품상 · 각본상",
        "poster": "posters/family_ties_2006.jpg"
      },
      {
        "id": "the_host_2006",
        "title": "괴물",
        "meta": "봉준호 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/the_host_2006.jpg"
      },
      {
        "id": "radio_star_2006",
        "title": "라디오 스타",
        "meta": "이준익 감독 · 2006",
        "awards": "남우주연상(안성기)",
        "poster": "posters/radio_star_2006.jpg"
      },
      {
        "id": "200_pounds_beauty_2006",
        "title": "미녀는 괴로워",
        "meta": "김용화 감독 · 2006",
        "awards": "여우주연상(김아중)",
        "poster": "posters/200_pounds_beauty_2006.jpg"
      },
      {
        "id": "tazza_the_high_rollers_2006",
        "title": "타짜",
        "meta": "최동훈 감독 · 2006",
        "awards": "남우조연상(김윤석)",
        "poster": "posters/tazza_the_high_rollers_2006.jpg"
      },
      {
        "id": "over_the_border_2006",
        "title": "국경의 남쪽",
        "meta": "안판석 감독 · 2006",
        "awards": "여우조연상(심혜진)",
        "poster": "posters/over_the_border_2006.jpg"
      },
      {
        "id": "for_horowitz_2006",
        "title": "호로비츠를 위하여",
        "meta": "권형진 감독 · 2006",
        "awards": "신인감독상",
        "poster": "posters/for_horowitz_2006.jpg"
      }
    ]
  },
  {
    "id": "biff-07",
    "title": "07 부산국제영화제",
    "subtitle": "제12회 부산국제영화제 · 2007.10",
    "shortTitle": "12회 부산국제영화제",
    "date": "2007.10",
    "year": 2007,
    "trophy": "biff",
    "movies": [
      {
        "id": "wonderful_town_2007",
        "title": "Wonderful Town",
        "meta": "Aditya Assarat 감독 · 2007",
        "awards": "뉴 커런츠상",
        "poster": "posters/wonderful_town_2007.jpg"
      },
      {
        "id": "life_track_2007",
        "title": "Life Track",
        "meta": "Guang Hao Jin 감독 · 2007",
        "awards": "뉴 커런츠상",
        "poster": "posters/life_track_2007.jpg"
      },
      {
        "id": "flower_in_the_pocket_2007",
        "title": "Flower in the Pocket",
        "meta": "Liew Seng Tat 감독 · 2007",
        "awards": "뉴 커런츠상",
        "poster": "posters/flower_in_the_pocket_2007.jpg"
      },
      {
        "id": "the_red_awn_2007",
        "title": "The Red Awn",
        "meta": "차이 샹준 감독 · 2007",
        "awards": "FIPRESCI상",
        "poster": "posters/the_red_awn_2007.jpg"
      },
      {
        "id": "hello_stranger_2007",
        "title": "Hello Stranger",
        "meta": "김동현 감독 · 2007",
        "awards": "NETPAC상",
        "poster": "posters/hello_stranger_2007.jpg"
      },
      {
        "id": "with_a_girl_of_black_soil_2007",
        "title": "검은 땅의 소녀와",
        "meta": "전수일 감독 · 2007",
        "awards": "NETPAC상",
        "poster": "posters/with_a_girl_of_black_soil_2007.jpg"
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
    "id": "bafta-07",
    "title": "07 BAFTA 시상식",
    "subtitle": "제60회 영국 아카데미 시상식(BAFTA) · 2007.02",
    "shortTitle": "60회 BAFTA",
    "date": "2007.02",
    "year": 2007,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_queen_2006",
        "title": "더 퀸",
        "meta": "스티븐 프리어스 감독 · 2006",
        "awards": "작품상 · 여우주연상(헬렌 미렌)",
        "poster": "posters/the_queen_2006.jpg"
      },
      {
        "id": "united_93_2006",
        "title": "플라이트 93",
        "meta": "폴 그린그래스 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/united_93_2006.jpg"
      },
      {
        "id": "the_last_king_of_scotland_2006",
        "title": "라스트 킹",
        "meta": "케빈 맥도널드 감독 · 2006",
        "awards": "남우주연상(포리스트 휘터커) · 각본상",
        "poster": "posters/the_last_king_of_scotland_2006.jpg"
      },
      {
        "id": "little_miss_sunshine_2006",
        "title": "미스 리틀 선샤인",
        "meta": "발레리 페리스 · Jonathan Dayton 감독 · 2006",
        "awards": "남우조연상(앨런 아킨) · 각본상",
        "poster": "posters/little_miss_sunshine_2006.jpg"
      },
      {
        "id": "dreamgirls_2006",
        "title": "드림걸즈",
        "meta": "빌 콘던 감독 · 2006",
        "awards": "여우조연상(제니퍼 허드슨)",
        "poster": "posters/dreamgirls_2006.jpg"
      },
      {
        "id": "happy_feet_2006",
        "title": "해피 피트",
        "meta": "조지 밀러 감독 · 2006",
        "awards": "장편애니메이션상",
        "poster": "posters/happy_feet_2006.jpg"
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
      },
      {
        "id": "happy_feet_2006",
        "title": "해피 피트",
        "meta": "조지 밀러 감독 · 2006",
        "awards": "장편애니메이션상",
        "poster": "posters/happy_feet_2006.jpg"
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
      },
      {
        "id": "cars_2006",
        "title": "카",
        "meta": "존 래시터 · 조 랜프트 감독 · 2006",
        "awards": "장편애니메이션상",
        "poster": "posters/cars_2006.jpg"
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
    "id": "daejong-06",
    "title": "06 대종상영화제",
    "subtitle": "제43회 대종상영화제 · 2006.10",
    "shortTitle": "43회 대종상영화제",
    "date": "2006.10",
    "year": 2006,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_king_and_the_clown_2005",
        "title": "왕의 남자",
        "meta": "이준익 감독 · 2005",
        "awards": "작품상 · 감독상 · 남우주연상(감우성) · 남우조연상(유해진) · 각본상",
        "poster": "posters/the_king_and_the_clown_2005.jpg"
      },
      {
        "id": "you_are_my_sunshine_2005",
        "title": "너는 내 운명",
        "meta": "박진표 감독 · 2005",
        "awards": "여우주연상(전도연)",
        "poster": "posters/you_are_my_sunshine_2005.jpg"
      },
      {
        "id": "welcome_to_dongmakgol_2005",
        "title": "웰컴 투 동막골",
        "meta": "박광현 감독 · 2005",
        "awards": "여우조연상(강혜정)",
        "poster": "posters/welcome_to_dongmakgol_2005.jpg"
      },
      {
        "id": "rules_of_dating_2005",
        "title": "연애의 목적",
        "meta": "한재림 감독 · 2005",
        "awards": "신인감독상",
        "poster": "posters/rules_of_dating_2005.jpg"
      }
    ]
  },
  {
    "id": "biff-06",
    "title": "06 부산국제영화제",
    "subtitle": "제11회 부산국제영화제 · 2006.10",
    "shortTitle": "11회 부산국제영화제",
    "date": "2006.10",
    "year": 2006,
    "trophy": "biff",
    "movies": [
      {
        "id": "betelnut_2006",
        "title": "Betelnut",
        "meta": "헝양시 감독 · 2006",
        "awards": "뉴 커런츠상",
        "poster": "posters/betelnut_2006.jpg"
      },
      {
        "id": "love_conquers_all_2006",
        "title": "Love Conquers All",
        "meta": "Tan Chui Mui 감독 · 2006",
        "awards": "뉴 커런츠상 · FIPRESCI상",
        "poster": "posters/love_conquers_all_2006.jpg"
      },
      {
        "id": "the_last_dining_table_2006",
        "title": "The Last Dining Table",
        "meta": "노경태 감독 · 2006",
        "awards": "NETPAC상",
        "poster": "posters/the_last_dining_table_2006.jpg"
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
      },
      {
        "id": "wallace_gromit_the_curse_of_the_were_rabbit_2005",
        "title": "월리스와 그로밋: 거대 토끼의 저주",
        "meta": "닉 파크 · Steve Box 감독 · 2005",
        "awards": "장편애니메이션상",
        "poster": "posters/wallace_gromit_the_curse_of_the_were_rabbit_2005.jpg"
      }
    ]
  },
  {
    "id": "bafta-06",
    "title": "06 BAFTA 시상식",
    "subtitle": "제59회 영국 아카데미 시상식(BAFTA) · 2006.02",
    "shortTitle": "59회 BAFTA",
    "date": "2006.02",
    "year": 2006,
    "trophy": "bafta",
    "movies": [
      {
        "id": "brokeback_mountain_2005",
        "title": "브로크백 마운틴",
        "meta": "리안 감독 · 2005",
        "awards": "작품상 · 감독상 · 남우조연상(제이크 질런홀) · 각본상",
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
        "awards": "여우주연상(리즈 위더스푼)",
        "poster": "posters/walk_the_line_2005.jpg"
      },
      {
        "id": "crash_2004",
        "title": "크래쉬",
        "meta": "폴 해기스 감독 · 2004",
        "awards": "여우조연상(탠디 뉴턴) · 각본상",
        "poster": "posters/crash_2004.jpg"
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
        "awards": "드라마 작품상 · 감독상 · 각본상",
        "poster": "posters/brokeback_mountain_2005.jpg"
      },
      {
        "id": "walk_the_line_2005",
        "title": "앙코르",
        "meta": "제임스 맨골드 감독 · 2005",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 남우주연상(호아킨 피닉스)",
        "poster": "posters/walk_the_line_2005.jpg"
      },
      {
        "id": "syriana_2005",
        "title": "시리아나",
        "meta": "스티븐 게이건 감독 · 2005",
        "awards": "남우조연상(조지 클루니)",
        "poster": "posters/syriana_2005.jpg"
      },
      {
        "id": "the_constant_gardener_2005",
        "title": "콘스탄트 가드너",
        "meta": "페르난두 메이렐리스 감독 · 2005",
        "awards": "여우조연상(레이철 바이스)",
        "poster": "posters/the_constant_gardener_2005.jpg"
      },
      {
        "id": "capote_2005",
        "title": "카포티",
        "meta": "베넷 밀러 감독 · 2005",
        "awards": "드라마 남우주연상(필립 시모어 호프먼)",
        "poster": "posters/capote_2005.jpg"
      },
      {
        "id": "transamerica_2005",
        "title": "트랜스아메리카",
        "meta": "던컨 터커 감독 · 2005",
        "awards": "드라마 여우주연상(펠리시티 허프만)",
        "poster": "posters/transamerica_2005.jpg"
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
      },
      {
        "id": "welcome_to_dongmakgol_2005",
        "title": "웰컴 투 동막골",
        "meta": "박광현 감독 · 2005",
        "awards": "남우조연상(임하룡) · 여우조연상(강혜정)",
        "poster": "posters/welcome_to_dongmakgol_2005.jpg"
      },
      {
        "id": "rules_of_dating_2005",
        "title": "연애의 목적",
        "meta": "한재림 감독 · 2005",
        "awards": "각본상",
        "poster": "posters/rules_of_dating_2005.jpg"
      },
      {
        "id": "marathon_2005",
        "title": "말아톤",
        "meta": "정윤철 감독 · 2005",
        "awards": "신인감독상",
        "poster": "posters/marathon_2005.jpg"
      },
      {
        "id": "the_aggressives_2005",
        "title": "태풍태양",
        "meta": "정재은 감독 · 2005",
        "awards": "신인남우상(천정명)",
        "poster": "posters/the_aggressives_2005.jpg"
      },
      {
        "id": "this_charming_girl_2004",
        "title": "여자, 정혜",
        "meta": "이윤기 감독 · 2004",
        "awards": "신인여우상(김지수)",
        "poster": "posters/this_charming_girl_2004.jpg"
      }
    ]
  },
  {
    "id": "daejong-05",
    "title": "05 대종상영화제",
    "subtitle": "제42회 대종상영화제 · 2005.10",
    "shortTitle": "42회 대종상영화제",
    "date": "2005.10",
    "year": 2005,
    "trophy": "daejong",
    "movies": [
      {
        "id": "marathon_2005",
        "title": "말아톤",
        "meta": "정윤철 감독 · 2005",
        "awards": "작품상 · 남우주연상(조승우) · 신인감독상",
        "poster": "posters/marathon_2005.jpg"
      },
      {
        "id": "rikidozan_2004",
        "title": "역도산",
        "meta": "송해성 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/rikidozan_2004.jpg"
      },
      {
        "id": "hypnotized_2005",
        "title": "얼굴없는 미녀",
        "meta": "김인식 감독 · 2005",
        "awards": "여우주연상(김혜수)",
        "poster": "posters/hypnotized_2005.jpg"
      },
      {
        "id": "a_bittersweet_life_2005",
        "title": "달콤한 인생",
        "meta": "김지운 감독 · 2005",
        "awards": "남우조연상(황정민)",
        "poster": "posters/a_bittersweet_life_2005.jpg"
      },
      {
        "id": "crying_fist_2005",
        "title": "주먹이 운다",
        "meta": "류승완 감독 · 2005",
        "awards": "여우조연상(나문희)",
        "poster": "posters/crying_fist_2005.jpg"
      }
    ]
  },
  {
    "id": "biff-05",
    "title": "05 부산국제영화제",
    "subtitle": "제10회 부산국제영화제 · 2005.10",
    "shortTitle": "10회 부산국제영화제",
    "date": "2005.10",
    "year": 2005,
    "trophy": "biff",
    "movies": [
      {
        "id": "grain_in_ear_2005",
        "title": "망종",
        "meta": "장률 감독 · 2005",
        "awards": "뉴 커런츠상",
        "poster": "posters/grain_in_ear_2005.jpg"
      },
      {
        "id": "the_unforgiven_2005",
        "title": "용서받지 못한 자",
        "meta": "윤종빈 감독 · 2005",
        "awards": "FIPRESCI상 · NETPAC상",
        "poster": "posters/the_unforgiven_2005.jpg"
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
    "id": "bafta-05",
    "title": "05 BAFTA 시상식",
    "subtitle": "제58회 영국 아카데미 시상식(BAFTA) · 2005.02",
    "shortTitle": "58회 BAFTA",
    "date": "2005.02",
    "year": 2005,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_aviator_2004",
        "title": "에비에이터",
        "meta": "마틴 스코세이지 감독 · 2004",
        "awards": "작품상 · 여우조연상(케이트 블란쳇)",
        "poster": "posters/the_aviator_2004.jpg"
      },
      {
        "id": "vera_drake_2004",
        "title": "베라 드레이크",
        "meta": "마이크 리 감독 · 2004",
        "awards": "감독상 · 여우주연상(이멜다 스탠턴)",
        "poster": "posters/vera_drake_2004.jpg"
      },
      {
        "id": "ray_2004",
        "title": "레이",
        "meta": "테일러 핵퍼드 감독 · 2004",
        "awards": "남우주연상(제이미 폭스)",
        "poster": "posters/ray_2004.jpg"
      },
      {
        "id": "closer_2004",
        "title": "클로저",
        "meta": "마이크 니컬스 감독 · 2004",
        "awards": "남우조연상(클라이브 오언)",
        "poster": "posters/closer_2004.jpg"
      },
      {
        "id": "eternal_sunshine_of_the_spotless_mind_2004",
        "title": "이터널 선샤인",
        "meta": "미셸 공드리 감독 · 2004",
        "awards": "각본상",
        "poster": "posters/eternal_sunshine_of_the_spotless_mind_2004.jpg"
      },
      {
        "id": "sideways_2004",
        "title": "사이드웨이",
        "meta": "알렉산더 페인 감독 · 2004",
        "awards": "각본상",
        "poster": "posters/sideways_2004.jpg"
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
        "awards": "작품상 · 감독상 · 여우주연상(힐러리 스왱크) · 남우조연상(모건 프리먼)",
        "poster": "posters/million_dollar_baby_2004.jpg"
      },
      {
        "id": "ray_2004",
        "title": "레이",
        "meta": "테일러 핵퍼드 감독 · 2004",
        "awards": "남우주연상(제이미 폭스)",
        "poster": "posters/ray_2004.jpg"
      },
      {
        "id": "eternal_sunshine_of_the_spotless_mind_2004",
        "title": "이터널 선샤인",
        "meta": "미셸 공드리 감독 · 2004",
        "awards": "각본상",
        "poster": "posters/eternal_sunshine_of_the_spotless_mind_2004.jpg"
      },
      {
        "id": "sideways_2004",
        "title": "사이드웨이",
        "meta": "알렉산더 페인 감독 · 2004",
        "awards": "각본상",
        "poster": "posters/sideways_2004.jpg"
      },
      {
        "id": "the_incredibles_2004",
        "title": "인크레더블",
        "meta": "브래드 버드 감독 · 2004",
        "awards": "장편애니메이션상",
        "poster": "posters/the_incredibles_2004.jpg"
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
    "id": "daejong-04",
    "title": "04 대종상영화제",
    "subtitle": "제41회 대종상영화제 · 2004.10",
    "shortTitle": "41회 대종상영화제",
    "date": "2004.10",
    "year": 2004,
    "trophy": "daejong",
    "movies": [
      {
        "id": "spring_summer_fall_winter_and_spring_2003",
        "title": "봄 여름 가을 겨울 그리고 봄",
        "meta": "김기덕 감독 · 2003",
        "awards": "작품상",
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
        "id": "a_good_lawyer_s_wife_2003",
        "title": "바람난 가족",
        "meta": "임상수 감독 · 2003",
        "awards": "여우주연상(문소리)",
        "poster": "posters/a_good_lawyer_s_wife_2003.jpg"
      },
      {
        "id": "silmido_2003",
        "title": "실미도",
        "meta": "강우석 감독 · 2003",
        "awards": "남우조연상(허준호)",
        "poster": "posters/silmido_2003.jpg"
      },
      {
        "id": "mr_handy_mr_hong_2004",
        "title": "어디선가 누군가에 무슨일이 생기면 틀림없이 나타난다 홍반장",
        "meta": "강석범 감독 · 2004",
        "awards": "여우조연상(김가연)",
        "poster": "posters/mr_handy_mr_hong_2004.jpg"
      },
      {
        "id": "the_big_swindle_2004",
        "title": "범죄의 재구성",
        "meta": "최동훈 감독 · 2004",
        "awards": "신인감독상",
        "poster": "posters/the_big_swindle_2004.jpg"
      }
    ]
  },
  {
    "id": "biff-04",
    "title": "04 부산국제영화제",
    "subtitle": "제9회 부산국제영화제 · 2004.10",
    "shortTitle": "9회 부산국제영화제",
    "date": "2004.10",
    "year": 2004,
    "trophy": "biff",
    "movies": [
      {
        "id": "this_charming_girl_2004",
        "title": "여자, 정혜",
        "meta": "이윤기 감독 · 2004",
        "awards": "뉴 커런츠상",
        "poster": "posters/this_charming_girl_2004.jpg"
      },
      {
        "id": "soap_opera_2004",
        "title": "Soap Opera",
        "meta": "Wu Ershan 감독 · 2004",
        "awards": "FIPRESCI상",
        "poster": "posters/soap_opera_2004.jpg"
      },
      {
        "id": "3_iron_2004",
        "title": "빈 집",
        "meta": "김기덕 감독 · 2004",
        "awards": "NETPAC상",
        "poster": "posters/3_iron_2004.jpg"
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
    "id": "bafta-04",
    "title": "04 BAFTA 시상식",
    "subtitle": "제57회 영국 아카데미 시상식(BAFTA) · 2004.02",
    "shortTitle": "57회 BAFTA",
    "date": "2004.02",
    "year": 2004,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_lord_of_the_rings_the_return_of_the_king_2003",
        "title": "반지의 제왕: 왕의 귀환",
        "meta": "피터 잭슨 감독 · 2003",
        "awards": "작품상 · 각본상",
        "poster": "posters/the_lord_of_the_rings_the_return_of_the_king_2003.jpg"
      },
      {
        "id": "master_and_commander_the_far_side_of_the_world_2003",
        "title": "마스터 앤드 커맨더: 위대한 정복자",
        "meta": "피터 위어 감독 · 2003",
        "awards": "감독상",
        "poster": "posters/master_and_commander_the_far_side_of_the_world_2003.jpg"
      },
      {
        "id": "lost_in_translation_2003",
        "title": "사랑도 통역이 되나요?",
        "meta": "소피아 코폴라 감독 · 2003",
        "awards": "남우주연상(빌 머리) · 여우주연상(스칼렛 요한슨)",
        "poster": "posters/lost_in_translation_2003.jpg"
      },
      {
        "id": "love_actually_2003",
        "title": "러브 액츄얼리",
        "meta": "리처드 커티스 감독 · 2003",
        "awards": "남우조연상(빌 나이)",
        "poster": "posters/love_actually_2003.jpg"
      },
      {
        "id": "cold_mountain_2003",
        "title": "콜드 마운틴",
        "meta": "앤서니 밍겔라 감독 · 2003",
        "awards": "여우조연상(러네이 젤위거)",
        "poster": "posters/cold_mountain_2003.jpg"
      },
      {
        "id": "the_station_agent_2003",
        "title": "스테이션 에이전트",
        "meta": "토머스 매카시 감독 · 2003",
        "awards": "각본상",
        "poster": "posters/the_station_agent_2003.jpg"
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
      },
      {
        "id": "finding_nemo_2003",
        "title": "니모를 찾아서",
        "meta": "앤드루 스탠턴 · 리 언크리치 감독 · 2003",
        "awards": "장편애니메이션상",
        "poster": "posters/finding_nemo_2003.jpg"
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
        "awards": "뮤지컬·코미디 작품상 · 각본상 · 뮤지컬·코미디 남우주연상(빌 머리)",
        "poster": "posters/lost_in_translation_2003.jpg"
      },
      {
        "id": "mystic_river_2003",
        "title": "미스틱 리버",
        "meta": "클린트 이스트우드 감독 · 2003",
        "awards": "남우조연상(팀 로빈스) · 드라마 남우주연상(숀 펜)",
        "poster": "posters/mystic_river_2003.jpg"
      },
      {
        "id": "cold_mountain_2003",
        "title": "콜드 마운틴",
        "meta": "앤서니 밍겔라 감독 · 2003",
        "awards": "여우조연상(러네이 젤위거)",
        "poster": "posters/cold_mountain_2003.jpg"
      },
      {
        "id": "monster_2003",
        "title": "몬스터",
        "meta": "패티 젱킨스 감독 · 2003",
        "awards": "드라마 여우주연상(샤를리즈 테론)",
        "poster": "posters/monster_2003.jpg"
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
    "id": "daejong-03",
    "title": "03 대종상영화제",
    "subtitle": "제40회 대종상영화제 · 2003.10",
    "shortTitle": "40회 대종상영화제",
    "date": "2003.10",
    "year": 2003,
    "trophy": "daejong",
    "movies": [
      {
        "id": "memories_of_murder_2003",
        "title": "살인의 추억",
        "meta": "봉준호 감독 · 2003",
        "awards": "작품상 · 감독상 · 남우주연상(송강호)",
        "poster": "posters/memories_of_murder_2003.jpg"
      },
      {
        "id": "addicted_2002",
        "title": "중독",
        "meta": "박영훈 감독 · 2002",
        "awards": "여우주연상(이미연)",
        "poster": "posters/addicted_2002.jpg"
      },
      {
        "id": "save_the_green_planet_2003",
        "title": "지구를 지켜라!",
        "meta": "장준환 감독 · 2003",
        "awards": "남우조연상(백윤식) · 신인감독상",
        "poster": "posters/save_the_green_planet_2003.jpg"
      },
      {
        "id": "jail_breakers_2002",
        "title": "광복절 특사",
        "meta": "김상진 감독 · 2002",
        "awards": "여우조연상(송윤아)",
        "poster": "posters/jail_breakers_2002.jpg"
      },
      {
        "id": "my_teacher_mr_kim_2003",
        "title": "선생 김봉두",
        "meta": "장규성 감독 · 2003",
        "awards": "각본상",
        "poster": "posters/my_teacher_mr_kim_2003.jpg"
      },
      {
        "id": "the_big_swindle_2004",
        "title": "범죄의 재구성",
        "meta": "최동훈 감독 · 2004",
        "awards": "각본상",
        "poster": "posters/the_big_swindle_2004.jpg"
      },
      {
        "id": "silmido_2003",
        "title": "실미도",
        "meta": "강우석 감독 · 2003",
        "awards": "각본상",
        "poster": "posters/silmido_2003.jpg"
      },
      {
        "id": "marathon_2005",
        "title": "말아톤",
        "meta": "정윤철 감독 · 2005",
        "awards": "각본상",
        "poster": "posters/marathon_2005.jpg"
      },
      {
        "id": "a_moment_to_remember_2004",
        "title": "내 머리 속의 지우개",
        "meta": "이재한 감독 · 2004",
        "awards": "각본상",
        "poster": "posters/a_moment_to_remember_2004.jpg"
      }
    ]
  },
  {
    "id": "biff-03",
    "title": "03 부산국제영화제",
    "subtitle": "제8회 부산국제영화제 · 2003.10",
    "shortTitle": "8회 부산국제영화제",
    "date": "2003.10",
    "year": 2003,
    "trophy": "biff",
    "movies": [
      {
        "id": "the_missing_2003",
        "title": "The Missing",
        "meta": "리캉성 감독 · 2003",
        "awards": "뉴 커런츠상",
        "poster": "posters/the_missing_2003.jpg"
      },
      {
        "id": "tiny_snowflakes_2003",
        "title": "Tiny Snowflakes",
        "meta": "Alireza Amini 감독 · 2003",
        "awards": "뉴 커런츠상",
        "poster": "posters/tiny_snowflakes_2003.jpg"
      },
      {
        "id": "deep_breath_2003",
        "title": "Deep Breath",
        "meta": "파르비즈 샤흐바지 감독 · 2003",
        "awards": "FIPRESCI상",
        "poster": "posters/deep_breath_2003.jpg"
      },
      {
        "id": "untold_scandal_2003",
        "title": "스캔들: 조선남녀상열지사",
        "meta": "이재용 감독 · 2003",
        "awards": "NETPAC상",
        "poster": "posters/untold_scandal_2003.jpg"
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
        "awards": "그랑프리 · 남우주연상(Muzaffer Özdemir)",
        "poster": "posters/uzak_2002.jpg"
      },
      {
        "id": "the_barbarian_invasions_2003",
        "title": "야만적 침략",
        "meta": "드니 아르캉 감독 · 2003",
        "awards": "여우주연상(마리조제 크로즈) · 각본상",
        "poster": "posters/the_barbarian_invasions_2003.jpg"
      },
      {
        "id": "at_five_in_the_afternoon_2003",
        "title": "At Five in the Afternoon",
        "meta": "사미라 마흐말바프 감독 · 2003",
        "awards": "심사위원상",
        "poster": "posters/at_five_in_the_afternoon_2003.jpg"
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
      },
      {
        "id": "spirited_away_2001",
        "title": "센과 치히로의 행방불명",
        "meta": "미야자키 하야오 감독 · 2001",
        "awards": "장편애니메이션상",
        "poster": "posters/spirited_away_2001.jpg"
      }
    ]
  },
  {
    "id": "bafta-03",
    "title": "03 BAFTA 시상식",
    "subtitle": "제56회 영국 아카데미 시상식(BAFTA) · 2003.02",
    "shortTitle": "56회 BAFTA",
    "date": "2003.02",
    "year": 2003,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_pianist_2002",
        "title": "피아니스트 (The Pianist)",
        "meta": "로만 폴란스키 감독 · 2002",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_pianist_2002.jpg"
      },
      {
        "id": "gangs_of_new_york_2002",
        "title": "갱스 오브 뉴욕",
        "meta": "마틴 스코세이지 감독 · 2002",
        "awards": "남우주연상(다니엘 데이 루이스)",
        "poster": "posters/gangs_of_new_york_2002.jpg"
      },
      {
        "id": "the_hours_2002",
        "title": "디 아워스",
        "meta": "스티븐 돌드리 감독 · 2002",
        "awards": "여우주연상(니콜 키드먼)",
        "poster": "posters/the_hours_2002.jpg"
      },
      {
        "id": "catch_me_if_you_can_2002",
        "title": "캐치 미 이프 유 캔",
        "meta": "스티븐 스필버그 감독 · 2002",
        "awards": "남우조연상(크리스토퍼 워컨)",
        "poster": "posters/catch_me_if_you_can_2002.jpg"
      },
      {
        "id": "chicago_2002",
        "title": "시카고",
        "meta": "롭 마셜 감독 · 2002",
        "awards": "여우조연상(캐서린 지타존스)",
        "poster": "posters/chicago_2002.jpg"
      },
      {
        "id": "talk_to_her_2002",
        "title": "그녀에게",
        "meta": "페드로 알모도바르 감독 · 2002",
        "awards": "각본상",
        "poster": "posters/talk_to_her_2002.jpg"
      },
      {
        "id": "adaptation_2002",
        "title": "어댑테이션",
        "meta": "스파이크 존스 감독 · 2002",
        "awards": "각본상",
        "poster": "posters/adaptation_2002.jpg"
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
    "id": "daejong-02",
    "title": "02 대종상영화제",
    "subtitle": "제39회 대종상영화제 · 2002.10",
    "shortTitle": "39회 대종상영화제",
    "date": "2002.10",
    "year": 2002,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_way_home_2002",
        "title": "집으로...",
        "meta": "이정향 감독 · 2002",
        "awards": "작품상",
        "poster": "posters/the_way_home_2002.jpg"
      },
      {
        "id": "failan_2001",
        "title": "파이란",
        "meta": "송해성 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/failan_2001.jpg"
      },
      {
        "id": "public_enemy_2002",
        "title": "공공의 적",
        "meta": "강우석 감독 · 2002",
        "awards": "남우주연상(설경구)",
        "poster": "posters/public_enemy_2002.jpg"
      },
      {
        "id": "my_sassy_girl_2001",
        "title": "엽기적인 그녀",
        "meta": "곽재용 감독 · 2001",
        "awards": "여우주연상(전지현)",
        "poster": "posters/my_sassy_girl_2001.jpg"
      },
      {
        "id": "2009_lost_memories_2002",
        "title": "2009 로스트메모리즈",
        "meta": "이시명 감독 · 2002",
        "awards": "남우조연상(Nakamura Tōru) · 신인감독상",
        "poster": "posters/2009_lost_memories_2002.jpg"
      },
      {
        "id": "address_unknown_2001",
        "title": "수취인불명",
        "meta": "김기덕 감독 · 2001",
        "awards": "여우조연상(방은진)",
        "poster": "posters/address_unknown_2001.jpg"
      }
    ]
  },
  {
    "id": "biff-02",
    "title": "02 부산국제영화제",
    "subtitle": "제7회 부산국제영화제 · 2002.10",
    "shortTitle": "7회 부산국제영화제",
    "date": "2002.10",
    "year": 2002,
    "trophy": "biff",
    "movies": [
      {
        "id": "jealousy_is_my_middle_name_2003",
        "title": "질투는 나의 힘",
        "meta": "박찬옥 감독 · 2003",
        "awards": "뉴 커런츠상",
        "poster": "posters/jealousy_is_my_middle_name_2003.jpg"
      },
      {
        "id": "the_rite_a_passion_2002",
        "title": "The Rite... A Passion",
        "meta": "K. N. T. Sastry 감독 · 2002",
        "awards": "뉴 커런츠상",
        "poster": "posters/the_rite_a_passion_2002.jpg"
      },
      {
        "id": "too_young_to_die_2002",
        "title": "Too Young to Die",
        "meta": "박진표 감독 · 2002",
        "awards": "FIPRESCI상",
        "poster": "posters/too_young_to_die_2002.jpg"
      },
      {
        "id": "road_movie_2002",
        "title": "로드 무비",
        "meta": "김인식 감독 · 2002",
        "awards": "NETPAC상",
        "poster": "posters/road_movie_2002.jpg"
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
      },
      {
        "id": "shrek_2001",
        "title": "슈렉",
        "meta": "앤드루 애덤슨 · 비키 젠슨 감독 · 2001",
        "awards": "장편애니메이션상",
        "poster": "posters/shrek_2001.jpg"
      }
    ]
  },
  {
    "id": "bafta-02",
    "title": "02 BAFTA 시상식",
    "subtitle": "제55회 영국 아카데미 시상식(BAFTA) · 2002.02",
    "shortTitle": "55회 BAFTA",
    "date": "2002.02",
    "year": 2002,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_lord_of_the_rings_the_fellowship_of_the_ring_2001",
        "title": "반지의 제왕: 반지 원정대",
        "meta": "피터 잭슨 감독 · 2001",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_lord_of_the_rings_the_fellowship_of_the_ring_2001.jpg"
      },
      {
        "id": "a_beautiful_mind_2001",
        "title": "뷰티풀 마인드",
        "meta": "론 하워드 감독 · 2001",
        "awards": "남우주연상(러셀 크로) · 여우조연상(제니퍼 코널리)",
        "poster": "posters/a_beautiful_mind_2001.jpg"
      },
      {
        "id": "iris_2001",
        "title": "아이리스",
        "meta": "리처드 에어 감독 · 2001",
        "awards": "여우주연상(주디 덴치)",
        "poster": "posters/iris_2001.jpg"
      },
      {
        "id": "moulin_rouge_2001",
        "title": "물랑 루즈",
        "meta": "배즈 루어먼 감독 · 2001",
        "awards": "남우조연상(짐 브로드벤트)",
        "poster": "posters/moulin_rouge_2001.jpg"
      },
      {
        "id": "amelie_2001",
        "title": "아멜리에",
        "meta": "장피에르 죄네 감독 · 2001",
        "awards": "각본상",
        "poster": "posters/amelie_2001.jpg"
      },
      {
        "id": "shrek_2001",
        "title": "슈렉",
        "meta": "앤드루 애덤슨 · 비키 젠슨 감독 · 2001",
        "awards": "각본상",
        "poster": "posters/shrek_2001.jpg"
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
    "id": "daejong-01",
    "title": "01 대종상영화제",
    "subtitle": "제38회 대종상영화제 · 2001.10",
    "shortTitle": "38회 대종상영화제",
    "date": "2001.10",
    "year": 2001,
    "trophy": "daejong",
    "movies": [
      {
        "id": "joint_security_area_2000",
        "title": "공동경비구역 JSA",
        "meta": "박찬욱 감독 · 2000",
        "awards": "작품상 · 남우주연상(송강호)",
        "poster": "posters/joint_security_area_2000.jpg"
      },
      {
        "id": "a_day_2001",
        "title": "하루",
        "meta": "Han Ji-seung 감독 · 2001",
        "awards": "감독상 · 여우주연상(고소영) · 여우조연상(Yoon So-jung)",
        "poster": "posters/a_day_2001.jpg"
      },
      {
        "id": "kilimanjaro_2001",
        "title": "킬리만자로",
        "meta": "오승욱 감독 · 2001",
        "awards": "남우조연상(정은표)",
        "poster": "posters/kilimanjaro_2001.jpg"
      },
      {
        "id": "tears_2000",
        "title": "눈물",
        "meta": "임상수 감독 · 2000",
        "awards": "신인감독상",
        "poster": "posters/tears_2000.jpg"
      },
      {
        "id": "bungee_jumping_of_their_own_2001",
        "title": "번지점프를 하다",
        "meta": "김대승 감독 · 2001",
        "awards": "각본상",
        "poster": "posters/bungee_jumping_of_their_own_2001.jpg"
      },
      {
        "id": "the_way_home_2002",
        "title": "집으로...",
        "meta": "이정향 감독 · 2002",
        "awards": "각본상",
        "poster": "posters/the_way_home_2002.jpg"
      },
      {
        "id": "my_sassy_girl_2001",
        "title": "엽기적인 그녀",
        "meta": "곽재용 감독 · 2001",
        "awards": "각본상",
        "poster": "posters/my_sassy_girl_2001.jpg"
      }
    ]
  },
  {
    "id": "biff-01",
    "title": "01 부산국제영화제",
    "subtitle": "제6회 부산국제영화제 · 2001.10",
    "shortTitle": "6회 부산국제영화제",
    "date": "2001.10",
    "year": 2001,
    "trophy": "biff",
    "movies": [
      {
        "id": "flower_island_2001",
        "title": "꽃섬",
        "meta": "송일곤 감독 · 2001",
        "awards": "뉴 커런츠상 · FIPRESCI상",
        "poster": "posters/flower_island_2001.jpg"
      },
      {
        "id": "one_fine_spring_day_2001",
        "title": "봄날은 간다",
        "meta": "허진호 감독 · 2001",
        "awards": "FIPRESCI상",
        "poster": "posters/one_fine_spring_day_2001.jpg"
      },
      {
        "id": "take_care_of_my_cat_2001",
        "title": "고양이를 부탁해",
        "meta": "정재은 감독 · 2001",
        "awards": "NETPAC상",
        "poster": "posters/take_care_of_my_cat_2001.jpg"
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
    "id": "bafta-01",
    "title": "01 BAFTA 시상식",
    "subtitle": "제54회 영국 아카데미 시상식(BAFTA) · 2001.02",
    "shortTitle": "54회 BAFTA",
    "date": "2001.02",
    "year": 2001,
    "trophy": "bafta",
    "movies": [
      {
        "id": "gladiator_2000",
        "title": "글래디에이터",
        "meta": "리들리 스콧 감독 · 2000",
        "awards": "작품상",
        "poster": "posters/gladiator_2000.jpg"
      },
      {
        "id": "crouching_tiger_hidden_dragon_2000",
        "title": "와호장룡",
        "meta": "리안 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/crouching_tiger_hidden_dragon_2000.jpg"
      },
      {
        "id": "billy_elliot_2000",
        "title": "빌리 엘리어트",
        "meta": "스티븐 돌드리 감독 · 2000",
        "awards": "남우주연상(제이미 벨) · 여우조연상(줄리 월터스)",
        "poster": "posters/billy_elliot_2000.jpg"
      },
      {
        "id": "erin_brockovich_2000",
        "title": "에린 브로코비치",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "여우주연상(줄리아 로버츠)",
        "poster": "posters/erin_brockovich_2000.jpg"
      },
      {
        "id": "traffic_2000",
        "title": "트래픽",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "남우조연상(베니시오 델 토로) · 각본상",
        "poster": "posters/traffic_2000.jpg"
      },
      {
        "id": "almost_famous_2000",
        "title": "올모스트 페이머스",
        "meta": "캐머런 크로 감독 · 2000",
        "awards": "각본상",
        "poster": "posters/almost_famous_2000.jpg"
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
    "id": "daejong-00",
    "title": "00 대종상영화제",
    "subtitle": "제37회 대종상영화제 · 2000.10",
    "shortTitle": "37회 대종상영화제",
    "date": "2000.10",
    "year": 2000,
    "trophy": "daejong",
    "movies": [
      {
        "id": "peppermint_candy_2000",
        "title": "박하사탕",
        "meta": "이창동 감독 · 2000",
        "awards": "작품상 · 감독상 · 여우조연상(김여진)",
        "poster": "posters/peppermint_candy_2000.jpg"
      },
      {
        "id": "phantom_the_submarine_1999",
        "title": "유령",
        "meta": "민병천 감독 · 1999",
        "awards": "남우주연상(최민수) · 신인감독상",
        "poster": "posters/phantom_the_submarine_1999.jpg"
      },
      {
        "id": "the_harmonium_in_my_memory_1999",
        "title": "내 마음의 풍금",
        "meta": "이영재 감독 · 1999",
        "awards": "여우주연상(전도연)",
        "poster": "posters/the_harmonium_in_my_memory_1999.jpg"
      },
      {
        "id": "happy_end_1999",
        "title": "해피엔드",
        "meta": "정지우 감독 · 1999",
        "awards": "남우조연상(주진모)",
        "poster": "posters/happy_end_1999.jpg"
      }
    ]
  },
  {
    "id": "biff-00",
    "title": "00 부산국제영화제",
    "subtitle": "제5회 부산국제영화제 · 2000.10",
    "shortTitle": "5회 부산국제영화제",
    "date": "2000.10",
    "year": 2000,
    "trophy": "biff",
    "movies": [
      {
        "id": "the_day_i_became_a_woman_2000",
        "title": "내가 여자가 된 날",
        "meta": "마르지예 메쉬키니 감독 · 2000",
        "awards": "뉴 커런츠상",
        "poster": "posters/the_day_i_became_a_woman_2000.jpg"
      },
      {
        "id": "sunflower_2000",
        "title": "해바라기",
        "meta": "유키사다 이사오 감독 · 2000",
        "awards": "FIPRESCI상",
        "poster": "posters/sunflower_2000.jpg"
      },
      {
        "id": "chunhyang_2000",
        "title": "춘향뎐",
        "meta": "임권택 감독 · 2000",
        "awards": "NETPAC상",
        "poster": "posters/chunhyang_2000.jpg"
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
    "id": "bafta-00",
    "title": "00 BAFTA 시상식",
    "subtitle": "제53회 영국 아카데미 시상식(BAFTA) · 2000.04",
    "shortTitle": "53회 BAFTA",
    "date": "2000.04",
    "year": 2000,
    "trophy": "bafta",
    "movies": [
      {
        "id": "american_beauty_1999",
        "title": "아메리칸 뷰티",
        "meta": "샘 멘디스 감독 · 1999",
        "awards": "작품상 · 남우주연상(케빈 스페이시) · 여우주연상(아네트 베닝)",
        "poster": "posters/american_beauty_1999.jpg"
      },
      {
        "id": "all_about_my_mother_1999",
        "title": "내 어머니의 모든 것",
        "meta": "페드로 알모도바르 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/all_about_my_mother_1999.jpg"
      },
      {
        "id": "the_talented_mr_ripley_1999",
        "title": "리플리",
        "meta": "앤서니 밍겔라 감독 · 1999",
        "awards": "남우조연상(주드 로)",
        "poster": "posters/the_talented_mr_ripley_1999.jpg"
      },
      {
        "id": "tea_with_mussolini_1999",
        "title": "무솔리니와 차 한 잔",
        "meta": "프란코 체피렐리 감독 · 1999",
        "awards": "여우조연상(매기 스미스)",
        "poster": "posters/tea_with_mussolini_1999.jpg"
      },
      {
        "id": "being_john_malkovich_1999",
        "title": "존 말코비치 되기",
        "meta": "스파이크 존스 감독 · 1999",
        "awards": "각본상",
        "poster": "posters/being_john_malkovich_1999.jpg"
      },
      {
        "id": "the_end_of_the_affair_1999",
        "title": "사랑의 슬픔 애수",
        "meta": "닐 조던 감독 · 1999",
        "awards": "각본상",
        "poster": "posters/the_end_of_the_affair_1999.jpg"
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
        "awards": "작품상 · 감독상 · 남우주연상(케빈 스페이시) · 각본상",
        "poster": "posters/american_beauty_1999.jpg"
      },
      {
        "id": "boys_don_t_cry_1999",
        "title": "소년은 울지 않는다",
        "meta": "킴벌리 피어스 감독 · 1999",
        "awards": "여우주연상(힐러리 스왱크)",
        "poster": "posters/boys_don_t_cry_1999.jpg"
      },
      {
        "id": "the_cider_house_rules_1999",
        "title": "사이더 하우스",
        "meta": "라세 할스트룀 감독 · 1999",
        "awards": "각본상",
        "poster": "posters/the_cider_house_rules_1999.jpg"
      },
      {
        "id": "girl_interrupted_1999",
        "title": "처음 만나는 자유",
        "meta": "제임스 맨골드 감독 · 1999",
        "awards": "여우조연상(안젤리나 졸리)",
        "poster": "posters/girl_interrupted_1999.jpg"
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
        "awards": "드라마 작품상 · 감독상 · 각본상",
        "poster": "posters/american_beauty_1999.jpg"
      },
      {
        "id": "toy_story_2_1999",
        "title": "토이 스토리 2",
        "meta": "존 래시터, 리 언크리치, 애쉬 브래넌 감독 · 1999",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/toy_story_2_1999.jpg"
      },
      {
        "id": "magnolia_1999",
        "title": "매그놀리아",
        "meta": "폴 토머스 앤더슨 감독 · 1999",
        "awards": "남우조연상(톰 크루즈)",
        "poster": "posters/magnolia_1999.jpg"
      },
      {
        "id": "girl_interrupted_1999",
        "title": "처음 만나는 자유",
        "meta": "제임스 맨골드 감독 · 1999",
        "awards": "여우조연상(안젤리나 졸리)",
        "poster": "posters/girl_interrupted_1999.jpg"
      },
      {
        "id": "the_hurricane_1999",
        "title": "허리케인 카터",
        "meta": "노먼 주이슨 감독 · 1999",
        "awards": "드라마 남우주연상(덴절 워싱턴)",
        "poster": "posters/the_hurricane_1999.jpg"
      },
      {
        "id": "boys_don_t_cry_1999",
        "title": "소년은 울지 않는다",
        "meta": "킴벌리 피어스 감독 · 1999",
        "awards": "드라마 여우주연상(힐러리 스왱크)",
        "poster": "posters/boys_don_t_cry_1999.jpg"
      },
      {
        "id": "man_on_the_moon_1999",
        "title": "맨 온 더 문",
        "meta": "밀로시 포르만 감독 · 1999",
        "awards": "뮤지컬·코미디 남우주연상(짐 캐리)",
        "poster": "posters/man_on_the_moon_1999.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-99",
    "title": "99 청룡영화제",
    "subtitle": "제20회 청룡영화상 · 1999.12",
    "shortTitle": "20회 청룡영화제",
    "date": "1999.12",
    "year": 1999,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "nowhere_to_hide_1999",
        "title": "인정사정 볼 것 없다",
        "meta": "이명세 감독 · 1999",
        "awards": "최우수작품상 · 남우조연상(장동건)",
        "poster": "posters/nowhere_to_hide_1999.jpg"
      },
      {
        "id": "shiri_1999",
        "title": "쉬리",
        "meta": "강제규 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/shiri_1999.jpg"
      },
      {
        "id": "city_of_the_rising_sun_1999",
        "title": "태양은 없다",
        "meta": "김성수 감독 · 1999",
        "awards": "남우주연상(이정재)",
        "poster": "posters/city_of_the_rising_sun_1999.jpg"
      },
      {
        "id": "the_harmonium_in_my_memory_1999",
        "title": "내 마음의 풍금",
        "meta": "이영재 감독 · 1999",
        "awards": "여우주연상(전도연) · 여우조연상(이미연) · 신인감독상",
        "poster": "posters/the_harmonium_in_my_memory_1999.jpg"
      },
      {
        "id": "art_museum_by_the_zoo_1998",
        "title": "미술관 옆 동물원",
        "meta": "이정향 감독 · 1998",
        "awards": "각본상",
        "poster": "posters/art_museum_by_the_zoo_1998.jpg"
      }
    ]
  },
  {
    "id": "biff-99",
    "title": "99 부산국제영화제",
    "subtitle": "제4회 부산국제영화제 · 1999.10",
    "shortTitle": "4회 부산국제영화제",
    "date": "1999.10",
    "year": 1999,
    "trophy": "biff",
    "movies": [
      {
        "id": "timeless_melody_1999",
        "title": "타임리스 멜로디",
        "meta": "오쿠하라 히로시 감독 · 1999",
        "awards": "뉴 커런츠상",
        "poster": "posters/timeless_melody_1999.jpg"
      },
      {
        "id": "the_cup_1999",
        "title": "컵",
        "meta": "Dzongsar Jamyang Khyentse Rinpoche 감독 · 1999",
        "awards": "FIPRESCI상",
        "poster": "posters/the_cup_1999.jpg"
      },
      {
        "id": "the_bird_who_stops_in_the_air_1999",
        "title": "새는 폐곡선을 그린다",
        "meta": "전수일 감독 · 1999",
        "awards": "NETPAC상",
        "poster": "posters/the_bird_who_stops_in_the_air_1999.jpg"
      }
    ]
  },
  {
    "id": "venice-99",
    "title": "99 베니스 국제영화제",
    "subtitle": "제56회 베네치아 국제영화제 · 1999.09",
    "shortTitle": "56회 베니스 국제영화제",
    "date": "1999.09",
    "year": 1999,
    "trophy": "venice",
    "movies": [
      {
        "id": "not_one_less_1999",
        "title": "책상 서랍 속의 동화",
        "meta": "장이머우 감독 · 1999",
        "awards": "황금사자상",
        "poster": "posters/not_one_less_1999.jpg"
      },
      {
        "id": "the_wind_will_carry_us_1999",
        "title": "바람이 우리를 데려다 주리라",
        "meta": "아바스 키아로스타미 감독 · 1999",
        "awards": "심사위원대상",
        "poster": "posters/the_wind_will_carry_us_1999.jpg"
      },
      {
        "id": "seventeen_years_1999",
        "title": "Seventeen Years",
        "meta": "장위안 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/seventeen_years_1999.jpg"
      },
      {
        "id": "topsy_turvy_1999",
        "title": "뒤죽박죽",
        "meta": "마이크 리 감독 · 1999",
        "awards": "남우주연상(짐 브로드벤트)",
        "poster": "posters/topsy_turvy_1999.jpg"
      },
      {
        "id": "une_liaison_pornographique_1999",
        "title": "포르노그래픽 어페어",
        "meta": "Frédéric Fonteyne 감독 · 1999",
        "awards": "여우주연상(나탈리 바이)",
        "poster": "posters/une_liaison_pornographique_1999.jpg"
      }
    ]
  },
  {
    "id": "cannes-99",
    "title": "99 칸 영화제",
    "subtitle": "제52회 칸 국제영화제 · 1999.05",
    "shortTitle": "52회 칸 영화제",
    "date": "1999.05",
    "year": 1999,
    "trophy": "cannes",
    "movies": [
      {
        "id": "rosetta_1999",
        "title": "로제타",
        "meta": "뤼크 다르덴 · 장피에르 다르덴 감독 · 1999",
        "awards": "황금종려상 · 여우주연상(에밀리 드켄)",
        "poster": "posters/rosetta_1999.jpg"
      },
      {
        "id": "humanite_1999",
        "title": "휴머니티",
        "meta": "브뤼노 뒤몽 감독 · 1999",
        "awards": "그랑프리 · 남우주연상(Emmanuel Schotté) · 여우주연상(세브린 카네일러)",
        "poster": "posters/humanite_1999.jpg"
      },
      {
        "id": "the_letter_1999",
        "title": "The Letter",
        "meta": "마노엘 드 올리베이라 감독 · 1999",
        "awards": "심사위원상",
        "poster": "posters/the_letter_1999.jpg"
      },
      {
        "id": "all_about_my_mother_1999",
        "title": "내 어머니의 모든 것",
        "meta": "페드로 알모도바르 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/all_about_my_mother_1999.jpg"
      },
      {
        "id": "moloch_1999",
        "title": "몰로취",
        "meta": "알렉산드르 소쿠로프 감독 · 1999",
        "awards": "각본상",
        "poster": "posters/moloch_1999.jpg"
      }
    ]
  },
  {
    "id": "bafta-99",
    "title": "99 BAFTA 시상식",
    "subtitle": "제52회 영국 아카데미 시상식(BAFTA) · 1999.04",
    "shortTitle": "52회 BAFTA",
    "date": "1999.04",
    "year": 1999,
    "trophy": "bafta",
    "movies": [
      {
        "id": "shakespeare_in_love_1998",
        "title": "셰익스피어 인 러브",
        "meta": "존 매든 감독 · 1998",
        "awards": "작품상 · 남우조연상(제프리 러시) · 여우조연상(주디 덴치)",
        "poster": "posters/shakespeare_in_love_1998.jpg"
      },
      {
        "id": "the_truman_show_1998",
        "title": "트루먼 쇼",
        "meta": "피터 위어 감독 · 1998",
        "awards": "감독상 · 각본상",
        "poster": "posters/the_truman_show_1998.jpg"
      },
      {
        "id": "life_is_beautiful_1997",
        "title": "인생은 아름다워 (Life Is Beautiful)",
        "meta": "로베르토 베니니 감독 · 1997",
        "awards": "남우주연상(로베르토 베니니)",
        "poster": "posters/life_is_beautiful_1997.jpg"
      },
      {
        "id": "elizabeth_1998",
        "title": "엘리자베스",
        "meta": "세자르 카푸르 감독 · 1998",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/elizabeth_1998.jpg"
      },
      {
        "id": "primary_colors_1998",
        "title": "프라이머리 컬러스",
        "meta": "마이크 니컬스 감독 · 1998",
        "awards": "각본상",
        "poster": "posters/primary_colors_1998.jpg"
      }
    ]
  },
  {
    "id": "daejong-99",
    "title": "99 대종상영화제",
    "subtitle": "제36회 대종상영화제 · 1999.04",
    "shortTitle": "36회 대종상영화제",
    "date": "1999.04",
    "year": 1999,
    "trophy": "daejong",
    "movies": [
      {
        "id": "spring_in_my_hometown_1998",
        "title": "아름다운 시절",
        "meta": "이광모 감독 · 1998",
        "awards": "작품상 · 감독상",
        "poster": "posters/spring_in_my_hometown_1998.jpg"
      },
      {
        "id": "shiri_1999",
        "title": "쉬리",
        "meta": "강제규 감독 · 1999",
        "awards": "남우주연상(최민식)",
        "poster": "posters/shiri_1999.jpg"
      },
      {
        "id": "art_museum_by_the_zoo_1998",
        "title": "미술관 옆 동물원",
        "meta": "이정향 감독 · 1998",
        "awards": "여우주연상(심은하) · 신인감독상",
        "poster": "posters/art_museum_by_the_zoo_1998.jpg"
      },
      {
        "id": "q12606177_1998",
        "title": "약속",
        "meta": "김유진 감독 · 1998",
        "awards": "남우조연상(정진영)",
        "poster": "posters/q12606177_1998.jpg"
      },
      {
        "id": "whispering_corridors_1998",
        "title": "여고괴담",
        "meta": "박기형 감독 · 1998",
        "awards": "여우조연상(이미연)",
        "poster": "posters/whispering_corridors_1998.jpg"
      },
      {
        "id": "christmas_in_august_1998",
        "title": "8월의 크리스마스",
        "meta": "허진호 감독 · 1998",
        "awards": "각본상 · 신인감독상",
        "poster": "posters/christmas_in_august_1998.jpg"
      },
      {
        "id": "q20652203_1998",
        "title": "가족시네마",
        "meta": "박철수 감독 · 1998",
        "awards": "각본상",
        "poster": "posters/q20652203_1998.jpg"
      }
    ]
  },
  {
    "id": "baeksang-99",
    "title": "99 백상예술대상",
    "subtitle": "제35회 백상예술대상 영화부문 · 1999.04",
    "shortTitle": "35회 백상예술대상",
    "date": "1999.04",
    "year": 1999,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "shiri_1999",
        "title": "쉬리",
        "meta": "강제규 감독 · 1999",
        "awards": "영화 대상(강제규) · 작품상 · 감독상 · 남자최우수연기상(최민식)",
        "poster": "posters/shiri_1999.jpg"
      },
      {
        "id": "q12606177_1998",
        "title": "약속",
        "meta": "김유진 감독 · 1998",
        "awards": "여자최우수연기상(전도연)",
        "poster": "posters/q12606177_1998.jpg"
      },
      {
        "id": "city_of_the_rising_sun_1999",
        "title": "태양은 없다",
        "meta": "김성수 감독 · 1999",
        "awards": "각본상",
        "poster": "posters/city_of_the_rising_sun_1999.jpg"
      },
      {
        "id": "spring_in_my_hometown_1998",
        "title": "아름다운 시절",
        "meta": "이광모 감독 · 1998",
        "awards": "신인감독상",
        "poster": "posters/spring_in_my_hometown_1998.jpg"
      },
      {
        "id": "art_museum_by_the_zoo_1998",
        "title": "미술관 옆 동물원",
        "meta": "이정향 감독 · 1998",
        "awards": "신인남우상(이성재)",
        "poster": "posters/art_museum_by_the_zoo_1998.jpg"
      },
      {
        "id": "white_valentine_1999",
        "title": "화이트 발렌타인",
        "meta": "양윤호 감독 · 1999",
        "awards": "신인여우상(전지현)",
        "poster": "posters/white_valentine_1999.jpg"
      }
    ]
  },
  {
    "id": "oscar-99",
    "title": "99 아카데미 시상식",
    "subtitle": "제71회 오스카 · 1999.03",
    "shortTitle": "71회 아카데미 시상식",
    "date": "1999.03",
    "year": 1999,
    "trophy": "oscar",
    "movies": [
      {
        "id": "shakespeare_in_love_1998",
        "title": "셰익스피어 인 러브",
        "meta": "존 매든 감독 · 1998",
        "awards": "작품상 · 여우주연상(귀네스 팰트로) · 여우조연상(주디 덴치) · 각본상",
        "poster": "posters/shakespeare_in_love_1998.jpg"
      },
      {
        "id": "saving_private_ryan_1998",
        "title": "라이언 일병 구하기",
        "meta": "스티븐 스필버그 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/saving_private_ryan_1998.jpg"
      },
      {
        "id": "life_is_beautiful_1997",
        "title": "인생은 아름다워 (Life Is Beautiful)",
        "meta": "로베르토 베니니 감독 · 1997",
        "awards": "남우주연상(로베르토 베니니)",
        "poster": "posters/life_is_beautiful_1997.jpg"
      },
      {
        "id": "affliction_1997",
        "title": "어플릭션",
        "meta": "폴 슈레이더 감독 · 1997",
        "awards": "남우조연상(제임스 코번)",
        "poster": "posters/affliction_1997.jpg"
      },
      {
        "id": "gods_and_monsters_1998",
        "title": "갓 앤 몬스터",
        "meta": "빌 콘던 감독 · 1998",
        "awards": "각본상",
        "poster": "posters/gods_and_monsters_1998.jpg"
      }
    ]
  },
  {
    "id": "berlin-99",
    "title": "99 베를린 국제영화제",
    "subtitle": "제49회 베를리날레 · 1999.02",
    "shortTitle": "49회 베를린 국제영화제",
    "date": "1999.02",
    "year": 1999,
    "trophy": "berlin",
    "movies": [
      {
        "id": "the_thin_red_line_1998",
        "title": "씬 레드 라인",
        "meta": "테런스 맬릭 감독 · 1998",
        "awards": "황금곰상",
        "poster": "posters/the_thin_red_line_1998.jpg"
      },
      {
        "id": "mifune_1999",
        "title": "미후네",
        "meta": "소렌 크라게 야콥슨 감독 · 1999",
        "awards": "심사위원대상",
        "poster": "posters/mifune_1999.jpg"
      },
      {
        "id": "the_hi_lo_country_1998",
        "title": "하이 로 컨츄리",
        "meta": "스티븐 프리어스 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/the_hi_lo_country_1998.jpg"
      },
      {
        "id": "nightshapes_1999",
        "title": "Nightshapes",
        "meta": "안드레아스 드레센 감독 · 1999",
        "awards": "남우주연상(미하엘 그비스데크)",
        "poster": "posters/nightshapes_1999.jpg"
      },
      {
        "id": "aimee_jaguar_1999",
        "title": "에이미와 야구아",
        "meta": "Max Färberböck 감독 · 1999",
        "awards": "여우주연상(율리아네 쾰러)",
        "poster": "posters/aimee_jaguar_1999.jpg"
      }
    ]
  },
  {
    "id": "globes-99",
    "title": "99 골든글로브 시상식",
    "subtitle": "제56회 골든글로브 · 1999.01",
    "shortTitle": "56회 골든글로브",
    "date": "1999.01",
    "year": 1999,
    "trophy": "globes",
    "movies": [
      {
        "id": "saving_private_ryan_1998",
        "title": "라이언 일병 구하기",
        "meta": "스티븐 스필버그 감독 · 1998",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/saving_private_ryan_1998.jpg"
      },
      {
        "id": "shakespeare_in_love_1998",
        "title": "셰익스피어 인 러브",
        "meta": "존 매든 감독 · 1998",
        "awards": "뮤지컬·코미디 작품상 · 각본상",
        "poster": "posters/shakespeare_in_love_1998.jpg"
      },
      {
        "id": "the_truman_show_1998",
        "title": "트루먼 쇼",
        "meta": "피터 위어 감독 · 1998",
        "awards": "드라마 남우주연상(짐 캐리) · 남우조연상(에드 해리스)",
        "poster": "posters/the_truman_show_1998.jpg"
      },
      {
        "id": "elizabeth_1998",
        "title": "엘리자베스",
        "meta": "세자르 카푸르 감독 · 1998",
        "awards": "드라마 여우주연상(케이트 블란쳇)",
        "poster": "posters/elizabeth_1998.jpg"
      },
      {
        "id": "little_voice_1998",
        "title": "작은 목소리",
        "meta": "Mark Herman 감독 · 1998",
        "awards": "뮤지컬·코미디 남우주연상(마이클 케인)",
        "poster": "posters/little_voice_1998.jpg"
      },
      {
        "id": "gods_and_monsters_1998",
        "title": "갓 앤 몬스터",
        "meta": "빌 콘던 감독 · 1998",
        "awards": "여우조연상(린 레드그레이브)",
        "poster": "posters/gods_and_monsters_1998.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-98",
    "title": "98 청룡영화제",
    "subtitle": "제19회 청룡영화상 · 1998.12",
    "shortTitle": "19회 청룡영화제",
    "date": "1998.12",
    "year": 1998,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "christmas_in_august_1998",
        "title": "8월의 크리스마스",
        "meta": "허진호 감독 · 1998",
        "awards": "최우수작품상 · 여우주연상(심은하) · 신인감독상",
        "poster": "posters/christmas_in_august_1998.jpg"
      },
      {
        "id": "the_power_of_kangwon_province_1998",
        "title": "강원도의 힘",
        "meta": "홍상수 감독 · 1998",
        "awards": "감독상 · 각본상",
        "poster": "posters/the_power_of_kangwon_province_1998.jpg"
      },
      {
        "id": "q12606177_1998",
        "title": "약속",
        "meta": "김유진 감독 · 1998",
        "awards": "남우주연상(박신양) · 남우조연상(정진영)",
        "poster": "posters/q12606177_1998.jpg"
      },
      {
        "id": "first_kiss_1998",
        "title": "키스할까요",
        "meta": "김태균 감독 · 1998",
        "awards": "여우조연상(유혜정)",
        "poster": "posters/first_kiss_1998.jpg"
      },
      {
        "id": "girls_night_out_1998",
        "title": "처녀들의 저녁식사",
        "meta": "임상수 감독 · 1998",
        "awards": "신인감독상",
        "poster": "posters/girls_night_out_1998.jpg"
      }
    ]
  },
  {
    "id": "biff-98",
    "title": "98 부산국제영화제",
    "subtitle": "제3회 부산국제영화제 · 1998.09",
    "shortTitle": "3회 부산국제영화제",
    "date": "1998.09",
    "year": 1998,
    "trophy": "biff",
    "movies": [
      {
        "id": "xiao_wu_1997",
        "title": "소무",
        "meta": "지아장커 감독 · 1997",
        "awards": "뉴 커런츠상",
        "poster": "posters/xiao_wu_1997.jpg"
      },
      {
        "id": "ikinai_1998",
        "title": "자살 관광버스",
        "meta": "시미즈 히로시 감독 · 1998",
        "awards": "FIPRESCI상",
        "poster": "posters/ikinai_1998.jpg"
      },
      {
        "id": "the_power_of_kangwon_province_1998",
        "title": "강원도의 힘",
        "meta": "홍상수 감독 · 1998",
        "awards": "NETPAC상",
        "poster": "posters/the_power_of_kangwon_province_1998.jpg"
      }
    ]
  },
  {
    "id": "venice-98",
    "title": "98 베니스 국제영화제",
    "subtitle": "제55회 베네치아 국제영화제 · 1998.09",
    "shortTitle": "55회 베니스 국제영화제",
    "date": "1998.09",
    "year": 1998,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_way_we_laughed_1998",
        "title": "우리가 웃는 법",
        "meta": "잔니 아멜리오 감독 · 1998",
        "awards": "황금사자상",
        "poster": "posters/the_way_we_laughed_1998.jpg"
      },
      {
        "id": "next_stop_paradise_1998",
        "title": "Terminus Paradis",
        "meta": "Lucian Pintilie 감독 · 1998",
        "awards": "심사위원대상",
        "poster": "posters/next_stop_paradise_1998.jpg"
      },
      {
        "id": "black_cat_white_cat_1998",
        "title": "검은 고양이 흰 고양이",
        "meta": "에미르 쿠스투리차 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/black_cat_white_cat_1998.jpg"
      },
      {
        "id": "hurlyburly_1998",
        "title": "Hurlyburly",
        "meta": "안소니 드라잔 감독 · 1998",
        "awards": "남우주연상(숀 펜)",
        "poster": "posters/hurlyburly_1998.jpg"
      },
      {
        "id": "place_vendome_1998",
        "title": "방돔 광장",
        "meta": "니콜 가르시아 감독 · 1998",
        "awards": "여우주연상(카트린 드뇌브)",
        "poster": "posters/place_vendome_1998.jpg"
      }
    ]
  },
  {
    "id": "cannes-98",
    "title": "98 칸 영화제",
    "subtitle": "제51회 칸 국제영화제 · 1998.05",
    "shortTitle": "51회 칸 영화제",
    "date": "1998.05",
    "year": 1998,
    "trophy": "cannes",
    "movies": [
      {
        "id": "eternity_and_a_day_1998",
        "title": "영원과 하루",
        "meta": "테오 앙겔로풀로스 감독 · 1998",
        "awards": "황금종려상",
        "poster": "posters/eternity_and_a_day_1998.jpg"
      },
      {
        "id": "life_is_beautiful_1997",
        "title": "인생은 아름다워 (Life Is Beautiful)",
        "meta": "로베르토 베니니 감독 · 1997",
        "awards": "그랑프리",
        "poster": "posters/life_is_beautiful_1997.jpg"
      },
      {
        "id": "the_celebration_1998",
        "title": "셀레브레이션",
        "meta": "토마스 빈터베르 감독 · 1998",
        "awards": "심사위원상",
        "poster": "posters/the_celebration_1998.jpg"
      },
      {
        "id": "class_trip_1998",
        "title": "Class Trip",
        "meta": "클로드 밀러 감독 · 1998",
        "awards": "심사위원상",
        "poster": "posters/class_trip_1998.jpg"
      },
      {
        "id": "the_general_1998",
        "title": "장군",
        "meta": "존 부어먼 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/the_general_1998.jpg"
      },
      {
        "id": "my_name_is_joe_1998",
        "title": "내 이름은 조",
        "meta": "켄 로치 감독 · 1998",
        "awards": "남우주연상(피터 멀런)",
        "poster": "posters/my_name_is_joe_1998.jpg"
      },
      {
        "id": "the_dreamlife_of_angels_1998",
        "title": "천사들이 꿈꾸는 세상",
        "meta": "에릭 존카 감독 · 1998",
        "awards": "여우주연상(엘로디 부셰즈)",
        "poster": "posters/the_dreamlife_of_angels_1998.jpg"
      },
      {
        "id": "henry_fool_1998",
        "title": "Henry Fool",
        "meta": "핼 하틀리 감독 · 1998",
        "awards": "각본상",
        "poster": "posters/henry_fool_1998.jpg"
      }
    ]
  },
  {
    "id": "bafta-98",
    "title": "98 BAFTA 시상식",
    "subtitle": "제51회 영국 아카데미 시상식(BAFTA) · 1998.04",
    "shortTitle": "51회 BAFTA",
    "date": "1998.04",
    "year": 1998,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_full_monty_1997",
        "title": "풀 몬티",
        "meta": "Peter Cattaneo 감독 · 1997",
        "awards": "작품상 · 남우주연상(로버트 칼라일) · 남우조연상(톰 윌킨슨)",
        "poster": "posters/the_full_monty_1997.jpg"
      },
      {
        "id": "romeo_juliet_1996",
        "title": "로미오와 줄리엣",
        "meta": "배즈 루어먼 감독 · 1996",
        "awards": "감독상 · 각본상",
        "poster": "posters/romeo_juliet_1996.jpg"
      },
      {
        "id": "mrs_brown_1997",
        "title": "미세스 브라운",
        "meta": "존 매든 감독 · 1997",
        "awards": "여우주연상(주디 덴치)",
        "poster": "posters/mrs_brown_1997.jpg"
      },
      {
        "id": "the_ice_storm_1997",
        "title": "아이스 스톰",
        "meta": "리안 감독 · 1997",
        "awards": "여우조연상(시고니 위버)",
        "poster": "posters/the_ice_storm_1997.jpg"
      },
      {
        "id": "nil_by_mouth_1997",
        "title": "닐 바이 마우스",
        "meta": "게리 올드먼 감독 · 1997",
        "awards": "각본상",
        "poster": "posters/nil_by_mouth_1997.jpg"
      }
    ]
  },
  {
    "id": "baeksang-98",
    "title": "98 백상예술대상",
    "subtitle": "제34회 백상예술대상 영화부문 · 1998.04",
    "shortTitle": "34회 백상예술대상",
    "date": "1998.04",
    "year": 1998,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "christmas_in_august_1998",
        "title": "8월의 크리스마스",
        "meta": "허진호 감독 · 1998",
        "awards": "작품상 · 여자최우수연기상(심은하) · 신인감독상",
        "poster": "posters/christmas_in_august_1998.jpg"
      },
      {
        "id": "q16159906_1997",
        "title": "블랙잭",
        "meta": "정지영 감독 · 1997",
        "awards": "감독상",
        "poster": "posters/q16159906_1997.jpg"
      },
      {
        "id": "q16173512_1997",
        "title": "할렐루야",
        "meta": "신승수 감독 · 1997",
        "awards": "남자최우수연기상(박중훈)",
        "poster": "posters/q16173512_1997.jpg"
      },
      {
        "id": "no_3_1997",
        "title": "넘버 3",
        "meta": "송능한 감독 · 1997",
        "awards": "각본상",
        "poster": "posters/no_3_1997.jpg"
      },
      {
        "id": "beat_1997",
        "title": "비트",
        "meta": "김성수 감독 · 1997",
        "awards": "신인남우상(임창정)",
        "poster": "posters/beat_1997.jpg"
      },
      {
        "id": "the_hole_1997",
        "title": "올가미",
        "meta": "김성홍 감독 · 1997",
        "awards": "신인여우상(최지우)",
        "poster": "posters/the_hole_1997.jpg"
      }
    ]
  },
  {
    "id": "oscar-98",
    "title": "98 아카데미 시상식",
    "subtitle": "제70회 오스카 · 1998.03",
    "shortTitle": "70회 아카데미 시상식",
    "date": "1998.03",
    "year": 1998,
    "trophy": "oscar",
    "movies": [
      {
        "id": "titanic_1997",
        "title": "타이타닉",
        "meta": "제임스 카메론 감독 · 1997",
        "awards": "작품상 · 감독상",
        "poster": "posters/titanic_1997.jpg"
      },
      {
        "id": "as_good_as_it_gets_1997",
        "title": "이보다 더 좋을 순 없다",
        "meta": "제임스 L. 브룩스 감독 · 1997",
        "awards": "남우주연상(잭 니콜슨) · 여우주연상(헬렌 헌트)",
        "poster": "posters/as_good_as_it_gets_1997.jpg"
      },
      {
        "id": "good_will_hunting_1997",
        "title": "굿 윌 헌팅",
        "meta": "거스 밴샌트 감독 · 1997",
        "awards": "남우조연상(로빈 윌리엄스) · 각본상",
        "poster": "posters/good_will_hunting_1997.jpg"
      },
      {
        "id": "l_a_confidential_1997",
        "title": "LA 컨피덴셜",
        "meta": "커티스 핸슨 감독 · 1997",
        "awards": "여우조연상(킴 베이싱어) · 각본상",
        "poster": "posters/l_a_confidential_1997.jpg"
      }
    ]
  },
  {
    "id": "berlin-98",
    "title": "98 베를린 국제영화제",
    "subtitle": "제48회 베를리날레 · 1998.02",
    "shortTitle": "48회 베를린 국제영화제",
    "date": "1998.02",
    "year": 1998,
    "trophy": "berlin",
    "movies": [
      {
        "id": "central_station_1998",
        "title": "중앙역",
        "meta": "바우테르 살리스 감독 · 1998",
        "awards": "황금곰상 · 여우주연상(페르난다 몬테네그루)",
        "poster": "posters/central_station_1998.jpg"
      },
      {
        "id": "wag_the_dog_1997",
        "title": "왝 더 독",
        "meta": "배리 레빈슨 감독 · 1997",
        "awards": "심사위원대상",
        "poster": "posters/wag_the_dog_1997.jpg"
      },
      {
        "id": "the_butcher_boy_1997",
        "title": "The Butcher Boy",
        "meta": "닐 조던 감독 · 1997",
        "awards": "감독상",
        "poster": "posters/the_butcher_boy_1997.jpg"
      },
      {
        "id": "jackie_brown_1997",
        "title": "재키 브라운",
        "meta": "쿠엔틴 타란티노 감독 · 1997",
        "awards": "남우주연상(새뮤얼 L. 잭슨)",
        "poster": "posters/jackie_brown_1997.jpg"
      }
    ]
  },
  {
    "id": "globes-98",
    "title": "98 골든글로브 시상식",
    "subtitle": "제55회 골든글로브 · 1998.01",
    "shortTitle": "55회 골든글로브",
    "date": "1998.01",
    "year": 1998,
    "trophy": "globes",
    "movies": [
      {
        "id": "titanic_1997",
        "title": "타이타닉",
        "meta": "제임스 카메론 감독 · 1997",
        "awards": "드라마 작품상 · 감독상",
        "poster": "posters/titanic_1997.jpg"
      },
      {
        "id": "as_good_as_it_gets_1997",
        "title": "이보다 더 좋을 순 없다",
        "meta": "제임스 L. 브룩스 감독 · 1997",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 남우주연상(잭 니콜슨)",
        "poster": "posters/as_good_as_it_gets_1997.jpg"
      },
      {
        "id": "ulee_s_gold_1997",
        "title": "율리스 골드",
        "meta": "Victor Nuñez 감독 · 1997",
        "awards": "드라마 남우주연상(피터 폰다)",
        "poster": "posters/ulee_s_gold_1997.jpg"
      },
      {
        "id": "mrs_brown_1997",
        "title": "미세스 브라운",
        "meta": "존 매든 감독 · 1997",
        "awards": "드라마 여우주연상(주디 덴치)",
        "poster": "posters/mrs_brown_1997.jpg"
      },
      {
        "id": "boogie_nights_1997",
        "title": "부기 나이트",
        "meta": "폴 토머스 앤더슨 감독 · 1997",
        "awards": "남우조연상(버트 레이놀즈)",
        "poster": "posters/boogie_nights_1997.jpg"
      },
      {
        "id": "l_a_confidential_1997",
        "title": "LA 컨피덴셜",
        "meta": "커티스 핸슨 감독 · 1997",
        "awards": "여우조연상(킴 베이싱어)",
        "poster": "posters/l_a_confidential_1997.jpg"
      },
      {
        "id": "good_will_hunting_1997",
        "title": "굿 윌 헌팅",
        "meta": "거스 밴샌트 감독 · 1997",
        "awards": "각본상",
        "poster": "posters/good_will_hunting_1997.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-97",
    "title": "97 청룡영화제",
    "subtitle": "제18회 청룡영화상 · 1997.12",
    "shortTitle": "18회 청룡영화제",
    "date": "1997.12",
    "year": 1997,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "green_fish_1997",
        "title": "초록물고기",
        "meta": "이창동 감독 · 1997",
        "awards": "최우수작품상 · 감독상 · 남우주연상(한석규)",
        "poster": "posters/green_fish_1997.jpg"
      },
      {
        "id": "downfall_1997",
        "title": "창",
        "meta": "임권택 감독 · 1997",
        "awards": "여우주연상(신은경) · 여우조연상(정경순)",
        "poster": "posters/downfall_1997.jpg"
      },
      {
        "id": "no_3_1997",
        "title": "넘버 3",
        "meta": "송능한 감독 · 1997",
        "awards": "남우조연상(송강호) · 각본상 · 신인감독상",
        "poster": "posters/no_3_1997.jpg"
      }
    ]
  },
  {
    "id": "daejong-97",
    "title": "97 대종상영화제",
    "subtitle": "제35회 대종상영화제 · 1997.10",
    "shortTitle": "35회 대종상영화제",
    "date": "1997.10",
    "year": 1997,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_contact_1997",
        "title": "접속",
        "meta": "장윤현 감독 · 1997",
        "awards": "작품상 · 각본상 · 신인감독상",
        "poster": "posters/the_contact_1997.jpg"
      },
      {
        "id": "q16159906_1997",
        "title": "블랙잭",
        "meta": "정지영 감독 · 1997",
        "awards": "감독상",
        "poster": "posters/q16159906_1997.jpg"
      },
      {
        "id": "green_fish_1997",
        "title": "초록물고기",
        "meta": "이창동 감독 · 1997",
        "awards": "남우주연상(한석규) · 여우주연상(심혜진) · 각본상",
        "poster": "posters/green_fish_1997.jpg"
      },
      {
        "id": "beat_1997",
        "title": "비트",
        "meta": "김성수 감독 · 1997",
        "awards": "남우조연상(임창정)",
        "poster": "posters/beat_1997.jpg"
      },
      {
        "id": "downfall_1997",
        "title": "창",
        "meta": "임권택 감독 · 1997",
        "awards": "여우조연상(정경순)",
        "poster": "posters/downfall_1997.jpg"
      }
    ]
  },
  {
    "id": "biff-97",
    "title": "97 부산국제영화제",
    "subtitle": "제2회 부산국제영화제 · 1997.10",
    "shortTitle": "2회 부산국제영화제",
    "date": "1997.10",
    "year": 1997,
    "trophy": "biff",
    "movies": [
      {
        "id": "motel_cactus_1997",
        "title": "모텔 선인장",
        "meta": "박기용 감독 · 1997",
        "awards": "뉴 커런츠상",
        "poster": "posters/motel_cactus_1997.jpg"
      },
      {
        "id": "made_in_hong_kong_1997",
        "title": "메이드 인 홍콩",
        "meta": "찬궈 감독 · 1997",
        "awards": "FIPRESCI상",
        "poster": "posters/made_in_hong_kong_1997.jpg"
      },
      {
        "id": "bad_movie_1997",
        "title": "나쁜 영화",
        "meta": "장선우 감독 · 1997",
        "awards": "NETPAC상",
        "poster": "posters/bad_movie_1997.jpg"
      }
    ]
  },
  {
    "id": "venice-97",
    "title": "97 베니스 국제영화제",
    "subtitle": "제54회 베네치아 국제영화제 · 1997.09",
    "shortTitle": "54회 베니스 국제영화제",
    "date": "1997.09",
    "year": 1997,
    "trophy": "venice",
    "movies": [
      {
        "id": "hana_bi_1997",
        "title": "하나비",
        "meta": "기타노 다케시 감독 · 1997",
        "awards": "황금사자상",
        "poster": "posters/hana_bi_1997.jpg"
      },
      {
        "id": "ovosodo_1997",
        "title": "Ovosodo",
        "meta": "파올로 비르지 감독 · 1997",
        "awards": "심사위원대상",
        "poster": "posters/ovosodo_1997.jpg"
      },
      {
        "id": "one_night_stand_1997",
        "title": "원 나이트 스탠드",
        "meta": "마이크 피기스 감독 · 1997",
        "awards": "남우주연상(웨슬리 스나이프스)",
        "poster": "posters/one_night_stand_1997.jpg"
      },
      {
        "id": "niagara_niagara_1997",
        "title": "Niagara, Niagara",
        "meta": "밥 고세 감독 · 1997",
        "awards": "여우주연상(로빈 터니)",
        "poster": "posters/niagara_niagara_1997.jpg"
      }
    ]
  },
  {
    "id": "cannes-97",
    "title": "97 칸 영화제",
    "subtitle": "제50회 칸 국제영화제 · 1997.05",
    "shortTitle": "50회 칸 영화제",
    "date": "1997.05",
    "year": 1997,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_eel_1997",
        "title": "우나기",
        "meta": "이마무라 쇼헤이 감독 · 1997",
        "awards": "황금종려상",
        "poster": "posters/the_eel_1997.jpg"
      },
      {
        "id": "taste_of_cherry_1997",
        "title": "체리 향기",
        "meta": "아바스 키아로스타미 감독 · 1997",
        "awards": "황금종려상",
        "poster": "posters/taste_of_cherry_1997.jpg"
      },
      {
        "id": "the_sweet_hereafter_1997",
        "title": "달콤한 후세",
        "meta": "애텀 이고이언 감독 · 1997",
        "awards": "그랑프리",
        "poster": "posters/the_sweet_hereafter_1997.jpg"
      },
      {
        "id": "western_1997",
        "title": "Western",
        "meta": "마누엘 프와리에 감독 · 1997",
        "awards": "심사위원상",
        "poster": "posters/western_1997.jpg"
      },
      {
        "id": "happy_together_1997",
        "title": "해피 투게더",
        "meta": "왕가위 감독 · 1997",
        "awards": "감독상",
        "poster": "posters/happy_together_1997.jpg"
      },
      {
        "id": "she_s_so_lovely_1997",
        "title": "더 홀",
        "meta": "닉 카사베티스 감독 · 1997",
        "awards": "남우주연상(숀 펜)",
        "poster": "posters/she_s_so_lovely_1997.jpg"
      },
      {
        "id": "nil_by_mouth_1997",
        "title": "닐 바이 마우스",
        "meta": "게리 올드먼 감독 · 1997",
        "awards": "여우주연상(캐시 버크)",
        "poster": "posters/nil_by_mouth_1997.jpg"
      },
      {
        "id": "the_ice_storm_1997",
        "title": "아이스 스톰",
        "meta": "리안 감독 · 1997",
        "awards": "각본상",
        "poster": "posters/the_ice_storm_1997.jpg"
      }
    ]
  },
  {
    "id": "bafta-97",
    "title": "97 BAFTA 시상식",
    "subtitle": "제50회 영국 아카데미 시상식(BAFTA) · 1997.04",
    "shortTitle": "50회 BAFTA",
    "date": "1997.04",
    "year": 1997,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_english_patient_1996",
        "title": "잉글리쉬 페이션트",
        "meta": "앤서니 밍겔라 감독 · 1996",
        "awards": "작품상 · 여우조연상(쥘리에트 비노슈) · 각본상",
        "poster": "posters/the_english_patient_1996.jpg"
      },
      {
        "id": "fargo_1996",
        "title": "파고",
        "meta": "조엘 코엔 · 이선 코엔 감독 · 1996",
        "awards": "감독상",
        "poster": "posters/fargo_1996.jpg"
      },
      {
        "id": "shine_1996",
        "title": "샤인",
        "meta": "스콧 힉스 감독 · 1996",
        "awards": "남우주연상(제프리 러시)",
        "poster": "posters/shine_1996.jpg"
      },
      {
        "id": "secrets_lies_1996",
        "title": "비밀과 거짓말",
        "meta": "마이크 리 감독 · 1996",
        "awards": "여우주연상(브렌다 블레신) · 각본상",
        "poster": "posters/secrets_lies_1996.jpg"
      },
      {
        "id": "the_crucible_1996",
        "title": "크루서블",
        "meta": "니콜라스 하이트너 감독 · 1996",
        "awards": "남우조연상(폴 스코필드)",
        "poster": "posters/the_crucible_1996.jpg"
      }
    ]
  },
  {
    "id": "baeksang-97",
    "title": "97 백상예술대상",
    "subtitle": "제33회 백상예술대상 영화부문 · 1997.03",
    "shortTitle": "33회 백상예술대상",
    "date": "1997.03",
    "year": 1997,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "green_fish_1997",
        "title": "초록물고기",
        "meta": "이창동 감독 · 1997",
        "awards": "작품상 · 남자최우수연기상(한석규) · 여자최우수연기상(심혜진) · 각본상 · 신인감독상",
        "poster": "posters/green_fish_1997.jpg"
      },
      {
        "id": "festival_1996",
        "title": "축제",
        "meta": "임권택 감독 · 1996",
        "awards": "감독상",
        "poster": "posters/festival_1996.jpg"
      },
      {
        "id": "q20825684_1996",
        "title": "유리",
        "meta": "양윤호 감독 · 1996",
        "awards": "신인남우상(박신양) · 신인여우상(이은정)",
        "poster": "posters/q20825684_1996.jpg"
      }
    ]
  },
  {
    "id": "oscar-97",
    "title": "97 아카데미 시상식",
    "subtitle": "제69회 오스카 · 1997.03",
    "shortTitle": "69회 아카데미 시상식",
    "date": "1997.03",
    "year": 1997,
    "trophy": "oscar",
    "movies": [
      {
        "id": "the_english_patient_1996",
        "title": "잉글리쉬 페이션트",
        "meta": "앤서니 밍겔라 감독 · 1996",
        "awards": "작품상 · 감독상 · 여우조연상(쥘리에트 비노슈)",
        "poster": "posters/the_english_patient_1996.jpg"
      },
      {
        "id": "shine_1996",
        "title": "샤인",
        "meta": "스콧 힉스 감독 · 1996",
        "awards": "남우주연상(제프리 러시)",
        "poster": "posters/shine_1996.jpg"
      },
      {
        "id": "fargo_1996",
        "title": "파고",
        "meta": "조엘 코엔 · 이선 코엔 감독 · 1996",
        "awards": "여우주연상(프랜시스 맥도먼드) · 각본상",
        "poster": "posters/fargo_1996.jpg"
      },
      {
        "id": "jerry_maguire_1996",
        "title": "제리 맥과이어",
        "meta": "캐머런 크로 감독 · 1996",
        "awards": "남우조연상(쿠바 구딩 주니어)",
        "poster": "posters/jerry_maguire_1996.jpg"
      },
      {
        "id": "sling_blade_1996",
        "title": "슬링 블레이드",
        "meta": "빌리 밥 손턴 감독 · 1996",
        "awards": "각본상",
        "poster": "posters/sling_blade_1996.jpg"
      }
    ]
  },
  {
    "id": "berlin-97",
    "title": "97 베를린 국제영화제",
    "subtitle": "제47회 베를리날레 · 1997.02",
    "shortTitle": "47회 베를린 국제영화제",
    "date": "1997.02",
    "year": 1997,
    "trophy": "berlin",
    "movies": [
      {
        "id": "the_people_vs_larry_flynt_1996",
        "title": "래리 플린트",
        "meta": "밀로시 포르만 감독 · 1996",
        "awards": "황금곰상",
        "poster": "posters/the_people_vs_larry_flynt_1996.jpg"
      },
      {
        "id": "the_river_1997",
        "title": "The River",
        "meta": "차이밍량 감독 · 1997",
        "awards": "심사위원대상",
        "poster": "posters/the_river_1997.jpg"
      },
      {
        "id": "port_djema_1997",
        "title": "Port Djema",
        "meta": "Éric Heumann 감독 · 1997",
        "awards": "감독상",
        "poster": "posters/port_djema_1997.jpg"
      },
      {
        "id": "romeo_juliet_1996",
        "title": "로미오와 줄리엣",
        "meta": "배즈 루어먼 감독 · 1996",
        "awards": "남우주연상(레오나르도 디카프리오)",
        "poster": "posters/romeo_juliet_1996.jpg"
      },
      {
        "id": "the_english_patient_1996",
        "title": "잉글리쉬 페이션트",
        "meta": "앤서니 밍겔라 감독 · 1996",
        "awards": "여우주연상(쥘리에트 비노슈)",
        "poster": "posters/the_english_patient_1996.jpg"
      }
    ]
  },
  {
    "id": "globes-97",
    "title": "97 골든글로브 시상식",
    "subtitle": "제54회 골든글로브 · 1997.01",
    "shortTitle": "54회 골든글로브",
    "date": "1997.01",
    "year": 1997,
    "trophy": "globes",
    "movies": [
      {
        "id": "the_english_patient_1996",
        "title": "잉글리쉬 페이션트",
        "meta": "앤서니 밍겔라 감독 · 1996",
        "awards": "드라마 작품상",
        "poster": "posters/the_english_patient_1996.jpg"
      },
      {
        "id": "evita_1996",
        "title": "에비타",
        "meta": "앨런 파커 감독 · 1996",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/evita_1996.jpg"
      },
      {
        "id": "the_people_vs_larry_flynt_1996",
        "title": "래리 플린트",
        "meta": "밀로시 포르만 감독 · 1996",
        "awards": "감독상 · 각본상",
        "poster": "posters/the_people_vs_larry_flynt_1996.jpg"
      },
      {
        "id": "shine_1996",
        "title": "샤인",
        "meta": "스콧 힉스 감독 · 1996",
        "awards": "드라마 남우주연상(제프리 러시)",
        "poster": "posters/shine_1996.jpg"
      },
      {
        "id": "secrets_lies_1996",
        "title": "비밀과 거짓말",
        "meta": "마이크 리 감독 · 1996",
        "awards": "드라마 여우주연상(브렌다 블레신)",
        "poster": "posters/secrets_lies_1996.jpg"
      },
      {
        "id": "jerry_maguire_1996",
        "title": "제리 맥과이어",
        "meta": "캐머런 크로 감독 · 1996",
        "awards": "뮤지컬·코미디 남우주연상(톰 크루즈)",
        "poster": "posters/jerry_maguire_1996.jpg"
      },
      {
        "id": "primal_fear_1996",
        "title": "프라이멀 피어",
        "meta": "그레고리 호블릿 감독 · 1996",
        "awards": "남우조연상(에드워드 노턴)",
        "poster": "posters/primal_fear_1996.jpg"
      },
      {
        "id": "the_mirror_has_two_faces_1996",
        "title": "로즈 앤 그레고리",
        "meta": "바브라 스트라이샌드 감독 · 1996",
        "awards": "여우조연상(로런 버콜)",
        "poster": "posters/the_mirror_has_two_faces_1996.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-96",
    "title": "96 청룡영화제",
    "subtitle": "제17회 청룡영화상 · 1996.12",
    "shortTitle": "17회 청룡영화제",
    "date": "1996.12",
    "year": 1996,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "festival_1996",
        "title": "축제",
        "meta": "임권택 감독 · 1996",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/festival_1996.jpg"
      },
      {
        "id": "a_petal_1996",
        "title": "꽃잎",
        "meta": "장선우 감독 · 1996",
        "awards": "남우주연상(문성근)",
        "poster": "posters/a_petal_1996.jpg"
      },
      {
        "id": "q16174291_1996",
        "title": "박봉곤 가출 사건",
        "meta": "김태균 감독 · 1996",
        "awards": "여우주연상(심혜진)",
        "poster": "posters/q16174291_1996.jpg"
      },
      {
        "id": "born_to_kill_1996",
        "title": "본투킬",
        "meta": "장현수 감독 · 1996",
        "awards": "남우조연상(김학철)",
        "poster": "posters/born_to_kill_1996.jpg"
      },
      {
        "id": "the_day_a_pig_fell_into_the_well_1996",
        "title": "돼지가 우물에 빠진 날",
        "meta": "홍상수 감독 · 1996",
        "awards": "여우조연상(조은숙) · 신인감독상",
        "poster": "posters/the_day_a_pig_fell_into_the_well_1996.jpg"
      },
      {
        "id": "q16176755_1996",
        "title": "코르셋",
        "meta": "정병각 감독 · 1996",
        "awards": "각본상",
        "poster": "posters/q16176755_1996.jpg"
      },
      {
        "id": "the_gingko_bed_1996",
        "title": "은행나무 침대",
        "meta": "강제규 감독 · 1996",
        "awards": "신인감독상",
        "poster": "posters/the_gingko_bed_1996.jpg"
      }
    ]
  },
  {
    "id": "daejong-96",
    "title": "96 대종상영화제",
    "subtitle": "제34회 대종상영화제 · 1996.10",
    "shortTitle": "34회 대종상영화제",
    "date": "1996.10",
    "year": 1996,
    "trophy": "daejong",
    "movies": [
      {
        "id": "henequen_1996",
        "title": "애니깽",
        "meta": "김호선 감독 · 1996",
        "awards": "작품상 · 감독상 · 여우조연상(김청)",
        "poster": "posters/henequen_1996.jpg"
      },
      {
        "id": "the_terrorist_1995",
        "title": "테러리스트",
        "meta": "김영빈 감독 · 1995",
        "awards": "남우주연상(최민수)",
        "poster": "posters/the_terrorist_1995.jpg"
      },
      {
        "id": "the_gingko_bed_1996",
        "title": "은행나무 침대",
        "meta": "강제규 감독 · 1996",
        "awards": "여우주연상(심혜진) · 신인감독상",
        "poster": "posters/the_gingko_bed_1996.jpg"
      },
      {
        "id": "q16192047_1996",
        "title": "학생부군신위",
        "meta": "박철수 감독 · 1996",
        "awards": "남우조연상(김일우) · 각본상",
        "poster": "posters/q16192047_1996.jpg"
      },
      {
        "id": "q16261215_1996",
        "title": "나에게 오라",
        "meta": "김영빈 감독 · 1996",
        "awards": "각본상",
        "poster": "posters/q16261215_1996.jpg"
      },
      {
        "id": "q16178859_1995",
        "title": "개같은 날의 오후",
        "meta": "이민용 감독 · 1995",
        "awards": "신인감독상",
        "poster": "posters/q16178859_1995.jpg"
      }
    ]
  },
  {
    "id": "biff-96",
    "title": "96 부산국제영화제",
    "subtitle": "제1회 부산국제영화제 · 1996.09",
    "shortTitle": "1회 부산국제영화제",
    "date": "1996.09",
    "year": 1996,
    "trophy": "biff",
    "movies": [
      {
        "id": "rain_clouds_over_wushan_1995",
        "title": "무산의 비구름",
        "meta": "장밍 감독 · 1995",
        "awards": "뉴 커런츠상",
        "poster": "posters/rain_clouds_over_wushan_1995.jpg"
      },
      {
        "id": "three_friends_1996",
        "title": "세 친구",
        "meta": "임순례 감독 · 1996",
        "awards": "NETPAC상",
        "poster": "posters/three_friends_1996.jpg"
      }
    ]
  },
  {
    "id": "venice-96",
    "title": "96 베니스 국제영화제",
    "subtitle": "제53회 베네치아 국제영화제 · 1996.09",
    "shortTitle": "53회 베니스 국제영화제",
    "date": "1996.09",
    "year": 1996,
    "trophy": "venice",
    "movies": [
      {
        "id": "michael_collins_1996",
        "title": "마이클 콜린스",
        "meta": "닐 조던 감독 · 1996",
        "awards": "황금사자상 · 남우주연상(리암 니슨)",
        "poster": "posters/michael_collins_1996.jpg"
      },
      {
        "id": "brigands_1996",
        "title": "불한당들",
        "meta": "오타르 이오셀리아니 감독 · 1996",
        "awards": "심사위원대상",
        "poster": "posters/brigands_1996.jpg"
      },
      {
        "id": "ponette_1996",
        "title": "뽀네뜨",
        "meta": "자크 두아용 감독 · 1996",
        "awards": "여우주연상(빅투아르 티비솔)",
        "poster": "posters/ponette_1996.jpg"
      }
    ]
  },
  {
    "id": "cannes-96",
    "title": "96 칸 영화제",
    "subtitle": "제49회 칸 국제영화제 · 1996.05",
    "shortTitle": "49회 칸 영화제",
    "date": "1996.05",
    "year": 1996,
    "trophy": "cannes",
    "movies": [
      {
        "id": "secrets_lies_1996",
        "title": "비밀과 거짓말",
        "meta": "마이크 리 감독 · 1996",
        "awards": "황금종려상 · 여우주연상(브렌다 블레신)",
        "poster": "posters/secrets_lies_1996.jpg"
      },
      {
        "id": "breaking_the_waves_1996",
        "title": "브레이킹 더 웨이브",
        "meta": "라르스 폰 트리에르 감독 · 1996",
        "awards": "그랑프리",
        "poster": "posters/breaking_the_waves_1996.jpg"
      },
      {
        "id": "crash_1996",
        "title": "크래쉬 (Crash)",
        "meta": "데이비드 크로넌버그 감독 · 1996",
        "awards": "심사위원상",
        "poster": "posters/crash_1996.jpg"
      },
      {
        "id": "fargo_1996",
        "title": "파고",
        "meta": "조엘 코엔 · 이선 코엔 감독 · 1996",
        "awards": "감독상",
        "poster": "posters/fargo_1996.jpg"
      },
      {
        "id": "the_eighth_day_1996",
        "title": "제8요일",
        "meta": "자코 반도르말 감독 · 1996",
        "awards": "남우주연상(다니엘 오퇴유)",
        "poster": "posters/the_eighth_day_1996.jpg"
      },
      {
        "id": "a_self_made_hero_1996",
        "title": "위선적 영웅",
        "meta": "자크 오디아르 감독 · 1996",
        "awards": "각본상",
        "poster": "posters/a_self_made_hero_1996.jpg"
      }
    ]
  },
  {
    "id": "bafta-96",
    "title": "96 BAFTA 시상식",
    "subtitle": "제49회 영국 아카데미 시상식(BAFTA) · 1996.04",
    "shortTitle": "49회 BAFTA",
    "date": "1996.04",
    "year": 1996,
    "trophy": "bafta",
    "movies": [
      {
        "id": "sense_and_sensibility_1995",
        "title": "센스 앤 센서빌리티",
        "meta": "리안 감독 · 1995",
        "awards": "작품상 · 여우주연상(에마 톰프슨) · 여우조연상(케이트 윈슬렛)",
        "poster": "posters/sense_and_sensibility_1995.jpg"
      },
      {
        "id": "il_postino_the_postman_1994",
        "title": "일 포스티노",
        "meta": "마이클 래드퍼드 감독 · 1994",
        "awards": "감독상",
        "poster": "posters/il_postino_the_postman_1994.jpg"
      },
      {
        "id": "the_madness_of_king_george_1994",
        "title": "조지 왕의 광기",
        "meta": "니콜라스 하이트너 감독 · 1994",
        "awards": "남우주연상(나이절 호손)",
        "poster": "posters/the_madness_of_king_george_1994.jpg"
      },
      {
        "id": "rob_roy_1995",
        "title": "롭 로이",
        "meta": "마이클 카튼-존스 감독 · 1995",
        "awards": "남우조연상(팀 로스)",
        "poster": "posters/rob_roy_1995.jpg"
      },
      {
        "id": "the_usual_suspects_1995",
        "title": "유주얼 서스펙트",
        "meta": "브라이언 싱어 감독 · 1995",
        "awards": "각본상",
        "poster": "posters/the_usual_suspects_1995.jpg"
      },
      {
        "id": "trainspotting_1996",
        "title": "트레인스포팅",
        "meta": "대니 보일 감독 · 1996",
        "awards": "각본상",
        "poster": "posters/trainspotting_1996.jpg"
      }
    ]
  },
  {
    "id": "baeksang-96",
    "title": "96 백상예술대상",
    "subtitle": "제32회 백상예술대상 영화부문 · 1996.03",
    "shortTitle": "32회 백상예술대상",
    "date": "1996.03",
    "year": 1996,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "q16192047_1996",
        "title": "학생부군신위",
        "meta": "박철수 감독 · 1996",
        "awards": "영화 대상(박철수) · 작품상 · 감독상",
        "poster": "posters/q16192047_1996.jpg"
      },
      {
        "id": "runaway_1995",
        "title": "런어웨이",
        "meta": "김성수 감독 · 1995",
        "awards": "남자최우수연기상(이경영)",
        "poster": "posters/runaway_1995.jpg"
      },
      {
        "id": "q16261501_1995",
        "title": "무소의 뿔처럼 혼자서 가라",
        "meta": "오병철 감독 · 1995",
        "awards": "여자최우수연기상(심혜진)",
        "poster": "posters/q16261501_1995.jpg"
      },
      {
        "id": "a_single_spark_1995",
        "title": "아름다운 청년 전태일",
        "meta": "박광수 감독 · 1995",
        "awards": "각본상 · 신인여우상(김선재)",
        "poster": "posters/a_single_spark_1995.jpg"
      },
      {
        "id": "q16178859_1995",
        "title": "개같은 날의 오후",
        "meta": "이민용 감독 · 1995",
        "awards": "신인감독상",
        "poster": "posters/q16178859_1995.jpg"
      },
      {
        "id": "the_gingko_bed_1996",
        "title": "은행나무 침대",
        "meta": "강제규 감독 · 1996",
        "awards": "신인남우상(한석규)",
        "poster": "posters/the_gingko_bed_1996.jpg"
      }
    ]
  },
  {
    "id": "oscar-96",
    "title": "96 아카데미 시상식",
    "subtitle": "제68회 오스카 · 1996.03",
    "shortTitle": "68회 아카데미 시상식",
    "date": "1996.03",
    "year": 1996,
    "trophy": "oscar",
    "movies": [
      {
        "id": "braveheart_1995",
        "title": "브레이브하트",
        "meta": "멜 깁슨 감독 · 1995",
        "awards": "작품상 · 감독상",
        "poster": "posters/braveheart_1995.jpg"
      },
      {
        "id": "leaving_las_vegas_1995",
        "title": "라스베가스를 떠나며",
        "meta": "마이크 피기스 감독 · 1995",
        "awards": "남우주연상(니콜라스 케이지)",
        "poster": "posters/leaving_las_vegas_1995.jpg"
      },
      {
        "id": "dead_man_walking_1995",
        "title": "데드 맨 워킹",
        "meta": "팀 로빈스 감독 · 1995",
        "awards": "여우주연상(수전 서랜던)",
        "poster": "posters/dead_man_walking_1995.jpg"
      },
      {
        "id": "the_usual_suspects_1995",
        "title": "유주얼 서스펙트",
        "meta": "브라이언 싱어 감독 · 1995",
        "awards": "남우조연상(케빈 스페이시) · 각본상",
        "poster": "posters/the_usual_suspects_1995.jpg"
      },
      {
        "id": "mighty_aphrodite_1995",
        "title": "마이티 아프로디테",
        "meta": "우디 앨런 감독 · 1995",
        "awards": "여우조연상(미라 소르비노)",
        "poster": "posters/mighty_aphrodite_1995.jpg"
      },
      {
        "id": "sense_and_sensibility_1995",
        "title": "센스 앤 센서빌리티",
        "meta": "리안 감독 · 1995",
        "awards": "각본상",
        "poster": "posters/sense_and_sensibility_1995.jpg"
      }
    ]
  },
  {
    "id": "berlin-96",
    "title": "96 베를린 국제영화제",
    "subtitle": "제46회 베를리날레 · 1996.02",
    "shortTitle": "46회 베를린 국제영화제",
    "date": "1996.02",
    "year": 1996,
    "trophy": "berlin",
    "movies": [
      {
        "id": "sense_and_sensibility_1995",
        "title": "센스 앤 센서빌리티",
        "meta": "리안 감독 · 1995",
        "awards": "황금곰상",
        "poster": "posters/sense_and_sensibility_1995.jpg"
      },
      {
        "id": "all_things_fair_1995",
        "title": "아름다운 청춘",
        "meta": "보 비데르베리 감독 · 1995",
        "awards": "심사위원대상",
        "poster": "posters/all_things_fair_1995.jpg"
      },
      {
        "id": "richard_iii_1995",
        "title": "리차드 3세",
        "meta": "리처드 론크레인 감독 · 1995",
        "awards": "감독상",
        "poster": "posters/richard_iii_1995.jpg"
      },
      {
        "id": "the_sun_has_ears_1996",
        "title": "The Sun Has Ears",
        "meta": "Yim Ho 감독 · 1996",
        "awards": "감독상",
        "poster": "posters/the_sun_has_ears_1996.jpg"
      },
      {
        "id": "dead_man_walking_1995",
        "title": "데드 맨 워킹",
        "meta": "팀 로빈스 감독 · 1995",
        "awards": "남우주연상(숀 펜)",
        "poster": "posters/dead_man_walking_1995.jpg"
      },
      {
        "id": "my_man_1996",
        "title": "My Man",
        "meta": "베르트랑 블리에 감독 · 1996",
        "awards": "여우주연상(아누크 그랭베르)",
        "poster": "posters/my_man_1996.jpg"
      }
    ]
  },
  {
    "id": "globes-96",
    "title": "96 골든글로브 시상식",
    "subtitle": "제53회 골든글로브 · 1996.01",
    "shortTitle": "53회 골든글로브",
    "date": "1996.01",
    "year": 1996,
    "trophy": "globes",
    "movies": [
      {
        "id": "sense_and_sensibility_1995",
        "title": "센스 앤 센서빌리티",
        "meta": "리안 감독 · 1995",
        "awards": "드라마 작품상 · 각본상",
        "poster": "posters/sense_and_sensibility_1995.jpg"
      },
      {
        "id": "babe_1995",
        "title": "꼬마돼지 베이브",
        "meta": "Chris Noonan 감독 · 1995",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/babe_1995.jpg"
      },
      {
        "id": "braveheart_1995",
        "title": "브레이브하트",
        "meta": "멜 깁슨 감독 · 1995",
        "awards": "감독상",
        "poster": "posters/braveheart_1995.jpg"
      },
      {
        "id": "leaving_las_vegas_1995",
        "title": "라스베가스를 떠나며",
        "meta": "마이크 피기스 감독 · 1995",
        "awards": "드라마 남우주연상(니콜라스 케이지)",
        "poster": "posters/leaving_las_vegas_1995.jpg"
      },
      {
        "id": "casino_1995",
        "title": "카지노",
        "meta": "마틴 스코세이지 감독 · 1995",
        "awards": "드라마 여우주연상(샤론 스톤)",
        "poster": "posters/casino_1995.jpg"
      },
      {
        "id": "get_shorty_1995",
        "title": "겟 쇼티",
        "meta": "배리 소넌펠드 감독 · 1995",
        "awards": "뮤지컬·코미디 남우주연상(존 트라볼타)",
        "poster": "posters/get_shorty_1995.jpg"
      },
      {
        "id": "12_monkeys_1995",
        "title": "12 몽키즈",
        "meta": "테리 길리엄 감독 · 1995",
        "awards": "남우조연상(브래드 피트)",
        "poster": "posters/12_monkeys_1995.jpg"
      },
      {
        "id": "mighty_aphrodite_1995",
        "title": "마이티 아프로디테",
        "meta": "우디 앨런 감독 · 1995",
        "awards": "여우조연상(미라 소르비노)",
        "poster": "posters/mighty_aphrodite_1995.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-95",
    "title": "95 청룡영화제",
    "subtitle": "제16회 청룡영화상 · 1995.12",
    "shortTitle": "16회 청룡영화제",
    "date": "1995.12",
    "year": 1995,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "a_single_spark_1995",
        "title": "아름다운 청년 전태일",
        "meta": "박광수 감독 · 1995",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/a_single_spark_1995.jpg"
      },
      {
        "id": "the_terrorist_1995",
        "title": "테러리스트",
        "meta": "김영빈 감독 · 1995",
        "awards": "남우주연상(최민수) · 남우조연상(허준호)",
        "poster": "posters/the_terrorist_1995.jpg"
      },
      {
        "id": "q16164120_1995",
        "title": "닥터 봉",
        "meta": "이광훈 감독 · 1995",
        "awards": "여우주연상(김혜수)",
        "poster": "posters/q16164120_1995.jpg"
      },
      {
        "id": "301_302_1995",
        "title": "301 302",
        "meta": "박철수 감독 · 1995",
        "awards": "여우주연상(방은진) · 각본상",
        "poster": "posters/301_302_1995.jpg"
      },
      {
        "id": "q16178859_1995",
        "title": "개같은 날의 오후",
        "meta": "이민용 감독 · 1995",
        "awards": "여우조연상(송옥숙) · 신인감독상",
        "poster": "posters/q16178859_1995.jpg"
      }
    ]
  },
  {
    "id": "daejong-95",
    "title": "95 대종상영화제",
    "subtitle": "제33회 대종상영화제 · 1995.10",
    "shortTitle": "33회 대종상영화제",
    "date": "1995.10",
    "year": 1995,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_eternal_empire_1994",
        "title": "영원한 제국",
        "meta": "박종원 감독 · 1994",
        "awards": "작품상 · 감독상 · 남우조연상(최종원)",
        "poster": "posters/the_eternal_empire_1994.jpg"
      },
      {
        "id": "the_taebaek_mountains_1994",
        "title": "태백산맥",
        "meta": "임권택 감독 · 1994",
        "awards": "남우주연상(김갑수) · 여우조연상(정경순)",
        "poster": "posters/the_taebaek_mountains_1994.jpg"
      },
      {
        "id": "how_to_top_my_wife_1994",
        "title": "마누라 죽이기",
        "meta": "강우석 감독 · 1994",
        "awards": "여우주연상(최진실)",
        "poster": "posters/how_to_top_my_wife_1994.jpg"
      },
      {
        "id": "q16169680_1994",
        "title": "장미빛 인생",
        "meta": "이원식 감독 · 1994",
        "awards": "각본상",
        "poster": "posters/q16169680_1994.jpg"
      },
      {
        "id": "to_you_from_me_1994",
        "title": "너에게 나를 보낸다",
        "meta": "장선우 감독 · 1994",
        "awards": "각본상",
        "poster": "posters/to_you_from_me_1994.jpg"
      },
      {
        "id": "out_to_the_world_1994",
        "title": "세상 밖으로",
        "meta": "여균동 감독 · 1994",
        "awards": "신인감독상",
        "poster": "posters/out_to_the_world_1994.jpg"
      }
    ]
  },
  {
    "id": "venice-95",
    "title": "95 베니스 국제영화제",
    "subtitle": "제52회 베네치아 국제영화제 · 1995.09",
    "shortTitle": "52회 베니스 국제영화제",
    "date": "1995.09",
    "year": 1995,
    "trophy": "venice",
    "movies": [
      {
        "id": "cyclo_1995",
        "title": "씨클로",
        "meta": "쩐아잉흥 감독 · 1995",
        "awards": "황금사자상",
        "poster": "posters/cyclo_1995.jpg"
      },
      {
        "id": "god_s_comedy_1995",
        "title": "God's Comedy",
        "meta": "주앙 세자르 몬테이루 감독 · 1995",
        "awards": "심사위원대상",
        "poster": "posters/god_s_comedy_1995.jpg"
      },
      {
        "id": "the_star_maker_1995",
        "title": "스타 메이커",
        "meta": "주세페 토르나토레 감독 · 1995",
        "awards": "심사위원대상",
        "poster": "posters/the_star_maker_1995.jpg"
      },
      {
        "id": "deathmaker_1995",
        "title": "Deathmaker",
        "meta": "로무알트 카마카 감독 · 1995",
        "awards": "남우주연상(Götz George)",
        "poster": "posters/deathmaker_1995.jpg"
      },
      {
        "id": "la_ceremonie_1995",
        "title": "의식",
        "meta": "클로드 샤브롤 감독 · 1995",
        "awards": "여우주연상(상드린 보네르)",
        "poster": "posters/la_ceremonie_1995.jpg"
      }
    ]
  },
  {
    "id": "cannes-95",
    "title": "95 칸 영화제",
    "subtitle": "제48회 칸 국제영화제 · 1995.05",
    "shortTitle": "48회 칸 영화제",
    "date": "1995.05",
    "year": 1995,
    "trophy": "cannes",
    "movies": [
      {
        "id": "underground_1995",
        "title": "언더그라운드",
        "meta": "에미르 쿠스투리차 감독 · 1995",
        "awards": "황금종려상",
        "poster": "posters/underground_1995.jpg"
      },
      {
        "id": "ulysses_gaze_1995",
        "title": "율리시즈의 시선",
        "meta": "테오 앙겔로풀로스 감독 · 1995",
        "awards": "그랑프리",
        "poster": "posters/ulysses_gaze_1995.jpg"
      },
      {
        "id": "don_t_forget_you_re_going_to_die_1995",
        "title": "Don't Forget You're Going to Die",
        "meta": "그자비에 보부아 감독 · 1995",
        "awards": "심사위원상",
        "poster": "posters/don_t_forget_you_re_going_to_die_1995.jpg"
      },
      {
        "id": "carrington_1995",
        "title": "캐링턴",
        "meta": "크리스토퍼 햄프턴 감독 · 1995",
        "awards": "심사위원상 · 남우주연상(조너선 프라이스)",
        "poster": "posters/carrington_1995.jpg"
      },
      {
        "id": "la_haine_1995",
        "title": "증오",
        "meta": "마티외 카소비츠 감독 · 1995",
        "awards": "감독상",
        "poster": "posters/la_haine_1995.jpg"
      },
      {
        "id": "the_madness_of_king_george_1994",
        "title": "조지 왕의 광기",
        "meta": "니콜라스 하이트너 감독 · 1994",
        "awards": "여우주연상(헬렌 미렌)",
        "poster": "posters/the_madness_of_king_george_1994.jpg"
      }
    ]
  },
  {
    "id": "bafta-95",
    "title": "95 BAFTA 시상식",
    "subtitle": "제48회 영국 아카데미 시상식(BAFTA) · 1995.04",
    "shortTitle": "48회 BAFTA",
    "date": "1995.04",
    "year": 1995,
    "trophy": "bafta",
    "movies": [
      {
        "id": "four_weddings_and_a_funeral_1994",
        "title": "네 번의 결혼식과 한 번의 장례식",
        "meta": "마이크 뉴웰 감독 · 1994",
        "awards": "작품상 · 감독상 · 남우주연상(휴 그랜트) · 여우조연상(크리스틴 스콧 토머스)",
        "poster": "posters/four_weddings_and_a_funeral_1994.jpg"
      },
      {
        "id": "the_client_1994",
        "title": "의뢰인",
        "meta": "조엘 슈마허 감독 · 1994",
        "awards": "여우주연상(수전 서랜던)",
        "poster": "posters/the_client_1994.jpg"
      },
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "남우조연상(새뮤얼 L. 잭슨) · 각본상",
        "poster": "posters/pulp_fiction_1994.jpg"
      },
      {
        "id": "quiz_show_1994",
        "title": "퀴즈 쇼",
        "meta": "로버트 레드퍼드 감독 · 1994",
        "awards": "각본상",
        "poster": "posters/quiz_show_1994.jpg"
      }
    ]
  },
  {
    "id": "baeksang-95",
    "title": "95 백상예술대상",
    "subtitle": "제31회 백상예술대상 영화부문 · 1995.03",
    "shortTitle": "31회 백상예술대상",
    "date": "1995.03",
    "year": 1995,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "life_and_death_of_the_hollywood_kid_1994",
        "title": "헐리우드 키드의 생애",
        "meta": "정지영 감독 · 1994",
        "awards": "영화 대상 · 작품상 · 감독상",
        "poster": "posters/life_and_death_of_the_hollywood_kid_1994.jpg"
      },
      {
        "id": "the_taebaek_mountains_1994",
        "title": "태백산맥",
        "meta": "임권택 감독 · 1994",
        "awards": "남자최우수연기상(김갑수)",
        "poster": "posters/the_taebaek_mountains_1994.jpg"
      },
      {
        "id": "q16169680_1994",
        "title": "장미빛 인생",
        "meta": "이원식 감독 · 1994",
        "awards": "여자최우수연기상(최명길) · 각본상 · 신인감독상",
        "poster": "posters/q16169680_1994.jpg"
      },
      {
        "id": "q16174693_1994",
        "title": "젊은 남자",
        "meta": "배창호 감독 · 1994",
        "awards": "신인남우상(이정재)",
        "poster": "posters/q16174693_1994.jpg"
      },
      {
        "id": "to_you_from_me_1994",
        "title": "너에게 나를 보낸다",
        "meta": "장선우 감독 · 1994",
        "awards": "신인여우상(정선경)",
        "poster": "posters/to_you_from_me_1994.jpg"
      }
    ]
  },
  {
    "id": "oscar-95",
    "title": "95 아카데미 시상식",
    "subtitle": "제67회 오스카 · 1995.03",
    "shortTitle": "67회 아카데미 시상식",
    "date": "1995.03",
    "year": 1995,
    "trophy": "oscar",
    "movies": [
      {
        "id": "forrest_gump_1994",
        "title": "포레스트 검프",
        "meta": "로버트 저메키스 감독 · 1994",
        "awards": "작품상 · 감독상 · 남우주연상(톰 행크스) · 각본상",
        "poster": "posters/forrest_gump_1994.jpg"
      },
      {
        "id": "blue_sky_1994",
        "title": "블루 스카이",
        "meta": "토니 리처드슨 감독 · 1994",
        "awards": "여우주연상(제시카 랭)",
        "poster": "posters/blue_sky_1994.jpg"
      },
      {
        "id": "ed_wood_1994",
        "title": "에드 우드",
        "meta": "팀 버턴 감독 · 1994",
        "awards": "남우조연상(마틴 랜다우)",
        "poster": "posters/ed_wood_1994.jpg"
      },
      {
        "id": "bullets_over_broadway_1994",
        "title": "브로드웨이를 쏴라",
        "meta": "우디 앨런 감독 · 1994",
        "awards": "여우조연상(다이앤 위스트)",
        "poster": "posters/bullets_over_broadway_1994.jpg"
      },
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "각본상",
        "poster": "posters/pulp_fiction_1994.jpg"
      }
    ]
  },
  {
    "id": "berlin-95",
    "title": "95 베를린 국제영화제",
    "subtitle": "제45회 베를리날레 · 1995.02",
    "shortTitle": "45회 베를린 국제영화제",
    "date": "1995.02",
    "year": 1995,
    "trophy": "berlin",
    "movies": [
      {
        "id": "the_bait_1995",
        "title": "라빠",
        "meta": "베르트랑 타베르니에 감독 · 1995",
        "awards": "황금곰상",
        "poster": "posters/the_bait_1995.jpg"
      },
      {
        "id": "smoke_1995",
        "title": "스모크",
        "meta": "웨인 왕 감독 · 1995",
        "awards": "심사위원대상",
        "poster": "posters/smoke_1995.jpg"
      },
      {
        "id": "before_sunrise_1995",
        "title": "비포 선라이즈",
        "meta": "리처드 링클레이터 감독 · 1995",
        "awards": "감독상",
        "poster": "posters/before_sunrise_1995.jpg"
      },
      {
        "id": "nobody_s_fool_1994",
        "title": "노스바스의 추억",
        "meta": "로버트 벤턴 감독 · 1994",
        "awards": "남우주연상(폴 뉴먼)",
        "poster": "posters/nobody_s_fool_1994.jpg"
      },
      {
        "id": "summer_snow_1995",
        "title": "여인사십",
        "meta": "허안화 감독 · 1995",
        "awards": "여우주연상(샤오팡팡)",
        "poster": "posters/summer_snow_1995.jpg"
      }
    ]
  },
  {
    "id": "globes-95",
    "title": "95 골든글로브 시상식",
    "subtitle": "제52회 골든글로브 · 1995.01",
    "shortTitle": "52회 골든글로브",
    "date": "1995.01",
    "year": 1995,
    "trophy": "globes",
    "movies": [
      {
        "id": "forrest_gump_1994",
        "title": "포레스트 검프",
        "meta": "로버트 저메키스 감독 · 1994",
        "awards": "드라마 작품상 · 감독상 · 드라마 남우주연상(톰 행크스)",
        "poster": "posters/forrest_gump_1994.jpg"
      },
      {
        "id": "the_lion_king_1994",
        "title": "라이온 킹",
        "meta": "로저 알러스 · 롭 민코프 감독 · 1994",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/the_lion_king_1994.jpg"
      },
      {
        "id": "blue_sky_1994",
        "title": "블루 스카이",
        "meta": "토니 리처드슨 감독 · 1994",
        "awards": "드라마 여우주연상(제시카 랭)",
        "poster": "posters/blue_sky_1994.jpg"
      },
      {
        "id": "four_weddings_and_a_funeral_1994",
        "title": "네 번의 결혼식과 한 번의 장례식",
        "meta": "마이크 뉴웰 감독 · 1994",
        "awards": "뮤지컬·코미디 남우주연상(휴 그랜트)",
        "poster": "posters/four_weddings_and_a_funeral_1994.jpg"
      },
      {
        "id": "ed_wood_1994",
        "title": "에드 우드",
        "meta": "팀 버턴 감독 · 1994",
        "awards": "남우조연상(마틴 랜다우)",
        "poster": "posters/ed_wood_1994.jpg"
      },
      {
        "id": "bullets_over_broadway_1994",
        "title": "브로드웨이를 쏴라",
        "meta": "우디 앨런 감독 · 1994",
        "awards": "여우조연상(다이앤 위스트)",
        "poster": "posters/bullets_over_broadway_1994.jpg"
      },
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "각본상",
        "poster": "posters/pulp_fiction_1994.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-94",
    "title": "94 청룡영화제",
    "subtitle": "제15회 청룡영화상 · 1994.12",
    "shortTitle": "15회 청룡영화제",
    "date": "1994.12",
    "year": 1994,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "the_taebaek_mountains_1994",
        "title": "태백산맥",
        "meta": "임권택 감독 · 1994",
        "awards": "최우수작품상 · 남우조연상(김갑수) · 여우조연상(정경순)",
        "poster": "posters/the_taebaek_mountains_1994.jpg"
      },
      {
        "id": "to_you_from_me_1994",
        "title": "너에게 나를 보낸다",
        "meta": "장선우 감독 · 1994",
        "awards": "감독상 · 남우주연상(문성근)",
        "poster": "posters/to_you_from_me_1994.jpg"
      },
      {
        "id": "q15129600_1994",
        "title": "게임의 법칙",
        "meta": "장현수 감독 · 1994",
        "awards": "남우주연상(박중훈)",
        "poster": "posters/q15129600_1994.jpg"
      },
      {
        "id": "q16169680_1994",
        "title": "장미빛 인생",
        "meta": "이원식 감독 · 1994",
        "awards": "여우주연상(최명길) · 각본상 · 신인감독상",
        "poster": "posters/q16169680_1994.jpg"
      }
    ]
  },
  {
    "id": "daejong-94",
    "title": "94 대종상영화제",
    "subtitle": "제32회 대종상영화제 · 1994.10",
    "shortTitle": "32회 대종상영화제",
    "date": "1994.10",
    "year": 1994,
    "trophy": "daejong",
    "movies": [
      {
        "id": "the_story_of_two_women_1994",
        "title": "두 여자 이야기",
        "meta": "이정국 감독 · 1994",
        "awards": "작품상 · 여우조연상(남수정) · 각본상 · 신인감독상",
        "poster": "posters/the_story_of_two_women_1994.jpg"
      },
      {
        "id": "hwa_om_kyung_1993",
        "title": "화엄경",
        "meta": "장선우 감독 · 1993",
        "awards": "감독상 · 각본상",
        "poster": "posters/hwa_om_kyung_1993.jpg"
      },
      {
        "id": "two_cops_1993",
        "title": "투캅스",
        "meta": "강우석 감독 · 1993",
        "awards": "남우주연상(안성기 · 박중훈)",
        "poster": "posters/two_cops_1993.jpg"
      },
      {
        "id": "q16724770_1994",
        "title": "만무방",
        "meta": "엄종선 감독 · 1994",
        "awards": "여우주연상(윤정희)",
        "poster": "posters/q16724770_1994.jpg"
      },
      {
        "id": "q19603697_1994",
        "title": "증발",
        "meta": "신상옥 감독 · 1994",
        "awards": "남우조연상(신성일)",
        "poster": "posters/q19603697_1994.jpg"
      }
    ]
  },
  {
    "id": "venice-94",
    "title": "94 베니스 국제영화제",
    "subtitle": "제51회 베네치아 국제영화제 · 1994.09",
    "shortTitle": "51회 베니스 국제영화제",
    "date": "1994.09",
    "year": 1994,
    "trophy": "venice",
    "movies": [
      {
        "id": "before_the_rain_1994",
        "title": "비포 더 레인",
        "meta": "밀초 만체프스키 감독 · 1994",
        "awards": "황금사자상",
        "poster": "posters/before_the_rain_1994.jpg"
      },
      {
        "id": "vive_l_amour_1994",
        "title": "애정만세",
        "meta": "차이밍량 감독 · 1994",
        "awards": "황금사자상",
        "poster": "posters/vive_l_amour_1994.jpg"
      },
      {
        "id": "natural_born_killers_1994",
        "title": "올리버 스톤의 킬러",
        "meta": "올리버 스톤 감독 · 1994",
        "awards": "심사위원대상",
        "poster": "posters/natural_born_killers_1994.jpg"
      },
      {
        "id": "in_the_heat_of_the_sun_1994",
        "title": "햇빛 쏟아지던 날들",
        "meta": "장원 감독 · 1994",
        "awards": "남우주연상(Xia Yu)",
        "poster": "posters/in_the_heat_of_the_sun_1994.jpg"
      },
      {
        "id": "two_brothers_my_sister_1994",
        "title": "Três Irmãos",
        "meta": "Teresa Villaverde 감독 · 1994",
        "awards": "여우주연상(마리아 데 메데이로주)",
        "poster": "posters/two_brothers_my_sister_1994.jpg"
      },
      {
        "id": "little_odessa_1994",
        "title": "비열한 거리",
        "meta": "제임스 그레이 감독 · 1994",
        "awards": "여우주연상(버네사 레드그레이브)",
        "poster": "posters/little_odessa_1994.jpg"
      }
    ]
  },
  {
    "id": "cannes-94",
    "title": "94 칸 영화제",
    "subtitle": "제47회 칸 국제영화제 · 1994.05",
    "shortTitle": "47회 칸 영화제",
    "date": "1994.05",
    "year": 1994,
    "trophy": "cannes",
    "movies": [
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "황금종려상",
        "poster": "posters/pulp_fiction_1994.jpg"
      },
      {
        "id": "burnt_by_the_sun_1994",
        "title": "위선의 태양",
        "meta": "니키타 미할코프 감독 · 1994",
        "awards": "그랑프리",
        "poster": "posters/burnt_by_the_sun_1994.jpg"
      },
      {
        "id": "to_live_1994",
        "title": "인생",
        "meta": "장이머우 감독 · 1994",
        "awards": "그랑프리 · 남우주연상(거유)",
        "poster": "posters/to_live_1994.jpg"
      },
      {
        "id": "la_reine_margot_1994",
        "title": "여왕 마고",
        "meta": "파트리스 셰로 감독 · 1994",
        "awards": "심사위원상 · 여우주연상(비르나 리시)",
        "poster": "posters/la_reine_margot_1994.jpg"
      },
      {
        "id": "caro_diario_1993",
        "title": "나의 즐거운 일기",
        "meta": "난니 모레티 감독 · 1993",
        "awards": "감독상",
        "poster": "posters/caro_diario_1993.jpg"
      },
      {
        "id": "dead_tired_1994",
        "title": "엄청난 피곤",
        "meta": "미셸 블랑 감독 · 1994",
        "awards": "각본상",
        "poster": "posters/dead_tired_1994.jpg"
      }
    ]
  },
  {
    "id": "bafta-94",
    "title": "94 BAFTA 시상식",
    "subtitle": "제47회 영국 아카데미 시상식(BAFTA) · 1994.04",
    "shortTitle": "47회 BAFTA",
    "date": "1994.04",
    "year": 1994,
    "trophy": "bafta",
    "movies": [
      {
        "id": "schindler_s_list_1993",
        "title": "쉰들러 리스트",
        "meta": "스티븐 스필버그 감독 · 1993",
        "awards": "작품상 · 감독상 · 남우조연상(레이프 파인스) · 각본상",
        "poster": "posters/schindler_s_list_1993.jpg"
      },
      {
        "id": "the_remains_of_the_day_1993",
        "title": "남아있는 나날",
        "meta": "제임스 아이보리 감독 · 1993",
        "awards": "남우주연상(앤서니 홉킨스)",
        "poster": "posters/the_remains_of_the_day_1993.jpg"
      },
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "여우주연상(홀리 헌터)",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "the_age_of_innocence_1993",
        "title": "순수의 시대",
        "meta": "마틴 스코세이지 감독 · 1993",
        "awards": "여우조연상(미리엄 마걸리스)",
        "poster": "posters/the_age_of_innocence_1993.jpg"
      },
      {
        "id": "groundhog_day_1993",
        "title": "사랑의 블랙홀",
        "meta": "해럴드 레이미스 감독 · 1993",
        "awards": "각본상",
        "poster": "posters/groundhog_day_1993.jpg"
      }
    ]
  },
  {
    "id": "baeksang-94",
    "title": "94 백상예술대상",
    "subtitle": "제30회 백상예술대상 영화부문 · 1994.03",
    "shortTitle": "30회 백상예술대상",
    "date": "1994.03",
    "year": 1994,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "two_cops_1993",
        "title": "투캅스",
        "meta": "강우석 감독 · 1993",
        "awards": "영화 대상(안성기) · 작품상 · 감독상 · 남자최우수연기상(안성기) · 신인여우상(지수원)",
        "poster": "posters/two_cops_1993.jpg"
      },
      {
        "id": "seopyeonje_1993",
        "title": "서편제",
        "meta": "임권택 감독 · 1993",
        "awards": "작품상",
        "poster": "posters/seopyeonje_1993.jpg"
      },
      {
        "id": "q16183211_1994",
        "title": "나는 소망한다 내게 금지된 것을",
        "meta": "장길수 감독 · 1994",
        "awards": "여자최우수연기상(최진실)",
        "poster": "posters/q16183211_1994.jpg"
      },
      {
        "id": "q16220381_1993",
        "title": "가슴 달린 남자",
        "meta": "신승수 감독 · 1993",
        "awards": "각본상",
        "poster": "posters/q16220381_1993.jpg"
      },
      {
        "id": "q16191113_1991",
        "title": "부활의 노래",
        "meta": "이정국 감독 · 1991",
        "awards": "신인감독상",
        "poster": "posters/q16191113_1991.jpg"
      },
      {
        "id": "q16220388_1994",
        "title": "장미의 나날",
        "meta": "곽지균 감독 · 1994",
        "awards": "신인남우상(김병세)",
        "poster": "posters/q16220388_1994.jpg"
      }
    ]
  },
  {
    "id": "oscar-94",
    "title": "94 아카데미 시상식",
    "subtitle": "제66회 오스카 · 1994.03",
    "shortTitle": "66회 아카데미 시상식",
    "date": "1994.03",
    "year": 1994,
    "trophy": "oscar",
    "movies": [
      {
        "id": "schindler_s_list_1993",
        "title": "쉰들러 리스트",
        "meta": "스티븐 스필버그 감독 · 1993",
        "awards": "작품상 · 감독상 · 각본상",
        "poster": "posters/schindler_s_list_1993.jpg"
      },
      {
        "id": "philadelphia_1993",
        "title": "필라델피아",
        "meta": "조너선 데미 감독 · 1993",
        "awards": "남우주연상(톰 행크스)",
        "poster": "posters/philadelphia_1993.jpg"
      },
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "여우주연상(홀리 헌터) · 여우조연상(애나 패퀸) · 각본상",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "the_fugitive_1993",
        "title": "도망자",
        "meta": "앤드루 데이비스 감독 · 1993",
        "awards": "남우조연상(토미 리 존스)",
        "poster": "posters/the_fugitive_1993.jpg"
      }
    ]
  },
  {
    "id": "berlin-94",
    "title": "94 베를린 국제영화제",
    "subtitle": "제44회 베를리날레 · 1994.02",
    "shortTitle": "44회 베를린 국제영화제",
    "date": "1994.02",
    "year": 1994,
    "trophy": "berlin",
    "movies": [
      {
        "id": "in_the_name_of_the_father_1993",
        "title": "아버지의 이름으로",
        "meta": "짐 셰리던 감독 · 1993",
        "awards": "황금곰상",
        "poster": "posters/in_the_name_of_the_father_1993.jpg"
      },
      {
        "id": "strawberry_and_chocolate_1993",
        "title": "딸기와 초콜릿",
        "meta": "토마스 쿠티에레즈 아레아 · 후안 카를로스 타비오 감독 · 1993",
        "awards": "심사위원대상",
        "poster": "posters/strawberry_and_chocolate_1993.jpg"
      },
      {
        "id": "three_colours_white_1994",
        "title": "세 가지 색: 화이트",
        "meta": "크지슈토프 키에실로브스키 감독 · 1994",
        "awards": "감독상",
        "poster": "posters/three_colours_white_1994.jpg"
      },
      {
        "id": "philadelphia_1993",
        "title": "필라델피아",
        "meta": "조너선 데미 감독 · 1993",
        "awards": "남우주연상(톰 행크스)",
        "poster": "posters/philadelphia_1993.jpg"
      },
      {
        "id": "ladybird_ladybird_1994",
        "title": "Ladybird, Ladybird",
        "meta": "켄 로치 감독 · 1994",
        "awards": "여우주연상(크리시 록)",
        "poster": "posters/ladybird_ladybird_1994.jpg"
      }
    ]
  },
  {
    "id": "globes-94",
    "title": "94 골든글로브 시상식",
    "subtitle": "제51회 골든글로브 · 1994.01",
    "shortTitle": "51회 골든글로브",
    "date": "1994.01",
    "year": 1994,
    "trophy": "globes",
    "movies": [
      {
        "id": "schindler_s_list_1993",
        "title": "쉰들러 리스트",
        "meta": "스티븐 스필버그 감독 · 1993",
        "awards": "드라마 작품상 · 감독상 · 각본상",
        "poster": "posters/schindler_s_list_1993.jpg"
      },
      {
        "id": "mrs_doubtfire_1993",
        "title": "미세스 다웃파이어",
        "meta": "크리스 콜럼버스 감독 · 1993",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 남우주연상(로빈 윌리엄스)",
        "poster": "posters/mrs_doubtfire_1993.jpg"
      },
      {
        "id": "philadelphia_1993",
        "title": "필라델피아",
        "meta": "조너선 데미 감독 · 1993",
        "awards": "드라마 남우주연상(톰 행크스)",
        "poster": "posters/philadelphia_1993.jpg"
      },
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "드라마 여우주연상(홀리 헌터)",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "the_fugitive_1993",
        "title": "도망자",
        "meta": "앤드루 데이비스 감독 · 1993",
        "awards": "남우조연상(토미 리 존스)",
        "poster": "posters/the_fugitive_1993.jpg"
      },
      {
        "id": "the_age_of_innocence_1993",
        "title": "순수의 시대",
        "meta": "마틴 스코세이지 감독 · 1993",
        "awards": "여우조연상(위노나 라이더)",
        "poster": "posters/the_age_of_innocence_1993.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-93",
    "title": "93 청룡영화제",
    "subtitle": "제14회 청룡영화상 · 1993.12",
    "shortTitle": "14회 청룡영화제",
    "date": "1993.12",
    "year": 1993,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "seopyeonje_1993",
        "title": "서편제",
        "meta": "임권택 감독 · 1993",
        "awards": "최우수작품상 · 남우주연상(김명곤) · 남우조연상(안병경)",
        "poster": "posters/seopyeonje_1993.jpg"
      },
      {
        "id": "q16261932_1993",
        "title": "참견은 노 사랑은 오예",
        "meta": "김유진 감독 · 1993",
        "awards": "감독상 · 여우조연상(김혜선)",
        "poster": "posters/q16261932_1993.jpg"
      },
      {
        "id": "q19941239_1993",
        "title": "첫사랑",
        "meta": "이명세 감독 · 1993",
        "awards": "여우주연상(김혜수) · 각본상",
        "poster": "posters/q19941239_1993.jpg"
      },
      {
        "id": "the_blue_in_you_1992",
        "title": "그대 안의 블루",
        "meta": "이현승 감독 · 1992",
        "awards": "신인감독상",
        "poster": "posters/the_blue_in_you_1992.jpg"
      }
    ]
  },
  {
    "id": "daejong-93",
    "title": "93 대종상영화제",
    "subtitle": "제31회 대종상영화제 · 1993.10",
    "shortTitle": "31회 대종상영화제",
    "date": "1993.10",
    "year": 1993,
    "trophy": "daejong",
    "movies": [
      {
        "id": "seopyeonje_1993",
        "title": "서편제",
        "meta": "임권택 감독 · 1993",
        "awards": "작품상 · 감독상",
        "poster": "posters/seopyeonje_1993.jpg"
      },
      {
        "id": "i_will_survive_1993",
        "title": "살어리랏다",
        "meta": "윤삼륙 감독 · 1993",
        "awards": "남우주연상(이덕화) · 각본상",
        "poster": "posters/i_will_survive_1993.jpg"
      },
      {
        "id": "marriage_story_1992",
        "title": "결혼 이야기 (Marriage Story)",
        "meta": "김의석 감독 · 1992",
        "awards": "여우주연상(심혜진) · 신인감독상",
        "poster": "posters/marriage_story_1992.jpg"
      },
      {
        "id": "white_badge_1992",
        "title": "하얀 전쟁",
        "meta": "정지영 감독 · 1992",
        "awards": "남우조연상(이경영) · 각본상",
        "poster": "posters/white_badge_1992.jpg"
      },
      {
        "id": "q21709641_1992",
        "title": "눈꽃",
        "meta": "박철수 감독 · 1992",
        "awards": "여우조연상(이미연)",
        "poster": "posters/q21709641_1992.jpg"
      }
    ]
  },
  {
    "id": "venice-93",
    "title": "93 베니스 국제영화제",
    "subtitle": "제50회 베네치아 국제영화제 · 1993.09",
    "shortTitle": "50회 베니스 국제영화제",
    "date": "1993.09",
    "year": 1993,
    "trophy": "venice",
    "movies": [
      {
        "id": "short_cuts_1993",
        "title": "숏컷",
        "meta": "로버트 올트먼 감독 · 1993",
        "awards": "황금사자상",
        "poster": "posters/short_cuts_1993.jpg"
      },
      {
        "id": "three_colours_blue_1993",
        "title": "세 가지 색: 블루",
        "meta": "크지슈토프 키에실로브스키 감독 · 1993",
        "awards": "황금사자상 · 여우주연상(쥘리에트 비노슈)",
        "poster": "posters/three_colours_blue_1993.jpg"
      },
      {
        "id": "bad_boy_bubby_1993",
        "title": "Bad Boy Bubby",
        "meta": "롤프 드 히어 감독 · 1993",
        "awards": "심사위원대상",
        "poster": "posters/bad_boy_bubby_1993.jpg"
      },
      {
        "id": "a_soul_split_in_two_1993",
        "title": "A Soul Divided in Two",
        "meta": "Silvio Soldini 감독 · 1993",
        "awards": "남우주연상(파브리지오 벤티보글리오)",
        "poster": "posters/a_soul_split_in_two_1993.jpg"
      }
    ]
  },
  {
    "id": "cannes-93",
    "title": "93 칸 영화제",
    "subtitle": "제46회 칸 국제영화제 · 1993.05",
    "shortTitle": "46회 칸 영화제",
    "date": "1993.05",
    "year": 1993,
    "trophy": "cannes",
    "movies": [
      {
        "id": "farewell_my_concubine_1993",
        "title": "패왕별희",
        "meta": "천카이거 감독 · 1993",
        "awards": "황금종려상",
        "poster": "posters/farewell_my_concubine_1993.jpg"
      },
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "황금종려상 · 여우주연상(홀리 헌터)",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "faraway_so_close_1993",
        "title": "멀고도 가까운",
        "meta": "빔 벤더스 감독 · 1993",
        "awards": "그랑프리",
        "poster": "posters/faraway_so_close_1993.jpg"
      },
      {
        "id": "the_puppetmaster_1993",
        "title": "희몽인생",
        "meta": "허우샤오셴 감독 · 1993",
        "awards": "심사위원상",
        "poster": "posters/the_puppetmaster_1993.jpg"
      },
      {
        "id": "raining_stones_1993",
        "title": "Raining Stones",
        "meta": "켄 로치 감독 · 1993",
        "awards": "심사위원상",
        "poster": "posters/raining_stones_1993.jpg"
      },
      {
        "id": "naked_1993",
        "title": "네이키드",
        "meta": "마이크 리 감독 · 1993",
        "awards": "감독상 · 남우주연상(데이비드 슐리스)",
        "poster": "posters/naked_1993.jpg"
      }
    ]
  },
  {
    "id": "bafta-93",
    "title": "93 BAFTA 시상식",
    "subtitle": "제46회 영국 아카데미 시상식(BAFTA) · 1993.03",
    "shortTitle": "46회 BAFTA",
    "date": "1993.03",
    "year": 1993,
    "trophy": "bafta",
    "movies": [
      {
        "id": "howards_end_1992",
        "title": "하워즈 엔드",
        "meta": "제임스 아이보리 감독 · 1992",
        "awards": "작품상 · 여우주연상(에마 톰프슨)",
        "poster": "posters/howards_end_1992.jpg"
      },
      {
        "id": "the_player_1992",
        "title": "플레이어",
        "meta": "로버트 올트먼 감독 · 1992",
        "awards": "감독상 · 각본상",
        "poster": "posters/the_player_1992.jpg"
      },
      {
        "id": "chaplin_1992",
        "title": "채플린",
        "meta": "리처드 애튼버러 감독 · 1992",
        "awards": "남우주연상(로버트 다우니 주니어)",
        "poster": "posters/chaplin_1992.jpg"
      },
      {
        "id": "unforgiven_1992",
        "title": "용서받지 못한 자 (Unforgiven)",
        "meta": "클린트 이스트우드 감독 · 1992",
        "awards": "남우조연상(진 해크먼)",
        "poster": "posters/unforgiven_1992.jpg"
      },
      {
        "id": "damage_1992",
        "title": "데미지",
        "meta": "루이 말 감독 · 1992",
        "awards": "여우조연상(미란다 리처드슨)",
        "poster": "posters/damage_1992.jpg"
      },
      {
        "id": "husbands_and_wives_1992",
        "title": "부부 일기",
        "meta": "우디 앨런 감독 · 1992",
        "awards": "각본상",
        "poster": "posters/husbands_and_wives_1992.jpg"
      }
    ]
  },
  {
    "id": "baeksang-93",
    "title": "93 백상예술대상",
    "subtitle": "제29회 백상예술대상 영화부문 · 1993.03",
    "shortTitle": "29회 백상예술대상",
    "date": "1993.03",
    "year": 1993,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "our_twisted_hero_1992",
        "title": "우리들의 일그러진 영웅",
        "meta": "박종원 감독 · 1992",
        "awards": "영화 대상 · 작품상 · 감독상",
        "poster": "posters/our_twisted_hero_1992.jpg"
      },
      {
        "id": "white_badge_1992",
        "title": "하얀 전쟁",
        "meta": "정지영 감독 · 1992",
        "awards": "남자최우수연기상(이경영)",
        "poster": "posters/white_badge_1992.jpg"
      },
      {
        "id": "q16180186_1992",
        "title": "걸어서 하늘까지",
        "meta": "장현수 감독 · 1992",
        "awards": "여자최우수연기상(배종옥) · 신인감독상",
        "poster": "posters/q16180186_1992.jpg"
      },
      {
        "id": "q16261009_1992",
        "title": "가슴에 돋는 칼로 슬픔을 자르고",
        "meta": "홍기선 감독 · 1992",
        "awards": "각본상 · 신인남우상(조재현)",
        "poster": "posters/q16261009_1992.jpg"
      },
      {
        "id": "general_s_son_iii_1992",
        "title": "장군의 아들 3",
        "meta": "임권택 감독 · 1992",
        "awards": "신인여우상(오연수)",
        "poster": "posters/general_s_son_iii_1992.jpg"
      }
    ]
  },
  {
    "id": "oscar-93",
    "title": "93 아카데미 시상식",
    "subtitle": "제65회 오스카 · 1993.03",
    "shortTitle": "65회 아카데미 시상식",
    "date": "1993.03",
    "year": 1993,
    "trophy": "oscar",
    "movies": [
      {
        "id": "unforgiven_1992",
        "title": "용서받지 못한 자 (Unforgiven)",
        "meta": "클린트 이스트우드 감독 · 1992",
        "awards": "작품상 · 감독상 · 남우조연상(진 해크먼)",
        "poster": "posters/unforgiven_1992.jpg"
      },
      {
        "id": "scent_of_a_woman_1992",
        "title": "여인의 향기",
        "meta": "마틴 브레스트 감독 · 1992",
        "awards": "남우주연상(알 파치노)",
        "poster": "posters/scent_of_a_woman_1992.jpg"
      },
      {
        "id": "howards_end_1992",
        "title": "하워즈 엔드",
        "meta": "제임스 아이보리 감독 · 1992",
        "awards": "여우주연상(에마 톰프슨) · 각본상",
        "poster": "posters/howards_end_1992.jpg"
      },
      {
        "id": "my_cousin_vinny_1992",
        "title": "나의 사촌 비니",
        "meta": "조나단 린 감독 · 1992",
        "awards": "여우조연상(머리사 토메이)",
        "poster": "posters/my_cousin_vinny_1992.jpg"
      },
      {
        "id": "the_crying_game_1992",
        "title": "크라잉 게임",
        "meta": "닐 조던 감독 · 1992",
        "awards": "각본상",
        "poster": "posters/the_crying_game_1992.jpg"
      }
    ]
  },
  {
    "id": "berlin-93",
    "title": "93 베를린 국제영화제",
    "subtitle": "제43회 베를리날레 · 1993.02",
    "shortTitle": "43회 베를린 국제영화제",
    "date": "1993.02",
    "year": 1993,
    "trophy": "berlin",
    "movies": [
      {
        "id": "the_wedding_banquet_1993",
        "title": "결혼 피로연",
        "meta": "리안 감독 · 1993",
        "awards": "황금곰상",
        "poster": "posters/the_wedding_banquet_1993.jpg"
      },
      {
        "id": "woman_sesame_oil_maker_1993",
        "title": "향혼녀",
        "meta": "셰페이 감독 · 1993",
        "awards": "황금곰상",
        "poster": "posters/woman_sesame_oil_maker_1993.jpg"
      },
      {
        "id": "arizona_dream_1993",
        "title": "애리조나 드림",
        "meta": "에미르 쿠스투리차 감독 · 1993",
        "awards": "심사위원대상",
        "poster": "posters/arizona_dream_1993.jpg"
      },
      {
        "id": "the_cement_garden_1993",
        "title": "The Cement Garden",
        "meta": "앤드루 버킨 감독 · 1993",
        "awards": "감독상",
        "poster": "posters/the_cement_garden_1993.jpg"
      },
      {
        "id": "malcolm_x_1992",
        "title": "말콤 X",
        "meta": "스파이크 리 감독 · 1992",
        "awards": "남우주연상(덴절 워싱턴)",
        "poster": "posters/malcolm_x_1992.jpg"
      },
      {
        "id": "love_field_1992",
        "title": "러브 필드",
        "meta": "조나단 카프란 감독 · 1992",
        "awards": "여우주연상(미셸 파이퍼)",
        "poster": "posters/love_field_1992.jpg"
      }
    ]
  },
  {
    "id": "globes-93",
    "title": "93 골든글로브 시상식",
    "subtitle": "제50회 골든글로브 · 1993.01",
    "shortTitle": "50회 골든글로브",
    "date": "1993.01",
    "year": 1993,
    "trophy": "globes",
    "movies": [
      {
        "id": "scent_of_a_woman_1992",
        "title": "여인의 향기",
        "meta": "마틴 브레스트 감독 · 1992",
        "awards": "드라마 작품상 · 드라마 남우주연상(알 파치노) · 각본상",
        "poster": "posters/scent_of_a_woman_1992.jpg"
      },
      {
        "id": "the_player_1992",
        "title": "플레이어",
        "meta": "로버트 올트먼 감독 · 1992",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 남우주연상(팀 로빈스)",
        "poster": "posters/the_player_1992.jpg"
      },
      {
        "id": "unforgiven_1992",
        "title": "용서받지 못한 자 (Unforgiven)",
        "meta": "클린트 이스트우드 감독 · 1992",
        "awards": "감독상 · 남우조연상(진 해크먼)",
        "poster": "posters/unforgiven_1992.jpg"
      },
      {
        "id": "howards_end_1992",
        "title": "하워즈 엔드",
        "meta": "제임스 아이보리 감독 · 1992",
        "awards": "드라마 여우주연상(에마 톰프슨)",
        "poster": "posters/howards_end_1992.jpg"
      },
      {
        "id": "enchanted_april_1992",
        "title": "4월의 유혹",
        "meta": "마이크 뉴웰 감독 · 1992",
        "awards": "여우조연상(조앤 플로라이트)",
        "poster": "posters/enchanted_april_1992.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-92",
    "title": "92 청룡영화제",
    "subtitle": "제13회 청룡영화상 · 1992.12",
    "shortTitle": "13회 청룡영화제",
    "date": "1992.12",
    "year": 1992,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "our_twisted_hero_1992",
        "title": "우리들의 일그러진 영웅",
        "meta": "박종원 감독 · 1992",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/our_twisted_hero_1992.jpg"
      },
      {
        "id": "q12583623_1991",
        "title": "경마장 가는 길",
        "meta": "장선우 감독 · 1991",
        "awards": "남우주연상(문성근) · 여우주연상(강수연)",
        "poster": "posters/q12583623_1991.jpg"
      },
      {
        "id": "white_badge_1992",
        "title": "하얀 전쟁",
        "meta": "정지영 감독 · 1992",
        "awards": "남우조연상(독고영재)",
        "poster": "posters/white_badge_1992.jpg"
      },
      {
        "id": "q16261479_1992",
        "title": "명자 아끼꼬 쏘냐",
        "meta": "이장호 감독 · 1992",
        "awards": "여우조연상(이혜영)",
        "poster": "posters/q16261479_1992.jpg"
      },
      {
        "id": "marriage_story_1992",
        "title": "결혼 이야기 (Marriage Story)",
        "meta": "김의석 감독 · 1992",
        "awards": "각본상",
        "poster": "posters/marriage_story_1992.jpg"
      },
      {
        "id": "q16177865_1992",
        "title": "김의 전쟁",
        "meta": "김영빈 감독 · 1992",
        "awards": "신인감독상",
        "poster": "posters/q16177865_1992.jpg"
      }
    ]
  },
  {
    "id": "daejong-92",
    "title": "92 대종상영화제",
    "subtitle": "제30회 대종상영화제 · 1992.10",
    "shortTitle": "30회 대종상영화제",
    "date": "1992.10",
    "year": 1992,
    "trophy": "daejong",
    "movies": [
      {
        "id": "fly_high_run_far_1991",
        "title": "개벽",
        "meta": "임권택 감독 · 1991",
        "awards": "작품상 · 남우주연상(이덕화)",
        "poster": "posters/fly_high_run_far_1991.jpg"
      },
      {
        "id": "death_song_1991",
        "title": "사의 찬미",
        "meta": "김호선 감독 · 1991",
        "awards": "감독상 · 여우주연상(장미희) · 남우조연상(이경영) · 각본상",
        "poster": "posters/death_song_1991.jpg"
      },
      {
        "id": "q16261479_1992",
        "title": "명자 아끼꼬 쏘냐",
        "meta": "이장호 감독 · 1992",
        "awards": "여우조연상(이혜영)",
        "poster": "posters/q16261479_1992.jpg"
      },
      {
        "id": "q16180186_1992",
        "title": "걸어서 하늘까지",
        "meta": "장현수 감독 · 1992",
        "awards": "각본상 · 신인감독상",
        "poster": "posters/q16180186_1992.jpg"
      },
      {
        "id": "q31179516_1991",
        "title": "뻘",
        "meta": "이만 감독 · 1991",
        "awards": "신인감독상",
        "poster": "posters/q31179516_1991.jpg"
      }
    ]
  },
  {
    "id": "venice-92",
    "title": "92 베니스 국제영화제",
    "subtitle": "제49회 베네치아 국제영화제 · 1992.09",
    "shortTitle": "49회 베니스 국제영화제",
    "date": "1992.09",
    "year": 1992,
    "trophy": "venice",
    "movies": [
      {
        "id": "the_story_of_qiu_ju_1992",
        "title": "귀주 이야기",
        "meta": "장이머우 감독 · 1992",
        "awards": "황금사자상 · 여우주연상(궁리)",
        "poster": "posters/the_story_of_qiu_ju_1992.jpg"
      },
      {
        "id": "death_of_a_neapolitan_mathematician_1992",
        "title": "Death of a Neapolitan Mathematician",
        "meta": "Mario Martone 감독 · 1992",
        "awards": "심사위원대상",
        "poster": "posters/death_of_a_neapolitan_mathematician_1992.jpg"
      },
      {
        "id": "glengarry_glen_ross_1992",
        "title": "글렌게리 글렌 로스",
        "meta": "제임스 폴리 감독 · 1992",
        "awards": "남우주연상(잭 레먼)",
        "poster": "posters/glengarry_glen_ross_1992.jpg"
      }
    ]
  },
  {
    "id": "cannes-92",
    "title": "92 칸 영화제",
    "subtitle": "제45회 칸 국제영화제 · 1992.05",
    "shortTitle": "45회 칸 영화제",
    "date": "1992.05",
    "year": 1992,
    "trophy": "cannes",
    "movies": [
      {
        "id": "the_best_intentions_1992",
        "title": "최선의 의도",
        "meta": "빌레 아우구스트 감독 · 1992",
        "awards": "황금종려상 · 여우주연상(페르닐라 아우구스트)",
        "poster": "posters/the_best_intentions_1992.jpg"
      },
      {
        "id": "the_stolen_children_1992",
        "title": "어린이 도둑",
        "meta": "잔니 아멜리오 감독 · 1992",
        "awards": "그랑프리",
        "poster": "posters/the_stolen_children_1992.jpg"
      },
      {
        "id": "dream_of_light_1992",
        "title": "햇빛 속의 모과나무",
        "meta": "빅토르 에리세 감독 · 1992",
        "awards": "심사위원상",
        "poster": "posters/dream_of_light_1992.jpg"
      },
      {
        "id": "an_independent_life_1992",
        "title": "An Independent Life",
        "meta": "Vitali Kanevsky 감독 · 1992",
        "awards": "심사위원상",
        "poster": "posters/an_independent_life_1992.jpg"
      },
      {
        "id": "the_player_1992",
        "title": "플레이어",
        "meta": "로버트 올트먼 감독 · 1992",
        "awards": "감독상 · 남우주연상(팀 로빈스)",
        "poster": "posters/the_player_1992.jpg"
      }
    ]
  },
  {
    "id": "bafta-92",
    "title": "92 BAFTA 시상식",
    "subtitle": "제45회 영국 아카데미 시상식(BAFTA) · 1992.03",
    "shortTitle": "45회 BAFTA",
    "date": "1992.03",
    "year": 1992,
    "trophy": "bafta",
    "movies": [
      {
        "id": "the_commitments_1991",
        "title": "커미트먼트",
        "meta": "앨런 파커 감독 · 1991",
        "awards": "작품상 · 감독상 · 각본상",
        "poster": "posters/the_commitments_1991.jpg"
      },
      {
        "id": "the_silence_of_the_lambs_1991",
        "title": "양들의 침묵",
        "meta": "조너선 데미 감독 · 1991",
        "awards": "남우주연상(앤서니 홉킨스) · 여우주연상(조디 포스터)",
        "poster": "posters/the_silence_of_the_lambs_1991.jpg"
      },
      {
        "id": "robin_hood_prince_of_thieves_1991",
        "title": "로빈 후드: 도둑들의 왕자",
        "meta": "케빈 레이놀즈 감독 · 1991",
        "awards": "남우조연상(앨런 릭먼)",
        "poster": "posters/robin_hood_prince_of_thieves_1991.jpg"
      },
      {
        "id": "frankie_johnny_1991",
        "title": "프랭키와 쟈니",
        "meta": "게리 마셜 감독 · 1991",
        "awards": "여우조연상(케이트 넬리건)",
        "poster": "posters/frankie_johnny_1991.jpg"
      },
      {
        "id": "truly_madly_deeply_1990",
        "title": "Truly, Madly, Deeply",
        "meta": "앤서니 밍겔라 감독 · 1990",
        "awards": "각본상",
        "poster": "posters/truly_madly_deeply_1990.jpg"
      }
    ]
  },
  {
    "id": "baeksang-92",
    "title": "92 백상예술대상",
    "subtitle": "제28회 백상예술대상 영화부문 · 1992.03",
    "shortTitle": "28회 백상예술대상",
    "date": "1992.03",
    "year": 1992,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "q16168067_1992",
        "title": "천국의 계단",
        "meta": "배창호 감독 · 1992",
        "awards": "영화 대상 · 작품상 · 감독상 · 신인여우상(이아로)",
        "poster": "posters/q16168067_1992.jpg"
      },
      {
        "id": "q16177865_1992",
        "title": "김의 전쟁",
        "meta": "김영빈 감독 · 1992",
        "awards": "남자최우수연기상(유인촌) · 각본상 · 신인감독상",
        "poster": "posters/q16177865_1992.jpg"
      },
      {
        "id": "q12583623_1991",
        "title": "경마장 가는 길",
        "meta": "장선우 감독 · 1991",
        "awards": "여자최우수연기상(강수연)",
        "poster": "posters/q12583623_1991.jpg"
      },
      {
        "id": "general_s_son_ii_1991",
        "title": "장군의 아들 2",
        "meta": "임권택 감독 · 1991",
        "awards": "신인남우상(이일재)",
        "poster": "posters/general_s_son_ii_1991.jpg"
      }
    ]
  },
  {
    "id": "oscar-92",
    "title": "92 아카데미 시상식",
    "subtitle": "제64회 오스카 · 1992.03",
    "shortTitle": "64회 아카데미 시상식",
    "date": "1992.03",
    "year": 1992,
    "trophy": "oscar",
    "movies": [
      {
        "id": "the_silence_of_the_lambs_1991",
        "title": "양들의 침묵",
        "meta": "조너선 데미 감독 · 1991",
        "awards": "작품상 · 감독상 · 남우주연상(앤서니 홉킨스) · 여우주연상(조디 포스터) · 각본상",
        "poster": "posters/the_silence_of_the_lambs_1991.jpg"
      },
      {
        "id": "city_slickers_1991",
        "title": "굿바이 뉴욕 굿모닝 내 사랑",
        "meta": "론 언더우드 감독 · 1991",
        "awards": "남우조연상(잭 팰런스)",
        "poster": "posters/city_slickers_1991.jpg"
      },
      {
        "id": "the_fisher_king_1991",
        "title": "피셔 킹",
        "meta": "테리 길리엄 감독 · 1991",
        "awards": "여우조연상(머세이디스 룰)",
        "poster": "posters/the_fisher_king_1991.jpg"
      },
      {
        "id": "thelma_louise_1991",
        "title": "델마와 루이스",
        "meta": "리들리 스콧 감독 · 1991",
        "awards": "각본상",
        "poster": "posters/thelma_louise_1991.jpg"
      }
    ]
  },
  {
    "id": "berlin-92",
    "title": "92 베를린 국제영화제",
    "subtitle": "제42회 베를리날레 · 1992.02",
    "shortTitle": "42회 베를린 국제영화제",
    "date": "1992.02",
    "year": 1992,
    "trophy": "berlin",
    "movies": [
      {
        "id": "grand_canyon_1991",
        "title": "그랜드 캐년",
        "meta": "로런스 캐즈던 감독 · 1991",
        "awards": "황금곰상",
        "poster": "posters/grand_canyon_1991.jpg"
      },
      {
        "id": "sweet_emma_dear_bobe_1992",
        "title": "Sweet Emma, Dear Böbe",
        "meta": "이스트반 자보 감독 · 1992",
        "awards": "심사위원대상",
        "poster": "posters/sweet_emma_dear_bobe_1992.jpg"
      },
      {
        "id": "il_capitano_a_swedish_requiem_1991",
        "title": "더 캡틴",
        "meta": "얀 트로엘 감독 · 1991",
        "awards": "감독상",
        "poster": "posters/il_capitano_a_swedish_requiem_1991.jpg"
      },
      {
        "id": "utz_1992",
        "title": "Utz",
        "meta": "조지 슬루이저 감독 · 1992",
        "awards": "남우주연상(아르민 뮐러슈탈)",
        "poster": "posters/utz_1992.jpg"
      },
      {
        "id": "center_stage_1992",
        "title": "롼링위",
        "meta": "관금붕 감독 · 1992",
        "awards": "여우주연상(장만옥)",
        "poster": "posters/center_stage_1992.jpg"
      }
    ]
  },
  {
    "id": "globes-92",
    "title": "92 골든글로브 시상식",
    "subtitle": "제49회 골든글로브 · 1992.01",
    "shortTitle": "49회 골든글로브",
    "date": "1992.01",
    "year": 1992,
    "trophy": "globes",
    "movies": [
      {
        "id": "bugsy_1991",
        "title": "벅시",
        "meta": "배리 레빈슨 감독 · 1991",
        "awards": "드라마 작품상",
        "poster": "posters/bugsy_1991.jpg"
      },
      {
        "id": "beauty_and_the_beast_1991",
        "title": "미녀와 야수",
        "meta": "커크 와이즈 · 게리 트러스데일 감독 · 1991",
        "awards": "뮤지컬·코미디 작품상",
        "poster": "posters/beauty_and_the_beast_1991.jpg"
      },
      {
        "id": "jfk_1991",
        "title": "JFK",
        "meta": "올리버 스톤 감독 · 1991",
        "awards": "감독상",
        "poster": "posters/jfk_1991.jpg"
      },
      {
        "id": "the_prince_of_tides_1991",
        "title": "사랑과 추억",
        "meta": "바브라 스트라이샌드 감독 · 1991",
        "awards": "드라마 남우주연상(닉 놀티)",
        "poster": "posters/the_prince_of_tides_1991.jpg"
      },
      {
        "id": "the_silence_of_the_lambs_1991",
        "title": "양들의 침묵",
        "meta": "조너선 데미 감독 · 1991",
        "awards": "드라마 여우주연상(조디 포스터)",
        "poster": "posters/the_silence_of_the_lambs_1991.jpg"
      },
      {
        "id": "the_fisher_king_1991",
        "title": "피셔 킹",
        "meta": "테리 길리엄 감독 · 1991",
        "awards": "뮤지컬·코미디 남우주연상(로빈 윌리엄스) · 여우조연상(머세이디스 룰)",
        "poster": "posters/the_fisher_king_1991.jpg"
      },
      {
        "id": "city_slickers_1991",
        "title": "굿바이 뉴욕 굿모닝 내 사랑",
        "meta": "론 언더우드 감독 · 1991",
        "awards": "남우조연상(잭 팰런스)",
        "poster": "posters/city_slickers_1991.jpg"
      },
      {
        "id": "thelma_louise_1991",
        "title": "델마와 루이스",
        "meta": "리들리 스콧 감독 · 1991",
        "awards": "각본상",
        "poster": "posters/thelma_louise_1991.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-91",
    "title": "91 청룡영화제",
    "subtitle": "제12회 청룡영화상 · 1991.12",
    "shortTitle": "12회 청룡영화제",
    "date": "1991.12",
    "year": 1991,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "death_song_1991",
        "title": "사의 찬미",
        "meta": "김호선 감독 · 1991",
        "awards": "최우수작품상 · 남우주연상(임성민) · 여우주연상(장미희) · 남우조연상(이경영)",
        "poster": "posters/death_song_1991.jpg"
      },
      {
        "id": "fly_high_run_far_1991",
        "title": "개벽",
        "meta": "임권택 감독 · 1991",
        "awards": "감독상",
        "poster": "posters/fly_high_run_far_1991.jpg"
      },
      {
        "id": "silver_stallion_1991",
        "title": "은마는 오지 않는다",
        "meta": "장길수 감독 · 1991",
        "awards": "여우조연상(김보연)",
        "poster": "posters/silver_stallion_1991.jpg"
      },
      {
        "id": "susanne_brink_s_arirang_1991",
        "title": "수잔 브링크의 아리랑",
        "meta": "장길수 감독 · 1991",
        "awards": "각본상",
        "poster": "posters/susanne_brink_s_arirang_1991.jpg"
      },
      {
        "id": "my_love_my_bride_1990",
        "title": "나의 사랑 나의 신부",
        "meta": "이명세 감독 · 1990",
        "awards": "신인감독상",
        "poster": "posters/my_love_my_bride_1990.jpg"
      }
    ]
  },
  {
    "id": "daejong-91",
    "title": "91 대종상영화제",
    "subtitle": "제29회 대종상영화제 · 1991.10",
    "shortTitle": "29회 대종상영화제",
    "date": "1991.10",
    "year": 1991,
    "trophy": "daejong",
    "movies": [
      {
        "id": "passion_portrait_1991",
        "title": "젊은 날의 초상",
        "meta": "곽지균 감독 · 1991",
        "awards": "작품상 · 감독상 · 여우조연상(배종옥)",
        "poster": "posters/passion_portrait_1991.jpg"
      },
      {
        "id": "q16164539_1990",
        "title": "단지 그대가 여자라는 이유만으로",
        "meta": "김유진 감독 · 1990",
        "awards": "남우주연상(이영하) · 여우주연상(원미경) · 각본상",
        "poster": "posters/q16164539_1990.jpg"
      },
      {
        "id": "q12590620_1991",
        "title": "누가 용의 발톱을 보았는가",
        "meta": "강우석 감독 · 1991",
        "awards": "남우조연상(박근형)",
        "poster": "posters/q12590620_1991.jpg"
      },
      {
        "id": "q18381455_1991",
        "title": "혼자도는 바람개비",
        "meta": "하명중 감독 · 1991",
        "awards": "각본상",
        "poster": "posters/q18381455_1991.jpg"
      },
      {
        "id": "q93737602_1990",
        "title": "천국의 땅",
        "meta": "방규식 감독 · 1990",
        "awards": "신인감독상",
        "poster": "posters/q93737602_1990.jpg"
      },
      {
        "id": "my_love_my_bride_1990",
        "title": "나의 사랑 나의 신부",
        "meta": "이명세 감독 · 1990",
        "awards": "신인감독상",
        "poster": "posters/my_love_my_bride_1990.jpg"
      }
    ]
  },
  {
    "id": "venice-91",
    "title": "91 베니스 국제영화제",
    "subtitle": "제48회 베네치아 국제영화제 · 1991.09",
    "shortTitle": "48회 베니스 국제영화제",
    "date": "1991.09",
    "year": 1991,
    "trophy": "venice",
    "movies": [
      {
        "id": "close_to_eden_1991",
        "title": "우르가",
        "meta": "니키타 미할코프 감독 · 1991",
        "awards": "황금사자상",
        "poster": "posters/close_to_eden_1991.jpg"
      },
      {
        "id": "the_divine_comedy_1991",
        "title": "The Divine Comedy",
        "meta": "마노엘 드 올리베이라 감독 · 1991",
        "awards": "심사위원대상",
        "poster": "posters/the_divine_comedy_1991.jpg"
      },
      {
        "id": "my_own_private_idaho_1991",
        "title": "아이다호",
        "meta": "거스 밴샌트 감독 · 1991",
        "awards": "남우주연상(리버 피닉스)",
        "poster": "posters/my_own_private_idaho_1991.jpg"
      },
      {
        "id": "edward_ii_1991",
        "title": "에드워드 2세",
        "meta": "데릭 자먼 감독 · 1991",
        "awards": "여우주연상(틸다 스윈턴)",
        "poster": "posters/edward_ii_1991.jpg"
      }
    ]
  },
  {
    "id": "cannes-91",
    "title": "91 칸 영화제",
    "subtitle": "제44회 칸 국제영화제 · 1991.05",
    "shortTitle": "44회 칸 영화제",
    "date": "1991.05",
    "year": 1991,
    "trophy": "cannes",
    "movies": [
      {
        "id": "barton_fink_1991",
        "title": "바톤 핑크",
        "meta": "조엘 코엔 · 이선 코엔 감독 · 1991",
        "awards": "황금종려상 · 감독상 · 남우주연상(존 터투로)",
        "poster": "posters/barton_fink_1991.jpg"
      },
      {
        "id": "la_belle_noiseuse_1991",
        "title": "누드 모델",
        "meta": "자크 리베트 감독 · 1991",
        "awards": "그랑프리",
        "poster": "posters/la_belle_noiseuse_1991.jpg"
      },
      {
        "id": "europa_1991",
        "title": "유로파",
        "meta": "라르스 폰 트리에르 감독 · 1991",
        "awards": "심사위원상",
        "poster": "posters/europa_1991.jpg"
      },
      {
        "id": "out_of_life_1991",
        "title": "Out of Life",
        "meta": "Maroun Bagdadi 감독 · 1991",
        "awards": "심사위원상",
        "poster": "posters/out_of_life_1991.jpg"
      },
      {
        "id": "the_double_life_of_veronique_1991",
        "title": "베로니카의 이중 생활",
        "meta": "크지슈토프 키에실로브스키 감독 · 1991",
        "awards": "여우주연상(이렌 자코브)",
        "poster": "posters/the_double_life_of_veronique_1991.jpg"
      }
    ]
  },
  {
    "id": "baeksang-91",
    "title": "91 백상예술대상",
    "subtitle": "제27회 백상예술대상 영화부문 · 1991.04",
    "shortTitle": "27회 백상예술대상",
    "date": "1991.04",
    "year": 1991,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "silver_stallion_1991",
        "title": "은마는 오지 않는다",
        "meta": "장길수 감독 · 1991",
        "awards": "작품상 · 감독상 · 여자최우수연기상(이혜숙)",
        "poster": "posters/silver_stallion_1991.jpg"
      },
      {
        "id": "q12590620_1991",
        "title": "누가 용의 발톱을 보았는가",
        "meta": "강우석 감독 · 1991",
        "awards": "남자최우수연기상(안성기) · 각본상 · 신인여우상(김성령)",
        "poster": "posters/q12590620_1991.jpg"
      },
      {
        "id": "q19349426_1991",
        "title": "밀크초콜릿",
        "meta": "남만원 감독 · 1991",
        "awards": "신인감독상",
        "poster": "posters/q19349426_1991.jpg"
      },
      {
        "id": "black_republic_1990",
        "title": "그들도 우리처럼",
        "meta": "박광수 감독 · 1990",
        "awards": "신인남우상(문성근)",
        "poster": "posters/black_republic_1990.jpg"
      },
      {
        "id": "q20945085_1991",
        "title": "내일은 비",
        "meta": "이영실 감독 · 1991",
        "awards": "신인여우상(김성령)",
        "poster": "posters/q20945085_1991.jpg"
      }
    ]
  },
  {
    "id": "bafta-91",
    "title": "91 BAFTA 시상식",
    "subtitle": "제44회 영국 아카데미 시상식(BAFTA) · 1991.03",
    "shortTitle": "44회 BAFTA",
    "date": "1991.03",
    "year": 1991,
    "trophy": "bafta",
    "movies": [
      {
        "id": "goodfellas_1990",
        "title": "좋은 친구들",
        "meta": "마틴 스코세이지 감독 · 1990",
        "awards": "작품상 · 감독상 · 각본상",
        "poster": "posters/goodfellas_1990.jpg"
      },
      {
        "id": "cinema_paradiso_1988",
        "title": "시네마 천국",
        "meta": "주세페 토르나토레 감독 · 1988",
        "awards": "남우주연상(필리프 누아레) · 남우조연상(Salvatore Cascio) · 각본상",
        "poster": "posters/cinema_paradiso_1988.jpg"
      },
      {
        "id": "driving_miss_daisy_1989",
        "title": "드라이빙 미스 데이지",
        "meta": "브루스 베리스퍼드 감독 · 1989",
        "awards": "여우주연상(제시카 탠디)",
        "poster": "posters/driving_miss_daisy_1989.jpg"
      },
      {
        "id": "ghost_1990",
        "title": "사랑과 영혼",
        "meta": "제리 주커 감독 · 1990",
        "awards": "여우조연상(우피 골드버그)",
        "poster": "posters/ghost_1990.jpg"
      }
    ]
  },
  {
    "id": "oscar-91",
    "title": "91 아카데미 시상식",
    "subtitle": "제63회 오스카 · 1991.03",
    "shortTitle": "63회 아카데미 시상식",
    "date": "1991.03",
    "year": 1991,
    "trophy": "oscar",
    "movies": [
      {
        "id": "dances_with_wolves_1990",
        "title": "늑대와 춤을",
        "meta": "케빈 코스트너 감독 · 1990",
        "awards": "작품상 · 감독상 · 각본상",
        "poster": "posters/dances_with_wolves_1990.jpg"
      },
      {
        "id": "reversal_of_fortune_1990",
        "title": "행운의 반전",
        "meta": "바르베 슈뢰더 감독 · 1990",
        "awards": "남우주연상(제러미 아이언스)",
        "poster": "posters/reversal_of_fortune_1990.jpg"
      },
      {
        "id": "misery_1990",
        "title": "미저리",
        "meta": "롭 라이너 감독 · 1990",
        "awards": "여우주연상(캐시 베이츠)",
        "poster": "posters/misery_1990.jpg"
      },
      {
        "id": "goodfellas_1990",
        "title": "좋은 친구들",
        "meta": "마틴 스코세이지 감독 · 1990",
        "awards": "남우조연상(조 페시)",
        "poster": "posters/goodfellas_1990.jpg"
      },
      {
        "id": "ghost_1990",
        "title": "사랑과 영혼",
        "meta": "제리 주커 감독 · 1990",
        "awards": "여우조연상(우피 골드버그) · 각본상",
        "poster": "posters/ghost_1990.jpg"
      }
    ]
  },
  {
    "id": "berlin-91",
    "title": "91 베를린 국제영화제",
    "subtitle": "제41회 베를리날레 · 1991.02",
    "shortTitle": "41회 베를린 국제영화제",
    "date": "1991.02",
    "year": 1991,
    "trophy": "berlin",
    "movies": [
      {
        "id": "the_house_of_smiles_1991",
        "title": "더 하우스 오브 스마일",
        "meta": "마르코 페레리 감독 · 1991",
        "awards": "황금곰상",
        "poster": "posters/the_house_of_smiles_1991.jpg"
      },
      {
        "id": "the_conviction_1991",
        "title": "The Conviction",
        "meta": "마르코 벨로키오 감독 · 1991",
        "awards": "심사위원대상",
        "poster": "posters/the_conviction_1991.jpg"
      },
      {
        "id": "satan_1991",
        "title": "Satan",
        "meta": "Viktor Aristov 감독 · 1991",
        "awards": "심사위원대상",
        "poster": "posters/satan_1991.jpg"
      },
      {
        "id": "the_silence_of_the_lambs_1991",
        "title": "양들의 침묵",
        "meta": "조너선 데미 감독 · 1991",
        "awards": "감독상",
        "poster": "posters/the_silence_of_the_lambs_1991.jpg"
      },
      {
        "id": "ultra_1991",
        "title": "Ultra",
        "meta": "릭키 토나찌 감독 · 1991",
        "awards": "감독상",
        "poster": "posters/ultra_1991.jpg"
      },
      {
        "id": "mister_johnson_1990",
        "title": "Mister Johnson",
        "meta": "브루스 베리스퍼드 감독 · 1990",
        "awards": "남우주연상(Maynard Eziashi)",
        "poster": "posters/mister_johnson_1990.jpg"
      },
      {
        "id": "lovers_1991",
        "title": "아만테스",
        "meta": "Vicente Aranda 감독 · 1991",
        "awards": "여우주연상(빅토리아 아브릴)",
        "poster": "posters/lovers_1991.jpg"
      }
    ]
  },
  {
    "id": "globes-91",
    "title": "91 골든글로브 시상식",
    "subtitle": "제48회 골든글로브 · 1991.01",
    "shortTitle": "48회 골든글로브",
    "date": "1991.01",
    "year": 1991,
    "trophy": "globes",
    "movies": [
      {
        "id": "dances_with_wolves_1990",
        "title": "늑대와 춤을",
        "meta": "케빈 코스트너 감독 · 1990",
        "awards": "드라마 작품상 · 감독상 · 각본상",
        "poster": "posters/dances_with_wolves_1990.jpg"
      },
      {
        "id": "green_card_1990",
        "title": "그린 카드",
        "meta": "피터 위어 감독 · 1990",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 남우주연상(제라르 드파르디외)",
        "poster": "posters/green_card_1990.jpg"
      },
      {
        "id": "reversal_of_fortune_1990",
        "title": "행운의 반전",
        "meta": "바르베 슈뢰더 감독 · 1990",
        "awards": "드라마 남우주연상(제러미 아이언스)",
        "poster": "posters/reversal_of_fortune_1990.jpg"
      },
      {
        "id": "misery_1990",
        "title": "미저리",
        "meta": "롭 라이너 감독 · 1990",
        "awards": "드라마 여우주연상(캐시 베이츠)",
        "poster": "posters/misery_1990.jpg"
      },
      {
        "id": "longtime_companion_1989",
        "title": "오랜 친구",
        "meta": "Norman René 감독 · 1989",
        "awards": "남우조연상(브루스 데이비슨)",
        "poster": "posters/longtime_companion_1989.jpg"
      },
      {
        "id": "ghost_1990",
        "title": "사랑과 영혼",
        "meta": "제리 주커 감독 · 1990",
        "awards": "여우조연상(우피 골드버그)",
        "poster": "posters/ghost_1990.jpg"
      }
    ]
  },
  {
    "id": "bluedragon-90",
    "title": "90 청룡영화제",
    "subtitle": "제11회 청룡영화상 · 1990.12",
    "shortTitle": "11회 청룡영화제",
    "date": "1990.12",
    "year": 1990,
    "trophy": "bluedragon",
    "movies": [
      {
        "id": "black_republic_1990",
        "title": "그들도 우리처럼",
        "meta": "박광수 감독 · 1990",
        "awards": "최우수작품상",
        "poster": "posters/black_republic_1990.jpg"
      },
      {
        "id": "nambugun_1990",
        "title": "남부군",
        "meta": "정지영 감독 · 1990",
        "awards": "감독상 · 남우주연상(안성기) · 남우조연상(최민수)",
        "poster": "posters/nambugun_1990.jpg"
      },
      {
        "id": "q16164539_1990",
        "title": "단지 그대가 여자라는 이유만으로",
        "meta": "김유진 감독 · 1990",
        "awards": "여우주연상(원미경) · 여우조연상(손숙)",
        "poster": "posters/q16164539_1990.jpg"
      },
      {
        "id": "all_that_falls_has_wings_1990",
        "title": "추락하는 것에는 날개가 있다",
        "meta": "장길수 감독 · 1990",
        "awards": "각본상",
        "poster": "posters/all_that_falls_has_wings_1990.jpg"
      }
    ]
  },
  {
    "id": "daejong-90",
    "title": "90 대종상영화제",
    "subtitle": "제28회 대종상영화제 · 1990.10",
    "shortTitle": "28회 대종상영화제",
    "date": "1990.10",
    "year": 1990,
    "trophy": "daejong",
    "movies": [
      {
        "id": "all_that_falls_has_wings_1990",
        "title": "추락하는 것에는 날개가 있다",
        "meta": "장길수 감독 · 1990",
        "awards": "작품상 · 감독상 · 여우주연상(강수연)",
        "poster": "posters/all_that_falls_has_wings_1990.jpg"
      },
      {
        "id": "q19162186_1990",
        "title": "코리안 커넥션",
        "meta": "고영남 감독 · 1990",
        "awards": "남우주연상(신성일) · 각본상",
        "poster": "posters/q19162186_1990.jpg"
      },
      {
        "id": "q27952114_1990",
        "title": "수탉",
        "meta": "신승수 감독 · 1990",
        "awards": "남우조연상(김희라) · 각본상",
        "poster": "posters/q27952114_1990.jpg"
      },
      {
        "id": "the_lovers_of_woomook_baemi_1990",
        "title": "우묵배미의 사랑",
        "meta": "장선우 감독 · 1990",
        "awards": "여우조연상(유혜리)",
        "poster": "posters/the_lovers_of_woomook_baemi_1990.jpg"
      },
      {
        "id": "q93737599_1989",
        "title": "죄없는 병사들",
        "meta": "정한우 감독 · 1989",
        "awards": "신인감독상",
        "poster": "posters/q93737599_1989.jpg"
      }
    ]
  },
  {
    "id": "venice-90",
    "title": "90 베니스 국제영화제",
    "subtitle": "제47회 베네치아 국제영화제 · 1990.09",
    "shortTitle": "47회 베니스 국제영화제",
    "date": "1990.09",
    "year": 1990,
    "trophy": "venice",
    "movies": [
      {
        "id": "rosencrantz_guildenstern_are_dead_1990",
        "title": "로젠크란츠와 길덴스턴은 죽었다",
        "meta": "톰 스토파드 감독 · 1990",
        "awards": "황금사자상",
        "poster": "posters/rosencrantz_guildenstern_are_dead_1990.jpg"
      },
      {
        "id": "an_angel_at_my_table_1990",
        "title": "내 책상 위의 천사",
        "meta": "제인 캠피언 감독 · 1990",
        "awards": "심사위원대상",
        "poster": "posters/an_angel_at_my_table_1990.jpg"
      },
      {
        "id": "goodfellas_1990",
        "title": "좋은 친구들",
        "meta": "마틴 스코세이지 감독 · 1990",
        "awards": "감독상",
        "poster": "posters/goodfellas_1990.jpg"
      },
      {
        "id": "the_only_witness_1990",
        "title": "The Only Witness",
        "meta": "Mihail Pandurski 감독 · 1990",
        "awards": "남우주연상(Oleg Borisov)",
        "poster": "posters/the_only_witness_1990.jpg"
      },
      {
        "id": "the_moon_in_the_mirror_1990",
        "title": "거울 속의 달",
        "meta": "Silvio Caiozzi 감독 · 1990",
        "awards": "여우주연상(글로리아 문치마예르)",
        "poster": "posters/the_moon_in_the_mirror_1990.jpg"
      },
      {
        "id": "sirup_1990",
        "title": "Sirup",
        "meta": "Helle Ryslinge 감독 · 1990",
        "awards": "각본상",
        "poster": "posters/sirup_1990.jpg"
      }
    ]
  },
  {
    "id": "cannes-90",
    "title": "90 칸 영화제",
    "subtitle": "제43회 칸 국제영화제 · 1990.05",
    "shortTitle": "43회 칸 영화제",
    "date": "1990.05",
    "year": 1990,
    "trophy": "cannes",
    "movies": [
      {
        "id": "wild_at_heart_1990",
        "title": "광란의 사랑",
        "meta": "데이비드 린치 감독 · 1990",
        "awards": "황금종려상",
        "poster": "posters/wild_at_heart_1990.jpg"
      },
      {
        "id": "the_sting_of_death_1990",
        "title": "죽음의 가시",
        "meta": "오구리 코헤이 감독 · 1990",
        "awards": "그랑프리",
        "poster": "posters/the_sting_of_death_1990.jpg"
      },
      {
        "id": "tilai_1990",
        "title": "Tilaï",
        "meta": "Idrissa Ouédraogo 감독 · 1990",
        "awards": "그랑프리",
        "poster": "posters/tilai_1990.jpg"
      },
      {
        "id": "hidden_agenda_1990",
        "title": "숨겨진 계략",
        "meta": "켄 로치 감독 · 1990",
        "awards": "심사위원상",
        "poster": "posters/hidden_agenda_1990.jpg"
      },
      {
        "id": "taxi_blues_1990",
        "title": "택시 블루스",
        "meta": "파벨 룽겐 감독 · 1990",
        "awards": "감독상",
        "poster": "posters/taxi_blues_1990.jpg"
      },
      {
        "id": "cyrano_de_bergerac_1990",
        "title": "시라노",
        "meta": "장폴 라프노 감독 · 1990",
        "awards": "남우주연상(제라르 드파르디외)",
        "poster": "posters/cyrano_de_bergerac_1990.jpg"
      },
      {
        "id": "interrogation_1989",
        "title": "신문",
        "meta": "Ryszard Bugajski 감독 · 1989",
        "awards": "여우주연상(크리스티나 얀다)",
        "poster": "posters/interrogation_1989.jpg"
      }
    ]
  },
  {
    "id": "baeksang-90",
    "title": "90 백상예술대상",
    "subtitle": "제26회 백상예술대상 영화부문 · 1990.04",
    "shortTitle": "26회 백상예술대상",
    "date": "1990.04",
    "year": 1990,
    "trophy": "baeksang",
    "movies": [
      {
        "id": "the_lovers_of_woomook_baemi_1990",
        "title": "우묵배미의 사랑",
        "meta": "장선우 감독 · 1990",
        "awards": "영화 대상 · 작품상 · 남자최우수연기상(박중훈) · 신인감독상",
        "poster": "posters/the_lovers_of_woomook_baemi_1990.jpg"
      },
      {
        "id": "q16262046_1990",
        "title": "청송으로 가는 길",
        "meta": "이두용 감독 · 1990",
        "awards": "감독상",
        "poster": "posters/q16262046_1990.jpg"
      },
      {
        "id": "q19940038_1989",
        "title": "불의 나라",
        "meta": "장길수 감독 · 1989",
        "awards": "여자최우수연기상(장미희)",
        "poster": "posters/q19940038_1989.jpg"
      },
      {
        "id": "q16175502_1989",
        "title": "행복은 성적순이 아니잖아요",
        "meta": "강우석 감독 · 1989",
        "awards": "각본상 · 신인남우상(김보성) · 신인여우상(이미연)",
        "poster": "posters/q16175502_1989.jpg"
      }
    ]
  },
  {
    "id": "bafta-90",
    "title": "90 BAFTA 시상식",
    "subtitle": "제43회 영국 아카데미 시상식(BAFTA) · 1990.03",
    "shortTitle": "43회 BAFTA",
    "date": "1990.03",
    "year": 1990,
    "trophy": "bafta",
    "movies": [
      {
        "id": "dead_poets_society_1989",
        "title": "죽은 시인의 사회",
        "meta": "피터 위어 감독 · 1989",
        "awards": "작품상",
        "poster": "posters/dead_poets_society_1989.jpg"
      },
      {
        "id": "henry_v_1989",
        "title": "헨리 5세",
        "meta": "케네스 브래너 감독 · 1989",
        "awards": "감독상",
        "poster": "posters/henry_v_1989.jpg"
      },
      {
        "id": "my_left_foot_1989",
        "title": "나의 왼발",
        "meta": "짐 셰리던 감독 · 1989",
        "awards": "남우주연상(대니얼 데이루이스) · 남우조연상(레이 맥아널리)",
        "poster": "posters/my_left_foot_1989.jpg"
      },
      {
        "id": "shirley_valentine_1989",
        "title": "여자의 이별",
        "meta": "루이스 길버트 감독 · 1989",
        "awards": "여우주연상(폴린 콜린스)",
        "poster": "posters/shirley_valentine_1989.jpg"
      },
      {
        "id": "dangerous_liaisons_1988",
        "title": "위험한 관계",
        "meta": "스티븐 프리어스 감독 · 1988",
        "awards": "여우조연상(미셸 파이퍼) · 각본상",
        "poster": "posters/dangerous_liaisons_1988.jpg"
      },
      {
        "id": "when_harry_met_sally_1989",
        "title": "해리가 샐리를 만났을 때",
        "meta": "롭 라이너 감독 · 1989",
        "awards": "각본상",
        "poster": "posters/when_harry_met_sally_1989.jpg"
      }
    ]
  },
  {
    "id": "oscar-90",
    "title": "90 아카데미 시상식",
    "subtitle": "제62회 오스카 · 1990.03",
    "shortTitle": "62회 아카데미 시상식",
    "date": "1990.03",
    "year": 1990,
    "trophy": "oscar",
    "movies": [
      {
        "id": "driving_miss_daisy_1989",
        "title": "드라이빙 미스 데이지",
        "meta": "브루스 베리스퍼드 감독 · 1989",
        "awards": "작품상 · 여우주연상(제시카 탠디) · 각본상",
        "poster": "posters/driving_miss_daisy_1989.jpg"
      },
      {
        "id": "born_on_the_fourth_of_july_1989",
        "title": "7월 4일생",
        "meta": "올리버 스톤 감독 · 1989",
        "awards": "감독상",
        "poster": "posters/born_on_the_fourth_of_july_1989.jpg"
      },
      {
        "id": "my_left_foot_1989",
        "title": "나의 왼발",
        "meta": "짐 셰리던 감독 · 1989",
        "awards": "남우주연상(대니얼 데이루이스) · 여우조연상(브렌다 프리커)",
        "poster": "posters/my_left_foot_1989.jpg"
      },
      {
        "id": "glory_1989",
        "title": "영광의 깃발",
        "meta": "에드워드 즈윅 감독 · 1989",
        "awards": "남우조연상(덴절 워싱턴)",
        "poster": "posters/glory_1989.jpg"
      },
      {
        "id": "dead_poets_society_1989",
        "title": "죽은 시인의 사회",
        "meta": "피터 위어 감독 · 1989",
        "awards": "각본상",
        "poster": "posters/dead_poets_society_1989.jpg"
      }
    ]
  },
  {
    "id": "berlin-90",
    "title": "90 베를린 국제영화제",
    "subtitle": "제40회 베를리날레 · 1990.02",
    "shortTitle": "40회 베를린 국제영화제",
    "date": "1990.02",
    "year": 1990,
    "trophy": "berlin",
    "movies": [
      {
        "id": "larks_on_a_string_1990",
        "title": "줄 위의 종달새",
        "meta": "이르지 멘젤 감독 · 1990",
        "awards": "황금곰상",
        "poster": "posters/larks_on_a_string_1990.jpg"
      },
      {
        "id": "music_box_1989",
        "title": "뮤직 박스",
        "meta": "콘스탄티노스 가브라스 감독 · 1989",
        "awards": "황금곰상",
        "poster": "posters/music_box_1989.jpg"
      },
      {
        "id": "the_asthenic_syndrome_1989",
        "title": "The Asthenic Syndrome",
        "meta": "키라 무라토바 감독 · 1989",
        "awards": "심사위원대상",
        "poster": "posters/the_asthenic_syndrome_1989.jpg"
      },
      {
        "id": "the_nasty_girl_1990",
        "title": "더 걸",
        "meta": "미하엘 페어회벤 감독 · 1990",
        "awards": "감독상",
        "poster": "posters/the_nasty_girl_1990.jpg"
      },
      {
        "id": "silent_scream_1990",
        "title": "Silent Scream",
        "meta": "데이비드 헤이먼 감독 · 1990",
        "awards": "남우주연상(이언 글렌)",
        "poster": "posters/silent_scream_1990.jpg"
      }
    ]
  },
  {
    "id": "globes-90",
    "title": "90 골든글로브 시상식",
    "subtitle": "제47회 골든글로브 · 1990.01",
    "shortTitle": "47회 골든글로브",
    "date": "1990.01",
    "year": 1990,
    "trophy": "globes",
    "movies": [
      {
        "id": "born_on_the_fourth_of_july_1989",
        "title": "7월 4일생",
        "meta": "올리버 스톤 감독 · 1989",
        "awards": "드라마 작품상 · 감독상 · 드라마 남우주연상(톰 크루즈) · 각본상",
        "poster": "posters/born_on_the_fourth_of_july_1989.jpg"
      },
      {
        "id": "driving_miss_daisy_1989",
        "title": "드라이빙 미스 데이지",
        "meta": "브루스 베리스퍼드 감독 · 1989",
        "awards": "뮤지컬·코미디 작품상 · 뮤지컬·코미디 남우주연상(모건 프리먼)",
        "poster": "posters/driving_miss_daisy_1989.jpg"
      },
      {
        "id": "the_fabulous_baker_boys_1989",
        "title": "사랑의 행로",
        "meta": "스티브 클로브스 감독 · 1989",
        "awards": "드라마 여우주연상(미셸 파이퍼)",
        "poster": "posters/the_fabulous_baker_boys_1989.jpg"
      },
      {
        "id": "glory_1989",
        "title": "영광의 깃발",
        "meta": "에드워드 즈윅 감독 · 1989",
        "awards": "남우조연상(덴절 워싱턴)",
        "poster": "posters/glory_1989.jpg"
      },
      {
        "id": "steel_magnolias_1989",
        "title": "철목련",
        "meta": "허버트 로스 감독 · 1989",
        "awards": "여우조연상(줄리아 로버츠)",
        "poster": "posters/steel_magnolias_1989.jpg"
      }
    ]
  },

  // ---- 2026-12-20 추가: 미등록 6개 영화제(선댄스·토론토·도쿄·전주·부천·서울독립) ----
  {
    "id": "sundance-90",
    "title": "90 선댄스영화제",
    "subtitle": "제6회 선댄스영화제 · 1990.01",
    "shortTitle": "6회 선댄스영화제",
    "date": "1990.01",
    "year": 1990,
    "trophy": "sundance",
    "movies": [
      {
        "id": "chameleon_street_1989",
        "title": "Chameleon Street",
        "meta": "웰델 B. 해리스 주니어 감독 · 1989",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/chameleon_street_1989.jpg"
      },
      {
        "id": "longtime_companion_1989",
        "title": "오랜 친구",
        "meta": "Norman René 감독 · 1989",
        "awards": "관객상",
        "poster": "posters/longtime_companion_1989.jpg"
      }
    ]
  },
  {
    "id": "sundance-91",
    "title": "91 선댄스영화제",
    "subtitle": "제7회 선댄스영화제 · 1991.01",
    "shortTitle": "7회 선댄스영화제",
    "date": "1991.01",
    "year": 1991,
    "trophy": "sundance",
    "movies": [
      {
        "id": "poison_1991",
        "title": "포이즌",
        "meta": "토드 헤인즈 감독 · 1991",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/poison_1991.jpg"
      },
      {
        "id": "pastime_1990",
        "title": "Pastime",
        "meta": "Robin B. Armstrong 감독 · 1990",
        "awards": "관객상",
        "poster": "posters/pastime_1990.jpg"
      }
    ]
  },
  {
    "id": "sundance-92",
    "title": "92 선댄스영화제",
    "subtitle": "제8회 선댄스영화제 · 1992.01",
    "shortTitle": "8회 선댄스영화제",
    "date": "1992.01",
    "year": 1992,
    "trophy": "sundance",
    "movies": [
      {
        "id": "in_the_soup_1992",
        "title": "인 더 수프",
        "meta": "알렉상드르 로크웰 감독 · 1992",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/in_the_soup_1992.jpg"
      },
      {
        "id": "the_waterdance_1992",
        "title": "The Waterdance",
        "meta": "Neal Jimenez 감독 · 1992",
        "awards": "관객상",
        "poster": "posters/the_waterdance_1992.jpg"
      }
    ]
  },
  {
    "id": "sundance-93",
    "title": "93 선댄스영화제",
    "subtitle": "제9회 선댄스영화제 · 1993.01",
    "shortTitle": "9회 선댄스영화제",
    "date": "1993.01",
    "year": 1993,
    "trophy": "sundance",
    "movies": [
      {
        "id": "ruby_in_paradise_1993",
        "title": "Ruby in Paradise",
        "meta": "Victor Nuñez 감독 · 1993",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/ruby_in_paradise_1993.jpg"
      },
      {
        "id": "public_access_1993",
        "title": "Public Access",
        "meta": "브라이언 싱어 감독 · 1993",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/public_access_1993.jpg"
      },
      {
        "id": "el_mariachi_1992",
        "title": "엘 마리아치",
        "meta": "로버트 로드리게스 감독 · 1992",
        "awards": "관객상",
        "poster": "posters/el_mariachi_1992.jpg"
      }
    ]
  },
  {
    "id": "sundance-94",
    "title": "94 선댄스영화제",
    "subtitle": "제10회 선댄스영화제 · 1994.01",
    "shortTitle": "10회 선댄스영화제",
    "date": "1994.01",
    "year": 1994,
    "trophy": "sundance",
    "movies": [
      {
        "id": "what_happened_was_1994",
        "title": "What Happened Was",
        "meta": "톰 누넌 감독 · 1994",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/what_happened_was_1994.jpg"
      },
      {
        "id": "spanking_the_monkey_1994",
        "title": "Spanking the Monkey",
        "meta": "데이비드 O. 러셀 감독 · 1994",
        "awards": "관객상",
        "poster": "posters/spanking_the_monkey_1994.jpg"
      }
    ]
  },
  {
    "id": "sundance-95",
    "title": "95 선댄스영화제",
    "subtitle": "제11회 선댄스영화제 · 1995.01",
    "shortTitle": "11회 선댄스영화제",
    "date": "1995.01",
    "year": 1995,
    "trophy": "sundance",
    "movies": [
      {
        "id": "the_brothers_mcmullen_1995",
        "title": "The Brothers McMullen",
        "meta": "에드워드 번스 감독 · 1995",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/the_brothers_mcmullen_1995.jpg"
      },
      {
        "id": "the_young_poisoner_s_handbook_1995",
        "title": "The Young Poisoner's Handbook",
        "meta": "Benjamin Ross 감독 · 1995",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/the_young_poisoner_s_handbook_1995.jpg"
      },
      {
        "id": "picture_bride_1994",
        "title": "픽처 브라이드",
        "meta": "Kayo Hatta 감독 · 1994",
        "awards": "관객상",
        "poster": "posters/picture_bride_1994.jpg"
      }
    ]
  },
  {
    "id": "sundance-96",
    "title": "96 선댄스영화제",
    "subtitle": "제12회 선댄스영화제 · 1996.01",
    "shortTitle": "12회 선댄스영화제",
    "date": "1996.01",
    "year": 1996,
    "trophy": "sundance",
    "movies": [
      {
        "id": "welcome_to_the_dollhouse_1995",
        "title": "인형의 집으로 오세요",
        "meta": "토드 솔론즈 감독 · 1995",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/welcome_to_the_dollhouse_1995.jpg"
      },
      {
        "id": "the_spitfire_grill_1996",
        "title": "스핏파이어 그릴",
        "meta": "Lee David Zlotoff 감독 · 1996",
        "awards": "관객상",
        "poster": "posters/the_spitfire_grill_1996.jpg"
      }
    ]
  },
  {
    "id": "sundance-97",
    "title": "97 선댄스영화제",
    "subtitle": "제13회 선댄스영화제 · 1997.01",
    "shortTitle": "13회 선댄스영화제",
    "date": "1997.01",
    "year": 1997,
    "trophy": "sundance",
    "movies": [
      {
        "id": "sunday_1997",
        "title": "Sunday",
        "meta": "Jonathan Nossiter 감독 · 1997",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/sunday_1997.jpg"
      },
      {
        "id": "love_jones_1997",
        "title": "Love Jones",
        "meta": "Theodore Witcher 감독 · 1997",
        "awards": "관객상",
        "poster": "posters/love_jones_1997.jpg"
      },
      {
        "id": "hurricane_streets_1997",
        "title": "Hurricane Streets",
        "meta": "모건 제이 프리먼 감독 · 1997",
        "awards": "관객상",
        "poster": "posters/hurricane_streets_1997.jpg"
      }
    ]
  },
  {
    "id": "sundance-98",
    "title": "98 선댄스영화제",
    "subtitle": "제14회 선댄스영화제 · 1998.01",
    "shortTitle": "14회 선댄스영화제",
    "date": "1998.01",
    "year": 1998,
    "trophy": "sundance",
    "movies": [
      {
        "id": "slam_1998",
        "title": "슬램",
        "meta": "Marc Levin 감독 · 1998",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/slam_1998.jpg"
      },
      {
        "id": "pi_1998",
        "title": "파이",
        "meta": "대런 아로노프스키 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/pi_1998.jpg"
      },
      {
        "id": "smoke_signals_1998",
        "title": "Smoke Signals",
        "meta": "Chris Eyre 감독 · 1998",
        "awards": "관객상",
        "poster": "posters/smoke_signals_1998.jpg"
      }
    ]
  },
  {
    "id": "sundance-99",
    "title": "99 선댄스영화제",
    "subtitle": "제15회 선댄스영화제 · 1999.01",
    "shortTitle": "15회 선댄스영화제",
    "date": "1999.01",
    "year": 1999,
    "trophy": "sundance",
    "movies": [
      {
        "id": "three_seasons_1999",
        "title": "Three Seasons",
        "meta": "토니 부이 감독 · 1999",
        "awards": "U.S. 드라마틱 그랑프리상 · 관객상",
        "poster": "posters/three_seasons_1999.jpg"
      },
      {
        "id": "judy_berlin_1999",
        "title": "Judy Berlin",
        "meta": "Eric Mendelsohn 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/judy_berlin_1999.jpg"
      }
    ]
  },
  {
    "id": "sundance-00",
    "title": "00 선댄스영화제",
    "subtitle": "제16회 선댄스영화제 · 2000.01",
    "shortTitle": "16회 선댄스영화제",
    "date": "2000.01",
    "year": 2000,
    "trophy": "sundance",
    "movies": [
      {
        "id": "girlfight_2000",
        "title": "걸파이트",
        "meta": "카린 쿠사마 감독 · 2000",
        "awards": "U.S. 드라마틱 그랑프리상 · 감독상",
        "poster": "posters/girlfight_2000.jpg"
      },
      {
        "id": "you_can_count_on_me_2000",
        "title": "유 캔 카운트 온 미",
        "meta": "케네스 로너건 감독 · 2000",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/you_can_count_on_me_2000.jpg"
      },
      {
        "id": "two_family_house_2000",
        "title": "Two Family House",
        "meta": "레이몬드 드 펠리타 감독 · 2000",
        "awards": "관객상",
        "poster": "posters/two_family_house_2000.jpg"
      }
    ]
  },
  {
    "id": "sundance-01",
    "title": "01 선댄스영화제",
    "subtitle": "제17회 선댄스영화제 · 2001.01",
    "shortTitle": "17회 선댄스영화제",
    "date": "2001.01",
    "year": 2001,
    "trophy": "sundance",
    "movies": [
      {
        "id": "the_believer_2001",
        "title": "빌리버",
        "meta": "헨리 빈 감독 · 2001",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/the_believer_2001.jpg"
      },
      {
        "id": "hedwig_and_the_angry_inch_2001",
        "title": "헤드윅",
        "meta": "존 캐머런 미첼 감독 · 2001",
        "awards": "감독상 · 관객상",
        "poster": "posters/hedwig_and_the_angry_inch_2001.jpg"
      }
    ]
  },
  {
    "id": "sundance-02",
    "title": "02 선댄스영화제",
    "subtitle": "제18회 선댄스영화제 · 2002.01",
    "shortTitle": "18회 선댄스영화제",
    "date": "2002.01",
    "year": 2002,
    "trophy": "sundance",
    "movies": [
      {
        "id": "personal_velocity_three_portraits_2002",
        "title": "Personal Velocity: Three Portraits",
        "meta": "리베카 밀러 감독 · 2002",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/personal_velocity_three_portraits_2002.jpg"
      },
      {
        "id": "tadpole_2002",
        "title": "Tadpole",
        "meta": "게리 위닉 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/tadpole_2002.jpg"
      },
      {
        "id": "real_women_have_curves_2002",
        "title": "Real Women Have Curves",
        "meta": "Patricia Cardoso 감독 · 2002",
        "awards": "관객상",
        "poster": "posters/real_women_have_curves_2002.jpg"
      }
    ]
  },
  {
    "id": "sundance-03",
    "title": "03 선댄스영화제",
    "subtitle": "제19회 선댄스영화제 · 2003.01",
    "shortTitle": "19회 선댄스영화제",
    "date": "2003.01",
    "year": 2003,
    "trophy": "sundance",
    "movies": [
      {
        "id": "american_splendor_2003",
        "title": "아메리칸 스플렌더",
        "meta": "샤리 스프링어 버만 · 로버트 풀치니 감독 · 2003",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/american_splendor_2003.jpg"
      },
      {
        "id": "thirteen_2003",
        "title": "13살의 반란",
        "meta": "캐서린 하드윅 감독 · 2003",
        "awards": "감독상",
        "poster": "posters/thirteen_2003.jpg"
      },
      {
        "id": "the_station_agent_2003",
        "title": "스테이션 에이전트",
        "meta": "토머스 매카시 감독 · 2003",
        "awards": "관객상",
        "poster": "posters/the_station_agent_2003.jpg"
      }
    ]
  },
  {
    "id": "sundance-04",
    "title": "04 선댄스영화제",
    "subtitle": "제20회 선댄스영화제 · 2004.01",
    "shortTitle": "20회 선댄스영화제",
    "date": "2004.01",
    "year": 2004,
    "trophy": "sundance",
    "movies": [
      {
        "id": "primer_2004",
        "title": "프리머",
        "meta": "쉐인 카루스 감독 · 2004",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/primer_2004.jpg"
      },
      {
        "id": "down_to_the_bone_2004",
        "title": "Down to the Bone",
        "meta": "데브라 그레닉 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/down_to_the_bone_2004.jpg"
      },
      {
        "id": "maria_full_of_grace_2004",
        "title": "기품있는 마리아",
        "meta": "조슈아 마스턴 감독 · 2004",
        "awards": "관객상",
        "poster": "posters/maria_full_of_grace_2004.jpg"
      }
    ]
  },
  {
    "id": "sundance-05",
    "title": "05 선댄스영화제",
    "subtitle": "제21회 선댄스영화제 · 2005.01",
    "shortTitle": "21회 선댄스영화제",
    "date": "2005.01",
    "year": 2005,
    "trophy": "sundance",
    "movies": [
      {
        "id": "forty_shades_of_blue_2005",
        "title": "로라",
        "meta": "아이라 잭스 감독 · 2005",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/forty_shades_of_blue_2005.jpg"
      },
      {
        "id": "the_hero_2004",
        "title": "영웅",
        "meta": "Zézé Gamboa 감독 · 2004",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/the_hero_2004.jpg"
      },
      {
        "id": "the_squid_and_the_whale_2005",
        "title": "오징어와 고래",
        "meta": "노아 바움백 감독 · 2005",
        "awards": "감독상",
        "poster": "posters/the_squid_and_the_whale_2005.jpg"
      },
      {
        "id": "hustle_flow_2005",
        "title": "허슬 & 플로우",
        "meta": "크레이그 브루어 감독 · 2005",
        "awards": "관객상",
        "poster": "posters/hustle_flow_2005.jpg"
      }
    ]
  },
  {
    "id": "sundance-06",
    "title": "06 선댄스영화제",
    "subtitle": "제22회 선댄스영화제 · 2006.01",
    "shortTitle": "22회 선댄스영화제",
    "date": "2006.01",
    "year": 2006,
    "trophy": "sundance",
    "movies": [
      {
        "id": "quinceanera_2006",
        "title": "Quinceañera",
        "meta": "워시 웨스트모얼랜드 · 리처드 글랫저 감독 · 2006",
        "awards": "U.S. 드라마틱 그랑프리상 · 관객상",
        "poster": "posters/quinceanera_2006.jpg"
      },
      {
        "id": "13_tzameti_2005",
        "title": "13 자메티",
        "meta": "Géla Babluani 감독 · 2005",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/13_tzameti_2005.jpg"
      },
      {
        "id": "a_guide_to_recognizing_your_saints_2006",
        "title": "당신의 성인을 알아보는 법",
        "meta": "디토 몬티엘 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/a_guide_to_recognizing_your_saints_2006.jpg"
      }
    ]
  },
  {
    "id": "sundance-07",
    "title": "07 선댄스영화제",
    "subtitle": "제23회 선댄스영화제 · 2007.01",
    "shortTitle": "23회 선댄스영화제",
    "date": "2007.01",
    "year": 2007,
    "trophy": "sundance",
    "movies": [
      {
        "id": "padre_nuestro_2007",
        "title": "아버지",
        "meta": "Christopher Zalla 감독 · 2007",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/padre_nuestro_2007.jpg"
      },
      {
        "id": "sweet_mud_2006",
        "title": "Sweet Mud",
        "meta": "Dror Shaul 감독 · 2006",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/sweet_mud_2006.jpg"
      },
      {
        "id": "rocket_science_2007",
        "title": "Rocket Science",
        "meta": "제프리 블리츠 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/rocket_science_2007.jpg"
      },
      {
        "id": "grace_is_gone_2007",
        "title": "굿바이 그레이스",
        "meta": "James C. Strouse 감독 · 2007",
        "awards": "관객상",
        "poster": "posters/grace_is_gone_2007.jpg"
      }
    ]
  },
  {
    "id": "sundance-08",
    "title": "08 선댄스영화제",
    "subtitle": "제24회 선댄스영화제 · 2008.01",
    "shortTitle": "24회 선댄스영화제",
    "date": "2008.01",
    "year": 2008,
    "trophy": "sundance",
    "movies": [
      {
        "id": "frozen_river_2008",
        "title": "프로즌 리버",
        "meta": "코트니 헌트 감독 · 2008",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/frozen_river_2008.jpg"
      },
      {
        "id": "the_king_of_ping_pong_2008",
        "title": "The King of Ping Pong",
        "meta": "Jens Jonsson 감독 · 2008",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/the_king_of_ping_pong_2008.jpg"
      },
      {
        "id": "ballast_2008",
        "title": "Ballast",
        "meta": "랜스 해머 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/ballast_2008.jpg"
      },
      {
        "id": "the_wackness_2008",
        "title": "The Wackness",
        "meta": "조너선 러빈 감독 · 2008",
        "awards": "관객상",
        "poster": "posters/the_wackness_2008.jpg"
      }
    ]
  },
  {
    "id": "sundance-09",
    "title": "09 선댄스영화제",
    "subtitle": "제25회 선댄스영화제 · 2009.01",
    "shortTitle": "25회 선댄스영화제",
    "date": "2009.01",
    "year": 2009,
    "trophy": "sundance",
    "movies": [
      {
        "id": "precious_based_on_the_novel_push_by_sapphire_2009",
        "title": "Precious: Based on the Novel \"Push\" by Sapphire",
        "meta": "Sapphire 감독 · 2009",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/precious_based_on_the_novel_push_by_sapphire_2009.jpg"
      },
      {
        "id": "the_maid_2009",
        "title": "하녀",
        "meta": "Sebastián Silva 감독 · 2009",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/the_maid_2009.jpg"
      },
      {
        "id": "sin_nombre_2009",
        "title": "신 놈브레",
        "meta": "캐리 후쿠나가 감독 · 2009",
        "awards": "감독상",
        "poster": "posters/sin_nombre_2009.jpg"
      },
      {
        "id": "precious_2009",
        "title": "프레셔스",
        "meta": "리 대니얼스 감독 · 2009",
        "awards": "관객상",
        "poster": "posters/precious_2009.jpg"
      }
    ]
  },
  {
    "id": "sundance-10",
    "title": "10 선댄스영화제",
    "subtitle": "제26회 선댄스영화제 · 2010.01",
    "shortTitle": "26회 선댄스영화제",
    "date": "2010.01",
    "year": 2010,
    "trophy": "sundance",
    "movies": [
      {
        "id": "winter_s_bone_2010",
        "title": "윈터스 본",
        "meta": "데브라 그레닉 감독 · 2010",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/winter_s_bone_2010.jpg"
      },
      {
        "id": "animal_kingdom_2010",
        "title": "애니멀 킹덤",
        "meta": "데이비드 미쇼 감독 · 2010",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/animal_kingdom_2010.jpg"
      },
      {
        "id": "3_backyards_2010",
        "title": "3 Backyards",
        "meta": "Eric Mendelsohn 감독 · 2010",
        "awards": "감독상",
        "poster": "posters/3_backyards_2010.jpg"
      },
      {
        "id": "happythankyoumoreplease_2010",
        "title": "해피 땡큐 유 모어 프리즈",
        "meta": "조시 래드너 감독 · 2010",
        "awards": "관객상",
        "poster": "posters/happythankyoumoreplease_2010.jpg"
      }
    ]
  },
  {
    "id": "sundance-11",
    "title": "11 선댄스영화제",
    "subtitle": "제27회 선댄스영화제 · 2011.01",
    "shortTitle": "27회 선댄스영화제",
    "date": "2011.01",
    "year": 2011,
    "trophy": "sundance",
    "movies": [
      {
        "id": "like_crazy_2011",
        "title": "라이크 크레이지",
        "meta": "드레이크 도리머스 감독 · 2011",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/like_crazy_2011.jpg"
      },
      {
        "id": "happy_happy_2010",
        "title": "Happy, Happy",
        "meta": "Anne Sewitsky 감독 · 2010",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/happy_happy_2010.jpg"
      },
      {
        "id": "martha_marcy_may_marlene_2011",
        "title": "마사 마시 메이 마릴린",
        "meta": "숀 더킨 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/martha_marcy_may_marlene_2011.jpg"
      },
      {
        "id": "circumstance_2011",
        "title": "Circumstance",
        "meta": "Maryam Keshavarz 감독 · 2011",
        "awards": "관객상",
        "poster": "posters/circumstance_2011.jpg"
      }
    ]
  },
  {
    "id": "sundance-12",
    "title": "12 선댄스영화제",
    "subtitle": "제28회 선댄스영화제 · 2012.01",
    "shortTitle": "28회 선댄스영화제",
    "date": "2012.01",
    "year": 2012,
    "trophy": "sundance",
    "movies": [
      {
        "id": "beasts_of_the_southern_wild_2012",
        "title": "비스트",
        "meta": "벤 제이틀린 감독 · 2012",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/beasts_of_the_southern_wild_2012.jpg"
      },
      {
        "id": "violeta_2011",
        "title": "Violeta",
        "meta": "Andrés Wood 감독 · 2011",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/violeta_2011.jpg"
      },
      {
        "id": "middle_of_nowhere_2012",
        "title": "Middle of Nowhere",
        "meta": "에이바 듀버네이 감독 · 2012",
        "awards": "감독상",
        "poster": "posters/middle_of_nowhere_2012.jpg"
      },
      {
        "id": "the_sessions_2012",
        "title": "세션: 이 남자가 사랑하는 법",
        "meta": "벤 르윈 감독 · 2012",
        "awards": "관객상",
        "poster": "posters/the_sessions_2012.jpg"
      }
    ]
  },
  {
    "id": "sundance-13",
    "title": "13 선댄스영화제",
    "subtitle": "제29회 선댄스영화제 · 2013.01",
    "shortTitle": "29회 선댄스영화제",
    "date": "2013.01",
    "year": 2013,
    "trophy": "sundance",
    "movies": [
      {
        "id": "fruitvale_station_2013",
        "title": "오스카 그랜트의 어떤 하루",
        "meta": "라이언 쿠글러 감독 · 2013",
        "awards": "U.S. 드라마틱 그랑프리상 · 관객상",
        "poster": "posters/fruitvale_station_2013.jpg"
      },
      {
        "id": "jiseul_2012",
        "title": "지슬: 끝나지 않은 세월 2",
        "meta": "오멸 감독 · 2012",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/jiseul_2012.jpg"
      },
      {
        "id": "afternoon_delight_2013",
        "title": "Afternoon Delight",
        "meta": "조이 솔러웨이 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/afternoon_delight_2013.jpg"
      }
    ]
  },
  {
    "id": "sundance-14",
    "title": "14 선댄스영화제",
    "subtitle": "제30회 선댄스영화제 · 2014.01",
    "shortTitle": "30회 선댄스영화제",
    "date": "2014.01",
    "year": 2014,
    "trophy": "sundance",
    "movies": [
      {
        "id": "whiplash_2014",
        "title": "위플래쉬",
        "meta": "데이미언 셔젤 감독 · 2014",
        "awards": "U.S. 드라마틱 그랑프리상 · 관객상",
        "poster": "posters/whiplash_2014.jpg"
      },
      {
        "id": "to_kill_a_man_2014",
        "title": "To Kill a Man",
        "meta": "알레한드로 페르난데스 알멘드라스 감독 · 2014",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/to_kill_a_man_2014.jpg"
      },
      {
        "id": "fishing_without_nets_2014",
        "title": "Fishing Without Nets",
        "meta": "Cutter Hodierne 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/fishing_without_nets_2014.jpg"
      }
    ]
  },
  {
    "id": "sundance-15",
    "title": "15 선댄스영화제",
    "subtitle": "제31회 선댄스영화제 · 2015.01",
    "shortTitle": "31회 선댄스영화제",
    "date": "2015.01",
    "year": 2015,
    "trophy": "sundance",
    "movies": [
      {
        "id": "me_earl_the_dying_girl_2015",
        "title": "나와 친구, 그리고 죽어가는 소녀",
        "meta": "알폰소 고메스레혼 감독 · 2015",
        "awards": "U.S. 드라마틱 그랑프리상 · 관객상",
        "poster": "posters/me_earl_the_dying_girl_2015.jpg"
      },
      {
        "id": "slow_west_2015",
        "title": "슬로우 웨스트",
        "meta": "존 매클레인 감독 · 2015",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/slow_west_2015.jpg"
      },
      {
        "id": "the_witch_2015",
        "title": "더 위치",
        "meta": "로버트 에거스 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/the_witch_2015.jpg"
      }
    ]
  },
  {
    "id": "sundance-16",
    "title": "16 선댄스영화제",
    "subtitle": "제32회 선댄스영화제 · 2016.01",
    "shortTitle": "32회 선댄스영화제",
    "date": "2016.01",
    "year": 2016,
    "trophy": "sundance",
    "movies": [
      {
        "id": "the_birth_of_a_nation_2016",
        "title": "국가의 탄생",
        "meta": "네이트 파커 감독 · 2016",
        "awards": "U.S. 드라마틱 그랑프리상 · 관객상",
        "poster": "posters/the_birth_of_a_nation_2016.jpg"
      },
      {
        "id": "sand_storm_2016",
        "title": "샌드 스톰",
        "meta": "Elite Zexer 감독 · 2016",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/sand_storm_2016.jpg"
      },
      {
        "id": "swiss_army_man_2016",
        "title": "스위스 아미 맨",
        "meta": "대니얼 콴 · 대니얼 샤이너트 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/swiss_army_man_2016.jpg"
      }
    ]
  },
  {
    "id": "sundance-17",
    "title": "17 선댄스영화제",
    "subtitle": "제33회 선댄스영화제 · 2017.01",
    "shortTitle": "33회 선댄스영화제",
    "date": "2017.01",
    "year": 2017,
    "trophy": "sundance",
    "movies": [
      {
        "id": "i_don_t_feel_at_home_in_this_world_anymore_2017",
        "title": "루스에게 생긴 일",
        "meta": "마콘 블레어 감독 · 2017",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/i_don_t_feel_at_home_in_this_world_anymore_2017.jpg"
      },
      {
        "id": "the_nile_hilton_incident_2017",
        "title": "더 나일 힐튼 인시던트",
        "meta": "타릭 살레 감독 · 2017",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/the_nile_hilton_incident_2017.jpg"
      },
      {
        "id": "beach_rats_2017",
        "title": "바닷가의 쥐들",
        "meta": "일라이자 히트먼 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/beach_rats_2017.jpg"
      },
      {
        "id": "crown_heights_2017",
        "title": "크라운 하이츠",
        "meta": "Matt Ruskin 감독 · 2017",
        "awards": "관객상",
        "poster": "posters/crown_heights_2017.jpg"
      }
    ]
  },
  {
    "id": "sundance-18",
    "title": "18 선댄스영화제",
    "subtitle": "제34회 선댄스영화제 · 2018.01",
    "shortTitle": "34회 선댄스영화제",
    "date": "2018.01",
    "year": 2018,
    "trophy": "sundance",
    "movies": [
      {
        "id": "the_miseducation_of_cameron_post_2018",
        "title": "카메론 포스트의 잘못된 교육",
        "meta": "디자이리 아카반 감독 · 2018",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/the_miseducation_of_cameron_post_2018.jpg"
      },
      {
        "id": "butterflies_2018",
        "title": "Butterflies",
        "meta": "Tolga Karaçelik 감독 · 2018",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/butterflies_2018.jpg"
      },
      {
        "id": "the_kindergarten_teacher_2018",
        "title": "나의 작은 시인에게",
        "meta": "Sara Colangelo 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/the_kindergarten_teacher_2018.jpg"
      },
      {
        "id": "burden_2018",
        "title": "버든: 세상을 바꾸는 힘",
        "meta": "Andrew Heckler 감독 · 2018",
        "awards": "관객상",
        "poster": "posters/burden_2018.jpg"
      }
    ]
  },
  {
    "id": "sundance-19",
    "title": "19 선댄스영화제",
    "subtitle": "제35회 선댄스영화제 · 2019.01",
    "shortTitle": "35회 선댄스영화제",
    "date": "2019.01",
    "year": 2019,
    "trophy": "sundance",
    "movies": [
      {
        "id": "clemency_2019",
        "title": "Clemency",
        "meta": "치노녀 추쿠 감독 · 2019",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/clemency_2019.jpg"
      },
      {
        "id": "the_souvenir_2019",
        "title": "수베니어: 파트 I",
        "meta": "조애나 호그 감독 · 2019",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/the_souvenir_2019.jpg"
      },
      {
        "id": "the_last_black_man_in_san_francisco_2019",
        "title": "라스트 블랙 맨 인 샌프란시스코",
        "meta": "조 탈봇 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/the_last_black_man_in_san_francisco_2019.jpg"
      },
      {
        "id": "brittany_runs_a_marathon_2019",
        "title": "Brittany Runs a Marathon",
        "meta": "폴 다운스 콜라이조 감독 · 2019",
        "awards": "관객상",
        "poster": "posters/brittany_runs_a_marathon_2019.jpg"
      }
    ]
  },
  {
    "id": "sundance-20",
    "title": "20 선댄스영화제",
    "subtitle": "제36회 선댄스영화제 · 2020.01",
    "shortTitle": "36회 선댄스영화제",
    "date": "2020.01",
    "year": 2020,
    "trophy": "sundance",
    "movies": [
      {
        "id": "minari_2020",
        "title": "미나리",
        "meta": "정이삭 감독 · 2020",
        "awards": "U.S. 드라마틱 그랑프리상 · 관객상",
        "poster": "posters/minari_2020.jpg"
      },
      {
        "id": "yalda_a_night_for_forgiveness_2019",
        "title": "Yalda, a Night for Forgiveness",
        "meta": "Massoud Bakhshi 감독 · 2019",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/yalda_a_night_for_forgiveness_2019.jpg"
      },
      {
        "id": "the_forty_year_old_version_2020",
        "title": "위 아 40",
        "meta": "Radha Blank 감독 · 2020",
        "awards": "감독상",
        "poster": "posters/the_forty_year_old_version_2020.jpg"
      }
    ]
  },
  {
    "id": "sundance-21",
    "title": "21 선댄스영화제",
    "subtitle": "제37회 선댄스영화제 · 2021.01",
    "shortTitle": "37회 선댄스영화제",
    "date": "2021.01",
    "year": 2021,
    "trophy": "sundance",
    "movies": [
      {
        "id": "coda_2021_2",
        "title": "코다",
        "meta": "샨 헤이더 감독 · 2021",
        "awards": "U.S. 드라마틱 그랑프리상 · 감독상 · 관객상",
        "poster": "posters/coda_2021_2.jpg"
      },
      {
        "id": "hive_2021",
        "title": "Hive",
        "meta": "Blerta Basholli 감독 · 2021",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/hive_2021.jpg"
      }
    ]
  },
  {
    "id": "sundance-22",
    "title": "22 선댄스영화제",
    "subtitle": "제38회 선댄스영화제 · 2022.01",
    "shortTitle": "38회 선댄스영화제",
    "date": "2022.01",
    "year": 2022,
    "trophy": "sundance",
    "movies": [
      {
        "id": "nanny_2022",
        "title": "내니",
        "meta": "니키아투 주수 감독 · 2022",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/nanny_2022.jpg"
      },
      {
        "id": "utama_2022",
        "title": "Utama",
        "meta": "Alejandro Loayza Grisi 감독 · 2022",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/utama_2022.jpg"
      },
      {
        "id": "palm_trees_and_power_lines_2022",
        "title": "Palm Trees and Power Lines",
        "meta": "Jamie Dack 감독 · 2022",
        "awards": "감독상",
        "poster": "posters/palm_trees_and_power_lines_2022.jpg"
      },
      {
        "id": "cha_cha_real_smooth_2022",
        "title": "차 차 리얼 스무스",
        "meta": "쿠퍼 레이프 감독 · 2022",
        "awards": "관객상",
        "poster": "posters/cha_cha_real_smooth_2022.jpg"
      }
    ]
  },
  {
    "id": "sundance-23",
    "title": "23 선댄스영화제",
    "subtitle": "제39회 선댄스영화제 · 2023.01",
    "shortTitle": "39회 선댄스영화제",
    "date": "2023.01",
    "year": 2023,
    "trophy": "sundance",
    "movies": [
      {
        "id": "a_thousand_and_one_2023",
        "title": "A Thousand and One",
        "meta": "A.V. Rockwell 감독 · 2023",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/a_thousand_and_one_2023.jpg"
      },
      {
        "id": "scrapper_2023",
        "title": "Scrapper",
        "meta": "Charlotte Regan 감독 · 2023",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/scrapper_2023.jpg"
      },
      {
        "id": "the_accidental_getaway_driver_2023",
        "title": "The Accidental Getaway Driver",
        "meta": "Sing J. Lee 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/the_accidental_getaway_driver_2023.jpg"
      },
      {
        "id": "the_persian_version_2023",
        "title": "The Persian Version",
        "meta": "Maryam Keshavarz 감독 · 2023",
        "awards": "관객상",
        "poster": "posters/the_persian_version_2023.jpg"
      }
    ]
  },
  {
    "id": "sundance-24",
    "title": "24 선댄스영화제",
    "subtitle": "제40회 선댄스영화제 · 2024.01",
    "shortTitle": "40회 선댄스영화제",
    "date": "2024.01",
    "year": 2024,
    "trophy": "sundance",
    "movies": [
      {
        "id": "in_the_summers_2024",
        "title": "In the Summers",
        "meta": "Alessandra Lacorazza 감독 · 2024",
        "awards": "U.S. 드라마틱 그랑프리상 · 감독상",
        "poster": "posters/in_the_summers_2024.jpg"
      },
      {
        "id": "sujo_2024",
        "title": "Sujo",
        "meta": "Astrid Rondero · Fernanda Valadez 감독 · 2024",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/sujo_2024.jpg"
      },
      {
        "id": "didi_2024",
        "title": "Dìdi",
        "meta": "Sean Wang 감독 · 2024",
        "awards": "관객상",
        "poster": "posters/didi_2024.jpg"
      },
      {
        "id": "girls_will_be_girls_2024",
        "title": "Girls Will Be Girls",
        "meta": "Shuchi Talati 감독 · 2024",
        "awards": "관객상",
        "poster": "posters/girls_will_be_girls_2024.jpg"
      }
    ]
  },
  {
    "id": "sundance-25",
    "title": "25 선댄스영화제",
    "subtitle": "제41회 선댄스영화제 · 2025.01",
    "shortTitle": "41회 선댄스영화제",
    "date": "2025.01",
    "year": 2025,
    "trophy": "sundance",
    "movies": [
      {
        "id": "atropia_2025",
        "title": "Atropia",
        "meta": "Hailey Gates 감독 · 2025",
        "awards": "U.S. 드라마틱 그랑프리상",
        "poster": "posters/atropia_2025.jpg"
      },
      {
        "id": "cactus_pears_2025",
        "title": "Cactus Pears",
        "meta": "Rohan Kanawade 감독 · 2025",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/cactus_pears_2025.jpg"
      },
      {
        "id": "ricky_2025",
        "title": "Ricky",
        "meta": "Rashad Frett 감독 · 2025",
        "awards": "감독상",
        "poster": "posters/ricky_2025.jpg"
      },
      {
        "id": "twinless_2025",
        "title": "Twinless",
        "meta": "James Sweeney 감독 · 2025",
        "awards": "관객상",
        "poster": "posters/twinless_2025.jpg"
      },
      {
        "id": "dj_ahmet_2025",
        "title": "DJ Ahmet",
        "meta": "Georgi M. Unkovski 감독 · 2025",
        "awards": "관객상",
        "poster": "posters/dj_ahmet_2025.jpg"
      }
    ]
  },
  {
    "id": "sundance-26",
    "title": "26 선댄스영화제",
    "subtitle": "제42회 선댄스영화제 · 2026.01",
    "shortTitle": "42회 선댄스영화제",
    "date": "2026.01",
    "year": 2026,
    "trophy": "sundance",
    "movies": [
      {
        "id": "josephine_2026",
        "title": "조세핀",
        "meta": "Beth de Araújo 감독 · 2026",
        "awards": "U.S. 드라마틱 그랑프리상 · 관객상",
        "poster": "posters/josephine_2026.jpg"
      },
      {
        "id": "shame_and_money_2026",
        "title": "Shame and Money",
        "meta": "Visar Morina 감독 · 2026",
        "awards": "월드 시네마 드라마틱 그랑프리상",
        "poster": "posters/shame_and_money_2026.jpg"
      },
      {
        "id": "ha_chan_shake_your_booty_2026",
        "title": "Ha-Chan, Shake Your Booty!",
        "meta": "Josef Kubota Wladyka 감독 · 2026",
        "awards": "감독상",
        "poster": "posters/ha_chan_shake_your_booty_2026.jpg"
      }
    ]
  },
  {
    "id": "tiff-90",
    "title": "90 토론토국제영화제",
    "subtitle": "제15회 토론토국제영화제 · 1990.09",
    "shortTitle": "15회 토론토국제영화제",
    "date": "1990.09",
    "year": 1990,
    "trophy": "tiff",
    "movies": [
      {
        "id": "cyrano_de_bergerac_1990",
        "title": "시라노",
        "meta": "장폴 라프노 감독 · 1990",
        "awards": "관객상",
        "poster": "posters/cyrano_de_bergerac_1990.jpg"
      }
    ]
  },
  {
    "id": "tiff-91",
    "title": "91 토론토국제영화제",
    "subtitle": "제16회 토론토국제영화제 · 1991.09",
    "shortTitle": "16회 토론토국제영화제",
    "date": "1991.09",
    "year": 1991,
    "trophy": "tiff",
    "movies": [
      {
        "id": "the_fisher_king_1991",
        "title": "피셔 킹",
        "meta": "테리 길리엄 감독 · 1991",
        "awards": "관객상",
        "poster": "posters/the_fisher_king_1991.jpg"
      }
    ]
  },
  {
    "id": "tiff-92",
    "title": "92 토론토국제영화제",
    "subtitle": "제17회 토론토국제영화제 · 1992.09",
    "shortTitle": "17회 토론토국제영화제",
    "date": "1992.09",
    "year": 1992,
    "trophy": "tiff",
    "movies": [
      {
        "id": "strictly_ballroom_1992",
        "title": "댄싱 히어로",
        "meta": "배즈 루어먼 감독 · 1992",
        "awards": "관객상",
        "poster": "posters/strictly_ballroom_1992.jpg"
      }
    ]
  },
  {
    "id": "tiff-93",
    "title": "93 토론토국제영화제",
    "subtitle": "제18회 토론토국제영화제 · 1993.09",
    "shortTitle": "18회 토론토국제영화제",
    "date": "1993.09",
    "year": 1993,
    "trophy": "tiff",
    "movies": [
      {
        "id": "the_snapper_1993",
        "title": "The Snapper",
        "meta": "스티븐 프리어스 감독 · 1993",
        "awards": "관객상",
        "poster": "posters/the_snapper_1993.jpg"
      }
    ]
  },
  {
    "id": "tiff-94",
    "title": "94 토론토국제영화제",
    "subtitle": "제19회 토론토국제영화제 · 1994.09",
    "shortTitle": "19회 토론토국제영화제",
    "date": "1994.09",
    "year": 1994,
    "trophy": "tiff",
    "movies": [
      {
        "id": "priest_1994",
        "title": "프리스트",
        "meta": "안토니아 버드 감독 · 1994",
        "awards": "관객상",
        "poster": "posters/priest_1994.jpg"
      }
    ]
  },
  {
    "id": "tiff-95",
    "title": "95 토론토국제영화제",
    "subtitle": "제20회 토론토국제영화제 · 1995.09",
    "shortTitle": "20회 토론토국제영화제",
    "date": "1995.09",
    "year": 1995,
    "trophy": "tiff",
    "movies": [
      {
        "id": "antonia_s_line_1995",
        "title": "안토니아스 라인",
        "meta": "마를린 호리스 감독 · 1995",
        "awards": "관객상",
        "poster": "posters/antonia_s_line_1995.jpg"
      }
    ]
  },
  {
    "id": "tiff-96",
    "title": "96 토론토국제영화제",
    "subtitle": "제21회 토론토국제영화제 · 1996.09",
    "shortTitle": "21회 토론토국제영화제",
    "date": "1996.09",
    "year": 1996,
    "trophy": "tiff",
    "movies": [
      {
        "id": "shine_1996",
        "title": "샤인",
        "meta": "스콧 힉스 감독 · 1996",
        "awards": "관객상",
        "poster": "posters/shine_1996.jpg"
      }
    ]
  },
  {
    "id": "tiff-97",
    "title": "97 토론토국제영화제",
    "subtitle": "제22회 토론토국제영화제 · 1997.09",
    "shortTitle": "22회 토론토국제영화제",
    "date": "1997.09",
    "year": 1997,
    "trophy": "tiff",
    "movies": [
      {
        "id": "the_hanging_garden_1997",
        "title": "공중정원",
        "meta": "톰 피츠제럴드 감독 · 1997",
        "awards": "관객상",
        "poster": "posters/the_hanging_garden_1997.jpg"
      }
    ]
  },
  {
    "id": "tiff-98",
    "title": "98 토론토국제영화제",
    "subtitle": "제23회 토론토국제영화제 · 1998.09",
    "shortTitle": "23회 토론토국제영화제",
    "date": "1998.09",
    "year": 1998,
    "trophy": "tiff",
    "movies": [
      {
        "id": "life_is_beautiful_1997",
        "title": "인생은 아름다워 (Life Is Beautiful)",
        "meta": "로베르토 베니니 감독 · 1997",
        "awards": "관객상",
        "poster": "posters/life_is_beautiful_1997.jpg"
      }
    ]
  },
  {
    "id": "tiff-99",
    "title": "99 토론토국제영화제",
    "subtitle": "제24회 토론토국제영화제 · 1999.09",
    "shortTitle": "24회 토론토국제영화제",
    "date": "1999.09",
    "year": 1999,
    "trophy": "tiff",
    "movies": [
      {
        "id": "american_beauty_1999",
        "title": "아메리칸 뷰티",
        "meta": "샘 멘디스 감독 · 1999",
        "awards": "관객상",
        "poster": "posters/american_beauty_1999.jpg"
      }
    ]
  },
  {
    "id": "tiff-00",
    "title": "00 토론토국제영화제",
    "subtitle": "제25회 토론토국제영화제 · 2000.09",
    "shortTitle": "25회 토론토국제영화제",
    "date": "2000.09",
    "year": 2000,
    "trophy": "tiff",
    "movies": [
      {
        "id": "crouching_tiger_hidden_dragon_2000",
        "title": "와호장룡",
        "meta": "리안 감독 · 2000",
        "awards": "관객상",
        "poster": "posters/crouching_tiger_hidden_dragon_2000.jpg"
      },
      {
        "id": "the_dish_2000",
        "title": "The Dish",
        "meta": "롭 시치 감독 · 2000",
        "awards": "관객상 2위",
        "poster": "posters/the_dish_2000.jpg"
      },
      {
        "id": "innocence_2000",
        "title": "Innocence",
        "meta": "Paul Cox 감독 · 2000",
        "awards": "관객상 3위",
        "poster": "posters/innocence_2000.jpg"
      },
      {
        "id": "billy_elliot_2000",
        "title": "빌리 엘리어트",
        "meta": "스티븐 돌드리 감독 · 2000",
        "awards": "관객상 4위",
        "poster": "posters/billy_elliot_2000.jpg"
      }
    ]
  },
  {
    "id": "tiff-01",
    "title": "01 토론토국제영화제",
    "subtitle": "제26회 토론토국제영화제 · 2001.09",
    "shortTitle": "26회 토론토국제영화제",
    "date": "2001.09",
    "year": 2001,
    "trophy": "tiff",
    "movies": [
      {
        "id": "amelie_2001",
        "title": "아멜리에",
        "meta": "장피에르 죄네 감독 · 2001",
        "awards": "관객상",
        "poster": "posters/amelie_2001.jpg"
      },
      {
        "id": "maya_2001",
        "title": "Maya",
        "meta": "Digvijay Singh 감독 · 2001",
        "awards": "관객상 2위",
        "poster": "posters/maya_2001.jpg"
      },
      {
        "id": "monsoon_wedding_2001",
        "title": "몬순 웨딩",
        "meta": "미라 나이어 감독 · 2001",
        "awards": "관객상 3위",
        "poster": "posters/monsoon_wedding_2001.jpg"
      }
    ]
  },
  {
    "id": "tiff-02",
    "title": "02 토론토국제영화제",
    "subtitle": "제27회 토론토국제영화제 · 2002.09",
    "shortTitle": "27회 토론토국제영화제",
    "date": "2002.09",
    "year": 2002,
    "trophy": "tiff",
    "movies": [
      {
        "id": "whale_rider_2002",
        "title": "웨일 라이더",
        "meta": "니키 카로 감독 · 2002",
        "awards": "관객상",
        "poster": "posters/whale_rider_2002.jpg"
      },
      {
        "id": "bowling_for_columbine_2002",
        "title": "볼링 포 콜럼바인",
        "meta": "마이클 무어 감독 · 2002",
        "awards": "관객상 2위",
        "poster": "posters/bowling_for_columbine_2002.jpg"
      },
      {
        "id": "bend_it_like_beckham_2002",
        "title": "슈팅 라이크 베컴",
        "meta": "Gurinder Chadha 감독 · 2002",
        "awards": "관객상 3위",
        "poster": "posters/bend_it_like_beckham_2002.jpg"
      }
    ]
  },
  {
    "id": "tiff-03",
    "title": "03 토론토국제영화제",
    "subtitle": "제28회 토론토국제영화제 · 2003.09",
    "shortTitle": "28회 토론토국제영화제",
    "date": "2003.09",
    "year": 2003,
    "trophy": "tiff",
    "movies": [
      {
        "id": "zatoichi_2003",
        "title": "자토이치",
        "meta": "기타노 다케시 감독 · 2003",
        "awards": "관객상",
        "poster": "posters/zatoichi_2003.jpg"
      },
      {
        "id": "go_further_2003",
        "title": "Go Further",
        "meta": "Ron Mann 감독 · 2003",
        "awards": "관객상 2위",
        "poster": "posters/go_further_2003.jpg"
      },
      {
        "id": "the_corporation_2003",
        "title": "기업",
        "meta": "마크 아흐바 · 제니퍼 애봇 감독 · 2003",
        "awards": "관객상 3위",
        "poster": "posters/the_corporation_2003.jpg"
      }
    ]
  },
  {
    "id": "tiff-04",
    "title": "04 토론토국제영화제",
    "subtitle": "제29회 토론토국제영화제 · 2004.09",
    "shortTitle": "29회 토론토국제영화제",
    "date": "2004.09",
    "year": 2004,
    "trophy": "tiff",
    "movies": [
      {
        "id": "hotel_rwanda_2004",
        "title": "호텔 르완다",
        "meta": "테리 조지 감독 · 2004",
        "awards": "관객상",
        "poster": "posters/hotel_rwanda_2004.jpg"
      }
    ]
  },
  {
    "id": "tiff-05",
    "title": "05 토론토국제영화제",
    "subtitle": "제30회 토론토국제영화제 · 2005.09",
    "shortTitle": "30회 토론토국제영화제",
    "date": "2005.09",
    "year": 2005,
    "trophy": "tiff",
    "movies": [
      {
        "id": "tsotsi_2005",
        "title": "갱스터 초치",
        "meta": "개빈 후드 감독 · 2005",
        "awards": "관객상",
        "poster": "posters/tsotsi_2005.jpg"
      },
      {
        "id": "live_and_become_2005",
        "title": "리브 앤 비컴",
        "meta": "라두 미허일레아누 감독 · 2005",
        "awards": "관객상 2위",
        "poster": "posters/live_and_become_2005.jpg"
      },
      {
        "id": "dreamer_2005",
        "title": "드리머",
        "meta": "존 거틴스 감독 · 2005",
        "awards": "관객상 3위",
        "poster": "posters/dreamer_2005.jpg"
      },
      {
        "id": "brokeback_mountain_2005",
        "title": "브로크백 마운틴",
        "meta": "리안 감독 · 2005",
        "awards": "관객상 4위",
        "poster": "posters/brokeback_mountain_2005.jpg"
      },
      {
        "id": "mother_of_mine_2005",
        "title": "나의 어머니",
        "meta": "클라우스 해뢰 감독 · 2005",
        "awards": "관객상 5위",
        "poster": "posters/mother_of_mine_2005.jpg"
      }
    ]
  },
  {
    "id": "tiff-06",
    "title": "06 토론토국제영화제",
    "subtitle": "제31회 토론토국제영화제 · 2006.09",
    "shortTitle": "31회 토론토국제영화제",
    "date": "2006.09",
    "year": 2006,
    "trophy": "tiff",
    "movies": [
      {
        "id": "bella_2006",
        "title": "Bella",
        "meta": "알레한드로 몬테베르데 감독 · 2006",
        "awards": "관객상",
        "poster": "posters/bella_2006.jpg"
      },
      {
        "id": "my_best_friend_2006",
        "title": "마이 베스트 프렌드",
        "meta": "파트리스 르콩트 감독 · 2006",
        "awards": "관객상 2위",
        "poster": "posters/my_best_friend_2006.jpg"
      },
      {
        "id": "shut_up_sing_2006",
        "title": "Shut Up & Sing",
        "meta": "바바라 코플 · 세실리아 펙 감독 · 2006",
        "awards": "관객상 3위",
        "poster": "posters/shut_up_sing_2006.jpg"
      }
    ]
  },
  {
    "id": "tiff-07",
    "title": "07 토론토국제영화제",
    "subtitle": "제32회 토론토국제영화제 · 2007.09",
    "shortTitle": "32회 토론토국제영화제",
    "date": "2007.09",
    "year": 2007,
    "trophy": "tiff",
    "movies": [
      {
        "id": "eastern_promises_2007",
        "title": "이스턴 프라미스",
        "meta": "데이비드 크로넌버그 감독 · 2007",
        "awards": "관객상",
        "poster": "posters/eastern_promises_2007.jpg"
      },
      {
        "id": "juno_2007",
        "title": "주노",
        "meta": "제이슨 라이트먼 감독 · 2007",
        "awards": "관객상 2위",
        "poster": "posters/juno_2007.jpg"
      },
      {
        "id": "body_of_war_2007",
        "title": "Body of War",
        "meta": "Ellen Spiro · 필 도너휴 감독 · 2007",
        "awards": "관객상 3위",
        "poster": "posters/body_of_war_2007.jpg"
      }
    ]
  },
  {
    "id": "tiff-08",
    "title": "08 토론토국제영화제",
    "subtitle": "제33회 토론토국제영화제 · 2008.09",
    "shortTitle": "33회 토론토국제영화제",
    "date": "2008.09",
    "year": 2008,
    "trophy": "tiff",
    "movies": [
      {
        "id": "slumdog_millionaire_2008",
        "title": "슬럼독 밀리어네어",
        "meta": "대니 보일, Loveleen Tandan 감독 · 2008",
        "awards": "관객상",
        "poster": "posters/slumdog_millionaire_2008.jpg"
      },
      {
        "id": "more_than_a_game_2009",
        "title": "More Than a Game",
        "meta": "Kristopher Belman 감독 · 2009",
        "awards": "관객상 2위",
        "poster": "posters/more_than_a_game_2009.jpg"
      },
      {
        "id": "the_stoning_of_soraya_m_2008",
        "title": "더 스토닝",
        "meta": "사이러스 노라스테 감독 · 2008",
        "awards": "관객상 3위",
        "poster": "posters/the_stoning_of_soraya_m_2008.jpg"
      }
    ]
  },
  {
    "id": "tiff-09",
    "title": "09 토론토국제영화제",
    "subtitle": "제34회 토론토국제영화제 · 2009.09",
    "shortTitle": "34회 토론토국제영화제",
    "date": "2009.09",
    "year": 2009,
    "trophy": "tiff",
    "movies": [
      {
        "id": "precious_2009",
        "title": "프레셔스",
        "meta": "리 대니얼스 감독 · 2009",
        "awards": "관객상",
        "poster": "posters/precious_2009.jpg"
      },
      {
        "id": "mao_s_last_dancer_2009",
        "title": "마오의 라스트 댄서",
        "meta": "브루스 베리스퍼드 감독 · 2009",
        "awards": "관객상 2위",
        "poster": "posters/mao_s_last_dancer_2009.jpg"
      },
      {
        "id": "micmacs_2009",
        "title": "믹막: 티르라리고 사람들",
        "meta": "장피에르 죄네 감독 · 2009",
        "awards": "관객상 3위",
        "poster": "posters/micmacs_2009.jpg"
      }
    ]
  },
  {
    "id": "tiff-10",
    "title": "10 토론토국제영화제",
    "subtitle": "제35회 토론토국제영화제 · 2010.09",
    "shortTitle": "35회 토론토국제영화제",
    "date": "2010.09",
    "year": 2010,
    "trophy": "tiff",
    "movies": [
      {
        "id": "the_king_s_speech_2010",
        "title": "킹스 스피치",
        "meta": "톰 후퍼 감독 · 2010",
        "awards": "관객상",
        "poster": "posters/the_king_s_speech_2010.jpg"
      },
      {
        "id": "the_first_grader_2010",
        "title": "퍼스트 그레이더",
        "meta": "저스틴 채드윅 감독 · 2010",
        "awards": "관객상 2위",
        "poster": "posters/the_first_grader_2010.jpg"
      }
    ]
  },
  {
    "id": "tiff-11",
    "title": "11 토론토국제영화제",
    "subtitle": "제36회 토론토국제영화제 · 2011.09",
    "shortTitle": "36회 토론토국제영화제",
    "date": "2011.09",
    "year": 2011,
    "trophy": "tiff",
    "movies": [
      {
        "id": "where_do_we_go_now_2011",
        "title": "웨어 두 위 고 나우?",
        "meta": "나딘 라바키 감독 · 2011",
        "awards": "관객상",
        "poster": "posters/where_do_we_go_now_2011.jpg"
      },
      {
        "id": "starbuck_2011",
        "title": "Mr.스타벅",
        "meta": "Ken Scott 감독 · 2011",
        "awards": "관객상 2위",
        "poster": "posters/starbuck_2011.jpg"
      },
      {
        "id": "a_separation_2011",
        "title": "씨민과 나데르의 별거",
        "meta": "아스가르 파르하디 감독 · 2011",
        "awards": "관객상 3위",
        "poster": "posters/a_separation_2011.jpg"
      }
    ]
  },
  {
    "id": "tiff-12",
    "title": "12 토론토국제영화제",
    "subtitle": "제37회 토론토국제영화제 · 2012.09",
    "shortTitle": "37회 토론토국제영화제",
    "date": "2012.09",
    "year": 2012,
    "trophy": "tiff",
    "movies": [
      {
        "id": "silver_linings_playbook_2012",
        "title": "실버 라이닝스 플레이북",
        "meta": "데이비드 O. 러셀 감독 · 2012",
        "awards": "관객상",
        "poster": "posters/silver_linings_playbook_2012.jpg"
      },
      {
        "id": "argo_2012",
        "title": "아르고",
        "meta": "벤 애플렉 감독 · 2012",
        "awards": "관객상 2위",
        "poster": "posters/argo_2012.jpg"
      },
      {
        "id": "zaytoun_2012",
        "title": "Zaytoun",
        "meta": "에란 리클리스 감독 · 2012",
        "awards": "관객상 3위",
        "poster": "posters/zaytoun_2012.jpg"
      }
    ]
  },
  {
    "id": "tiff-13",
    "title": "13 토론토국제영화제",
    "subtitle": "제38회 토론토국제영화제 · 2013.09",
    "shortTitle": "38회 토론토국제영화제",
    "date": "2013.09",
    "year": 2013,
    "trophy": "tiff",
    "movies": [
      {
        "id": "12_years_a_slave_2013",
        "title": "노예 12년",
        "meta": "스티브 매퀸 감독 · 2013",
        "awards": "관객상",
        "poster": "posters/12_years_a_slave_2013.jpg"
      },
      {
        "id": "philomena_2013",
        "title": "필로메나",
        "meta": "스티븐 프리어스 감독 · 2013",
        "awards": "관객상 2위",
        "poster": "posters/philomena_2013.jpg"
      },
      {
        "id": "prisoners_2013",
        "title": "프리즈너스",
        "meta": "드니 빌뇌브 감독 · 2013",
        "awards": "관객상 3위",
        "poster": "posters/prisoners_2013.jpg"
      }
    ]
  },
  {
    "id": "tiff-14",
    "title": "14 토론토국제영화제",
    "subtitle": "제39회 토론토국제영화제 · 2014.09",
    "shortTitle": "39회 토론토국제영화제",
    "date": "2014.09",
    "year": 2014,
    "trophy": "tiff",
    "movies": [
      {
        "id": "the_imitation_game_2014",
        "title": "이미테이션 게임",
        "meta": "모르텐 튈둠 감독 · 2014",
        "awards": "관객상",
        "poster": "posters/the_imitation_game_2014.jpg"
      },
      {
        "id": "learning_to_drive_2014",
        "title": "인생면허시험",
        "meta": "이자벨 코셰트 감독 · 2014",
        "awards": "관객상 2위",
        "poster": "posters/learning_to_drive_2014.jpg"
      },
      {
        "id": "st_vincent_2014",
        "title": "세인트 빈센트",
        "meta": "시어도어 멜피 감독 · 2014",
        "awards": "관객상 3위",
        "poster": "posters/st_vincent_2014.jpg"
      }
    ]
  },
  {
    "id": "tiff-15",
    "title": "15 토론토국제영화제",
    "subtitle": "제40회 토론토국제영화제 · 2015.09",
    "shortTitle": "40회 토론토국제영화제",
    "date": "2015.09",
    "year": 2015,
    "trophy": "tiff",
    "movies": [
      {
        "id": "room_2015",
        "title": "룸",
        "meta": "레니 에이브러햄슨 감독 · 2015",
        "awards": "관객상",
        "poster": "posters/room_2015.jpg"
      },
      {
        "id": "angry_indian_goddesses_2015",
        "title": "Angry Indian Goddesses",
        "meta": "Pan Nalin 감독 · 2015",
        "awards": "관객상 2위",
        "poster": "posters/angry_indian_goddesses_2015.jpg"
      },
      {
        "id": "spotlight_2015",
        "title": "스포트라이트",
        "meta": "토머스 매카시 감독 · 2015",
        "awards": "관객상 3위",
        "poster": "posters/spotlight_2015.jpg"
      }
    ]
  },
  {
    "id": "tiff-16",
    "title": "16 토론토국제영화제",
    "subtitle": "제41회 토론토국제영화제 · 2016.09",
    "shortTitle": "41회 토론토국제영화제",
    "date": "2016.09",
    "year": 2016,
    "trophy": "tiff",
    "movies": [
      {
        "id": "la_la_land_2016",
        "title": "라라랜드",
        "meta": "데이미언 셔젤 감독 · 2016",
        "awards": "관객상",
        "poster": "posters/la_la_land_2016.jpg"
      },
      {
        "id": "lion_2015",
        "title": "라이언",
        "meta": "가스 데이비스 감독 · 2015",
        "awards": "관객상 2위",
        "poster": "posters/lion_2015.jpg"
      },
      {
        "id": "queen_of_katwe_2016",
        "title": "카트웨의 여왕",
        "meta": "미라 나이어 감독 · 2016",
        "awards": "관객상 3위",
        "poster": "posters/queen_of_katwe_2016.jpg"
      }
    ]
  },
  {
    "id": "tiff-17",
    "title": "17 토론토국제영화제",
    "subtitle": "제42회 토론토국제영화제 · 2017.09",
    "shortTitle": "42회 토론토국제영화제",
    "date": "2017.09",
    "year": 2017,
    "trophy": "tiff",
    "movies": [
      {
        "id": "three_billboards_outside_ebbing_missouri_2017",
        "title": "쓰리 빌보드",
        "meta": "마틴 맥도나 감독 · 2017",
        "awards": "관객상",
        "poster": "posters/three_billboards_outside_ebbing_missouri_2017.jpg"
      },
      {
        "id": "i_tonya_2017",
        "title": "아이, 토냐",
        "meta": "크레이그 길레스피 감독 · 2017",
        "awards": "관객상 2위",
        "poster": "posters/i_tonya_2017.jpg"
      },
      {
        "id": "call_me_by_your_name_2017",
        "title": "콜 미 바이 유어 네임",
        "meta": "루카 구아다니노 감독 · 2017",
        "awards": "관객상 3위",
        "poster": "posters/call_me_by_your_name_2017.jpg"
      }
    ]
  },
  {
    "id": "tiff-18",
    "title": "18 토론토국제영화제",
    "subtitle": "제43회 토론토국제영화제 · 2018.09",
    "shortTitle": "43회 토론토국제영화제",
    "date": "2018.09",
    "year": 2018,
    "trophy": "tiff",
    "movies": [
      {
        "id": "green_book_2018",
        "title": "그린 북",
        "meta": "피터 패럴리 감독 · 2018",
        "awards": "관객상",
        "poster": "posters/green_book_2018.jpg"
      },
      {
        "id": "if_beale_street_could_talk_2018",
        "title": "빌 스트리트가 말할 수 있다면",
        "meta": "배리 젱킨스 감독 · 2018",
        "awards": "관객상 2위",
        "poster": "posters/if_beale_street_could_talk_2018.jpg"
      },
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "관객상 3위",
        "poster": "posters/roma_2018.jpg"
      }
    ]
  },
  {
    "id": "tiff-19",
    "title": "19 토론토국제영화제",
    "subtitle": "제44회 토론토국제영화제 · 2019.09",
    "shortTitle": "44회 토론토국제영화제",
    "date": "2019.09",
    "year": 2019,
    "trophy": "tiff",
    "movies": [
      {
        "id": "jojo_rabbit_2019",
        "title": "조조 레빗",
        "meta": "타이카 와이티티 감독 · 2019",
        "awards": "관객상",
        "poster": "posters/jojo_rabbit_2019.jpg"
      },
      {
        "id": "marriage_story_2019",
        "title": "결혼 이야기",
        "meta": "노아 바움백 감독 · 2019",
        "awards": "관객상 2위",
        "poster": "posters/marriage_story_2019.jpg"
      },
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "관객상 3위",
        "poster": "posters/parasite_2019.jpg"
      }
    ]
  },
  {
    "id": "tiff-20",
    "title": "20 토론토국제영화제",
    "subtitle": "제45회 토론토국제영화제 · 2020.09",
    "shortTitle": "45회 토론토국제영화제",
    "date": "2020.09",
    "year": 2020,
    "trophy": "tiff",
    "movies": [
      {
        "id": "nomadland_2020",
        "title": "노마드랜드",
        "meta": "클로이 자오 감독 · 2020",
        "awards": "관객상",
        "poster": "posters/nomadland_2020.jpg"
      },
      {
        "id": "one_night_in_miami_2020",
        "title": "원 나이트 인 마이애미",
        "meta": "레지나 킹 감독 · 2020",
        "awards": "관객상 2위",
        "poster": "posters/one_night_in_miami_2020.jpg"
      },
      {
        "id": "beans_2020",
        "title": "Beans",
        "meta": "Tracey Deer 감독 · 2020",
        "awards": "관객상 3위",
        "poster": "posters/beans_2020.jpg"
      }
    ]
  },
  {
    "id": "tiff-21",
    "title": "21 토론토국제영화제",
    "subtitle": "제46회 토론토국제영화제 · 2021.09",
    "shortTitle": "46회 토론토국제영화제",
    "date": "2021.09",
    "year": 2021,
    "trophy": "tiff",
    "movies": [
      {
        "id": "belfast_2021",
        "title": "벨파스트",
        "meta": "케네스 브래너 감독 · 2021",
        "awards": "관객상",
        "poster": "posters/belfast_2021.jpg"
      },
      {
        "id": "scarborough_2021",
        "title": "Scarborough",
        "meta": "Shasha Nakhai · Rich Williamson 감독 · 2021",
        "awards": "관객상 2위",
        "poster": "posters/scarborough_2021.jpg"
      },
      {
        "id": "the_power_of_the_dog_2021",
        "title": "파워 오브 도그",
        "meta": "제인 캠피언 감독 · 2021",
        "awards": "관객상 3위",
        "poster": "posters/the_power_of_the_dog_2021.jpg"
      }
    ]
  },
  {
    "id": "tiff-22",
    "title": "22 토론토국제영화제",
    "subtitle": "제47회 토론토국제영화제 · 2022.09",
    "shortTitle": "47회 토론토국제영화제",
    "date": "2022.09",
    "year": 2022,
    "trophy": "tiff",
    "movies": [
      {
        "id": "the_fabelmans_2022",
        "title": "더 파벨만스",
        "meta": "스티븐 스필버그 감독 · 2022",
        "awards": "관객상",
        "poster": "posters/the_fabelmans_2022.jpg"
      },
      {
        "id": "women_talking_2022",
        "title": "위민 토킹",
        "meta": "세라 폴리 감독 · 2022",
        "awards": "관객상 2위",
        "poster": "posters/women_talking_2022.jpg"
      },
      {
        "id": "glass_onion_a_knives_out_mystery_2022",
        "title": "나이브스 아웃: 글래스 어니언",
        "meta": "라이언 존슨 감독 · 2022",
        "awards": "관객상 3위",
        "poster": "posters/glass_onion_a_knives_out_mystery_2022.jpg"
      }
    ]
  },
  {
    "id": "tiff-23",
    "title": "23 토론토국제영화제",
    "subtitle": "제48회 토론토국제영화제 · 2023.09",
    "shortTitle": "48회 토론토국제영화제",
    "date": "2023.09",
    "year": 2023,
    "trophy": "tiff",
    "movies": [
      {
        "id": "american_fiction_2023",
        "title": "아메리칸 픽션",
        "meta": "코드 제퍼슨 감독 · 2023",
        "awards": "관객상",
        "poster": "posters/american_fiction_2023.jpg"
      },
      {
        "id": "the_holdovers_2023",
        "title": "더 홀드오버스",
        "meta": "알렉산더 페인 감독 · 2023",
        "awards": "관객상 2위",
        "poster": "posters/the_holdovers_2023.jpg"
      },
      {
        "id": "the_boy_and_the_heron_2023",
        "title": "그대들은 어떻게 살 것인가",
        "meta": "미야자키 하야오 감독 · 2023",
        "awards": "관객상 3위",
        "poster": "posters/the_boy_and_the_heron_2023.jpg"
      }
    ]
  },
  {
    "id": "tiff-24",
    "title": "24 토론토국제영화제",
    "subtitle": "제49회 토론토국제영화제 · 2024.09",
    "shortTitle": "49회 토론토국제영화제",
    "date": "2024.09",
    "year": 2024,
    "trophy": "tiff",
    "movies": [
      {
        "id": "the_life_of_chuck_2024",
        "title": "척의 일생",
        "meta": "마이크 플래너건 감독 · 2024",
        "awards": "관객상",
        "poster": "posters/the_life_of_chuck_2024.jpg"
      },
      {
        "id": "emilia_perez_2024",
        "title": "에밀리아 페레스",
        "meta": "자크 오디아르 감독 · 2024",
        "awards": "관객상 2위",
        "poster": "posters/emilia_perez_2024.jpg"
      },
      {
        "id": "anora_2024",
        "title": "아노라",
        "meta": "션 베이커 감독 · 2024",
        "awards": "관객상 3위",
        "poster": "posters/anora_2024.jpg"
      }
    ]
  },
  {
    "id": "tiff-25",
    "title": "25 토론토국제영화제",
    "subtitle": "제50회 토론토국제영화제 · 2025.09",
    "shortTitle": "50회 토론토국제영화제",
    "date": "2025.09",
    "year": 2025,
    "trophy": "tiff",
    "movies": [
      {
        "id": "hamnet_2025",
        "title": "햄닛",
        "meta": "클로이 자오 감독 · 2025",
        "awards": "관객상",
        "poster": "posters/hamnet_2025.jpg"
      },
      {
        "id": "frankenstein",
        "title": "프랑켄슈타인",
        "meta": "기예르모 델 토로 감독 · 2025",
        "awards": "관객상 2위",
        "poster": "posters/frankenstein.jpg"
      },
      {
        "id": "wake_up_dead_man_2025",
        "title": "나이브스 아웃: 웨이크 업 데드 맨",
        "meta": "라이언 존슨 감독 · 2025",
        "awards": "관객상 3위",
        "poster": "posters/wake_up_dead_man_2025.jpg"
      }
    ]
  },
  {
    "id": "tiff-26",
    "title": "26 토론토국제영화제",
    "subtitle": "제51회 토론토국제영화제 · 2026.09",
    "shortTitle": "51회 토론토국제영화제",
    "date": "2026.09",
    "year": 2026,
    "trophy": "tiff",
    "movies": [
      {
        "id": "la_bola_negra_2026",
        "title": "블랙 볼",
        "meta": "Javier Calvo · 하비에르 암브로시 감독 · 2026",
        "awards": "관객상",
        "poster": "posters/la_bola_negra_2026.jpg"
      },
      {
        "id": "i_play_rocky_2026",
        "title": "아이 플레이 록키",
        "meta": "피터 패럴리 감독 · 2026",
        "awards": "관객상 2위",
        "poster": "posters/i_play_rocky_2026.jpg"
      },
      {
        "id": "being_heumann_2026",
        "title": "나는, 휴먼",
        "meta": "샨 헤이더 감독 · 2026",
        "awards": "관객상 3위",
        "poster": "posters/being_heumann_2026.jpg"
      }
    ]
  },
  {
    "id": "tokyo-91",
    "title": "91 도쿄국제영화제",
    "subtitle": "제4회 도쿄국제영화제 · 1991.10",
    "shortTitle": "4회 도쿄국제영화제",
    "date": "1991.10",
    "year": 1991,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "city_of_hope_1991",
        "title": "City of Hope",
        "meta": "존 세일즈 감독 · 1991",
        "awards": "도쿄 그랑프리",
        "poster": "posters/city_of_hope_1991.jpg"
      },
      {
        "id": "the_spring_festival_1991",
        "title": "The Spring Festival",
        "meta": "Huang Jianzhong 감독 · 1991",
        "awards": "심사위원특별상 · 여우주연상(Zhao Lirong)",
        "poster": "posters/the_spring_festival_1991.jpg"
      },
      {
        "id": "a_brighter_summer_day_1991",
        "title": "고령가 소년 살인 사건",
        "meta": "에드워드 양 감독 · 1991",
        "awards": "심사위원특별상",
        "poster": "posters/a_brighter_summer_day_1991.jpg"
      },
      {
        "id": "the_commitments_1991",
        "title": "커미트먼트",
        "meta": "앨런 파커 감독 · 1991",
        "awards": "감독상",
        "poster": "posters/the_commitments_1991.jpg"
      },
      {
        "id": "get_thee_out_1991",
        "title": "Get Thee Out",
        "meta": "Dmitry Astrakhan 감독 · 1991",
        "awards": "남우주연상(Otar Megvinetukhutsesi)",
        "poster": "posters/get_thee_out_1991.jpg"
      }
    ]
  },
  {
    "id": "tokyo-92",
    "title": "92 도쿄국제영화제",
    "subtitle": "제5회 도쿄국제영화제 · 1992.10",
    "shortTitle": "5회 도쿄국제영화제",
    "date": "1992.10",
    "year": 1992,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "white_badge_1992",
        "title": "하얀 전쟁",
        "meta": "정지영 감독 · 1992",
        "awards": "도쿄 그랑프리 · 감독상",
        "poster": "posters/white_badge_1992.jpg"
      },
      {
        "id": "about_love_tokyo_1992",
        "title": "About Love, Tokyo",
        "meta": "Mitsuo Yanagimachi 감독 · 1992",
        "awards": "심사위원특별상",
        "poster": "posters/about_love_tokyo_1992.jpg"
      },
      {
        "id": "the_silent_touch_1992",
        "title": "The Silent Touch",
        "meta": "크시슈토프 자누시 감독 · 1992",
        "awards": "남우주연상(Max Von Sydow)",
        "poster": ""
      },
      {
        "id": "like_water_for_chocolate_1991",
        "title": "달콤 쌉사름한 초콜릿",
        "meta": "알폰소 아라우 감독 · 1991",
        "awards": "여우주연상(Lumi Cavazos)",
        "poster": "posters/like_water_for_chocolate_1991.jpg"
      }
    ]
  },
  {
    "id": "tokyo-93",
    "title": "93 도쿄국제영화제",
    "subtitle": "제6회 도쿄국제영화제 · 1993.10",
    "shortTitle": "6회 도쿄국제영화제",
    "date": "1993.10",
    "year": 1993,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_blue_kite_1993",
        "title": "푸른색 연",
        "meta": "톈좡좡 감독 · 1993",
        "awards": "도쿄 그랑프리 · 여우주연상(Lü Liping)",
        "poster": "posters/the_blue_kite_1993.jpg"
      },
      {
        "id": "searching_for_bobby_fischer_1993",
        "title": "위대한 승부",
        "meta": "스티븐 제일리언 감독 · 1993",
        "awards": "심사위원특별상",
        "poster": "posters/searching_for_bobby_fischer_1993.jpg"
      },
      {
        "id": "blood_in_blood_out_1993",
        "title": "이스트 L.A 스토리",
        "meta": "테일러 핵퍼드 감독 · 1993",
        "awards": "감독상",
        "poster": "posters/blood_in_blood_out_1993.jpg"
      },
      {
        "id": "last_song_1993",
        "title": "Last Song",
        "meta": "스기타 시게미치 감독 · 1993",
        "awards": "남우주연상(Masahiro Motoki)",
        "poster": "posters/last_song_1993.jpg"
      },
      {
        "id": "younger_and_younger_1993",
        "title": "영거 앤 영거",
        "meta": "퍼시 아들론 감독 · 1993",
        "awards": "여우주연상(Lolita Davidovich)",
        "poster": "posters/younger_and_younger_1993.jpg"
      }
    ]
  },
  {
    "id": "tokyo-94",
    "title": "94 도쿄국제영화제",
    "subtitle": "제7회 도쿄국제영화제 · 1994.10",
    "shortTitle": "7회 도쿄국제영화제",
    "date": "1994.10",
    "year": 1994,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_day_the_sun_turned_cold_1994",
        "title": "The Day the Sun Turned Cold",
        "meta": "Yim Ho 감독 · 1994",
        "awards": "도쿄 그랑프리 · 감독상",
        "poster": "posters/the_day_the_sun_turned_cold_1994.jpg"
      },
      {
        "id": "47_ronin_1994",
        "title": "47인의 자객",
        "meta": "이치카와 곤 감독 · 1994",
        "awards": "심사위원특별상",
        "poster": "posters/47_ronin_1994.jpg"
      },
      {
        "id": "back_to_back_face_to_face_1994",
        "title": "Back to Back, Face to Face",
        "meta": "Huang Jianxin · Yang Yazhou 감독 · 1994",
        "awards": "남우주연상(Niu Zhenhua)",
        "poster": "posters/back_to_back_face_to_face_1994.jpg"
      },
      {
        "id": "a_dangerous_woman_1993",
        "title": "위험한 여인",
        "meta": "스티븐 질런홀 감독 · 1993",
        "awards": "여우주연상(Debra Winger)",
        "poster": "posters/a_dangerous_woman_1993.jpg"
      }
    ]
  },
  {
    "id": "tokyo-95",
    "title": "95 도쿄국제영화제",
    "subtitle": "제8회 도쿄국제영화제 · 1995.10",
    "shortTitle": "8회 도쿄국제영화제",
    "date": "1995.10",
    "year": 1995,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_man_who_read_music_from_plates_1995",
        "title": "The Man Who Read Music from Plates",
        "meta": "Jan Jakub Kolski 감독 · 1995",
        "awards": "심사위원특별상",
        "poster": "posters/the_man_who_read_music_from_plates_1995.jpg"
      },
      {
        "id": "sicario_1994",
        "title": "Sicario",
        "meta": "José Ramón Novoa 감독 · 1994",
        "awards": "감독상",
        "poster": "posters/sicario_1994.jpg"
      },
      {
        "id": "the_christ_of_nanjing_1995",
        "title": "남경적기독",
        "meta": "Tony Au 감독 · 1995",
        "awards": "여우주연상(Yasuko Tomita)",
        "poster": "posters/the_christ_of_nanjing_1995.jpg"
      }
    ]
  },
  {
    "id": "tokyo-96",
    "title": "96 도쿄국제영화제",
    "subtitle": "제9회 도쿄국제영화제 · 1996.10",
    "shortTitle": "9회 도쿄국제영화제",
    "date": "1996.10",
    "year": 1996,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "kolya_1996",
        "title": "콜리야",
        "meta": "얀 수베락 감독 · 1996",
        "awards": "도쿄 그랑프리",
        "poster": "posters/kolya_1996.jpg"
      },
      {
        "id": "at_full_gallop_1996",
        "title": "At Full Gallop",
        "meta": "크시슈토프 자누시 감독 · 1996",
        "awards": "심사위원특별상",
        "poster": "posters/at_full_gallop_1996.jpg"
      },
      {
        "id": "libertarias_1996",
        "title": "프론트 라인",
        "meta": "Vicente Aranda 감독 · 1996",
        "awards": "심사위원특별상",
        "poster": "posters/libertarias_1996.jpg"
      },
      {
        "id": "the_king_of_masks_1996",
        "title": "변검",
        "meta": "우톈밍 감독 · 1996",
        "awards": "감독상 · 남우주연상(Zhu Xu)",
        "poster": "posters/the_king_of_masks_1996.jpg"
      },
      {
        "id": "the_other_side_of_sunday_1996",
        "title": "The Other Side of Sunday",
        "meta": "Berit Nesheim 감독 · 1996",
        "awards": "여우주연상(Hildegun Riise, Marie Theisen)",
        "poster": "posters/the_other_side_of_sunday_1996.jpg"
      }
    ]
  },
  {
    "id": "tokyo-97",
    "title": "97 도쿄국제영화제",
    "subtitle": "제10회 도쿄국제영화제 · 1997.10",
    "shortTitle": "10회 도쿄국제영화제",
    "date": "1997.10",
    "year": 1997,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_perfect_circle_1997",
        "title": "퍼펙트 서클",
        "meta": "아데미르 케노비치 감독 · 1997",
        "awards": "도쿄 그랑프리 · 감독상",
        "poster": "posters/the_perfect_circle_1997.jpg"
      },
      {
        "id": "beyond_silence_1996",
        "title": "비욘드 사일런스",
        "meta": "카롤리네 링크 감독 · 1996",
        "awards": "도쿄 그랑프리",
        "poster": "posters/beyond_silence_1996.jpg"
      },
      {
        "id": "brassed_off_1996",
        "title": "브래스드 오프",
        "meta": "Mark Herman 감독 · 1996",
        "awards": "심사위원특별상",
        "poster": "posters/brassed_off_1996.jpg"
      },
      {
        "id": "cure_1997",
        "title": "큐어",
        "meta": "구로사와 기요시 감독 · 1997",
        "awards": "남우주연상(Koji Yakusho)",
        "poster": "posters/cure_1997.jpg"
      },
      {
        "id": "murmur_of_youth_1996",
        "title": "Murmur of Youth",
        "meta": "Lin Cheng-Sheng 감독 · 1996",
        "awards": "여우주연상(Rene Liu, Jing Tseng)",
        "poster": "posters/murmur_of_youth_1996.jpg"
      }
    ]
  },
  {
    "id": "tokyo-98",
    "title": "98 도쿄국제영화제",
    "subtitle": "제11회 도쿄국제영화제 · 1998.10",
    "shortTitle": "11회 도쿄국제영화제",
    "date": "1998.10",
    "year": 1998,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "open_your_eyes_1997",
        "title": "오픈 유어 아이즈",
        "meta": "알레한드로 아메나바르 감독 · 1997",
        "awards": "도쿄 그랑프리",
        "poster": "posters/open_your_eyes_1997.jpg"
      },
      {
        "id": "daun_di_atas_bantal_1998",
        "title": "Daun di Atas Bantal",
        "meta": "가린 누그로호 감독 · 1998",
        "awards": "심사위원특별상",
        "poster": "posters/daun_di_atas_bantal_1998.jpg"
      },
      {
        "id": "lock_stock_and_two_smoking_barrels_1998",
        "title": "록 스탁 앤 투 스모킹 배럴즈",
        "meta": "가이 리치 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/lock_stock_and_two_smoking_barrels_1998.jpg"
      },
      {
        "id": "apt_pupil_1998",
        "title": "죽음보다 무서운 비밀",
        "meta": "브라이언 싱어 감독 · 1998",
        "awards": "남우주연상(Brad Renfro)",
        "poster": "posters/apt_pupil_1998.jpg"
      },
      {
        "id": "the_geisha_house_1999",
        "title": "게이샤 하우스",
        "meta": "후카사쿠 긴지 감독 · 1999",
        "awards": "여우주연상(Maki Miyamoto)",
        "poster": "posters/the_geisha_house_1999.jpg"
      }
    ]
  },
  {
    "id": "tokyo-99",
    "title": "99 도쿄국제영화제",
    "subtitle": "제12회 도쿄국제영화제 · 1999.10",
    "shortTitle": "12회 도쿄국제영화제",
    "date": "1999.10",
    "year": 1999,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "darkness_and_light_1999",
        "title": "Darkness and Light",
        "meta": "Chang Tso-chi 감독 · 1999",
        "awards": "도쿄 그랑프리",
        "poster": "posters/darkness_and_light_1999.jpg"
      },
      {
        "id": "rainbow_trout_1999",
        "title": "Rainbow Trout",
        "meta": "Park Jong-won 감독 · 1999",
        "awards": "심사위원특별상",
        "poster": "posters/rainbow_trout_1999.jpg"
      },
      {
        "id": "onegin_1999",
        "title": "오네긴",
        "meta": "마사 파인스 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/onegin_1999.jpg"
      },
      {
        "id": "solas_1999",
        "title": "Solas",
        "meta": "Benito Zambrano 감독 · 1999",
        "awards": "남우주연상(Carlos Alvarez-Novoa) · 여우주연상(María Galiana)",
        "poster": "posters/solas_1999.jpg"
      }
    ]
  },
  {
    "id": "tokyo-00",
    "title": "00 도쿄국제영화제",
    "subtitle": "제13회 도쿄국제영화제 · 2000.10",
    "shortTitle": "13회 도쿄국제영화제",
    "date": "2000.10",
    "year": 2000,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "amores_perros_2000",
        "title": "아모레스 페로스",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2000",
        "awards": "도쿄 그랑프리 · 감독상",
        "poster": "posters/amores_perros_2000.jpg"
      },
      {
        "id": "virgin_stripped_bare_by_her_bachelors_2000",
        "title": "오! 수정",
        "meta": "홍상수 감독 · 2000",
        "awards": "심사위원특별상",
        "poster": "posters/virgin_stripped_bare_by_her_bachelors_2000.jpg"
      },
      {
        "id": "mondialito_2000",
        "title": "Mondialito",
        "meta": "Nicolas Wadimoff 감독 · 2000",
        "awards": "남우주연상(Moussa Maaskri)",
        "poster": ""
      },
      {
        "id": "the_king_is_alive_2001",
        "title": "The King Is Alive",
        "meta": "Kristian Levring 감독 · 2001",
        "awards": "여우주연상(Jennifer Jason Leigh)",
        "poster": "posters/the_king_is_alive_2001.jpg"
      }
    ]
  },
  {
    "id": "tokyo-01",
    "title": "01 도쿄국제영화제",
    "subtitle": "제14회 도쿄국제영화제 · 2001.10",
    "shortTitle": "14회 도쿄국제영화제",
    "date": "2001.10",
    "year": 2001,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "slogans_2001",
        "title": "Slogans",
        "meta": "Gjergj Xhuvani 감독 · 2001",
        "awards": "도쿄 그랑프리 · 감독상 · 여우주연상(Luiza Xhuvani)",
        "poster": "posters/slogans_2001.jpg"
      },
      {
        "id": "under_the_moonlight_2001",
        "title": "Under the Moonlight",
        "meta": "Reza Mirkarimi 감독 · 2001",
        "awards": "심사위원특별상 · 감독상",
        "poster": "posters/under_the_moonlight_2001.jpg"
      },
      {
        "id": "mr_in_between_2001",
        "title": "Mr In-Between",
        "meta": "폴 사로시 감독 · 2001",
        "awards": "남우주연상(Andrew Howard)",
        "poster": "posters/mr_in_between_2001.jpg"
      }
    ]
  },
  {
    "id": "tokyo-02",
    "title": "02 도쿄국제영화제",
    "subtitle": "제15회 도쿄국제영화제 · 2002.10",
    "shortTitle": "15회 도쿄국제영화제",
    "date": "2002.10",
    "year": 2002,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "broken_wings_2002",
        "title": "Broken Wings",
        "meta": "Nir Bergman 감독 · 2002",
        "awards": "도쿄 그랑프리",
        "poster": "posters/broken_wings_2002.jpg"
      },
      {
        "id": "hotel_hibiscus_2002",
        "title": "Hotel Hibiscus",
        "meta": "Yuji Nakae 감독 · 2002",
        "awards": "심사위원특별상",
        "poster": "posters/hotel_hibiscus_2002.jpg"
      },
      {
        "id": "sass_2002",
        "title": "Sass",
        "meta": "Carlo Rola 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/sass_2002.jpg"
      },
      {
        "id": "skins_2002",
        "title": "Skins",
        "meta": "Chris Eyre 감독 · 2002",
        "awards": "남우주연상(Graham Greene)",
        "poster": "posters/skins_2002.jpg"
      },
      {
        "id": "angela_2002",
        "title": "Angela",
        "meta": "로베르타 토레 감독 · 2002",
        "awards": "여우주연상(Donatella Finocchiaro)",
        "poster": "posters/angela_2002.jpg"
      }
    ]
  },
  {
    "id": "tokyo-03",
    "title": "03 도쿄국제영화제",
    "subtitle": "제16회 도쿄국제영화제 · 2003.10",
    "shortTitle": "16회 도쿄국제영화제",
    "date": "2003.10",
    "year": 2003,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "nuan_2003",
        "title": "Nuan",
        "meta": "훠젠치 감독 · 2003",
        "awards": "도쿄 그랑프리 · 남우주연상(Teruyuki Kagawa)",
        "poster": "posters/nuan_2003.jpg"
      },
      {
        "id": "the_suit_2003",
        "title": "The Suit",
        "meta": "Bakhtyar Khudojnazarov 감독 · 2003",
        "awards": "심사위원특별상",
        "poster": "posters/the_suit_2003.jpg"
      },
      {
        "id": "santa_smokes_2003",
        "title": "Santa Smokes",
        "meta": "Chris Valentien · Till Schauder 감독 · 2003",
        "awards": "감독상 · 여우주연상(Khristy Jean Hulslander)",
        "poster": "posters/santa_smokes_2003.jpg"
      },
      {
        "id": "vibrator_2003",
        "title": "바이브레이터",
        "meta": "히로키 류이치 감독 · 2003",
        "awards": "여우주연상(Shinobu Terajima)",
        "poster": "posters/vibrator_2003.jpg"
      }
    ]
  },
  {
    "id": "tokyo-04",
    "title": "04 도쿄국제영화제",
    "subtitle": "제17회 도쿄국제영화제 · 2004.10",
    "shortTitle": "17회 도쿄국제영화제",
    "date": "2004.10",
    "year": 2004,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "whisky_2004",
        "title": "Whisky",
        "meta": "Juan Pablo Rebella · Pablo Stoll 감독 · 2004",
        "awards": "도쿄 그랑프리 · 여우주연상(Mirella Pascual)",
        "poster": "posters/whisky_2004.jpg"
      },
      {
        "id": "mountain_patrol_kekexili_2004",
        "title": "마운틴 패트롤",
        "meta": "루추안 감독 · 2004",
        "awards": "심사위원특별상",
        "poster": "posters/mountain_patrol_kekexili_2004.jpg"
      },
      {
        "id": "the_president_s_barber_2004",
        "title": "효자동 이발사",
        "meta": "임찬상 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/the_president_s_barber_2004.jpg"
      },
      {
        "id": "schizo_2004",
        "title": "Schizo",
        "meta": "Guka Omarova 감독 · 2004",
        "awards": "남우주연상(Olzhas Nusuppaev)",
        "poster": "posters/schizo_2004.jpg"
      }
    ]
  },
  {
    "id": "tokyo-05",
    "title": "05 도쿄국제영화제",
    "subtitle": "제18회 도쿄국제영화제 · 2005.10",
    "shortTitle": "18회 도쿄국제영화제",
    "date": "2005.10",
    "year": 2005,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "what_the_snow_brings_2005",
        "title": "What the Snow Brings",
        "meta": "네기시 기치타로 감독 · 2005",
        "awards": "도쿄 그랑프리 · 감독상 · 남우주연상(Kōichi Satō)",
        "poster": "posters/what_the_snow_brings_2005.jpg"
      },
      {
        "id": "conversations_with_other_women_2005",
        "title": "낯선 여인과의 하루",
        "meta": "Hans Canosa 감독 · 2005",
        "awards": "심사위원특별상 · 여우주연상(Helena Bonham Carter)",
        "poster": "posters/conversations_with_other_women_2005.jpg"
      },
      {
        "id": "you_and_me_2005",
        "title": "You and Me",
        "meta": "Ma Liwen 감독 · 2005",
        "awards": "여우주연상(Jin Yaqin)",
        "poster": "posters/you_and_me_2005.jpg"
      }
    ]
  },
  {
    "id": "tokyo-06",
    "title": "06 도쿄국제영화제",
    "subtitle": "제19회 도쿄국제영화제 · 2006.10",
    "shortTitle": "19회 도쿄국제영화제",
    "date": "2006.10",
    "year": 2006,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "oss_117_cairo_nest_of_spies_2006",
        "title": "OSS 117 : 카이로 - 스파이의 둥지",
        "meta": "미셸 하자나비시우스 감독 · 2006",
        "awards": "도쿄 그랑프리",
        "poster": "posters/oss_117_cairo_nest_of_spies_2006.jpg"
      },
      {
        "id": "thirteen_princess_trees_2006",
        "title": "Thirteen Princess Trees",
        "meta": "뤼웨 감독 · 2006",
        "awards": "심사위원특별상",
        "poster": "posters/thirteen_princess_trees_2006.jpg"
      },
      {
        "id": "little_miss_sunshine_2006",
        "title": "미스 리틀 선샤인",
        "meta": "발레리 페리스 · Jonathan Dayton 감독 · 2006",
        "awards": "감독상 · 여우주연상(Abigail Breslin)",
        "poster": "posters/little_miss_sunshine_2006.jpg"
      },
      {
        "id": "maurice_richard_2005",
        "title": "Maurice Richard",
        "meta": "찰스 비네임 감독 · 2005",
        "awards": "남우주연상(Roy Dupuis)",
        "poster": "posters/maurice_richard_2005.jpg"
      }
    ]
  },
  {
    "id": "tokyo-07",
    "title": "07 도쿄국제영화제",
    "subtitle": "제20회 도쿄국제영화제 · 2007.10",
    "shortTitle": "20회 도쿄국제영화제",
    "date": "2007.10",
    "year": 2007,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_band_s_visit_2007",
        "title": "밴드 비지트",
        "meta": "Eran Kolirin 감독 · 2007",
        "awards": "도쿄 그랑프리",
        "poster": "posters/the_band_s_visit_2007.jpg"
      },
      {
        "id": "the_western_trunk_line_2007",
        "title": "The Western Trunk Line",
        "meta": "Li Ji-xian 감독 · 2007",
        "awards": "심사위원특별상",
        "poster": "posters/the_western_trunk_line_2007.jpg"
      },
      {
        "id": "dangerous_parking_2007",
        "title": "Dangerous Parking",
        "meta": "피터 호윗 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/dangerous_parking_2007.jpg"
      },
      {
        "id": "tricks_2007",
        "title": "Tricks",
        "meta": "안제이 자키모프스키 감독 · 2007",
        "awards": "남우주연상(Damian Ul)",
        "poster": "posters/tricks_2007.jpg"
      },
      {
        "id": "gandhi_my_father_2007",
        "title": "간디, 나의 아버지",
        "meta": "Feroz Abbas Khan 감독 · 2007",
        "awards": "여우주연상(Shefali Shah)",
        "poster": "posters/gandhi_my_father_2007.jpg"
      }
    ]
  },
  {
    "id": "tokyo-08",
    "title": "08 도쿄국제영화제",
    "subtitle": "제21회 도쿄국제영화제 · 2008.10",
    "shortTitle": "21회 도쿄국제영화제",
    "date": "2008.10",
    "year": 2008,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "tulpan_2008",
        "title": "Tulpan",
        "meta": "세르게이 드보르체보이 감독 · 2008",
        "awards": "도쿄 그랑프리 · 감독상",
        "poster": "posters/tulpan_2008.jpg"
      },
      {
        "id": "four_nights_with_anna_2008",
        "title": "Four Nights with Anna",
        "meta": "예지 스콜리모프스키 감독 · 2008",
        "awards": "심사위원특별상",
        "poster": "posters/four_nights_with_anna_2008.jpg"
      },
      {
        "id": "mesrine_2008",
        "title": "퍼블릭 에너미 넘버원",
        "meta": "장프랑수아 리셰 감독 · 2008",
        "awards": "남우주연상(Vincent Cassel)",
        "poster": "posters/mesrine_2008.jpg"
      },
      {
        "id": "with_a_little_help_from_myself_2008",
        "title": "With a Little Help from Myself",
        "meta": "프랑수와즈 듀페이롱 감독 · 2008",
        "awards": "여우주연상(Félicité Wouassi)",
        "poster": "posters/with_a_little_help_from_myself_2008.jpg"
      }
    ]
  },
  {
    "id": "tokyo-09",
    "title": "09 도쿄국제영화제",
    "subtitle": "제22회 도쿄국제영화제 · 2009.10",
    "shortTitle": "22회 도쿄국제영화제",
    "date": "2009.10",
    "year": 2009,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "eastern_plays_2009",
        "title": "이스턴 플레이즈",
        "meta": "카멘 칼레프 감독 · 2009",
        "awards": "도쿄 그랑프리 · 감독상 · 남우주연상(Christo Christov)",
        "poster": "posters/eastern_plays_2009.jpg"
      },
      {
        "id": "rabia_2009",
        "title": "Rabia",
        "meta": "Sebastián Cordero 감독 · 2009",
        "awards": "심사위원특별상",
        "poster": "posters/rabia_2009.jpg"
      },
      {
        "id": "eight_times_up_2009",
        "title": "Eight Times Up",
        "meta": "Xabi Molia 감독 · 2009",
        "awards": "여우주연상(Julie Gayet)",
        "poster": "posters/eight_times_up_2009.jpg"
      }
    ]
  },
  {
    "id": "tokyo-10",
    "title": "10 도쿄국제영화제",
    "subtitle": "제23회 도쿄국제영화제 · 2010.10",
    "shortTitle": "23회 도쿄국제영화제",
    "date": "2010.10",
    "year": 2010,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "intimate_grammar_2010",
        "title": "Intimate Grammar",
        "meta": "Nir Bergman 감독 · 2010",
        "awards": "도쿄 그랑프리",
        "poster": "posters/intimate_grammar_2010.jpg"
      },
      {
        "id": "postcard_2010",
        "title": "한 장의 엽서",
        "meta": "신도 가네토 감독 · 2010",
        "awards": "심사위원특별상",
        "poster": "posters/postcard_2010.jpg"
      },
      {
        "id": "sarah_s_key_2010",
        "title": "사라의 열쇠",
        "meta": "질 파케브레네르 감독 · 2010",
        "awards": "감독상",
        "poster": "posters/sarah_s_key_2010.jpg"
      },
      {
        "id": "the_piano_in_a_factory_2010",
        "title": "강철피아노",
        "meta": "Zhang Meng 감독 · 2010",
        "awards": "남우주연상(Wang Qianyuan)",
        "poster": "posters/the_piano_in_a_factory_2010.jpg"
      },
      {
        "id": "buddha_mountain_2010",
        "title": "관음산",
        "meta": "리위 감독 · 2010",
        "awards": "여우주연상(Fan Bingbing)",
        "poster": "posters/buddha_mountain_2010.jpg"
      }
    ]
  },
  {
    "id": "tokyo-11",
    "title": "11 도쿄국제영화제",
    "subtitle": "제24회 도쿄국제영화제 · 2011.10",
    "shortTitle": "24회 도쿄국제영화제",
    "date": "2011.10",
    "year": 2011,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_intouchables_2011",
        "title": "언터처블: 1%의 우정",
        "meta": "올리비에 나카슈 · 에릭 토레다노 감독 · 2011",
        "awards": "도쿄 그랑프리 · 남우주연상(François Cluzet)",
        "poster": "posters/the_intouchables_2011.jpg"
      },
      {
        "id": "the_woodsman_and_the_rain_2011",
        "title": "딱따구리와 비",
        "meta": "오키타 슈이치 감독 · 2011",
        "awards": "심사위원특별상",
        "poster": "posters/the_woodsman_and_the_rain_2011.jpg"
      },
      {
        "id": "play_2011",
        "title": "Play",
        "meta": "루벤 외스틀룬드 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/play_2011.jpg"
      },
      {
        "id": "albert_nobbs_2011",
        "title": "앨버트 놉스",
        "meta": "로드리고 가르시아 감독 · 2011",
        "awards": "여우주연상(Glenn Close)",
        "poster": "posters/albert_nobbs_2011.jpg"
      }
    ]
  },
  {
    "id": "tokyo-12",
    "title": "12 도쿄국제영화제",
    "subtitle": "제25회 도쿄국제영화제 · 2012.10",
    "shortTitle": "25회 도쿄국제영화제",
    "date": "2012.10",
    "year": 2012,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_other_son_2012",
        "title": "The Other Son",
        "meta": "Lorraine Lévy 감독 · 2012",
        "awards": "도쿄 그랑프리 · 감독상",
        "poster": "posters/the_other_son_2012.jpg"
      },
      {
        "id": "juvenile_offender_2012",
        "title": "범죄소년",
        "meta": "강이관 감독 · 2012",
        "awards": "심사위원특별상 · 남우주연상(Seo Young-joo)",
        "poster": "posters/juvenile_offender_2012.jpg"
      },
      {
        "id": "araf_2012",
        "title": "Araf",
        "meta": "Yeşim Ustaoğlu 감독 · 2012",
        "awards": "여우주연상(Neslihan Atagül)",
        "poster": "posters/araf_2012.jpg"
      }
    ]
  },
  {
    "id": "tokyo-13",
    "title": "13 도쿄국제영화제",
    "subtitle": "제26회 도쿄국제영화제 · 2013.10",
    "shortTitle": "26회 도쿄국제영화제",
    "date": "2013.10",
    "year": 2013,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "we_are_the_best_2013",
        "title": "위 아 더 베스트!",
        "meta": "루카스 무디슨 감독 · 2013",
        "awards": "도쿄 그랑프리",
        "poster": "posters/we_are_the_best_2013.jpg"
      },
      {
        "id": "bending_the_rules_2013",
        "title": "Bending the Rules",
        "meta": "Behnam Behzadi 감독 · 2013",
        "awards": "심사위원특별상",
        "poster": "posters/bending_the_rules_2013.jpg"
      },
      {
        "id": "of_horses_and_men_2013",
        "title": "오브 홀시스 앤 맨",
        "meta": "베네딕트 얼링슨 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/of_horses_and_men_2013.jpg"
      },
      {
        "id": "to_live_and_die_in_ordos_2013",
        "title": "To Live and Die in Ordos",
        "meta": "Ning Ying 감독 · 2013",
        "awards": "남우주연상(Wang Jingchun)",
        "poster": "posters/to_live_and_die_in_ordos_2013.jpg"
      },
      {
        "id": "barber_s_tales_2013",
        "title": "Barber's Tales",
        "meta": "Jun Lana 감독 · 2013",
        "awards": "여우주연상(Eugene Domingo)",
        "poster": "posters/barber_s_tales_2013.jpg"
      }
    ]
  },
  {
    "id": "tokyo-14",
    "title": "14 도쿄국제영화제",
    "subtitle": "제27회 도쿄국제영화제 · 2014.10",
    "shortTitle": "27회 도쿄국제영화제",
    "date": "2014.10",
    "year": 2014,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "heaven_knows_what_2014",
        "title": "Heaven Knows What",
        "meta": "베니 샤프디 · 조쉬 사프디 감독 · 2014",
        "awards": "도쿄 그랑프리 · 감독상",
        "poster": "posters/heaven_knows_what_2014.jpg"
      },
      {
        "id": "the_lesson_2014",
        "title": "The Lesson",
        "meta": "Petar Valchanov · Kristina Grozeva 감독 · 2014",
        "awards": "심사위원특별상",
        "poster": "posters/the_lesson_2014.jpg"
      },
      {
        "id": "the_mighty_angel_2014",
        "title": "The Mighty Angel",
        "meta": "보이치에흐 스마조프스키 감독 · 2014",
        "awards": "남우주연상(Robert Więckiewicz)",
        "poster": "posters/the_mighty_angel_2014.jpg"
      },
      {
        "id": "pale_moon_film_2014",
        "title": "Pale Moon (film)",
        "meta": "요시다 다이하치 감독 · 2014",
        "awards": "여우주연상(Rie Miyazawa)",
        "poster": "posters/pale_moon_film_2014.jpg"
      }
    ]
  },
  {
    "id": "tokyo-15",
    "title": "15 도쿄국제영화제",
    "subtitle": "제28회 도쿄국제영화제 · 2015.10",
    "shortTitle": "28회 도쿄국제영화제",
    "date": "2015.10",
    "year": 2015,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "nise_the_heart_of_madness_2015",
        "title": "Nise: The Heart of Madness",
        "meta": "Roberto Berliner 감독 · 2015",
        "awards": "도쿄 그랑프리 · 여우주연상(Glória Pires)",
        "poster": "posters/nise_the_heart_of_madness_2015.jpg"
      },
      {
        "id": "all_three_of_us_2015",
        "title": "All Three of Us",
        "meta": "케이론 감독 · 2015",
        "awards": "심사위원특별상",
        "poster": "posters/all_three_of_us_2015.jpg"
      },
      {
        "id": "cold_of_kalandar_2015",
        "title": "Cold of Kalandar",
        "meta": "Mustafa Kara 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/cold_of_kalandar_2015.jpg"
      },
      {
        "id": "land_of_mine_2015",
        "title": "랜드 오브 마인",
        "meta": "마르틴 산블리트 감독 · 2015",
        "awards": "남우주연상(Roland Møller, Louis Hofmann)",
        "poster": "posters/land_of_mine_2015.jpg"
      }
    ]
  },
  {
    "id": "tokyo-16",
    "title": "16 도쿄국제영화제",
    "subtitle": "제29회 도쿄국제영화제 · 2016.10",
    "shortTitle": "29회 도쿄국제영화제",
    "date": "2016.10",
    "year": 2016,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_bloom_of_yesterday_2016",
        "title": "The Bloom of Yesterday",
        "meta": "Chris Kraus 감독 · 2016",
        "awards": "도쿄 그랑프리",
        "poster": "posters/the_bloom_of_yesterday_2016.jpg"
      },
      {
        "id": "sami_blood_2016",
        "title": "사미 블러드",
        "meta": "Amanda Kernell 감독 · 2016",
        "awards": "심사위원특별상 · 여우주연상(Lene Cecilia Sparrok)",
        "poster": "posters/sami_blood_2016.jpg"
      },
      {
        "id": "quit_staring_at_my_plate_2016",
        "title": "Quit Staring at My Plate",
        "meta": "Hana Jušić 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/quit_staring_at_my_plate_2016.jpg"
      },
      {
        "id": "die_beautiful_2016",
        "title": "Die Beautiful",
        "meta": "Jun Lana 감독 · 2016",
        "awards": "남우주연상(Paolo Ballesteros)",
        "poster": "posters/die_beautiful_2016.jpg"
      }
    ]
  },
  {
    "id": "tokyo-17",
    "title": "17 도쿄국제영화제",
    "subtitle": "제30회 도쿄국제영화제 · 2017.10",
    "shortTitle": "30회 도쿄국제영화제",
    "date": "2017.10",
    "year": 2017,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "grain_2017",
        "title": "Grain",
        "meta": "세미 카플라노글루 감독 · 2017",
        "awards": "도쿄 그랑프리",
        "poster": "posters/grain_2017.jpg"
      },
      {
        "id": "crater_2017",
        "title": "Crater",
        "meta": "Silvia Luzi · Luca Bellino 감독 · 2017",
        "awards": "심사위원특별상",
        "poster": ""
      },
      {
        "id": "aqerat_2017",
        "title": "Aqérat",
        "meta": "Edmund Yeo 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/aqerat_2017.jpg"
      },
      {
        "id": "the_looming_storm_2017",
        "title": "The Looming Storm",
        "meta": "Dong Yue 감독 · 2017",
        "awards": "남우주연상(Duan Yihong)",
        "poster": "posters/the_looming_storm_2017.jpg"
      },
      {
        "id": "maryline_2017",
        "title": "Maryline",
        "meta": "Guillaume Gallienne 감독 · 2017",
        "awards": "여우주연상(Adeline D'Hermy)",
        "poster": ""
      }
    ]
  },
  {
    "id": "tokyo-18",
    "title": "18 도쿄국제영화제",
    "subtitle": "제31회 도쿄국제영화제 · 2018.10",
    "shortTitle": "31회 도쿄국제영화제",
    "date": "2018.10",
    "year": 2018,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "amanda_2018",
        "title": "Amanda",
        "meta": "Mikhaël Hers 감독 · 2018",
        "awards": "도쿄 그랑프리",
        "poster": "posters/amanda_2018.jpg"
      },
      {
        "id": "before_the_frost_2019",
        "title": "Before the Frost",
        "meta": "Michael Noer 감독 · 2019",
        "awards": "심사위원특별상 · 남우주연상(Jesper Christensen)",
        "poster": "posters/before_the_frost_2019.jpg"
      },
      {
        "id": "the_vice_of_hope_2018",
        "title": "나쁜 희망",
        "meta": "Edoardo De Angelis 감독 · 2018",
        "awards": "감독상 · 여우주연상(Pina Turco)",
        "poster": "posters/the_vice_of_hope_2018.jpg"
      }
    ]
  },
  {
    "id": "tokyo-19",
    "title": "19 도쿄국제영화제",
    "subtitle": "제32회 도쿄국제영화제 · 2019.10",
    "shortTitle": "32회 도쿄국제영화제",
    "date": "2019.10",
    "year": 2019,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "uncle_2019",
        "title": "Uncle",
        "meta": "Frelle Petersen 감독 · 2019",
        "awards": "도쿄 그랑프리",
        "poster": "posters/uncle_2019.jpg"
      },
      {
        "id": "atlantis_2019",
        "title": "아틀란티스",
        "meta": "Valentyn Vasyanovych 감독 · 2019",
        "awards": "심사위원특별상",
        "poster": "posters/atlantis_2019.jpg"
      },
      {
        "id": "just_6_5_2019",
        "title": "Just 6.5",
        "meta": "사이드 루스타이 감독 · 2019",
        "awards": "감독상 · 남우주연상(Navid Mohammadzadeh)",
        "poster": "posters/just_6_5_2019.jpg"
      },
      {
        "id": "only_the_animals_2019",
        "title": "Only the Animals",
        "meta": "도미니크 몰 감독 · 2019",
        "awards": "여우주연상(Nadia Tereszkiewicz)",
        "poster": "posters/only_the_animals_2019.jpg"
      }
    ]
  },
  {
    "id": "tokyo-21",
    "title": "21 도쿄국제영화제",
    "subtitle": "제34회 도쿄국제영화제 · 2021.10",
    "shortTitle": "34회 도쿄국제영화제",
    "date": "2021.10",
    "year": 2021,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "vera_dreams_of_the_sea_2021",
        "title": "Vera Dreams of the Sea",
        "meta": "Kaltrina Krasniqi 감독 · 2021",
        "awards": "도쿄 그랑프리",
        "poster": "posters/vera_dreams_of_the_sea_2021.jpg"
      },
      {
        "id": "la_civil_2021",
        "title": "La Civil",
        "meta": "테오도라 미하이 감독 · 2021",
        "awards": "심사위원특별상",
        "poster": "posters/la_civil_2021.jpg"
      },
      {
        "id": "poet_2021",
        "title": "Poet",
        "meta": "Darezhan Omirbaev 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/poet_2021.jpg"
      },
      {
        "id": "the_four_walls_2021",
        "title": "The Four Walls",
        "meta": "Bahman Ghobadi 감독 · 2021",
        "awards": "남우주연상(Amir Aghaei, Fatih Al, Bariş Yildiz,, Onur Buldu)",
        "poster": "posters/the_four_walls_2021.jpg"
      },
      {
        "id": "the_other_tom_2021",
        "title": "The Other Tom",
        "meta": "로드리고 플라 · Laura Santullo 감독 · 2021",
        "awards": "여우주연상(Julia Chávez)",
        "poster": "posters/the_other_tom_2021.jpg"
      }
    ]
  },
  {
    "id": "tokyo-22",
    "title": "22 도쿄국제영화제",
    "subtitle": "제35회 도쿄국제영화제 · 2022.10",
    "shortTitle": "35회 도쿄국제영화제",
    "date": "2022.10",
    "year": 2022,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "the_beasts_2022",
        "title": "The Beasts",
        "meta": "로드리고 소로고옌 감독 · 2022",
        "awards": "도쿄 그랑프리 · 감독상 · 남우주연상(Denis Ménochet)",
        "poster": "posters/the_beasts_2022.jpg"
      },
      {
        "id": "world_war_iii_2022",
        "title": "World War III",
        "meta": "호우만 세예디 감독 · 2022",
        "awards": "심사위원특별상",
        "poster": "posters/world_war_iii_2022.jpg"
      },
      {
        "id": "1976_2022",
        "title": "1976",
        "meta": "마누엘라 마르텔리 감독 · 2022",
        "awards": "여우주연상(Aline Küppenheim)",
        "poster": "posters/1976_2022.jpg"
      }
    ]
  },
  {
    "id": "tokyo-23",
    "title": "23 도쿄국제영화제",
    "subtitle": "제36회 도쿄국제영화제 · 2023.10",
    "shortTitle": "36회 도쿄국제영화제",
    "date": "2023.10",
    "year": 2023,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "snow_leopard_2023",
        "title": "Snow Leopard",
        "meta": "Pema Tseden 감독 · 2023",
        "awards": "도쿄 그랑프리",
        "poster": "posters/snow_leopard_2023.jpg"
      },
      {
        "id": "tatami_2023",
        "title": "Tatami",
        "meta": "기 나티브 · 자흐라 아미르 에브라히미 감독 · 2023",
        "awards": "심사위원특별상 · 여우주연상(Zar Amir Ebrahimi)",
        "poster": "posters/tatami_2023.jpg"
      },
      {
        "id": "ab_normal_desire_2023",
        "title": "(Ab)normal Desire",
        "meta": "Kishi Yoshiyuki 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/ab_normal_desire_2023.jpg"
      },
      {
        "id": "roxana_2023",
        "title": "Roxana",
        "meta": "파르비즈 샤흐바지 감독 · 2023",
        "awards": "남우주연상(Yasna Mirtahmasb)",
        "poster": "posters/roxana_2023.jpg"
      }
    ]
  },
  {
    "id": "tokyo-24",
    "title": "24 도쿄국제영화제",
    "subtitle": "제37회 도쿄국제영화제 · 2024.10",
    "shortTitle": "37회 도쿄국제영화제",
    "date": "2024.10",
    "year": 2024,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "teki_cometh_2024",
        "title": "Teki Cometh",
        "meta": "Daihachi Yoshida 감독 · 2024",
        "awards": "도쿄 그랑프리 · 감독상 · 남우주연상(Kyōzō Nagatsuka)",
        "poster": "posters/teki_cometh_2024.jpg"
      },
      {
        "id": "adios_amigo_2024",
        "title": "Adios Amigo",
        "meta": "Iván David Gaona 감독 · 2024",
        "awards": "심사위원특별상",
        "poster": "posters/adios_amigo_2024.jpg"
      },
      {
        "id": "traffic_2024",
        "title": "Traffic",
        "meta": "테오도라 미하이 감독 · 2024",
        "awards": "여우주연상(Anamaria Vartolomei)",
        "poster": "posters/traffic_2024.jpg"
      }
    ]
  },
  {
    "id": "tokyo-25",
    "title": "25 도쿄국제영화제",
    "subtitle": "제38회 도쿄국제영화제 · 2025.10",
    "shortTitle": "38회 도쿄국제영화제",
    "date": "2025.10",
    "year": 2025,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "palestine_36_2025",
        "title": "Palestine 36",
        "meta": "Annemarie Jacir 감독 · 2025",
        "awards": "도쿄 그랑프리",
        "poster": "posters/palestine_36_2025.jpg"
      },
      {
        "id": "we_are_the_fruits_of_the_forest_2025",
        "title": "We Are the Fruits of the Forest",
        "meta": "리티 판 감독 · 2025",
        "awards": "심사위원특별상",
        "poster": "posters/we_are_the_fruits_of_the_forest_2025.jpg"
      },
      {
        "id": "mothertongue_2025",
        "title": "Mothertongue",
        "meta": "장률 감독 · 2025",
        "awards": "감독상 · 남우주연상(Wang Chuanjun)",
        "poster": "posters/mothertongue_2025.jpg"
      },
      {
        "id": "heads_or_tails_2025",
        "title": "Heads or Tails?",
        "meta": "Alessio Rigo de Righi · Matteo Zoppis 감독 · 2025",
        "awards": "감독상",
        "poster": "posters/heads_or_tails_2025.jpg"
      },
      {
        "id": "echoes_of_motherhood_2025",
        "title": "Echoes of Motherhood",
        "meta": "나카가와 류타로 감독 · 2025",
        "awards": "여우주연상(Momoko Fukuchi, Naomi Kawase)",
        "poster": "posters/echoes_of_motherhood_2025.jpg"
      }
    ]
  },
  {
    "id": "tokyo-26",
    "title": "26 도쿄국제영화제",
    "subtitle": "제39회 도쿄국제영화제 · 2026.10",
    "shortTitle": "39회 도쿄국제영화제",
    "date": "2026.10",
    "year": 2026,
    "trophy": "tokyo",
    "movies": [
      {
        "id": "sister_brother_manhole_cover_2026",
        "title": "Sister Brother Manhole Cover",
        "meta": "밀초 만체프스키 감독 · 2026",
        "awards": "도쿄 그랑프리",
        "poster": "posters/sister_brother_manhole_cover_2026.jpg"
      },
      {
        "id": "magic_atlas_2026",
        "title": "Magic Atlas",
        "meta": "Sun Xun 감독 · 2026",
        "awards": "심사위원특별상",
        "poster": "posters/magic_atlas_2026.jpg"
      },
      {
        "id": "double_freedom_2026",
        "title": "Double Freedom",
        "meta": "리산드로 알론소 감독 · 2026",
        "awards": "감독상",
        "poster": "posters/double_freedom_2026.jpg"
      },
      {
        "id": "two_cigarettes_three_nights_2026",
        "title": "Two Cigarettes, Three Nights",
        "meta": "Mishima Yukiko 감독 · 2026",
        "awards": "남우주연상(Ryo Narita)",
        "poster": "posters/two_cigarettes_three_nights_2026.jpg"
      },
      {
        "id": "the_night_that_binds_us_2026",
        "title": "The Night That Binds Us",
        "meta": "Wang Jiangyong 감독 · 2026",
        "awards": "여우주연상(Hu Ling)",
        "poster": "posters/the_night_that_binds_us_2026.jpg"
      }
    ]
  },
  {
    "id": "jiff-00",
    "title": "00 전주국제영화제",
    "subtitle": "제1회 전주국제영화제 · 2000.04",
    "shortTitle": "1회 전주국제영화제",
    "date": "2000.04",
    "year": 2000,
    "trophy": "jiff",
    "movies": [
      {
        "id": "madeo_2000",
        "title": "마더",
        "meta": "스와 노부히로 감독 · 2000",
        "awards": "국제경쟁 대상",
        "poster": ""
      },
      {
        "id": "odisyeon_2000",
        "title": "오디션",
        "meta": "미이케 다카시 감독 · 2000",
        "awards": "관객상",
        "poster": "posters/odisyeon_2000.jpg"
      }
    ]
  },
  {
    "id": "jiff-01",
    "title": "01 전주국제영화제",
    "subtitle": "제2회 전주국제영화제 · 2001.04",
    "shortTitle": "2회 전주국제영화제",
    "date": "2001.04",
    "year": 2001,
    "trophy": "jiff",
    "movies": [
      {
        "id": "jeongoui_natseon_mulche_2001",
        "title": "정오의 낯선 물체",
        "meta": "아피찻퐁 위라세타쿤 감독 · 2001",
        "awards": "국제경쟁 대상",
        "poster": "posters/jeongoui_natseon_mulche_2001.jpg"
      },
      {
        "id": "igeoseun_naui_dal_2001",
        "title": "이것은 나의 달",
        "meta": "아소카 한다가마 감독 · 2001",
        "awards": "국제경쟁 대상",
        "poster": "posters/igeoseun_naui_dal_2001.jpg"
      },
      {
        "id": "spirited_away_2001",
        "title": "센과 치히로의 행방불명",
        "meta": "미야자키 하야오 감독 · 2001",
        "awards": "관객상",
        "poster": "posters/spirited_away_2001.jpg"
      },
      {
        "id": "bukgyeongjajeongeo_2001",
        "title": "북경자전거",
        "meta": "왕 샤오슈아이 감독 · 2001",
        "awards": "관객상",
        "poster": "posters/bukgyeongjajeongeo_2001.jpg"
      }
    ]
  },
  {
    "id": "jiff-02",
    "title": "02 전주국제영화제",
    "subtitle": "제3회 전주국제영화제 · 2002.04",
    "shortTitle": "3회 전주국제영화제",
    "date": "2002.04",
    "year": 2002,
    "trophy": "jiff",
    "movies": [
      {
        "id": "hyeong_2002",
        "title": "형",
        "meta": "얀 얀 막 감독 · 2002",
        "awards": "국제경쟁 대상",
        "poster": "posters/hyeong_2002.jpg"
      },
      {
        "id": "spirited_away_2001",
        "title": "센과 치히로의 행방불명",
        "meta": "미야자키 하야오 감독 · 2001",
        "awards": "관객상",
        "poster": "posters/spirited_away_2001.jpg"
      }
    ]
  },
  {
    "id": "jiff-03",
    "title": "03 전주국제영화제",
    "subtitle": "제4회 전주국제영화제 · 2003.04",
    "shortTitle": "4회 전주국제영화제",
    "date": "2003.04",
    "year": 2003,
    "trophy": "jiff",
    "movies": [
      {
        "id": "iphaksiheom_2003",
        "title": "입학시험",
        "meta": "나세르 라파예 감독 · 2003",
        "awards": "국제경쟁 대상",
        "poster": ""
      },
      {
        "id": "seupaideo_2003",
        "title": "스파이더",
        "meta": "데이비드 크로넨버그 감독 · 2003",
        "awards": "관객상",
        "poster": "posters/seupaideo_2003.jpg"
      }
    ]
  },
  {
    "id": "jiff-04",
    "title": "04 전주국제영화제",
    "subtitle": "제5회 전주국제영화제 · 2004.04",
    "shortTitle": "5회 전주국제영화제",
    "date": "2004.04",
    "year": 2004,
    "trophy": "jiff",
    "movies": [
      {
        "id": "du_saenggak_saiui_chimmuk_2004",
        "title": "두 생각 사이의 침묵",
        "meta": "바박 파야미 감독 · 2004",
        "awards": "국제경쟁 대상",
        "poster": "posters/du_saenggak_saiui_chimmuk_2004.jpg"
      },
      {
        "id": "keopiwa_dambae_2004",
        "title": "커피와 담배",
        "meta": "짐 자무쉬 감독 · 2004",
        "awards": "관객상",
        "poster": "posters/keopiwa_dambae_2004.jpg"
      }
    ]
  },
  {
    "id": "jiff-05",
    "title": "05 전주국제영화제",
    "subtitle": "제6회 전주국제영화제 · 2005.04",
    "shortTitle": "6회 전주국제영화제",
    "date": "2005.04",
    "year": 2005,
    "trophy": "jiff",
    "movies": [
      {
        "id": "chusugi_2005",
        "title": "추수기",
        "meta": "마리나 라즈베즈키나 감독 · 2005",
        "awards": "국제경쟁 대상",
        "poster": ""
      },
      {
        "id": "beoteopeulrai_2005",
        "title": "버터플라이",
        "meta": "필립 뮐 감독 · 2005",
        "awards": "관객상",
        "poster": "posters/beoteopeulrai_2005.jpg"
      }
    ]
  },
  {
    "id": "jiff-06",
    "title": "06 전주국제영화제",
    "subtitle": "제7회 전주국제영화제 · 2006.04",
    "shortTitle": "7회 전주국제영화제",
    "date": "2006.04",
    "year": 2006,
    "trophy": "jiff",
    "movies": [
      {
        "id": "bangrangja_2006",
        "title": "방랑자",
        "meta": "드니 코테 감독 · 2006",
        "awards": "국제경쟁 대상",
        "poster": "posters/bangrangja_2006.jpg"
      },
      {
        "id": "bireuwa_jara_2006",
        "title": "비르와 자라",
        "meta": "야시 초프라 감독 · 2006",
        "awards": "관객상",
        "poster": "posters/bireuwa_jara_2006.jpg"
      }
    ]
  },
  {
    "id": "jiff-07",
    "title": "07 전주국제영화제",
    "subtitle": "제8회 전주국제영화제 · 2007.04",
    "shortTitle": "8회 전주국제영화제",
    "date": "2007.04",
    "year": 2007,
    "trophy": "jiff",
    "movies": [
      {
        "id": "dareun_banjjok_2007",
        "title": "다른 반쪽",
        "meta": "잉량 감독 · 2007",
        "awards": "국제경쟁 대상",
        "poster": "posters/dareun_banjjok_2007.jpg"
      },
      {
        "id": "heoseu_2007",
        "title": "허스",
        "meta": "김정중 감독 · 2007",
        "awards": "한국경쟁 대상",
        "poster": "posters/heoseu_2007.jpg"
      },
      {
        "id": "jipsi_karaban_iyagi_2007",
        "title": "집시 카라반 이야기",
        "meta": "제스민 델랄 감독 · 2007",
        "awards": "관객상",
        "poster": "posters/jipsi_karaban_iyagi_2007.jpg"
      }
    ]
  },
  {
    "id": "jiff-08",
    "title": "08 전주국제영화제",
    "subtitle": "제9회 전주국제영화제 · 2008.05",
    "shortTitle": "9회 전주국제영화제",
    "date": "2008.05",
    "year": 2008,
    "trophy": "jiff",
    "movies": [
      {
        "id": "doduk_majeun_namja_2008",
        "title": "도둑 맞은 남자",
        "meta": "마티아스 피녜이로 감독 · 2008",
        "awards": "국제경쟁 대상",
        "poster": "posters/doduk_majeun_namja_2008.jpg"
      },
      {
        "id": "natsul_2008",
        "title": "낮술",
        "meta": "노영석 감독 · 2008",
        "awards": "한국경쟁 대상",
        "poster": "posters/natsul_2008.jpg"
      },
      {
        "id": "urin_aeksyeonbaeuda_2008",
        "title": "우린 액션배우다",
        "meta": "정병길 감독 · 2008",
        "awards": "관객상",
        "poster": "posters/urin_aeksyeonbaeuda_2008.jpg"
      }
    ]
  },
  {
    "id": "jiff-09",
    "title": "09 전주국제영화제",
    "subtitle": "제10회 전주국제영화제 · 2009.04",
    "shortTitle": "10회 전주국제영화제",
    "date": "2009.04",
    "year": 2009,
    "trophy": "jiff",
    "movies": [
      {
        "id": "hasugu_2009",
        "title": "하수구",
        "meta": "쉐라드 안소니 산체즈 감독 · 2009",
        "awards": "국제경쟁 대상",
        "poster": ""
      },
      {
        "id": "sarameul_chatseupnida_2009",
        "title": "사람을 찾습니다",
        "meta": "이서 감독 · 2009",
        "awards": "한국경쟁 대상",
        "poster": "posters/sarameul_chatseupnida_2009.jpg"
      },
      {
        "id": "p_2009",
        "title": "P짱은 내 친구",
        "meta": "마에다 테츠 감독 · 2009",
        "awards": "관객상",
        "poster": "posters/p_2009.jpg"
      }
    ]
  },
  {
    "id": "jiff-10",
    "title": "10 전주국제영화제",
    "subtitle": "제11회 전주국제영화제 · 2010.04",
    "shortTitle": "11회 전주국제영화제",
    "date": "2010.04",
    "year": 2010,
    "trophy": "jiff",
    "movies": [
      {
        "id": "susa_2010",
        "title": "수사",
        "meta": "루수단 피르벨리 감독 · 2010",
        "awards": "국제경쟁 대상",
        "poster": ""
      },
      {
        "id": "gochujamjari_2010",
        "title": "고추잠자리",
        "meta": "지에카이 리아오 감독 · 2010",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/gochujamjari_2010.jpg"
      },
      {
        "id": "reinbou_2010",
        "title": "레인보우",
        "meta": "신수원 감독 · 2010",
        "awards": "한국경쟁 대상",
        "poster": "posters/reinbou_2010.jpg"
      },
      {
        "id": "jeo_dari_chagi_jeone_2010",
        "title": "저 달이 차기 전에",
        "meta": "서세진 감독 · 2010",
        "awards": "관객상",
        "poster": "posters/jeo_dari_chagi_jeone_2010.jpg"
      }
    ]
  },
  {
    "id": "jiff-11",
    "title": "11 전주국제영화제",
    "subtitle": "제12회 전주국제영화제 · 2011.04",
    "shortTitle": "12회 전주국제영화제",
    "date": "2011.04",
    "year": 2011,
    "trophy": "jiff",
    "movies": [
      {
        "id": "jang_jyangti_2011",
        "title": "장 쟝티",
        "meta": "이스라엘 카르데나스 감독 · 2011",
        "awards": "국제경쟁 대상",
        "poster": "posters/jang_jyangti_2011.jpg"
      },
      {
        "id": "elryuteriaui_kkum_2011",
        "title": "엘류테리아의 꿈",
        "meta": "렘튼 시에가 수아솔라 감독 · 2011",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/elryuteriaui_kkum_2011.jpg"
      },
      {
        "id": "dasi_taeeonago_sipeoyo_anyange_2011",
        "title": "다시 태어나고 싶어요, 안양에",
        "meta": "박찬경 감독 · 2011",
        "awards": "한국경쟁 대상",
        "poster": "posters/dasi_taeeonago_sipeoyo_anyange_2011.jpg"
      },
      {
        "id": "migugui_baramgwa_bul_2011",
        "title": "미국의 바람과 불",
        "meta": "김경만 감독 · 2011",
        "awards": "관객상",
        "poster": "posters/migugui_baramgwa_bul_2011.jpg"
      },
      {
        "id": "teurumatsyo_2011",
        "title": "트루맛쇼",
        "meta": "김재환 감독 · 2011",
        "awards": "관객상",
        "poster": "posters/teurumatsyo_2011.jpg"
      }
    ]
  },
  {
    "id": "jiff-12",
    "title": "12 전주국제영화제",
    "subtitle": "제13회 전주국제영화제 · 2012.04",
    "shortTitle": "13회 전주국제영화제",
    "date": "2012.04",
    "year": 2012,
    "trophy": "jiff",
    "movies": [
      {
        "id": "jakomoui_yeoreum_2012",
        "title": "자코모의 여름",
        "meta": "알레산드로 코모딘 감독 · 2012",
        "awards": "국제경쟁 대상",
        "poster": "posters/jakomoui_yeoreum_2012.jpg"
      },
      {
        "id": "ekseu_peureseu_2012",
        "title": "엑스 프레스",
        "meta": "젯 레이코 감독 · 2012",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/ekseu_peureseu_2012.jpg"
      },
      {
        "id": "jam_mot_deuneun_bam_2012",
        "title": "잠 못 드는 밤",
        "meta": "장건재 감독 · 2012",
        "awards": "한국경쟁 대상 · 관객상",
        "poster": "posters/jam_mot_deuneun_bam_2012.jpg"
      },
      {
        "id": "gangeun_hanttae_inganieotda_2012",
        "title": "강은 한때 인간이었다",
        "meta": "잔 자베일 감독 · 2012",
        "awards": "관객상",
        "poster": "posters/gangeun_hanttae_inganieotda_2012.jpg"
      }
    ]
  },
  {
    "id": "jiff-13",
    "title": "13 전주국제영화제",
    "subtitle": "제14회 전주국제영화제 · 2013.04",
    "shortTitle": "14회 전주국제영화제",
    "date": "2013.04",
    "year": 2013,
    "trophy": "jiff",
    "movies": [
      {
        "id": "lost_paradise_2013",
        "title": "파괴된 낙원",
        "meta": "이브 드부아즈 감독 · 2013",
        "awards": "국제경쟁 대상",
        "poster": "posters/lost_paradise_2013.jpg"
      },
      {
        "id": "remages_2013",
        "title": "레마주",
        "meta": "오자와 마사토 감독 · 2013",
        "awards": "국제경쟁 작품상",
        "poster": "posters/remages_2013.jpg"
      },
      {
        "id": "mamay_umeng_2013",
        "title": "맘메이 아저씨",
        "meta": "드웨인 발타자르 감독 · 2013",
        "awards": "국제경쟁 작품상",
        "poster": "posters/mamay_umeng_2013.jpg"
      },
      {
        "id": "practical_guide_to_belgrade_with_singing_and_crying_2013",
        "title": "눈물과 웃음의 베오그라드 안내서",
        "meta": "보얀 불레티치 감독 · 2013",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/practical_guide_to_belgrade_with_singing_and_crying_2013.jpg"
      },
      {
        "id": "december_2013",
        "title": "디셈버",
        "meta": "박정훈 감독 · 2013",
        "awards": "한국경쟁 대상",
        "poster": "posters/december_2013.jpg"
      }
    ]
  },
  {
    "id": "jiff-14",
    "title": "14 전주국제영화제",
    "subtitle": "제15회 전주국제영화제 · 2014.05",
    "shortTitle": "15회 전주국제영화제",
    "date": "2014.05",
    "year": 2014,
    "trophy": "jiff",
    "movies": [
      {
        "id": "history_of_fear_2014",
        "title": "공포의 역사",
        "meta": "벤자민 나이스타트 감독 · 2014",
        "awards": "국제경쟁 대상",
        "poster": "posters/history_of_fear_2014.jpg"
      },
      {
        "id": "coast_of_death_2014",
        "title": "죽음의 해안",
        "meta": "로이스 파티뇨 감독 · 2014",
        "awards": "국제경쟁 작품상",
        "poster": "posters/coast_of_death_2014.jpg"
      },
      {
        "id": "hotel_nueva_isla_2014",
        "title": "호텔 누에바 이슬라",
        "meta": "이레네 구티에레스 · 하비에르 라브라도르 감독 · 2014",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/hotel_nueva_isla_2014.jpg"
      },
      {
        "id": "a_fresh_start_2014",
        "title": "새출발",
        "meta": "장우진 감독 · 2014",
        "awards": "한국경쟁 대상",
        "poster": "posters/a_fresh_start_2014.jpg"
      }
    ]
  },
  {
    "id": "jiff-15",
    "title": "15 전주국제영화제",
    "subtitle": "제16회 전주국제영화제 · 2015.04",
    "shortTitle": "16회 전주국제영화제",
    "date": "2015.04",
    "year": 2015,
    "trophy": "jiff",
    "movies": [
      {
        "id": "byeonbangui_siin_2015",
        "title": "변방의 시인",
        "meta": "쥐안치 감독 · 2015",
        "awards": "국제경쟁 대상",
        "poster": "posters/byeonbangui_siin_2015.jpg"
      },
      {
        "id": "jeonjaengeul_junbihara_2015",
        "title": "전쟁을 준비하라",
        "meta": "루카스 발렌타 라이너 감독 · 2015",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/jeonjaengeul_junbihara_2015.jpg"
      },
      {
        "id": "alice_in_earnestland_2015",
        "title": "성실한 나라의 앨리스",
        "meta": "안국진 감독 · 2015",
        "awards": "한국경쟁 대상",
        "poster": "posters/alice_in_earnestland_2015.jpg"
      }
    ]
  },
  {
    "id": "jiff-16",
    "title": "16 전주국제영화제",
    "subtitle": "제17회 전주국제영화제 · 2016.04",
    "shortTitle": "17회 전주국제영화제",
    "date": "2016.04",
    "year": 2016,
    "trophy": "jiff",
    "movies": [
      {
        "id": "sand_storm_2016",
        "title": "샌드 스톰",
        "meta": "Elite Zexer 감독 · 2016",
        "awards": "국제경쟁 대상",
        "poster": "posters/sand_storm_2016.jpg"
      },
      {
        "id": "syot_seutei_2016",
        "title": "숏 스테이",
        "meta": "테드 펜트 감독 · 2016",
        "awards": "국제경쟁 작품상",
        "poster": "posters/syot_seutei_2016.jpg"
      },
      {
        "id": "sangcheobadeun_cheonsa_2016",
        "title": "상처받은 천사",
        "meta": "에미르 바이가진 감독 · 2016",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/sangcheobadeun_cheonsa_2016.jpg"
      },
      {
        "id": "our_love_story_2016",
        "title": "연애담",
        "meta": "이현주 감독 · 2016",
        "awards": "한국경쟁 대상",
        "poster": "posters/our_love_story_2016.jpg"
      },
      {
        "id": "delta_boijeu_2016",
        "title": "델타 보이즈",
        "meta": "고봉수 감독 · 2016",
        "awards": "한국경쟁 대상",
        "poster": "posters/delta_boijeu_2016.jpg"
      }
    ]
  },
  {
    "id": "jiff-17",
    "title": "17 전주국제영화제",
    "subtitle": "제18회 전주국제영화제 · 2017.04",
    "shortTitle": "18회 전주국제영화제",
    "date": "2017.04",
    "year": 2017,
    "trophy": "jiff",
    "movies": [
      {
        "id": "raipeul_2017",
        "title": "라이플",
        "meta": "다비 프레토 감독 · 2017",
        "awards": "국제경쟁 대상",
        "poster": ""
      },
      {
        "id": "gongwonui_yeonin_2017",
        "title": "공원의 연인",
        "meta": "다미앙 마니벨 감독 · 2017",
        "awards": "국제경쟁 작품상",
        "poster": "posters/gongwonui_yeonin_2017.jpg"
      },
      {
        "id": "in_biteuwin_2017",
        "title": "인 비트윈",
        "meta": "마이살룬 하무드 감독 · 2017",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/in_biteuwin_2017.jpg"
      },
      {
        "id": "inryuui_sangseung_2017",
        "title": "인류의 상승",
        "meta": "에두아르도 윌리엄스 감독 · 2017",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/inryuui_sangseung_2017.jpg"
      },
      {
        "id": "pokryeogui_ssiat_2017",
        "title": "폭력의 씨앗",
        "meta": "임태규 감독 · 2017",
        "awards": "한국경쟁 대상",
        "poster": "posters/pokryeogui_ssiat_2017.jpg"
      }
    ]
  },
  {
    "id": "jiff-18",
    "title": "18 전주국제영화제",
    "subtitle": "제19회 전주국제영화제 · 2018.05",
    "shortTitle": "19회 전주국제영화제",
    "date": "2018.05",
    "year": 2018,
    "trophy": "jiff",
    "movies": [
      {
        "id": "sangsoknyeo_2018",
        "title": "상속녀",
        "meta": "마르셀로 마르티네시 감독 · 2018",
        "awards": "국제경쟁 대상",
        "poster": "posters/sangsoknyeo_2018.jpg"
      },
      {
        "id": "meonameon_haengseong_2018",
        "title": "머나먼 행성",
        "meta": "쉐반 미즈라히 감독 · 2018",
        "awards": "국제경쟁 작품상",
        "poster": "posters/meonameon_haengseong_2018.jpg"
      },
      {
        "id": "hoegwi_2018",
        "title": "회귀",
        "meta": "말레나 최 감독 · 2018",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/hoegwi_2018.jpg"
      },
      {
        "id": "seonghyeui_nara_2018",
        "title": "성혜의 나라",
        "meta": "정형석 감독 · 2018",
        "awards": "한국경쟁 대상",
        "poster": "posters/seonghyeui_nara_2018.jpg"
      }
    ]
  },
  {
    "id": "jiff-19",
    "title": "19 전주국제영화제",
    "subtitle": "제20회 전주국제영화제 · 2019.05",
    "shortTitle": "20회 전주국제영화제",
    "date": "2019.05",
    "year": 2019,
    "trophy": "jiff",
    "movies": [
      {
        "id": "naeilbuteo_naneun_2019",
        "title": "내일부터 나는",
        "meta": "이반 마르코비치 감독 · 2019",
        "awards": "국제경쟁 대상",
        "poster": "posters/naeilbuteo_naneun_2019.jpg"
      },
      {
        "id": "ansikcheo_2019",
        "title": "안식처",
        "meta": "엘베시우 마링스 주니어 감독 · 2019",
        "awards": "국제경쟁 작품상",
        "poster": "posters/ansikcheo_2019.jpg"
      },
      {
        "id": "jinanbam_neoui_miso_2019",
        "title": "지난밤 너의 미소",
        "meta": "캐비치 니앙 감독 · 2019",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/jinanbam_neoui_miso_2019.jpg"
      },
      {
        "id": "heuteojin_bam_2019",
        "title": "흩어진 밤",
        "meta": "이지형 감독 · 2019",
        "awards": "한국경쟁 대상",
        "poster": "posters/heuteojin_bam_2019.jpg"
      }
    ]
  },
  {
    "id": "jiff-20",
    "title": "20 전주국제영화제",
    "subtitle": "제21회 전주국제영화제 · 2020.05",
    "shortTitle": "21회 전주국제영화제",
    "date": "2020.05",
    "year": 2020,
    "trophy": "jiff",
    "movies": [
      {
        "id": "seuphan_gyejeol_2020",
        "title": "습한 계절",
        "meta": "가오 밍 감독 · 2020",
        "awards": "국제경쟁 대상",
        "poster": "posters/seuphan_gyejeol_2020.jpg"
      },
      {
        "id": "cheon_myeong_jungui_dan_han_saram_2020",
        "title": "천 명 중의 단 한 사람",
        "meta": "클라리사 나바스 감독 · 2020",
        "awards": "국제경쟁 작품상",
        "poster": "posters/cheon_myeong_jungui_dan_han_saram_2020.jpg"
      },
      {
        "id": "geuhae_uriga_balgyeonhan_geot_2020",
        "title": "그해 우리가 발견한 것",
        "meta": "루이스 로페즈 카라스코 감독 · 2020",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/geuhae_uriga_balgyeonhan_geot_2020.jpg"
      },
      {
        "id": "galmaegi_2020",
        "title": "갈매기",
        "meta": "김미조 감독 · 2020",
        "awards": "한국경쟁 대상",
        "poster": "posters/galmaegi_2020.jpg"
      },
      {
        "id": "barama_angaereul_geodeogadao_2020",
        "title": "바람아 안개를 걷어가다오",
        "meta": "신동민 감독 · 2020",
        "awards": "한국경쟁 대상",
        "poster": "posters/barama_angaereul_geodeogadao_2020.jpg"
      }
    ]
  },
  {
    "id": "jiff-21",
    "title": "21 전주국제영화제",
    "subtitle": "제22회 전주국제영화제 · 2021.04",
    "shortTitle": "22회 전주국제영화제",
    "date": "2021.04",
    "year": 2021,
    "trophy": "jiff",
    "movies": [
      {
        "id": "papyeon_2021",
        "title": "파편",
        "meta": "나탈리아 가라샬데 감독 · 2021",
        "awards": "국제경쟁 대상",
        "poster": "posters/papyeon_2021.jpg"
      },
      {
        "id": "jeohangui_punggyeong_2021",
        "title": "저항의 풍경",
        "meta": "마르타 포피보다 감독 · 2021",
        "awards": "국제경쟁 작품상",
        "poster": "posters/jeohangui_punggyeong_2021.jpg"
      },
      {
        "id": "chingudeulgwa_ibangindeul_2021",
        "title": "친구들과 이방인들",
        "meta": "제임스 본 감독 · 2021",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/chingudeulgwa_ibangindeul_2021.jpg"
      },
      {
        "id": "seongjeokpyoui_gimminyeong_2021",
        "title": "성적표의 김민영",
        "meta": "이재은 감독 · 2021",
        "awards": "한국경쟁 대상",
        "poster": "posters/seongjeokpyoui_gimminyeong_2021.jpg"
      }
    ]
  },
  {
    "id": "jiff-22",
    "title": "22 전주국제영화제",
    "subtitle": "제23회 전주국제영화제 · 2022.04",
    "shortTitle": "23회 전주국제영화제",
    "date": "2022.04",
    "year": 2022,
    "trophy": "jiff",
    "movies": [
      {
        "id": "godogui_jirihak_2022",
        "title": "고독의 지리학",
        "meta": "재클린 밀스 감독 · 2022",
        "awards": "국제경쟁 대상",
        "poster": "posters/godogui_jirihak_2022.jpg"
      },
      {
        "id": "sigyegongjangui_anakiseuteu_2022",
        "title": "시계공장의 아나키스트",
        "meta": "시릴 쇼이블린 감독 · 2022",
        "awards": "국제경쟁 작품상",
        "poster": "posters/sigyegongjangui_anakiseuteu_2022.jpg"
      },
      {
        "id": "dokyoui_kureudeujok_2022",
        "title": "도쿄의 쿠르드족",
        "meta": "후미아리 휴가 감독 · 2022",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/dokyoui_kureudeujok_2022.jpg"
      },
      {
        "id": "seupaiui_chimmuk_2022",
        "title": "스파이의 침묵",
        "meta": "아나이스 타라세나 감독 · 2022",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/seupaiui_chimmuk_2022.jpg"
      },
      {
        "id": "q117418298_2023",
        "title": "정순",
        "meta": "정지혜 감독 · 2023",
        "awards": "한국경쟁 대상",
        "poster": "posters/q117418298_2023.jpg"
      }
    ]
  },
  {
    "id": "jiff-23",
    "title": "23 전주국제영화제",
    "subtitle": "제24회 전주국제영화제 · 2023.04",
    "shortTitle": "24회 전주국제영화제",
    "date": "2023.04",
    "year": 2023,
    "trophy": "jiff",
    "movies": [
      {
        "id": "searching_for_stones_2023",
        "title": "돌을 찾아서",
        "meta": "오타 타츠나리 감독 · 2023",
        "awards": "국제경쟁 대상",
        "poster": "posters/searching_for_stones_2023.jpg"
      },
      {
        "id": "on_the_clouds_2023",
        "title": "구름에 대하여",
        "meta": "마리아 아파리시오 감독 · 2023",
        "awards": "국제경쟁 작품상",
        "poster": "posters/on_the_clouds_2023.jpg"
      },
      {
        "id": "orlando_my_political_biography_2023",
        "title": "올란도, 나의 정치적 자서전",
        "meta": "폴 B. 프레시아도 감독 · 2023",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/orlando_my_political_biography_2023.jpg"
      },
      {
        "id": "from_you_2023",
        "title": "당신으로부터",
        "meta": "신동민 감독 · 2023",
        "awards": "한국경쟁 대상",
        "poster": "posters/from_you_2023.jpg"
      }
    ]
  },
  {
    "id": "jiff-24",
    "title": "24 전주국제영화제",
    "subtitle": "제25회 전주국제영화제 · 2024.05",
    "shortTitle": "25회 전주국제영화제",
    "date": "2024.05",
    "year": 2024,
    "trophy": "jiff",
    "movies": [
      {
        "id": "the_major_tones_2023",
        "title": "The Major Tones",
        "meta": "Ingrid Pokropek 감독 · 2023",
        "awards": "국제경쟁 대상",
        "poster": "posters/the_major_tones_2023.jpg"
      },
      {
        "id": "cu_li_never_cries_2024",
        "title": "Cu Li Never Cries",
        "meta": "Phạm Ngọc Lân 감독 · 2024",
        "awards": "국제경쟁 작품상",
        "poster": "posters/cu_li_never_cries_2024.jpg"
      },
      {
        "id": "junkyard_dog_2024",
        "title": "Junkyard Dog",
        "meta": "Jean-Baptiste Durand 감독 · 2024",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/junkyard_dog_2024.jpg"
      },
      {
        "id": "time_to_be_strong_2024",
        "title": "Time to Be Strong",
        "meta": "Nam Koong Sun 감독 · 2024",
        "awards": "한국경쟁 대상",
        "poster": ""
      }
    ]
  },
  {
    "id": "jiff-25",
    "title": "25 전주국제영화제",
    "subtitle": "제26회 전주국제영화제 · 2025.04",
    "shortTitle": "26회 전주국제영화제",
    "date": "2025.04",
    "year": 2025,
    "trophy": "jiff",
    "movies": [
      {
        "id": "mad_bills_to_pay_2025",
        "title": "Mad Bills to Pay",
        "meta": "Joel Alfonso Vargas 감독 · 2025",
        "awards": "국제경쟁 대상",
        "poster": "posters/mad_bills_to_pay_2025.jpg"
      },
      {
        "id": "always_2025",
        "title": "Always",
        "meta": "Deming Chen 감독 · 2025",
        "awards": "국제경쟁 작품상",
        "poster": "posters/always_2025.jpg"
      },
      {
        "id": "resistance_reels_2025",
        "title": "Resistance Reels",
        "meta": "Concha Barquero Artés · Alejandro Alvarado Jódar 감독 · 2025",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/resistance_reels_2025.jpg"
      },
      {
        "id": "winter_light_2025",
        "title": "Winter Light",
        "meta": "Cho Hyun-suh 감독 · 2025",
        "awards": "한국경쟁 대상",
        "poster": ""
      }
    ]
  },
  {
    "id": "jiff-26",
    "title": "26 전주국제영화제",
    "subtitle": "제27회 전주국제영화제 · 2026.04",
    "shortTitle": "27회 전주국제영화제",
    "date": "2026.04",
    "year": 2026,
    "trophy": "jiff",
    "movies": [
      {
        "id": "the_night_is_fading_away_2026",
        "title": "The Night Is Fading Away",
        "meta": "Ezequiel Salinas · Ramiro Sonzini 감독 · 2026",
        "awards": "국제경쟁 대상",
        "poster": "posters/the_night_is_fading_away_2026.jpg"
      },
      {
        "id": "chronovisor_2026",
        "title": "크로노바이저",
        "meta": "Kevin Walker · Jack Auen 감독 · 2026",
        "awards": "국제경쟁 작품상",
        "poster": "posters/chronovisor_2026.jpg"
      },
      {
        "id": "the_visitor_2026",
        "title": "The Visitor",
        "meta": "Vytautas Katkus 감독 · 2026",
        "awards": "국제경쟁 심사위원특별상",
        "poster": "posters/the_visitor_2026.jpg"
      },
      {
        "id": "the_summer_that_slipped_away_2026",
        "title": "The Summer That Slipped Away",
        "meta": "Lee Seonyeon 감독 · 2026",
        "awards": "한국경쟁 대상",
        "poster": ""
      }
    ]
  },
  {
    "id": "bifan-97",
    "title": "97 부천국제판타스틱영화제",
    "subtitle": "제1회 부천국제판타스틱영화제 · 1997.08",
    "shortTitle": "1회 부천국제판타스틱영화제",
    "date": "1997.08",
    "year": 1997,
    "trophy": "bifan",
    "movies": [
      {
        "id": "kitchen_1997",
        "title": "키친",
        "meta": "임호 감독 · 1997",
        "awards": "부천 초이스 작품상",
        "poster": "posters/kitchen_1997.jpg"
      }
    ]
  },
  {
    "id": "bifan-98",
    "title": "98 부천국제판타스틱영화제",
    "subtitle": "제2회 부천국제판타스틱영화제 · 1998.12",
    "shortTitle": "2회 부천국제판타스틱영화제",
    "date": "1998.12",
    "year": 1998,
    "trophy": "bifan",
    "movies": [
      {
        "id": "samurai_fiction_1998",
        "title": "사무라이 픽션",
        "meta": "나카노 히로유키 감독 · 1998",
        "awards": "부천 초이스 작품상",
        "poster": "posters/samurai_fiction_1998.jpg"
      }
    ]
  },
  {
    "id": "bifan-99",
    "title": "99 부천국제판타스틱영화제",
    "subtitle": "제3회 부천국제판타스틱영화제 · 1999.07",
    "shortTitle": "3회 부천국제판타스틱영화제",
    "date": "1999.07",
    "year": 1999,
    "trophy": "bifan",
    "movies": [
      {
        "id": "siam_sunset_1999",
        "title": "시암 선셋",
        "meta": "존 폴슨 감독 · 1999",
        "awards": "부천 초이스 작품상",
        "poster": "posters/siam_sunset_1999.jpg"
      }
    ]
  },
  {
    "id": "bifan-00",
    "title": "00 부천국제판타스틱영화제",
    "subtitle": "제4회 부천국제판타스틱영화제 · 2000.07",
    "shortTitle": "4회 부천국제판타스틱영화제",
    "date": "2000.07",
    "year": 2000,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_ugliest_woman_in_the_world_2000",
        "title": "The Ugliest Woman in the World",
        "meta": "Miguel Bardem 감독 · 2000",
        "awards": "부천 초이스 작품상",
        "poster": ""
      },
      {
        "id": "owl_s_castle_2000",
        "title": "Owl's Castle",
        "meta": "Masahiro Shinoda 감독 · 2000",
        "awards": "부천 초이스 감독상",
        "poster": "posters/owl_s_castle_2000.jpg"
      },
      {
        "id": "the_nameless_2000",
        "title": "The Nameless",
        "meta": "하우메 발라게로 감독 · 2000",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/the_nameless_2000.jpg"
      }
    ]
  },
  {
    "id": "bifan-01",
    "title": "01 부천국제판타스틱영화제",
    "subtitle": "제5회 부천국제판타스틱영화제 · 2001.07",
    "shortTitle": "5회 부천국제판타스틱영화제",
    "date": "2001.07",
    "year": 2001,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_price_of_milk_2001",
        "title": "The Price of Milk",
        "meta": "해리 싱클레어 감독 · 2001",
        "awards": "부천 초이스 작품상",
        "poster": "posters/the_price_of_milk_2001.jpg"
      },
      {
        "id": "turn_2001",
        "title": "Turn",
        "meta": "Hideyuki Hirayama 감독 · 2001",
        "awards": "부천 초이스 감독상",
        "poster": "posters/turn_2001.jpg"
      },
      {
        "id": "tears_of_the_black_tiger_2001",
        "title": "Tears of the Black Tiger",
        "meta": "Wisit Sasanatieng 감독 · 2001",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/tears_of_the_black_tiger_2001.jpg"
      }
    ]
  },
  {
    "id": "bifan-02",
    "title": "02 부천국제판타스틱영화제",
    "subtitle": "제6회 부천국제판타스틱영화제 · 2002.07",
    "shortTitle": "6회 부천국제판타스틱영화제",
    "date": "2002.07",
    "year": 2002,
    "trophy": "bifan",
    "movies": [
      {
        "id": "getting_my_brother_laid_2002",
        "title": "Getting My Brother Laid",
        "meta": "스벤 타디켄 감독 · 2002",
        "awards": "부천 초이스 작품상 · 부천 초이스 감독상",
        "poster": "posters/getting_my_brother_laid_2002.jpg"
      },
      {
        "id": "dark_water_2002",
        "title": "Dark Water",
        "meta": "나카타 히데오 감독 · 2002",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/dark_water_2002.jpg"
      },
      {
        "id": "bet_on_my_disco_2002",
        "title": "Bet on My Disco",
        "meta": "Kim Dong-won 감독 · 2002",
        "awards": "부천 초이스 관객상",
        "poster": "posters/bet_on_my_disco_2002.jpg"
      }
    ]
  },
  {
    "id": "bifan-03",
    "title": "03 부천국제판타스틱영화제",
    "subtitle": "제7회 부천국제판타스틱영화제 · 2003.07",
    "shortTitle": "7회 부천국제판타스틱영화제",
    "date": "2003.07",
    "year": 2003,
    "trophy": "bifan",
    "movies": [
      {
        "id": "save_the_green_planet_2003_2",
        "title": "Save the Green Planet!",
        "meta": "Jang Jun-hwan 감독 · 2003",
        "awards": "부천 초이스 작품상 · 부천 초이스 관객상",
        "poster": "posters/save_the_green_planet_2003_2.jpg"
      },
      {
        "id": "robot_stories_2003",
        "title": "Robot Stories",
        "meta": "Greg Pak 감독 · 2003",
        "awards": "부천 초이스 감독상",
        "poster": "posters/robot_stories_2003.jpg"
      },
      {
        "id": "they_re_watching_us_2003",
        "title": "They're Watching Us",
        "meta": "노르베르토 로페스 감독 · 2003",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/they_re_watching_us_2003.jpg"
      }
    ]
  },
  {
    "id": "bifan-04",
    "title": "04 부천국제판타스틱영화제",
    "subtitle": "제8회 부천국제판타스틱영화제 · 2004.07",
    "shortTitle": "8회 부천국제판타스틱영화제",
    "date": "2004.07",
    "year": 2004,
    "trophy": "bifan",
    "movies": [
      {
        "id": "arahan_2004",
        "title": "Arahan",
        "meta": "RYOO Seung-wan 감독 · 2004",
        "awards": "부천 초이스 작품상 · 부천 초이스 관객상",
        "poster": "posters/arahan_2004.jpg"
      },
      {
        "id": "good_life_delivery_2004",
        "title": "Good Life Delivery",
        "meta": "Leonardo DI CESARE 감독 · 2004",
        "awards": "부천 초이스 감독상",
        "poster": "posters/good_life_delivery_2004.jpg"
      },
      {
        "id": "the_taste_of_tea_2004",
        "title": "The Taste of Tea",
        "meta": "Katsuhito Ishii 감독 · 2004",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/the_taste_of_tea_2004.jpg"
      }
    ]
  },
  {
    "id": "bifan-05",
    "title": "05 부천국제판타스틱영화제",
    "subtitle": "제9회 부천국제판타스틱영화제 · 2005.07",
    "shortTitle": "9회 부천국제판타스틱영화제",
    "date": "2005.07",
    "year": 2005,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_dark_hours_2005",
        "title": "The Dark Hours",
        "meta": "Paul Fox 감독 · 2005",
        "awards": "부천 초이스 작품상",
        "poster": "posters/the_dark_hours_2005.jpg"
      },
      {
        "id": "unconscious_2005",
        "title": "Unconscious",
        "meta": "Joaquin ORISTRELL 감독 · 2005",
        "awards": "부천 초이스 감독상",
        "poster": "posters/unconscious_2005.jpg"
      },
      {
        "id": "nuit_noir_2005",
        "title": "Nuit Noir",
        "meta": "Olivier Smolders 감독 · 2005",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/nuit_noir_2005.jpg"
      },
      {
        "id": "hari_om_2005",
        "title": "Hari Om",
        "meta": "Bharatbala Ganapathy 감독 · 2005",
        "awards": "부천 초이스 관객상",
        "poster": "posters/hari_om_2005.jpg"
      }
    ]
  },
  {
    "id": "bifan-06",
    "title": "06 부천국제판타스틱영화제",
    "subtitle": "제10회 부천국제판타스틱영화제 · 2006.07",
    "shortTitle": "10회 부천국제판타스틱영화제",
    "date": "2006.07",
    "year": 2006,
    "trophy": "bifan",
    "movies": [
      {
        "id": "adam_s_apples_2006",
        "title": "Adam's Apples",
        "meta": "Anders Thomas Jensen 감독 · 2006",
        "awards": "부천 초이스 작품상",
        "poster": "posters/adam_s_apples_2006.jpg"
      },
      {
        "id": "storm_2006",
        "title": "Storm",
        "meta": "만스 마를린드 · 비외른 슈타인 감독 · 2006",
        "awards": "부천 초이스 감독상",
        "poster": "posters/storm_2006.jpg"
      },
      {
        "id": "noriko_s_dinner_table_2006",
        "title": "Noriko's Dinner Table",
        "meta": "Sion Sono 감독 · 2006",
        "awards": "부천 초이스 관객상",
        "poster": "posters/noriko_s_dinner_table_2006.jpg"
      }
    ]
  },
  {
    "id": "bifan-07",
    "title": "07 부천국제판타스틱영화제",
    "subtitle": "제11회 부천국제판타스틱영화제 · 2007.07",
    "shortTitle": "11회 부천국제판타스틱영화제",
    "date": "2007.07",
    "year": 2007,
    "trophy": "bifan",
    "movies": [
      {
        "id": "13_game_of_death_2007",
        "title": "13: Game of Death",
        "meta": "추키앗 삭위라쿨 감독 · 2007",
        "awards": "부천 초이스 작품상",
        "poster": "posters/13_game_of_death_2007.jpg"
      },
      {
        "id": "grimm_love_2007",
        "title": "Grimm Love",
        "meta": "Martin Weisz 감독 · 2007",
        "awards": "부천 초이스 감독상",
        "poster": "posters/grimm_love_2007.jpg"
      },
      {
        "id": "special_2007",
        "title": "Special",
        "meta": "Michael Rapaport 감독 · 2007",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/special_2007.jpg"
      },
      {
        "id": "matsugane_potshot_affair_2007",
        "title": "Matsugane Potshot Affair",
        "meta": "야마시타 노부히로 감독 · 2007",
        "awards": "부천 초이스 관객상",
        "poster": "posters/matsugane_potshot_affair_2007.jpg"
      }
    ]
  },
  {
    "id": "bifan-08",
    "title": "08 부천국제판타스틱영화제",
    "subtitle": "제12회 부천국제판타스틱영화제 · 2008.07",
    "shortTitle": "12회 부천국제판타스틱영화제",
    "date": "2008.07",
    "year": 2008,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_chaser_2008_2",
        "title": "The Chaser",
        "meta": "NA Hong Jin 감독 · 2008",
        "awards": "부천 초이스 작품상",
        "poster": "posters/the_chaser_2008_2.jpg"
      },
      {
        "id": "let_the_right_one_in_2008",
        "title": "Let the Right One In",
        "meta": "Tomas ALFREDSON 감독 · 2008",
        "awards": "부천 초이스 감독상 · 부천 초이스 관객상",
        "poster": "posters/let_the_right_one_in_2008.jpg"
      },
      {
        "id": "fear_s_of_the_dark_2008",
        "title": "Fear(s) of the Dark",
        "meta": "Various Directors 감독 · 2008",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/fear_s_of_the_dark_2008.jpg"
      }
    ]
  },
  {
    "id": "bifan-09",
    "title": "09 부천국제판타스틱영화제",
    "subtitle": "제13회 부천국제판타스틱영화제 · 2009.07",
    "shortTitle": "13회 부천국제판타스틱영화제",
    "date": "2009.07",
    "year": 2009,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_forbidden_door_2009",
        "title": "The Forbidden Door",
        "meta": "Joko Anwar 감독 · 2009",
        "awards": "부천 초이스 작품상",
        "poster": "posters/the_forbidden_door_2009.jpg"
      },
      {
        "id": "the_beast_stalker_2009",
        "title": "The Beast Stalker",
        "meta": "Dante Lam 감독 · 2009",
        "awards": "부천 초이스 감독상",
        "poster": "posters/the_beast_stalker_2009.jpg"
      },
      {
        "id": "my_neighbor_zombie_2009",
        "title": "My Neighbor Zombie",
        "meta": "OH Young Doo · RYU Hoon · HONG Young Guen · JANG Yoon Jung 감독 · 2009",
        "awards": "부천 초이스 심사위원 특별상 · 부천 초이스 관객상",
        "poster": "posters/my_neighbor_zombie_2009.jpg"
      }
    ]
  },
  {
    "id": "bifan-10",
    "title": "10 부천국제판타스틱영화제",
    "subtitle": "제14회 부천국제판타스틱영화제 · 2010.07",
    "shortTitle": "14회 부천국제판타스틱영화제",
    "date": "2010.07",
    "year": 2010,
    "trophy": "bifan",
    "movies": [
      {
        "id": "bedevilled_2010_2",
        "title": "Bedevilled",
        "meta": "JANG Cheol Su 감독 · 2010",
        "awards": "부천 초이스 작품상",
        "poster": "posters/bedevilled_2010_2.jpg"
      },
      {
        "id": "monsters_2010",
        "title": "Monsters",
        "meta": "Gareth EDWARDS 감독 · 2010",
        "awards": "부천 초이스 감독상",
        "poster": "posters/monsters_2010.jpg"
      },
      {
        "id": "confessions_2010",
        "title": "Confessions",
        "meta": "NAKASHIMA Tetsuya 감독 · 2010",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/confessions_2010.jpg"
      },
      {
        "id": "gintama_the_movie_2010",
        "title": "GINTAMA The Movie",
        "meta": "TAKAMATSU Shinji 감독 · 2010",
        "awards": "부천 초이스 관객상",
        "poster": "posters/gintama_the_movie_2010.jpg"
      }
    ]
  },
  {
    "id": "bifan-11",
    "title": "11 부천국제판타스틱영화제",
    "subtitle": "제15회 부천국제판타스틱영화제 · 2011.07",
    "shortTitle": "15회 부천국제판타스틱영화제",
    "date": "2011.07",
    "year": 2011,
    "trophy": "bifan",
    "movies": [
      {
        "id": "rubber_2011",
        "title": "Rubber",
        "meta": "Quentin DUPIEUX 감독 · 2011",
        "awards": "부천 초이스 작품상",
        "poster": "posters/rubber_2011.jpg"
      },
      {
        "id": "the_yellow_sea_2011",
        "title": "The Yellow Sea",
        "meta": "NA Hong Jin 감독 · 2011",
        "awards": "부천 초이스 감독상",
        "poster": "posters/the_yellow_sea_2011.jpg"
      },
      {
        "id": "operation_tatar_2011",
        "title": "Operation Tatar",
        "meta": "BAT-ULZII Baatar 감독 · 2011",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/operation_tatar_2011.jpg"
      },
      {
        "id": "slapstick_brothers_2011",
        "title": "Slapstick Brothers",
        "meta": "SHINAGAWA Hiroshi 감독 · 2011",
        "awards": "부천 초이스 관객상",
        "poster": "posters/slapstick_brothers_2011.jpg"
      }
    ]
  },
  {
    "id": "bifan-12",
    "title": "12 부천국제판타스틱영화제",
    "subtitle": "제16회 부천국제판타스틱영화제 · 2012.07",
    "shortTitle": "16회 부천국제판타스틱영화제",
    "date": "2012.07",
    "year": 2012,
    "trophy": "bifan",
    "movies": [
      {
        "id": "space_brothers_2012",
        "title": "Space Brothers",
        "meta": "MORI Yoshitaka 감독 · 2012",
        "awards": "부천 초이스 작품상 · 부천 초이스 관객상",
        "poster": "posters/space_brothers_2012.jpg"
      },
      {
        "id": "citadel_2012",
        "title": "Citadel",
        "meta": "Ciaran Foy 감독 · 2012",
        "awards": "부천 초이스 감독상",
        "poster": "posters/citadel_2012.jpg"
      },
      {
        "id": "king_kelly_2012",
        "title": "King Kelly",
        "meta": "Andrew NEEL 감독 · 2012",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/king_kelly_2012.jpg"
      }
    ]
  },
  {
    "id": "bifan-13",
    "title": "13 부천국제판타스틱영화제",
    "subtitle": "제17회 부천국제판타스틱영화제 · 2013.07",
    "shortTitle": "17회 부천국제판타스틱영화제",
    "date": "2013.07",
    "year": 2013,
    "trophy": "bifan",
    "movies": [
      {
        "id": "sightseers_2013",
        "title": "Sightseers",
        "meta": "Ben WHEATLEY 감독 · 2013",
        "awards": "부천 초이스 작품상",
        "poster": "posters/sightseers_2013.jpg"
      },
      {
        "id": "ugly_2013",
        "title": "Ugly",
        "meta": "Anurag KASHYAP 감독 · 2013",
        "awards": "부천 초이스 감독상",
        "poster": "posters/ugly_2013.jpg"
      },
      {
        "id": "on_the_job_2013",
        "title": "On the Job",
        "meta": "Eric MATTI 감독 · 2013",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/on_the_job_2013.jpg"
      },
      {
        "id": "secretly_greatly_2013",
        "title": "Secretly Greatly",
        "meta": "JANG Cheol Soo 감독 · 2013",
        "awards": "부천 초이스 관객상",
        "poster": "posters/secretly_greatly_2013.jpg"
      }
    ]
  },
  {
    "id": "bifan-14",
    "title": "14 부천국제판타스틱영화제",
    "subtitle": "제18회 부천국제판타스틱영화제 · 2014.07",
    "shortTitle": "18회 부천국제판타스틱영화제",
    "date": "2014.07",
    "year": 2014,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_dark_valley_2014",
        "title": "The Dark Valley",
        "meta": "Andreas PROCHASKA 감독 · 2014",
        "awards": "부천 초이스 작품상",
        "poster": "posters/the_dark_valley_2014.jpg"
      },
      {
        "id": "dead_snow_2_red_vs_dead_2014",
        "title": "Dead Snow 2: Red vs. Dead",
        "meta": "Tommy WIRKOLA 감독 · 2014",
        "awards": "부천 초이스 감독상 · 부천 초이스 관객상",
        "poster": "posters/dead_snow_2_red_vs_dead_2014.jpg"
      },
      {
        "id": "the_midnight_after_2014",
        "title": "The Midnight After",
        "meta": "Fruit CHAN 감독 · 2014",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/the_midnight_after_2014.jpg"
      }
    ]
  },
  {
    "id": "bifan-15",
    "title": "15 부천국제판타스틱영화제",
    "subtitle": "제19회 부천국제판타스틱영화제 · 2015.07",
    "shortTitle": "19회 부천국제판타스틱영화제",
    "date": "2015.07",
    "year": 2015,
    "trophy": "bifan",
    "movies": [
      {
        "id": "port_of_call_2015",
        "title": "Port of Call",
        "meta": "Philip YUNG 감독 · 2015",
        "awards": "부천 초이스 작품상",
        "poster": "posters/port_of_call_2015.jpg"
      },
      {
        "id": "turbo_kid_2015",
        "title": "Turbo Kid",
        "meta": "Francois SIMARD · Anouk WHISSELL · Yoann-Karl WHISSELL 감독 · 2015",
        "awards": "부천 초이스 감독상",
        "poster": "posters/turbo_kid_2015.jpg"
      },
      {
        "id": "coin_locker_girl_2015",
        "title": "Coin Locker Girl",
        "meta": "HAN Jun Hee 감독 · 2015",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/coin_locker_girl_2015.jpg"
      },
      {
        "id": "the_master_plan_2015",
        "title": "The Master Plan",
        "meta": "Alain DARBORG 감독 · 2015",
        "awards": "부천 초이스 관객상",
        "poster": "posters/the_master_plan_2015.jpg"
      }
    ]
  },
  {
    "id": "bifan-16",
    "title": "16 부천국제판타스틱영화제",
    "subtitle": "제20회 부천국제판타스틱영화제 · 2016.07",
    "shortTitle": "20회 부천국제판타스틱영화제",
    "date": "2016.07",
    "year": 2016,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_wailing_2016",
        "title": "곡성",
        "meta": "나홍진 감독 · 2016",
        "awards": "부천 초이스 작품상 · 부천 초이스 관객상",
        "poster": "posters/the_wailing_2016.jpg"
      },
      {
        "id": "under_the_shadow_2016",
        "title": "어둠의 여인",
        "meta": "Babak Anvari 감독 · 2016",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/under_the_shadow_2016.jpg"
      },
      {
        "id": "jungdoknoraebang_gaje_2016",
        "title": "중독노래방(가제)",
        "meta": "김상찬 감독 · 2016",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/jungdoknoraebang_gaje_2016.jpg"
      }
    ]
  },
  {
    "id": "bifan-17",
    "title": "17 부천국제판타스틱영화제",
    "subtitle": "제21회 부천국제판타스틱영화제 · 2017.07",
    "shortTitle": "21회 부천국제판타스틱영화제",
    "date": "2017.07",
    "year": 2017,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_endless_2017",
        "title": "벗어날 수 없는",
        "meta": "저스틴 벤슨 · 아론 무어헤드 감독 · 2017",
        "awards": "부천 초이스 작품상",
        "poster": "posters/the_endless_2017.jpg"
      },
      {
        "id": "beulraek_halrou_keiji_2017",
        "title": "블랙 할로우 케이지",
        "meta": "사드락 곤살레스-페레욘 감독 · 2017",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/beulraek_halrou_keiji_2017.jpg"
      },
      {
        "id": "mon_mon_mon_monseuteo_2017",
        "title": "몬 몬 몬 몬스터",
        "meta": "구파도 감독 · 2017",
        "awards": "부천 초이스 관객상",
        "poster": "posters/mon_mon_mon_monseuteo_2017.jpg"
      },
      {
        "id": "behind_the_dark_night_2017",
        "title": "어둔 밤",
        "meta": "심찬양 감독 · 2017",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/behind_the_dark_night_2017.jpg"
      }
    ]
  },
  {
    "id": "bifan-18",
    "title": "18 부천국제판타스틱영화제",
    "subtitle": "제22회 부천국제판타스틱영화제 · 2018.07",
    "shortTitle": "22회 부천국제판타스틱영화제",
    "date": "2018.07",
    "year": 2018,
    "trophy": "bifan",
    "movies": [
      {
        "id": "revenge_2018",
        "title": "리벤지",
        "meta": "코랄리 파르쟈 감독 · 2018",
        "awards": "부천 초이스 작품상",
        "poster": "posters/revenge_2018.jpg"
      },
      {
        "id": "horangineun_geobi_eopji_2018",
        "title": "호랑이는 겁이 없지",
        "meta": "이사 로페즈 감독 · 2018",
        "awards": "부천 초이스 감독상",
        "poster": "posters/horangineun_geobi_eopji_2018.jpg"
      },
      {
        "id": "seongseureoun_geot_2018",
        "title": "성스러운 것",
        "meta": "이와키리 이소라 감독 · 2018",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/seongseureoun_geot_2018.jpg"
      },
      {
        "id": "ghost_walk_2018",
        "title": "밤의 문이 열린다",
        "meta": "유은정 감독 · 2018",
        "awards": "부천 초이스 관객상",
        "poster": "posters/ghost_walk_2018.jpg"
      },
      {
        "id": "land_of_happiness_2018",
        "title": "행복의 나라",
        "meta": "정민규 감독 · 2018",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/land_of_happiness_2018.jpg"
      }
    ]
  },
  {
    "id": "bifan-19",
    "title": "19 부천국제판타스틱영화제",
    "subtitle": "제23회 부천국제판타스틱영화제 · 2019.07",
    "shortTitle": "23회 부천국제판타스틱영화제",
    "date": "2019.07",
    "year": 2019,
    "trophy": "bifan",
    "movies": [
      {
        "id": "deo_rum_2019",
        "title": "더 룸",
        "meta": "크리스티앙 볼크만 감독 · 2019",
        "awards": "부천 초이스 작품상",
        "poster": "posters/deo_rum_2019.jpg"
      },
      {
        "id": "daniel_ijeun_rieol_2019",
        "title": "다니엘 이즌 리얼",
        "meta": "아담 이집트 모티머 감독 · 2019",
        "awards": "부천 초이스 감독상",
        "poster": "posters/daniel_ijeun_rieol_2019.jpg"
      },
      {
        "id": "appa_2019",
        "title": "아빠?",
        "meta": "루디 리베론 산체스 감독 · 2019",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/appa_2019.jpg"
      },
      {
        "id": "jinbeom_2019",
        "title": "진범",
        "meta": "고정욱 감독 · 2019",
        "awards": "부천 초이스 관객상",
        "poster": "posters/jinbeom_2019.jpg"
      },
      {
        "id": "yeonghwaroun_nanal_2019",
        "title": "영화로운 나날",
        "meta": "이상덕 감독 · 2019",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/yeonghwaroun_nanal_2019.jpg"
      },
      {
        "id": "pangpare_2019",
        "title": "팡파레",
        "meta": "이돈구 감독 · 2019",
        "awards": "코리안 판타스틱 감독상",
        "poster": "posters/pangpare_2019.jpg"
      }
    ]
  },
  {
    "id": "bifan-20",
    "title": "20 부천국제판타스틱영화제",
    "subtitle": "제24회 부천국제판타스틱영화제 · 2020.07",
    "shortTitle": "24회 부천국제판타스틱영화제",
    "date": "2020.07",
    "year": 2020,
    "trophy": "bifan",
    "movies": [
      {
        "id": "pelrikan_beulreodeu_2020",
        "title": "펠리칸 블러드",
        "meta": "카트린 게베 감독 · 2020",
        "awards": "부천 초이스 작품상",
        "poster": "posters/pelrikan_beulreodeu_2020.jpg"
      },
      {
        "id": "seinteu_modeu_2020",
        "title": "세인트 모드",
        "meta": "로즈 글래스 감독 · 2020",
        "awards": "부천 초이스 감독상",
        "poster": "posters/seinteu_modeu_2020.jpg"
      },
      {
        "id": "raepsiseu_2020",
        "title": "랩시스",
        "meta": "노아 허턴 감독 · 2020",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/raepsiseu_2020.jpg"
      },
      {
        "id": "mujoegajok_2020",
        "title": "무죄가족",
        "meta": "샘 콰 감독 · 2020",
        "awards": "부천 초이스 관객상",
        "poster": "posters/mujoegajok_2020.jpg"
      },
      {
        "id": "janchitnal_2020",
        "title": "잔칫날",
        "meta": "김록경 감독 · 2020",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/janchitnal_2020.jpg"
      },
      {
        "id": "jombikeureoswi_heiri_2020",
        "title": "좀비크러쉬: 헤이리",
        "meta": "장현상 감독 · 2020",
        "awards": "코리안 판타스틱 감독상",
        "poster": "posters/jombikeureoswi_heiri_2020.jpg"
      }
    ]
  },
  {
    "id": "bifan-21",
    "title": "21 부천국제판타스틱영화제",
    "subtitle": "제25회 부천국제판타스틱영화제 · 2021.07",
    "shortTitle": "25회 부천국제판타스틱영화제",
    "date": "2021.07",
    "year": 2021,
    "trophy": "bifan",
    "movies": [
      {
        "id": "the_medium_2021",
        "title": "랑종",
        "meta": "반종 피산다나쿤 감독 · 2021",
        "awards": "부천 초이스 작품상",
        "poster": "posters/the_medium_2021.jpg"
      },
      {
        "id": "geunyeoneun_manchane_chodaebatji_anatda_2021",
        "title": "그녀는 만찬에 초대받지 않았다",
        "meta": "리 헤이븐 존스 감독 · 2021",
        "awards": "부천 초이스 감독상",
        "poster": "posters/geunyeoneun_manchane_chodaebatji_anatda_2021.jpg"
      },
      {
        "id": "sokgeona_sogigeona_2021",
        "title": "속거나 속이거나",
        "meta": "쉬푸샹 감독 · 2021",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/sokgeona_sogigeona_2021.jpg"
      },
      {
        "id": "nimbi_uri_jibe_oji_ma_2021",
        "title": "님비: 우리 집에 오지 마",
        "meta": "티무 니키 감독 · 2021",
        "awards": "부천 초이스 관객상",
        "poster": "posters/nimbi_uri_jibe_oji_ma_2021.jpg"
      },
      {
        "id": "action_hero_2021",
        "title": "액션히어로",
        "meta": "이진호 감독 · 2021",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/action_hero_2021.jpg"
      }
    ]
  },
  {
    "id": "bifan-22",
    "title": "22 부천국제판타스틱영화제",
    "subtitle": "제26회 부천국제판타스틱영화제 · 2022.07",
    "shortTitle": "26회 부천국제판타스틱영화제",
    "date": "2022.07",
    "year": 2022,
    "trophy": "bifan",
    "movies": [
      {
        "id": "yu_wonteu_bi_eolron_2022",
        "title": "유 원트 비 얼론",
        "meta": "고란 스톨레브스키 감독 · 2022",
        "awards": "부천 초이스 작품상",
        "poster": "posters/yu_wonteu_bi_eolron_2022.jpg"
      },
      {
        "id": "speak_no_evil_2022",
        "title": "스픽 노 이블",
        "meta": "크리스티안 타프드루프 감독 · 2022",
        "awards": "부천 초이스 감독상",
        "poster": "posters/speak_no_evil_2022.jpg"
      },
      {
        "id": "vesper_2022",
        "title": "베스퍼",
        "meta": "Kristina Buožytė 감독 · 2022",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/vesper_2022.jpg"
      },
      {
        "id": "ssissi_2022",
        "title": "씨씨",
        "meta": "한나 발로우 감독 · 2022",
        "awards": "부천 초이스 관객상",
        "poster": "posters/ssissi_2022.jpg"
      },
      {
        "id": "zip_2022",
        "title": "신체모음.zip",
        "meta": "최원경 감독 · 2022",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/zip_2022.jpg"
      }
    ]
  },
  {
    "id": "bifan-23",
    "title": "23 부천국제판타스틱영화제",
    "subtitle": "제27회 부천국제판타스틱영화제 · 2023.07",
    "shortTitle": "27회 부천국제판타스틱영화제",
    "date": "2023.07",
    "year": 2023,
    "trophy": "bifan",
    "movies": [
      {
        "id": "jusul_2023",
        "title": "주술",
        "meta": "크리스토퍼 머레이 감독 · 2023",
        "awards": "부천 초이스 작품상",
        "poster": "posters/jusul_2023.jpg"
      },
      {
        "id": "supeopojisyeon_2023",
        "title": "수퍼포지션",
        "meta": "카롤린 링비 감독 · 2023",
        "awards": "부천 초이스 감독상",
        "poster": "posters/supeopojisyeon_2023.jpg"
      },
      {
        "id": "a_i_2023",
        "title": "A.I 소녀",
        "meta": "프랭클린 리치 감독 · 2023",
        "awards": "부천 초이스 심사위원 특별상 · 부천 초이스 관객상",
        "poster": "posters/a_i_2023.jpg"
      },
      {
        "id": "manbunui_ilcho_2023",
        "title": "만분의 일초",
        "meta": "김성환 감독 · 2023",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/manbunui_ilcho_2023.jpg"
      },
      {
        "id": "wiheomsahoe_2023",
        "title": "위험사회",
        "meta": "김병준 감독 · 2023",
        "awards": "코리안 판타스틱 감독상",
        "poster": "posters/wiheomsahoe_2023.jpg"
      }
    ]
  },
  {
    "id": "bifan-24",
    "title": "24 부천국제판타스틱영화제",
    "subtitle": "제28회 부천국제판타스틱영화제 · 2024.07",
    "shortTitle": "28회 부천국제판타스틱영화제",
    "date": "2024.07",
    "year": 2024,
    "trophy": "bifan",
    "movies": [
      {
        "id": "yuma_kauntiui_kkeuteseo_2024",
        "title": "유마 카운티의 끝에서",
        "meta": "프란시스 갈루피 감독 · 2024",
        "awards": "부천 초이스 작품상 · 부천 초이스 관객상",
        "poster": "posters/yuma_kauntiui_kkeuteseo_2024.jpg"
      },
      {
        "id": "seuteureinji_dalring_2024",
        "title": "스트레인지 달링",
        "meta": "JT 몰너 감독 · 2024",
        "awards": "부천 초이스 감독상",
        "poster": "posters/seuteureinji_dalring_2024.jpg"
      },
      {
        "id": "sumtongeul_joineun_sarang_2024",
        "title": "숨통을 조이는 사랑",
        "meta": "류명의 감독 · 2024",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/sumtongeul_joineun_sarang_2024.jpg"
      },
      {
        "id": "eseupeoui_bit_2024",
        "title": "에스퍼의 빛",
        "meta": "정재훈 감독 · 2024",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/eseupeoui_bit_2024.jpg"
      },
      {
        "id": "ameba_sonyeodeulgwa_hakgyogoedam_gaegyoginyeomil_2024",
        "title": "아메바 소녀들과 학교괴담: 개교기념일",
        "meta": "김민하 감독 · 2024",
        "awards": "코리안 판타스틱 감독상",
        "poster": "posters/ameba_sonyeodeulgwa_hakgyogoedam_gaegyoginyeomil_2024.jpg"
      }
    ]
  },
  {
    "id": "bifan-25",
    "title": "25 부천국제판타스틱영화제",
    "subtitle": "제29회 부천국제판타스틱영화제 · 2025.07",
    "shortTitle": "29회 부천국제판타스틱영화제",
    "date": "2025.07",
    "year": 2025,
    "trophy": "bifan",
    "movies": [
      {
        "id": "eogeulri_siseuteo_2025",
        "title": "어글리 시스터",
        "meta": "에밀리 블리치펠트 감독 · 2025",
        "awards": "부천 초이스 작품상 · 부천 초이스 관객상",
        "poster": "posters/eogeulri_siseuteo_2025.jpg"
      },
      {
        "id": "ripeulreksyeon_2025",
        "title": "리플렉션",
        "meta": "헬렌 카데트 · 브루노 포르자니 감독 · 2025",
        "awards": "부천 초이스 감독상",
        "poster": "posters/ripeulreksyeon_2025.jpg"
      },
      {
        "id": "tugedeo_2025",
        "title": "투게더",
        "meta": "마이클 섕크스 감독 · 2025",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/tugedeo_2025.jpg"
      },
      {
        "id": "gyosaengsilseup_2025",
        "title": "교생실습",
        "meta": "김민하 감독 · 2025",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/gyosaengsilseup_2025.jpg"
      },
      {
        "id": "gwangjang_2025",
        "title": "광장",
        "meta": "김보솔 감독 · 2025",
        "awards": "코리안 판타스틱 감독상",
        "poster": "posters/gwangjang_2025.jpg"
      }
    ]
  },
  {
    "id": "bifan-26",
    "title": "26 부천국제판타스틱영화제",
    "subtitle": "제30회 부천국제판타스틱영화제 · 2026.07",
    "shortTitle": "30회 부천국제판타스틱영화제",
    "date": "2026.07",
    "year": 2026,
    "trophy": "bifan",
    "movies": [
      {
        "id": "rewigi_2026",
        "title": "레위기",
        "meta": "아드리안 키아렐라 감독 · 2026",
        "awards": "부천 초이스 작품상 · 부천 초이스 관객상",
        "poster": "posters/rewigi_2026.jpg"
      },
      {
        "id": "opsesyeon_2026",
        "title": "옵세션",
        "meta": "커리 바커 감독 · 2026",
        "awards": "부천 초이스 감독상",
        "poster": "posters/opsesyeon_2026.jpg"
      },
      {
        "id": "miajeuma_kaempeueseo_saenggin_il_2026",
        "title": "미아즈마 캠프에서 생긴 일",
        "meta": "제인 숀브런 감독 · 2026",
        "awards": "부천 초이스 심사위원 특별상",
        "poster": "posters/miajeuma_kaempeueseo_saenggin_il_2026.jpg"
      },
      {
        "id": "nokeu_2026",
        "title": "노크",
        "meta": "정범 감독 · 2026",
        "awards": "코리안 판타스틱 작품상",
        "poster": "posters/nokeu_2026.jpg"
      },
      {
        "id": "jeongyukjeomjip_oeadeul_2026",
        "title": "정육점집 외아들",
        "meta": "유형준 감독 · 2026",
        "awards": "코리안 판타스틱 감독상",
        "poster": "posters/jeongyukjeomjip_oeadeul_2026.jpg"
      }
    ]
  },
  {
    "id": "siff-90",
    "title": "90 금관상영화제",
    "subtitle": "제16회 금관상영화제 · 1990.11",
    "shortTitle": "16회 금관상영화제",
    "date": "1990.11",
    "year": 1990,
    "trophy": "siff",
    "movies": [
      {
        "id": "motdasseun_soseoreul_wihan_iyagi_1990",
        "title": "못다쓴 소설을 위한 이야기",
        "meta": "심윤선 감독 · 1990",
        "awards": "네이버상",
        "poster": "posters/motdasseun_soseoreul_wihan_iyagi_1990.jpg"
      },
      {
        "id": "sarangui_insa_1990",
        "title": "사랑의 인사",
        "meta": "김욱준 감독 · 1990",
        "awards": "코닥상",
        "poster": "posters/sarangui_insa_1990.jpg"
      },
      {
        "id": "rainbow_1990",
        "title": "무지개",
        "meta": "김계영 감독 · 1990",
        "awards": "코닥상",
        "poster": ""
      }
    ]
  },
  {
    "id": "siff-91",
    "title": "91 금관상영화제",
    "subtitle": "제17회 금관상영화제 · 1991.12",
    "shortTitle": "17회 금관상영화제",
    "date": "1991.12",
    "year": 1991,
    "trophy": "siff",
    "movies": [
      {
        "id": "hi_sister_1991",
        "title": "Hi Sister",
        "meta": "한지승 감독 · 1991",
        "awards": "네이버상",
        "poster": ""
      },
      {
        "id": "mono_1991",
        "title": "모노",
        "meta": "장세익 감독 · 1991",
        "awards": "코닥상",
        "poster": ""
      },
      {
        "id": "natseonchungdol_1991",
        "title": "낯선충돌",
        "meta": "박제현 감독 · 1991",
        "awards": "코닥상",
        "poster": ""
      }
    ]
  },
  {
    "id": "siff-92",
    "title": "92 금관상영화제",
    "subtitle": "제18회 금관상영화제 · 1992.12",
    "shortTitle": "18회 금관상영화제",
    "date": "1992.12",
    "year": 1992,
    "trophy": "siff",
    "movies": [
      {
        "id": "auxiliary_lane_1992",
        "title": "가변차선",
        "meta": "양윤호 감독 · 1992",
        "awards": "네이버상",
        "poster": "posters/auxiliary_lane_1992.jpg"
      },
      {
        "id": "baekdae_ppang_1992",
        "title": "백대 빵",
        "meta": "김현웅 감독 · 1992",
        "awards": "코닥상",
        "poster": ""
      },
      {
        "id": "hakgyoganeun_gil_1992",
        "title": "학교가는 길",
        "meta": "최강혁 감독 · 1992",
        "awards": "코닥상",
        "poster": ""
      }
    ]
  },
  {
    "id": "siff-93",
    "title": "93 금관상영화제",
    "subtitle": "제19회 금관상영화제 · 1993.09",
    "shortTitle": "19회 금관상영화제",
    "date": "1993.09",
    "year": 1993,
    "trophy": "siff",
    "movies": [
      {
        "id": "paradokseuui_haru_1993",
        "title": "파라독스의 하루",
        "meta": "전창희 · 박주영 감독 · 1993",
        "awards": "네이버상",
        "poster": "posters/paradokseuui_haru_1993.jpg"
      },
      {
        "id": "if_madonna_fell_in_love_with_leos_carax_1993",
        "title": "If madonna Fell in Love With Leos Carax",
        "meta": "이은희 감독 · 1993",
        "awards": "코닥상",
        "poster": "posters/if_madonna_fell_in_love_with_leos_carax_1993.jpg"
      }
    ]
  },
  {
    "id": "siff-94",
    "title": "94 금관단편영화제",
    "subtitle": "제20회 금관단편영화제 · 1994.09",
    "shortTitle": "20회 금관단편영화제",
    "date": "1994.09",
    "year": 1994,
    "trophy": "siff",
    "movies": [
      {
        "id": "nado_chokolresi_meokgo_sipda_1994",
        "title": "나도 초콜렛이 먹고 싶다",
        "meta": "민경원 감독 · 1994",
        "awards": "대상",
        "poster": "posters/nado_chokolresi_meokgo_sipda_1994.jpg"
      },
      {
        "id": "eungsi_1994",
        "title": "응시",
        "meta": "권수업 감독 · 1994",
        "awards": "심사위원상",
        "poster": "posters/eungsi_1994.jpg"
      },
      {
        "id": "bimyeongdosi_1994",
        "title": "비명도시",
        "meta": "김성수 감독 · 1994",
        "awards": "심사위원상",
        "poster": "posters/bimyeongdosi_1994.jpg"
      },
      {
        "id": "mother_1994",
        "title": "어머니",
        "meta": "박선욱 · 박동훈 감독 · 1994",
        "awards": "감독상",
        "poster": ""
      }
    ]
  },
  {
    "id": "siff-95",
    "title": "95 금관단편영화제",
    "subtitle": "제21회 금관단편영화제 · 1995.10",
    "shortTitle": "21회 금관단편영화제",
    "date": "1995.10",
    "year": 1995,
    "trophy": "siff",
    "movies": [
      {
        "id": "jasalpati_1995",
        "title": "자살파티",
        "meta": "이서군 감독 · 1995",
        "awards": "대상",
        "poster": "posters/jasalpati_1995.jpg"
      },
      {
        "id": "baramnalda_1995",
        "title": "바람날다",
        "meta": "김은하 감독 · 1995",
        "awards": "심사위원상",
        "poster": "posters/baramnalda_1995.jpg"
      },
      {
        "id": "geonneol_su_eopneun_gang_1995",
        "title": "건널 수 없는 강",
        "meta": "이상인 감독 · 1995",
        "awards": "감독상",
        "poster": ""
      }
    ]
  },
  {
    "id": "siff-96",
    "title": "96 금관단편영화제",
    "subtitle": "제22회 금관단편영화제 · 1996.11",
    "shortTitle": "22회 금관단편영화제",
    "date": "1996.11",
    "year": 1996,
    "trophy": "siff",
    "movies": [
      {
        "id": "urin_natseon_saramdeul_1996",
        "title": "우린 낯선 사람들",
        "meta": "김성수 감독 · 1996",
        "awards": "대상",
        "poster": "posters/urin_natseon_saramdeul_1996.jpg"
      },
      {
        "id": "film_director_1996",
        "title": "영화감독",
        "meta": "민규동 감독 · 1996",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "pencase_freefall_test_1996",
        "title": "필통 낙하시험",
        "meta": "손태웅 감독 · 1996",
        "awards": "감독상",
        "poster": "posters/pencase_freefall_test_1996.jpg"
      }
    ]
  },
  {
    "id": "siff-97",
    "title": "97 금관단편영화제",
    "subtitle": "제23회 금관단편영화제 · 1997.12",
    "shortTitle": "23회 금관단편영화제",
    "date": "1997.12",
    "year": 1997,
    "trophy": "siff",
    "movies": [
      {
        "id": "naega_ilboneseo_mannan_eoneu_hangugin_1997",
        "title": "내가 일본에서 만난 어느 한국인",
        "meta": "황병국 감독 · 1997",
        "awards": "심사위원상",
        "poster": "posters/naega_ilboneseo_mannan_eoneu_hangugin_1997.jpg"
      },
      {
        "id": "grandiose_delusions_1997",
        "title": "과대망상",
        "meta": "박기형 감독 · 1997",
        "awards": "감독상",
        "poster": "posters/grandiose_delusions_1997.jpg"
      }
    ]
  },
  {
    "id": "siff-98",
    "title": "98 한국청소년단편영화제",
    "subtitle": "제24회 한국청소년단편영화제 · 1998.10",
    "shortTitle": "24회 한국청소년단편영화제",
    "date": "1998.10",
    "year": 1998,
    "trophy": "siff",
    "movies": [
      {
        "id": "portrait_of_marilyn_monroe_1998",
        "title": "마릴린 먼로의 초상",
        "meta": "마대윤 감독 · 1998",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "jibeuro_ganeun_gil_1998",
        "title": "집으로 가는 길",
        "meta": "김지현 감독 · 1998",
        "awards": "감독상",
        "poster": ""
      }
    ]
  },
  {
    "id": "siff-99",
    "title": "99 한국독립단편영화제",
    "subtitle": "제25회 한국독립단편영화제 · 1999.11",
    "shortTitle": "25회 한국독립단편영화제",
    "date": "1999.11",
    "year": 1999,
    "trophy": "siff",
    "movies": [
      {
        "id": "tropical_night_1999",
        "title": "열대야",
        "meta": "이근호 감독 · 1999",
        "awards": "최우수작품상",
        "poster": "posters/tropical_night_1999.jpg"
      },
      {
        "id": "hyeondaein_1999",
        "title": "현대인",
        "meta": "류승완 감독 · 1999",
        "awards": "최우수작품상",
        "poster": "posters/hyeondaein_1999.jpg"
      }
    ]
  },
  {
    "id": "siff-00",
    "title": "00 한국독립단편영화제",
    "subtitle": "제26회 한국독립단편영화제 · 2000.12",
    "shortTitle": "26회 한국독립단편영화제",
    "date": "2000.12",
    "year": 2000,
    "trophy": "siff",
    "movies": [
      {
        "id": "four_million_blows_1999",
        "title": "구타 유발자... 잠들다",
        "meta": "유정현 감독 · 1999",
        "awards": "최우수작품상",
        "poster": "posters/four_million_blows_1999.jpg"
      },
      {
        "id": "demokeurasi_yedeobong_2000",
        "title": "데모크라시 예더봉",
        "meta": "박두병 감독 · 2000",
        "awards": "최우수작품상",
        "poster": ""
      },
      {
        "id": "igeujiseuteonseu_2000",
        "title": "이그지스턴스",
        "meta": "이명하 감독 · 2000",
        "awards": "최우수작품상",
        "poster": ""
      }
    ]
  },
  {
    "id": "siff-01",
    "title": "01 한국독립단편영화제",
    "subtitle": "제27회 한국독립단편영화제 · 2001.12",
    "shortTitle": "27회 한국독립단편영화제",
    "date": "2001.12",
    "year": 2001,
    "trophy": "siff",
    "movies": [
      {
        "id": "good_romance_2001",
        "title": "굿 로맨스",
        "meta": "이송희일 감독 · 2001",
        "awards": "대상",
        "poster": "posters/good_romance_2001.jpg"
      },
      {
        "id": "8849m_2001",
        "title": "8849m",
        "meta": "고영민 감독 · 2001",
        "awards": "최우수작품상",
        "poster": ""
      },
      {
        "id": "jakbyeol_2001",
        "title": "작별",
        "meta": "황윤 감독 · 2001",
        "awards": "관객상",
        "poster": "posters/jakbyeol_2001.jpg"
      }
    ]
  },
  {
    "id": "siff-02",
    "title": "02 서울독립영화제",
    "subtitle": "제28회 서울독립영화제 · 2002.12",
    "shortTitle": "28회 서울독립영화제",
    "date": "2002.12",
    "year": 2002,
    "trophy": "siff",
    "movies": [
      {
        "id": "don_t_even_think_you_know_2002",
        "title": "안다고 말하지 마라",
        "meta": "송혜진 감독 · 2002",
        "awards": "대상",
        "poster": ""
      },
      {
        "id": "jangaein_idonggwon_tujaengbogoseo_beoseureul_taja_2002",
        "title": "장애인 이동권 투쟁보고서 - 버스를 타자!",
        "meta": "박종필 감독 · 2002",
        "awards": "최우수작품상",
        "poster": "posters/jangaein_idonggwon_tujaengbogoseo_beoseureul_taja_2002.jpg"
      },
      {
        "id": "my_father_s_song_2002",
        "title": "아버지의 노래를 들었네",
        "meta": "이지선 감독 · 2002",
        "awards": "최우수작품상",
        "poster": "posters/my_father_s_song_2002.jpg"
      },
      {
        "id": "gyeonggyedosi_2002",
        "title": "경계도시",
        "meta": "홍형숙 감독 · 2002",
        "awards": "관객상",
        "poster": "posters/gyeonggyedosi_2002.jpg"
      }
    ]
  },
  {
    "id": "siff-03",
    "title": "03 서울독립영화제",
    "subtitle": "제29회 서울독립영화제 · 2003.12",
    "shortTitle": "29회 서울독립영화제",
    "date": "2003.12",
    "year": 2003,
    "trophy": "siff",
    "movies": [
      {
        "id": "songhwan_2003",
        "title": "송환",
        "meta": "김동원 감독 · 2003",
        "awards": "대상",
        "poster": "posters/songhwan_2003.jpg"
      }
    ]
  },
  {
    "id": "siff-04",
    "title": "04 서울독립영화제",
    "subtitle": "제30회 서울독립영화제 · 2004.12",
    "shortTitle": "30회 서울독립영화제",
    "date": "2004.12",
    "year": 2004,
    "trophy": "siff",
    "movies": [
      {
        "id": "a_starving_day_2004",
        "title": "배고픈 하루",
        "meta": "김동현 감독 · 2004",
        "awards": "대상",
        "poster": "posters/a_starving_day_2004.jpg"
      },
      {
        "id": "jinsirui_mun_2004",
        "title": "진실의 문",
        "meta": "김희철 감독 · 2004",
        "awards": "최우수작품상",
        "poster": "posters/jinsirui_mun_2004.jpg"
      }
    ]
  },
  {
    "id": "siff-05",
    "title": "05 서울독립영화제",
    "subtitle": "제31회 서울독립영화제 · 2005.12",
    "shortTitle": "31회 서울독립영화제",
    "date": "2005.12",
    "year": 2005,
    "trophy": "siff",
    "movies": [
      {
        "id": "annyeong_sayonara_2005",
        "title": "안녕, 사요나라",
        "meta": "김태일 · 카토 쿠미코 감독 · 2005",
        "awards": "대상",
        "poster": "posters/annyeong_sayonara_2005.jpg"
      },
      {
        "id": "always_behind_you_2005",
        "title": "바라만 본다",
        "meta": "양익준 감독 · 2005",
        "awards": "관객상",
        "poster": "posters/always_behind_you_2005.jpg"
      }
    ]
  },
  {
    "id": "siff-06",
    "title": "06 서울독립영화제",
    "subtitle": "제32회 서울독립영화제 · 2006.12",
    "shortTitle": "32회 서울독립영화제",
    "date": "2006.12",
    "year": 2006,
    "trophy": "siff",
    "movies": [
      {
        "id": "192_399_deobureosaneun_jip_iyagi_2006",
        "title": "192-399 - 더불어사는 집 이야기",
        "meta": "이현정 감독 · 2006",
        "awards": "대상",
        "poster": "posters/192_399_deobureosaneun_jip_iyagi_2006.jpg"
      },
      {
        "id": "rakkeunrore_isseo_jungyohan_geot_segaji_2006",
        "title": "락큰롤에 있어 중요한 것 세가지",
        "meta": "정병길 감독 · 2006",
        "awards": "관객상",
        "poster": "posters/rakkeunrore_isseo_jungyohan_geot_segaji_2006.jpg"
      }
    ]
  },
  {
    "id": "siff-07",
    "title": "07 서울독립영화제",
    "subtitle": "제33회 서울독립영화제 · 2007.11",
    "shortTitle": "33회 서울독립영화제",
    "date": "2007.11",
    "year": 2007,
    "trophy": "siff",
    "movies": [
      {
        "id": "soiyeon_2007",
        "title": "소이연",
        "meta": "김진만 감독 · 2007",
        "awards": "대상",
        "poster": "posters/soiyeon_2007.jpg"
      },
      {
        "id": "to_live_save_our_saemankum_2009",
        "title": "살기 위하여",
        "meta": "이강길 감독 · 2009",
        "awards": "최우수작품상",
        "poster": "posters/to_live_save_our_saemankum_2009.jpg"
      },
      {
        "id": "jeonjangeseo_naneun_2007",
        "title": "전장에서 나는",
        "meta": "공미연 감독 · 2007",
        "awards": "관객상",
        "poster": "posters/jeonjangeseo_naneun_2007.jpg"
      }
    ]
  },
  {
    "id": "siff-08",
    "title": "08 서울독립영화제",
    "subtitle": "제34회 서울독립영화제 · 2008.12",
    "shortTitle": "34회 서울독립영화제",
    "date": "2008.12",
    "year": 2008,
    "trophy": "siff",
    "movies": [
      {
        "id": "gogal_2008",
        "title": "고갈",
        "meta": "김곡 감독 · 2008",
        "awards": "대상",
        "poster": "posters/gogal_2008.jpg"
      },
      {
        "id": "dosieseo_geunyeoga_pihal_su_eopneun_geotdeul_2008",
        "title": "도시에서 그녀가 피할 수 없는 것들",
        "meta": "박지연 감독 · 2008",
        "awards": "최우수작품상",
        "poster": "posters/dosieseo_geunyeoga_pihal_su_eopneun_geotdeul_2008.jpg"
      },
      {
        "id": "old_partner_2008",
        "title": "워낭소리",
        "meta": "이충렬 감독 · 2008",
        "awards": "관객상",
        "poster": "posters/old_partner_2008.jpg"
      }
    ]
  },
  {
    "id": "siff-09",
    "title": "09 서울독립영화제",
    "subtitle": "제35회 서울독립영화제 · 2009.12",
    "shortTitle": "35회 서울독립영화제",
    "date": "2009.12",
    "year": 2009,
    "trophy": "siff",
    "movies": [
      {
        "id": "earth_s_women_2010",
        "title": "땅의 여자",
        "meta": "권우정 감독 · 2010",
        "awards": "대상",
        "poster": "posters/earth_s_women_2010.jpg"
      },
      {
        "id": "the_border_city_2_2009",
        "title": "경계도시 2",
        "meta": "홍형숙 감독 · 2009",
        "awards": "최우수작품상",
        "poster": "posters/the_border_city_2_2009.jpg"
      },
      {
        "id": "turn_it_up_to_11_2009",
        "title": "반드시 크게 들을 것",
        "meta": "백승화 감독 · 2009",
        "awards": "관객상",
        "poster": "posters/turn_it_up_to_11_2009.jpg"
      }
    ]
  },
  {
    "id": "siff-10",
    "title": "10 서울독립영화제",
    "subtitle": "제36회 서울독립영화제 · 2010.12",
    "shortTitle": "36회 서울독립영화제",
    "date": "2010.12",
    "year": 2010,
    "trophy": "siff",
    "movies": [
      {
        "id": "owol_2010",
        "title": "오월愛",
        "meta": "김태일 감독 · 2010",
        "awards": "대상",
        "poster": "posters/owol_2010.jpg"
      },
      {
        "id": "re_encounter_2010",
        "title": "혜화,동",
        "meta": "민용근 감독 · 2010",
        "awards": "최우수작품상",
        "poster": "posters/re_encounter_2010.jpg"
      },
      {
        "id": "bomini_2010",
        "title": "보민이",
        "meta": "김방현 감독 · 2010",
        "awards": "관객상",
        "poster": "posters/bomini_2010.jpg"
      }
    ]
  },
  {
    "id": "siff-11",
    "title": "11 서울독립영화제",
    "subtitle": "제37회 서울독립영화제 · 2011.12",
    "shortTitle": "37회 서울독립영화제",
    "date": "2011.12",
    "year": 2011,
    "trophy": "siff",
    "movies": [
      {
        "id": "jesus_hospital_2012",
        "title": "밍크코트",
        "meta": "신아가 감독 · 2012",
        "awards": "대상",
        "poster": "posters/jesus_hospital_2012.jpg"
      },
      {
        "id": "yosemitiwa_na_2011",
        "title": "요세미티와 나",
        "meta": "김지현 감독 · 2011",
        "awards": "최우수작품상",
        "poster": "posters/yosemitiwa_na_2011.jpg"
      },
      {
        "id": "too_old_hip_hop_kid_2012",
        "title": "투 올드 힙합 키드",
        "meta": "정대건 감독 · 2012",
        "awards": "관객상",
        "poster": "posters/too_old_hip_hop_kid_2012.jpg"
      }
    ]
  },
  {
    "id": "siff-12",
    "title": "12 서울독립영화제",
    "subtitle": "제38회 서울독립영화제 · 2012.11",
    "shortTitle": "38회 서울독립영화제",
    "date": "2012.11",
    "year": 2012,
    "trophy": "siff",
    "movies": [
      {
        "id": "haeundaesonyeo_2012",
        "title": "해운대소녀",
        "meta": "이정홍 감독 · 2012",
        "awards": "대상",
        "poster": "posters/haeundaesonyeo_2012.jpg"
      },
      {
        "id": "my_father_s_emails_2014",
        "title": "아버지의 이메일",
        "meta": "홍재희 감독 · 2014",
        "awards": "최우수작품상",
        "poster": "posters/my_father_s_emails_2014.jpg"
      },
      {
        "id": "cheer_up_mr_lee_2013",
        "title": "힘내세요, 병헌씨",
        "meta": "이병헌 감독 · 2013",
        "awards": "관객상",
        "poster": "posters/cheer_up_mr_lee_2013.jpg"
      }
    ]
  },
  {
    "id": "siff-13",
    "title": "13 서울독립영화제",
    "subtitle": "제39회 서울독립영화제 · 2013.11",
    "shortTitle": "39회 서울독립영화제",
    "date": "2013.11",
    "year": 2013,
    "trophy": "siff",
    "movies": [
      {
        "id": "nymphaea_tetragona_2013",
        "title": "수련",
        "meta": "김이창 감독 · 2013",
        "awards": "대상",
        "poster": "posters/nymphaea_tetragona_2013.jpg"
      },
      {
        "id": "ireumdeul_2013",
        "title": "이름들",
        "meta": "신이수 감독 · 2013",
        "awards": "최우수작품상",
        "poster": ""
      },
      {
        "id": "balgeun_mirae_2013",
        "title": "밝은 미래",
        "meta": "곽민승 감독 · 2013",
        "awards": "심사위원상",
        "poster": "posters/balgeun_mirae_2013.jpg"
      },
      {
        "id": "my_place_2014",
        "title": "마이 플레이스",
        "meta": "박문칠 감독 · 2014",
        "awards": "심사위원상",
        "poster": "posters/my_place_2014.jpg"
      },
      {
        "id": "chunjeong_2013",
        "title": "춘정",
        "meta": "이미랑 감독 · 2013",
        "awards": "관객상",
        "poster": "posters/chunjeong_2013.jpg"
      },
      {
        "id": "dumulmeori_2013",
        "title": "두물머리",
        "meta": "서동일 감독 · 2013",
        "awards": "관객상",
        "poster": "posters/dumulmeori_2013.jpg"
      }
    ]
  },
  {
    "id": "siff-14",
    "title": "14 서울독립영화제",
    "subtitle": "제40회 서울독립영화제 · 2014.11",
    "shortTitle": "40회 서울독립영화제",
    "date": "2014.11",
    "year": 2014,
    "trophy": "siff",
    "movies": [
      {
        "id": "the_island_of_shadows_2016",
        "title": "그림자들의 섬",
        "meta": "김정근 감독 · 2016",
        "awards": "대상",
        "poster": "posters/the_island_of_shadows_2016.jpg"
      },
      {
        "id": "a_matter_of_interpretation_2015",
        "title": "꿈보다 해몽",
        "meta": "이광국 감독 · 2015",
        "awards": "최우수작품상",
        "poster": "posters/a_matter_of_interpretation_2015.jpg"
      },
      {
        "id": "the_disobeying_teachers_2015",
        "title": "명령불복종 교사",
        "meta": "서동일 감독 · 2015",
        "awards": "심사위원상",
        "poster": "posters/the_disobeying_teachers_2015.jpg"
      },
      {
        "id": "naneun_jungsigida_2014",
        "title": "나는 중식이다",
        "meta": "정중식 감독 · 2014",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "4haknyeon_bogyeongi_2014",
        "title": "4학년 보경이",
        "meta": "이옥섭 감독 · 2014",
        "awards": "관객상",
        "poster": "posters/4haknyeon_bogyeongi_2014.jpg"
      },
      {
        "id": "socialphobia_2015",
        "title": "소셜포비아",
        "meta": "홍석재 감독 · 2015",
        "awards": "관객상",
        "poster": "posters/socialphobia_2015.jpg"
      }
    ]
  },
  {
    "id": "siff-15",
    "title": "15 서울독립영화제",
    "subtitle": "제41회 서울독립영화제 · 2015.11",
    "shortTitle": "41회 서울독립영화제",
    "date": "2015.11",
    "year": 2015,
    "trophy": "siff",
    "movies": [
      {
        "id": "steel_flower_2015",
        "title": "스틸 플라워",
        "meta": "박석영 감독 · 2015",
        "awards": "대상",
        "poster": "posters/steel_flower_2015.jpg"
      },
      {
        "id": "psychic_2015",
        "title": "초능력자",
        "meta": "권만기 감독 · 2015",
        "awards": "최우수작품상",
        "poster": "posters/psychic_2015.jpg"
      },
      {
        "id": "beomjeon_2015",
        "title": "범전",
        "meta": "오민욱 감독 · 2015",
        "awards": "심사위원상",
        "poster": "posters/beomjeon_2015.jpg"
      },
      {
        "id": "alone_2016",
        "title": "혼자",
        "meta": "박홍민 감독 · 2016",
        "awards": "심사위원상",
        "poster": "posters/alone_2016.jpg"
      },
      {
        "id": "dear_grandma_2016",
        "title": "할머니의 먼 집",
        "meta": "이소현 감독 · 2016",
        "awards": "관객상",
        "poster": "posters/dear_grandma_2016.jpg"
      },
      {
        "id": "tylenol_2015",
        "title": "타이레놀",
        "meta": "홍기원 감독 · 2015",
        "awards": "관객상",
        "poster": "posters/tylenol_2015.jpg"
      }
    ]
  },
  {
    "id": "siff-16",
    "title": "16 서울독립영화제",
    "subtitle": "제42회 서울독립영화제 · 2016.12",
    "shortTitle": "42회 서울독립영화제",
    "date": "2016.12",
    "year": 2016,
    "trophy": "siff",
    "movies": [
      {
        "id": "no_money_no_future_2016",
        "title": "노후 대책 없다",
        "meta": "이동우 감독 · 2016",
        "awards": "대상",
        "poster": "posters/no_money_no_future_2016.jpg"
      },
      {
        "id": "yeoreumbam_2016",
        "title": "여름밤",
        "meta": "이지원 감독 · 2016",
        "awards": "최우수작품상",
        "poster": "posters/yeoreumbam_2016.jpg"
      },
      {
        "id": "sunhwanhaneun_bam_2016",
        "title": "순환하는 밤",
        "meta": "백종관 감독 · 2016",
        "awards": "심사위원상",
        "poster": "posters/sunhwanhaneun_bam_2016.jpg"
      },
      {
        "id": "abyss_2016",
        "title": "무저갱",
        "meta": "김지현 감독 · 2016",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "inryuui_yeongwonhan_tema_2016",
        "title": "인류의 영원한 테마",
        "meta": "김현준 감독 · 2016",
        "awards": "관객상",
        "poster": "posters/inryuui_yeongwonhan_tema_2016.jpg"
      },
      {
        "id": "jane_2016",
        "title": "꿈의 제인",
        "meta": "Hyun-Hoon Cho 감독 · 2016",
        "awards": "관객상",
        "poster": "posters/jane_2016.jpg"
      }
    ]
  },
  {
    "id": "siff-17",
    "title": "17 서울독립영화제",
    "subtitle": "제43회 서울독립영화제 · 2017.11",
    "shortTitle": "43회 서울독립영화제",
    "date": "2017.11",
    "year": 2017,
    "trophy": "siff",
    "movies": [
      {
        "id": "iwol_2017",
        "title": "이월",
        "meta": "김중현 감독 · 2017",
        "awards": "대상",
        "poster": "posters/iwol_2017.jpg"
      },
      {
        "id": "last_child_2017",
        "title": "Last Child",
        "meta": "Shin Dong-seok 감독 · 2017",
        "awards": "최우수장편상",
        "poster": "posters/last_child_2017.jpg"
      },
      {
        "id": "possible_faces_2019",
        "title": "얼굴들",
        "meta": "이강현 감독 · 2019",
        "awards": "심사위원상",
        "poster": "posters/possible_faces_2019.jpg"
      },
      {
        "id": "oo_2017",
        "title": "(OO)",
        "meta": "오서로 감독 · 2017",
        "awards": "심사위원상",
        "poster": "posters/oo_2017.jpg"
      },
      {
        "id": "naman_eopneun_jip_2017",
        "title": "나만 없는 집",
        "meta": "김현정 감독 · 2017",
        "awards": "관객상",
        "poster": "posters/naman_eopneun_jip_2017.jpg"
      },
      {
        "id": "microhabitat_2017",
        "title": "소공녀",
        "meta": "전고운 감독 · 2017",
        "awards": "관객상",
        "poster": "posters/microhabitat_2017.jpg"
      }
    ]
  },
  {
    "id": "siff-18",
    "title": "18 서울독립영화제",
    "subtitle": "제44회 서울독립영화제 · 2018.11",
    "shortTitle": "44회 서울독립영화제",
    "date": "2018.11",
    "year": 2018,
    "trophy": "siff",
    "movies": [
      {
        "id": "gimgun_2018",
        "title": "김군",
        "meta": "강상우 감독 · 2018",
        "awards": "대상",
        "poster": "posters/gimgun_2018.jpg"
      },
      {
        "id": "graduation_2018",
        "title": "졸업",
        "meta": "박주환 감독 · 2018",
        "awards": "최우수장편상",
        "poster": "posters/graduation_2018.jpg"
      },
      {
        "id": "intermodal_container_2018",
        "title": "컨테이너",
        "meta": "김세인 감독 · 2018",
        "awards": "심사위원상",
        "poster": "posters/intermodal_container_2018.jpg"
      },
      {
        "id": "jongmarui_juhaengja_2018",
        "title": "종말의 주행자",
        "meta": "조현민 감독 · 2018",
        "awards": "관객상",
        "poster": "posters/jongmarui_juhaengja_2018.jpg"
      },
      {
        "id": "silurus_asotus_2018",
        "title": "메기",
        "meta": "이옥섭 감독 · 2018",
        "awards": "관객상",
        "poster": "posters/silurus_asotus_2018.jpg"
      }
    ]
  },
  {
    "id": "siff-19",
    "title": "19 서울독립영화제",
    "subtitle": "제45회 서울독립영화제 · 2019.11",
    "shortTitle": "45회 서울독립영화제",
    "date": "2019.11",
    "year": 2019,
    "trophy": "siff",
    "movies": [
      {
        "id": "beginners_class_2019",
        "title": "입문반",
        "meta": "김현정 감독 · 2019",
        "awards": "대상",
        "poster": "posters/beginners_class_2019.jpg"
      },
      {
        "id": "jeungbal_2019",
        "title": "증발",
        "meta": "김성민 감독 · 2019",
        "awards": "최우수장편상",
        "poster": "posters/jeungbal_2019.jpg"
      },
      {
        "id": "us_day_by_day_2021",
        "title": "우리는 매일매일",
        "meta": "강유가람 감독 · 2021",
        "awards": "심사위원상",
        "poster": "posters/us_day_by_day_2021.jpg"
      },
      {
        "id": "unpredictable_boy_2019",
        "title": "창진이 마음",
        "meta": "궁유정 감독 · 2019",
        "awards": "관객상",
        "poster": ""
      },
      {
        "id": "lucky_chan_sil_2020",
        "title": "찬실이는 복도 많지",
        "meta": "김초희 감독 · 2020",
        "awards": "관객상",
        "poster": "posters/lucky_chan_sil_2020.jpg"
      }
    ]
  },
  {
    "id": "siff-20",
    "title": "20 서울독립영화제",
    "subtitle": "제46회 서울독립영화제 · 2020.11",
    "shortTitle": "46회 서울독립영화제",
    "date": "2020.11",
    "year": 2020,
    "trophy": "siff",
    "movies": [
      {
        "id": "a_leave_2021",
        "title": "휴가",
        "meta": "이란희 감독 · 2021",
        "awards": "대상",
        "poster": "posters/a_leave_2021.jpg"
      },
      {
        "id": "sadangdong_deohagi_33_2020",
        "title": "사당동 더하기 33",
        "meta": "조은 감독 · 2020",
        "awards": "최우수작품상",
        "poster": "posters/sadangdong_deohagi_33_2020.jpg"
      }
    ]
  },
  {
    "id": "siff-21",
    "title": "21 서울독립영화제",
    "subtitle": "제47회 서울독립영화제 · 2021.11",
    "shortTitle": "47회 서울독립영화제",
    "date": "2021.11",
    "year": 2021,
    "trophy": "siff",
    "movies": [
      {
        "id": "jibeseo_jibeuro_2021",
        "title": "집에서, 집으로",
        "meta": "지혜원 감독 · 2021",
        "awards": "대상",
        "poster": "posters/jibeseo_jibeuro_2021.jpg"
      },
      {
        "id": "hot_in_day_cold_at_night_2021",
        "title": "낮에는 덥고 밤에는 춥고",
        "meta": "박송열 감독 · 2021",
        "awards": "최우수장편상",
        "poster": "posters/hot_in_day_cold_at_night_2021.jpg"
      },
      {
        "id": "tenteutinteu_2021",
        "title": "텐트틴트",
        "meta": "이준섭 감독 · 2021",
        "awards": "관객상",
        "poster": "posters/tenteutinteu_2021.jpg"
      },
      {
        "id": "deutboinganui_saengjonsingo_2021",
        "title": "듣보인간의 생존신고",
        "meta": "김아현 감독 · 2021",
        "awards": "관객상",
        "poster": "posters/deutboinganui_saengjonsingo_2021.jpg"
      }
    ]
  },
  {
    "id": "siff-22",
    "title": "22 서울독립영화제",
    "subtitle": "제48회 서울독립영화제 · 2022.12",
    "shortTitle": "48회 서울독립영화제",
    "date": "2022.12",
    "year": 2022,
    "trophy": "siff",
    "movies": [
      {
        "id": "kaijin_2022",
        "title": "괴인",
        "meta": "이정홍 감독 · 2022",
        "awards": "대상",
        "poster": "posters/kaijin_2022.jpg"
      },
      {
        "id": "the_fifth_thoracic_vertebra_2023",
        "title": "다섯 번째 흉추",
        "meta": "박세영 감독 · 2023",
        "awards": "최우수작품상",
        "poster": "posters/the_fifth_thoracic_vertebra_2023.jpg"
      },
      {
        "id": "sura_2022",
        "title": "수라",
        "meta": "황윤 감독 · 2022",
        "awards": "관객상",
        "poster": "posters/sura_2022.jpg"
      },
      {
        "id": "the_seoul_cinema_2022",
        "title": "서울극장",
        "meta": "김태양 감독 · 2022",
        "awards": "관객상",
        "poster": "posters/the_seoul_cinema_2022.jpg"
      }
    ]
  },
  {
    "id": "siff-23",
    "title": "23 서울독립영화제",
    "subtitle": "제49회 서울독립영화제 · 2023.11",
    "shortTitle": "49회 서울독립영화제",
    "date": "2023.11",
    "year": 2023,
    "trophy": "siff",
    "movies": [
      {
        "id": "the_nature_man_2023",
        "title": "THE 자연인",
        "meta": "노영석 감독 · 2023",
        "awards": "대상",
        "poster": "posters/the_nature_man_2023.jpg"
      },
      {
        "id": "work_to_do_2023",
        "title": "해야 할 일",
        "meta": "박홍준 감독 · 2023",
        "awards": "최우수작품상",
        "poster": "posters/work_to_do_2023.jpg"
      },
      {
        "id": "about_daughters_2023",
        "title": "딸에 대하여",
        "meta": "이미랑 감독 · 2023",
        "awards": "관객상",
        "poster": "posters/about_daughters_2023.jpg"
      }
    ]
  },
  {
    "id": "siff-24",
    "title": "24 서울독립영화제",
    "subtitle": "제50회 서울독립영화제 · 2024.11",
    "shortTitle": "50회 서울독립영화제",
    "date": "2024.11",
    "year": 2024,
    "trophy": "siff",
    "movies": [
      {
        "id": "k_number_2024",
        "title": "K-Number",
        "meta": "조세영 감독 · 2024",
        "awards": "대상",
        "poster": ""
      },
      {
        "id": "pig_that_survived_foot_and_mouth_disease_2024",
        "title": "구제역에서 살아 돌아온 돼지",
        "meta": "허범욱 감독 · 2024",
        "awards": "최우수작품상",
        "poster": "posters/pig_that_survived_foot_and_mouth_disease_2024.jpg"
      },
      {
        "id": "hong_i_2024",
        "title": "홍이",
        "meta": "황슬기 감독 · 2024",
        "awards": "관객상",
        "poster": "posters/hong_i_2024.jpg"
      }
    ]
  },
  {
    "id": "siff-25",
    "title": "25 서울독립영화제",
    "subtitle": "제51회 서울독립영화제 · 2025.11",
    "shortTitle": "51회 서울독립영화제",
    "date": "2025.11",
    "year": 2025,
    "trophy": "siff",
    "movies": [
      {
        "id": "stars_and_sand_2025",
        "title": "별과 모래",
        "meta": "감정원 감독 · 2025",
        "awards": "대상",
        "poster": "posters/stars_and_sand_2025.jpg"
      },
      {
        "id": "gwangjang_2025",
        "title": "광장",
        "meta": "김보솔 감독 · 2025",
        "awards": "최우수작품상",
        "poster": "posters/gwangjang_2025.jpg"
      },
      {
        "id": "ray_s_winter_vacation_2025",
        "title": "레이의 겨울방학",
        "meta": "박석영 감독 · 2025",
        "awards": "우수작품상",
        "poster": "posters/ray_s_winter_vacation_2025.jpg"
      },
      {
        "id": "horomong_2025",
        "title": "호루몽",
        "meta": "이일하 감독 · 2025",
        "awards": "관객상",
        "poster": ""
      }
    ]
  },
  {
    "id": "siff-26",
    "title": "26 서울독립영화제",
    "subtitle": "제52회 서울독립영화제 · 2026.11",
    "shortTitle": "52회 서울독립영화제",
    "date": "2026.11",
    "year": 2026,
    "trophy": "siff",
    "movies": [
      {
        "id": "my_class_2026",
        "title": "공고",
        "meta": "김정근 감독 · 2026",
        "awards": "대상",
        "poster": ""
      },
      {
        "id": "can_i_talk_to_you_2026",
        "title": "지금 얘기해도 돼요?",
        "meta": "이승준 감독 · 2026",
        "awards": "최우수작품상",
        "poster": ""
      },
      {
        "id": "beyond_love_s_horizon_2026",
        "title": "사랑의 지평선 너머로",
        "meta": "박송열 감독 · 2026",
        "awards": "우수작품상",
        "poster": ""
      },
      {
        "id": "sound_net_2026",
        "title": "소리그물",
        "meta": "윤주영 감독 · 2026",
        "awards": "특별언급",
        "poster": ""
      },
      {
        "id": "revival_2026",
        "title": "회생",
        "meta": "김면우 감독 · 2026",
        "awards": "관객상",
        "poster": ""
      }
    ]
  },
  {
    "id": "locarno-90",
    "title": "90 로카르노 국제영화제",
    "subtitle": "제43회 로카르노 국제영화제 · 1990.08",
    "shortTitle": "43회 로카르노 국제영화제",
    "date": "1990.08",
    "year": 1990,
    "trophy": "locarno",
    "movies": [
      {
        "id": "accidental_waltz_1990",
        "title": "Accidental Waltz",
        "meta": "스베틀라나 프로슈리나 감독 · 1990",
        "awards": "황금표범상",
        "poster": "posters/accidental_waltz_1990.jpg"
      },
      {
        "id": "the_reflecting_skin_1990",
        "title": "The Reflecting Skin",
        "meta": "필립 리들리 감독 · 1990",
        "awards": "은표범상",
        "poster": "posters/the_reflecting_skin_1990.jpg"
      },
      {
        "id": "metropolitan_1990",
        "title": "Metropolitan",
        "meta": "위트 스틸만 감독 · 1990",
        "awards": "은표범상",
        "poster": "posters/metropolitan_1990.jpg"
      },
      {
        "id": "journey_of_hope_1990",
        "title": "희망의 여행",
        "meta": "Xavier Koller 감독 · 1990",
        "awards": "동표범상",
        "poster": "posters/journey_of_hope_1990.jpg"
      },
      {
        "id": "twilight_1990",
        "title": "Twilight",
        "meta": "György Fehér 감독 · 1990",
        "awards": "동표범상",
        "poster": "posters/twilight_1990.jpg"
      },
      {
        "id": "hush_a_bye_baby_1990",
        "title": "Hush-a-Bye Baby",
        "meta": "Margo Harkin 감독 · 1990",
        "awards": "동표범상 연기상(Emer McCourt)",
        "poster": "posters/hush_a_bye_baby_1990.jpg"
      }
    ]
  },
  {
    "id": "locarno-91",
    "title": "91 로카르노 국제영화제",
    "subtitle": "제44회 로카르노 국제영화제 · 1991.08",
    "shortTitle": "44회 로카르노 국제영화제",
    "date": "1991.08",
    "year": 1991,
    "trophy": "locarno",
    "movies": [
      {
        "id": "johnny_suede_1991",
        "title": "Johnny Suede",
        "meta": "톰 디실로 감독 · 1991",
        "awards": "황금표범상",
        "poster": "posters/johnny_suede_1991.jpg"
      },
      {
        "id": "cloud_paradise_1990",
        "title": "Cloud-Paradise",
        "meta": "Nikolay Dostal 감독 · 1990",
        "awards": "은표범상",
        "poster": "posters/cloud_paradise_1990.jpg"
      },
      {
        "id": "h_1990",
        "title": "H",
        "meta": "Darrell Wasyk 감독 · 1990",
        "awards": "동표범상",
        "poster": "posters/h_1990.jpg"
      },
      {
        "id": "cheb_1991",
        "title": "Cheb",
        "meta": "라쉬드 부샤렙 감독 · 1991",
        "awards": "동표범상",
        "poster": "posters/cheb_1991.jpg"
      },
      {
        "id": "the_dove_s_lost_necklace_1991",
        "title": "The Dove's Lost Necklace",
        "meta": "Nacer Khemir 감독 · 1991",
        "awards": "동표범상",
        "poster": "posters/the_dove_s_lost_necklace_1991.jpg"
      }
    ]
  },
  {
    "id": "locarno-92",
    "title": "92 로카르노 국제영화제",
    "subtitle": "제45회 로카르노 국제영화제 · 1992.08",
    "shortTitle": "45회 로카르노 국제영화제",
    "date": "1992.08",
    "year": 1992,
    "trophy": "locarno",
    "movies": [
      {
        "id": "autumn_moon_1992",
        "title": "Autumn Moon",
        "meta": "클라라 로 감독 · 1992",
        "awards": "황금표범상",
        "poster": "posters/autumn_moon_1992.jpg"
      },
      {
        "id": "kairat_1992",
        "title": "Kairat",
        "meta": "Darezhan Omirbaev 감독 · 1992",
        "awards": "은표범상",
        "poster": "posters/kairat_1992.jpg"
      },
      {
        "id": "die_terroristen_1992",
        "title": "Die Terroristen",
        "meta": "Philip Gröning 감독 · 1992",
        "awards": "동표범상",
        "poster": "posters/die_terroristen_1992.jpg"
      },
      {
        "id": "eddie_king_1992",
        "title": "Eddie King",
        "meta": "Gidi Dar 감독 · 1992",
        "awards": "동표범상",
        "poster": "posters/eddie_king_1992.jpg"
      },
      {
        "id": "holozan_1992",
        "title": "Holozän",
        "meta": "Heinz Bütler, Manfred Eicher 감독 · 1992",
        "awards": "동표범상",
        "poster": "posters/holozan_1992.jpg"
      },
      {
        "id": "quartier_mozart_1992",
        "title": "Quartier Mozart",
        "meta": "장피에르 베콜로 감독 · 1992",
        "awards": "심사위원특별상",
        "poster": "posters/quartier_mozart_1992.jpg"
      }
    ]
  },
  {
    "id": "locarno-93",
    "title": "93 로카르노 국제영화제",
    "subtitle": "제46회 로카르노 국제영화제 · 1993.08",
    "shortTitle": "46회 로카르노 국제영화제",
    "date": "1993.08",
    "year": 1993,
    "trophy": "locarno",
    "movies": [
      {
        "id": "the_place_on_the_tricorne_1993",
        "title": "The Place on the Tricorne",
        "meta": "Yermek Shinarbayev 감독 · 1993",
        "awards": "황금표범상",
        "poster": ""
      },
      {
        "id": "zghvardze_1993",
        "title": "Zghvardze",
        "meta": "Dito Tsintsadze 감독 · 1993",
        "awards": "은표범상",
        "poster": "posters/zghvardze_1993.jpg"
      },
      {
        "id": "travolta_and_me_1994",
        "title": "Travolta and Me",
        "meta": "Patricia Mazuy 감독 · 1994",
        "awards": "동표범상",
        "poster": "posters/travolta_and_me_1994.jpg"
      },
      {
        "id": "kaspar_hauser_1993",
        "title": "Kaspar Hauser",
        "meta": "Peter Sehr 감독 · 1993",
        "awards": "동표범상 연기상(André Eisermann)",
        "poster": "posters/kaspar_hauser_1993.jpg"
      },
      {
        "id": "love_hurts_1993",
        "title": "Love Hurts",
        "meta": "마이케 드 용 감독 · 1993",
        "awards": "심사위원특별상",
        "poster": "posters/love_hurts_1993.jpg"
      },
      {
        "id": "beijing_bastards_1993",
        "title": "Beijing Bastards",
        "meta": "장위안 감독 · 1993",
        "awards": "심사위원 특별언급",
        "poster": "posters/beijing_bastards_1993.jpg"
      }
    ]
  },
  {
    "id": "locarno-94",
    "title": "94 로카르노 국제영화제",
    "subtitle": "제47회 로카르노 국제영화제 · 1994.08",
    "shortTitle": "47회 로카르노 국제영화제",
    "date": "1994.08",
    "year": 1994,
    "trophy": "locarno",
    "movies": [
      {
        "id": "khomreh_1992",
        "title": "Khomreh",
        "meta": "Ebrahim Forouzesh 감독 · 1992",
        "awards": "황금표범상",
        "poster": "posters/khomreh_1992.jpg"
      },
      {
        "id": "the_abadanis_1992",
        "title": "The Abadanis",
        "meta": "Kyanoush Ayari 감독 · 1992",
        "awards": "은표범상",
        "poster": "posters/the_abadanis_1992.jpg"
      },
      {
        "id": "rosine_1994",
        "title": "Rosine",
        "meta": "Lisa Fässler 감독 · 1994",
        "awards": "동표범상",
        "poster": "posters/rosine_1994.jpg"
      },
      {
        "id": "nobody_loves_me_1994",
        "title": "Nobody Loves Me",
        "meta": "마리옹 베르누 감독 · 1994",
        "awards": "동표범상 연기상(Bulle Ogier 외)",
        "poster": "posters/nobody_loves_me_1994.jpg"
      },
      {
        "id": "ermo_1995",
        "title": "Ermo",
        "meta": "저우샤오원 감독 · 1995",
        "awards": "심사위원특별상",
        "poster": "posters/ermo_1995.jpg"
      },
      {
        "id": "emmene_moi_1994",
        "title": "Emmène-moi",
        "meta": "Michel Spinosa 감독 · 1994",
        "awards": "심사위원 특별언급",
        "poster": "posters/emmene_moi_1994.jpg"
      }
    ]
  },
  {
    "id": "locarno-95",
    "title": "95 로카르노 국제영화제",
    "subtitle": "제48회 로카르노 국제영화제 · 1995.08",
    "shortTitle": "48회 로카르노 국제영화제",
    "date": "1995.08",
    "year": 1995,
    "trophy": "locarno",
    "movies": [
      {
        "id": "rai_1995",
        "title": "Raï",
        "meta": "Thomas Gilou 감독 · 1995",
        "awards": "황금표범상",
        "poster": "posters/rai_1995.jpg"
      },
      {
        "id": "panther_1995",
        "title": "Panther",
        "meta": "마리오 밴 피블스 감독 · 1995",
        "awards": "은표범상",
        "poster": "posters/panther_1995.jpg"
      },
      {
        "id": "the_blue_veiled_1995",
        "title": "The Blue-Veiled",
        "meta": "라흐샨 바니 에테마드 감독 · 1995",
        "awards": "동표범상",
        "poster": "posters/the_blue_veiled_1995.jpg"
      },
      {
        "id": "goodbye_1995",
        "title": "Goodbye",
        "meta": "Heddy Honigmann 감독 · 1995",
        "awards": "동표범상 연기상(Johanna Ter Steege)",
        "poster": "posters/goodbye_1995.jpg"
      },
      {
        "id": "guimba_the_tyrant_1995",
        "title": "Guimba the Tyrant",
        "meta": "Cheick Oumar Sissoko 감독 · 1995",
        "awards": "심사위원특별상",
        "poster": "posters/guimba_the_tyrant_1995.jpg"
      },
      {
        "id": "institute_benjamenta_1995",
        "title": "Institute Benjamenta",
        "meta": "Quay Brothers 감독 · 1995",
        "awards": "심사위원 특별언급",
        "poster": "posters/institute_benjamenta_1995.jpg"
      }
    ]
  },
  {
    "id": "locarno-96",
    "title": "96 로카르노 국제영화제",
    "subtitle": "제49회 로카르노 국제영화제 · 1996.08",
    "shortTitle": "49회 로카르노 국제영화제",
    "date": "1996.08",
    "year": 1996,
    "trophy": "locarno",
    "movies": [
      {
        "id": "nenette_and_boni_1996",
        "title": "Nenette and Boni",
        "meta": "클레르 드니 감독 · 1996",
        "awards": "황금표범상",
        "poster": "posters/nenette_and_boni_1996.jpg"
      },
      {
        "id": "floating_life_1996",
        "title": "Floating Life",
        "meta": "클라라 로 감독 · 1996",
        "awards": "은표범상",
        "poster": "posters/floating_life_1996.jpg"
      },
      {
        "id": "marian_1996",
        "title": "Marian",
        "meta": "Petr Václav 감독 · 1996",
        "awards": "은표범상",
        "poster": "posters/marian_1996.jpg"
      },
      {
        "id": "afarit_el_asphalt_1996",
        "title": "Afarit el-asphalt",
        "meta": "Oussama Fawzi 감독 · 1996",
        "awards": "심사위원특별상",
        "poster": "posters/afarit_el_asphalt_1996.jpg"
      },
      {
        "id": "a_moment_of_innocence_1996",
        "title": "순수의 순간",
        "meta": "모흐센 마흐말바프 감독 · 1996",
        "awards": "심사위원 특별언급",
        "poster": "posters/a_moment_of_innocence_1996.jpg"
      }
    ]
  },
  {
    "id": "locarno-97",
    "title": "97 로카르노 국제영화제",
    "subtitle": "제50회 로카르노 국제영화제 · 1997.08",
    "shortTitle": "50회 로카르노 국제영화제",
    "date": "1997.08",
    "year": 1997,
    "trophy": "locarno",
    "movies": [
      {
        "id": "the_mirror_1997",
        "title": "The Mirror",
        "meta": "자파르 파나히 감독 · 1997",
        "awards": "황금표범상",
        "poster": "posters/the_mirror_1997.jpg"
      },
      {
        "id": "the_crazy_stranger_1997",
        "title": "가쵸 딜로",
        "meta": "토니 가틀리프 감독 · 1997",
        "awards": "은표범상",
        "poster": "posters/the_crazy_stranger_1997.jpg"
      },
      {
        "id": "fools_1997",
        "title": "Fools",
        "meta": "Ramadan Suleman 감독 · 1997",
        "awards": "은표범상",
        "poster": "posters/fools_1997.jpg"
      },
      {
        "id": "we_all_fall_down_1997",
        "title": "We All Fall Down",
        "meta": "Davide Ferrario 감독 · 1997",
        "awards": "동표범상 연기상(Valerio Mastandrea)",
        "poster": "posters/we_all_fall_down_1997.jpg"
      },
      {
        "id": "made_in_hong_kong_1997",
        "title": "메이드 인 홍콩",
        "meta": "찬궈 감독 · 1997",
        "awards": "심사위원특별상",
        "poster": "posters/made_in_hong_kong_1997.jpg"
      },
      {
        "id": "the_full_monty_1997",
        "title": "풀 몬티",
        "meta": "Peter Cattaneo 감독 · 1997",
        "awards": "관객상",
        "poster": "posters/the_full_monty_1997.jpg"
      }
    ]
  },
  {
    "id": "locarno-98",
    "title": "98 로카르노 국제영화제",
    "subtitle": "제51회 로카르노 국제영화제 · 1998.08",
    "shortTitle": "51회 로카르노 국제영화제",
    "date": "1998.08",
    "year": 1998,
    "trophy": "locarno",
    "movies": [
      {
        "id": "mr_zhao_1998",
        "title": "Mr. Zhao",
        "meta": "뤼웨 감독 · 1998",
        "awards": "황금표범상",
        "poster": "posters/mr_zhao_1998.jpg"
      },
      {
        "id": "dance_of_dust_1998",
        "title": "Dance of Dust",
        "meta": "Abolfazl Jalili 감독 · 1998",
        "awards": "은표범상",
        "poster": "posters/dance_of_dust_1998.jpg"
      },
      {
        "id": "beshkempir_1998",
        "title": "Beshkempir",
        "meta": "Aktan Abdykalykov 감독 · 1998",
        "awards": "은표범상",
        "poster": "posters/beshkempir_1998.jpg"
      },
      {
        "id": "hors_jeu_1999",
        "title": "Hors jeu",
        "meta": "카림 드리디 감독 · 1999",
        "awards": "동표범상 연기상(Rossy De Palma)",
        "poster": "posters/hors_jeu_1999.jpg"
      },
      {
        "id": "short_sharp_shock_1998",
        "title": "Short Sharp Shock",
        "meta": "파티흐 아킨 감독 · 1998",
        "awards": "동표범상 연기상(Adam Bousdoukos 외)",
        "poster": "posters/short_sharp_shock_1998.jpg"
      },
      {
        "id": "time_of_a_dancer_1998",
        "title": "Time of a Dancer",
        "meta": "Vadim Abdrashitov 감독 · 1998",
        "awards": "심사위원특별상",
        "poster": "posters/time_of_a_dancer_1998.jpg"
      }
    ]
  },
  {
    "id": "locarno-99",
    "title": "99 로카르노 국제영화제",
    "subtitle": "제52회 로카르노 국제영화제 · 1999.08",
    "shortTitle": "52회 로카르노 국제영화제",
    "date": "1999.08",
    "year": 1999,
    "trophy": "locarno",
    "movies": [
      {
        "id": "skin_of_man_heart_of_beast_1999",
        "title": "Skin of Man, Heart of Beast",
        "meta": "Hélène Angel 감독 · 1999",
        "awards": "황금표범상",
        "poster": "posters/skin_of_man_heart_of_beast_1999.jpg"
      },
      {
        "id": "barak_1999",
        "title": "Barak",
        "meta": "Valerij Ogorodnikov 감독 · 1999",
        "awards": "은표범상",
        "poster": "posters/barak_1999.jpg"
      },
      {
        "id": "life_doesn_t_scare_me_1999",
        "title": "Life Doesn't Scare Me",
        "meta": "노에미 르보브스키 감독 · 1999",
        "awards": "은표범상",
        "poster": "posters/life_doesn_t_scare_me_1999.jpg"
      },
      {
        "id": "madeleine_1999",
        "title": "Madeleine",
        "meta": "Laurent Bouhnik 감독 · 1999",
        "awards": "동표범상 연기상(Vera Briole)",
        "poster": "posters/madeleine_1999.jpg"
      },
      {
        "id": "el_madina_1999",
        "title": "El Madina",
        "meta": "Yousry Nasrallah 감독 · 1999",
        "awards": "심사위원특별상",
        "poster": "posters/el_madina_1999.jpg"
      },
      {
        "id": "the_miracle_of_p_tinto_1998",
        "title": "The Miracle of P. Tinto",
        "meta": "Javier Fesser 감독 · 1998",
        "awards": "심사위원 특별언급",
        "poster": "posters/the_miracle_of_p_tinto_1998.jpg"
      }
    ]
  },
  {
    "id": "locarno-00",
    "title": "00 로카르노 국제영화제",
    "subtitle": "제53회 로카르노 국제영화제 · 2000.08",
    "shortTitle": "53회 로카르노 국제영화제",
    "date": "2000.08",
    "year": 2000,
    "trophy": "locarno",
    "movies": [
      {
        "id": "father_2000",
        "title": "Father",
        "meta": "왕숴 감독 · 2000",
        "awards": "황금표범상",
        "poster": "posters/father_2000.jpg"
      },
      {
        "id": "little_cheung_1999",
        "title": "Little Cheung",
        "meta": "찬궈 감독 · 1999",
        "awards": "은표범상",
        "poster": "posters/little_cheung_1999.jpg"
      },
      {
        "id": "manila_2000",
        "title": "Manila",
        "meta": "Romuald Karmakar 감독 · 2000",
        "awards": "은표범상",
        "poster": "posters/manila_2000.jpg"
      },
      {
        "id": "l_amour_l_argent_l_amour_2000",
        "title": "L'amour, l'argent, l'amour",
        "meta": "필립 그로닝 감독 · 2000",
        "awards": "동표범상 연기상(Sabine Timoteo)",
        "poster": "posters/l_amour_l_argent_l_amour_2000.jpg"
      },
      {
        "id": "gostanza_da_libbiano_2000",
        "title": "Gostanza da Libbiano",
        "meta": "Paolo Benvenuti 감독 · 2000",
        "awards": "심사위원특별상",
        "poster": "posters/gostanza_da_libbiano_2000.jpg"
      },
      {
        "id": "in_vanda_s_room_2000",
        "title": "In Vanda's Room",
        "meta": "페드루 코스타 감독 · 2000",
        "awards": "심사위원 특별언급",
        "poster": "posters/in_vanda_s_room_2000.jpg"
      }
    ]
  },
  {
    "id": "locarno-01",
    "title": "01 로카르노 국제영화제",
    "subtitle": "제54회 로카르노 국제영화제 · 2001.08",
    "shortTitle": "54회 로카르노 국제영화제",
    "date": "2001.08",
    "year": 2001,
    "trophy": "locarno",
    "movies": [
      {
        "id": "off_to_the_revolution_by_a_2cv_2001",
        "title": "Off to the Revolution by a 2CV",
        "meta": "Maurizio Sciarra 감독 · 2001",
        "awards": "황금표범상",
        "poster": "posters/off_to_the_revolution_by_a_2cv_2001.jpg"
      },
      {
        "id": "love_the_hard_way_2001",
        "title": "Love the Hard Way",
        "meta": "Peter Sehr 감독 · 2001",
        "awards": "은표범상",
        "poster": "posters/love_the_hard_way_2001.jpg"
      },
      {
        "id": "as_a_man_2001",
        "title": "As a Man",
        "meta": "Alain Gomis 감독 · 2001",
        "awards": "은표범상",
        "poster": "posters/as_a_man_2001.jpg"
      },
      {
        "id": "nabi_2001",
        "title": "나비",
        "meta": "문승욱 감독 · 2001",
        "awards": "동표범상 연기상(김호정)",
        "poster": "posters/nabi_2001.jpg"
      },
      {
        "id": "delbaran_2001",
        "title": "Delbaran",
        "meta": "Abolfazl Jalili 감독 · 2001",
        "awards": "심사위원특별상",
        "poster": "posters/delbaran_2001.jpg"
      },
      {
        "id": "baby_boy_2001",
        "title": "Baby Boy",
        "meta": "존 싱글턴 감독 · 2001",
        "awards": "심사위원 특별언급",
        "poster": "posters/baby_boy_2001.jpg"
      }
    ]
  },
  {
    "id": "locarno-02",
    "title": "02 로카르노 국제영화제",
    "subtitle": "제55회 로카르노 국제영화제 · 2002.08",
    "shortTitle": "55회 로카르노 국제영화제",
    "date": "2002.08",
    "year": 2002,
    "trophy": "locarno",
    "movies": [
      {
        "id": "the_longing_2002",
        "title": "The Longing",
        "meta": "Iain Dilthey 감독 · 2002",
        "awards": "황금표범상",
        "poster": "posters/the_longing_2002.jpg"
      },
      {
        "id": "suddenly_2002",
        "title": "Suddenly",
        "meta": "Diego Lerman 감독 · 2002",
        "awards": "은표범상",
        "poster": "posters/suddenly_2002.jpg"
      },
      {
        "id": "pleasant_days_2002",
        "title": "Pleasant Days",
        "meta": "문드루초 코르넬 감독 · 2002",
        "awards": "은표범상",
        "poster": "posters/pleasant_days_2002.jpg"
      },
      {
        "id": "i_m_taraneh_15_2002",
        "title": "I'm Taraneh, 15",
        "meta": "Rasul Sadr-Ameli 감독 · 2002",
        "awards": "심사위원특별상 · 여우주연상(Taraneh Alidoosti)",
        "poster": "posters/i_m_taraneh_15_2002.jpg"
      },
      {
        "id": "hard_goodbyes_my_father_2002",
        "title": "Hard Goodbyes: My Father",
        "meta": "Penny Panayotopoulou 감독 · 2002",
        "awards": "남우주연상(Giorgos Karayannis)",
        "poster": "posters/hard_goodbyes_my_father_2002.jpg"
      }
    ]
  },
  {
    "id": "locarno-03",
    "title": "03 로카르노 국제영화제",
    "subtitle": "제56회 로카르노 국제영화제 · 2003.08",
    "shortTitle": "56회 로카르노 국제영화제",
    "date": "2003.08",
    "year": 2003,
    "trophy": "locarno",
    "movies": [
      {
        "id": "khamosh_pani_2003",
        "title": "Khamosh Pani",
        "meta": "사비하 수마르 감독 · 2003",
        "awards": "황금표범상",
        "poster": "posters/khamosh_pani_2003.jpg"
      },
      {
        "id": "thirteen_2003",
        "title": "13살의 반란",
        "meta": "캐서린 하드윅 감독 · 2003",
        "awards": "은표범상",
        "poster": "posters/thirteen_2003.jpg"
      },
      {
        "id": "fuse_2003",
        "title": "퓨즈",
        "meta": "Pjer Žalica 감독 · 2003",
        "awards": "은표범상",
        "poster": "posters/fuse_2003.jpg"
      },
      {
        "id": "maria_2003",
        "title": "Maria",
        "meta": "Călin Peter Netzer 감독 · 2003",
        "awards": "심사위원특별상 · 남우주연상(Serban Ionescu) · 여우주연상(Diana Dumbrava)",
        "poster": "posters/maria_2003.jpg"
      },
      {
        "id": "onna_rihatsushi_no_koi_2003",
        "title": "Onna Rihatsushi no Koi",
        "meta": "Masahiro Kobayashi 감독 · 2003",
        "awards": "심사위원 특별언급",
        "poster": "posters/onna_rihatsushi_no_koi_2003.jpg"
      },
      {
        "id": "danehaye_rize_barf_2003",
        "title": "Danehaye Rize Barf",
        "meta": "Alireza Amini 감독 · 2003",
        "awards": "심사위원 특별언급",
        "poster": "posters/danehaye_rize_barf_2003.jpg"
      }
    ]
  },
  {
    "id": "locarno-04",
    "title": "04 로카르노 국제영화제",
    "subtitle": "제57회 로카르노 국제영화제 · 2004.08",
    "shortTitle": "57회 로카르노 국제영화제",
    "date": "2004.08",
    "year": 2004,
    "trophy": "locarno",
    "movies": [
      {
        "id": "private_2004",
        "title": "프라이빗",
        "meta": "사베리오 코스탄조 감독 · 2004",
        "awards": "황금표범상 · 남우주연상(Mohammad Bakri)",
        "poster": "posters/private_2004.jpg"
      },
      {
        "id": "dastan_natamam_2004",
        "title": "Dastan Natamam",
        "meta": "Hassan Yektapanah 감독 · 2004",
        "awards": "은표범상",
        "poster": "posters/dastan_natamam_2004.jpg"
      },
      {
        "id": "en_garde_2004",
        "title": "En Garde",
        "meta": "Ayşe Polat 감독 · 2004",
        "awards": "은표범상 · 여우주연상(Pinar Erincin, Maria Kwiatkowsky)",
        "poster": "posters/en_garde_2004.jpg"
      },
      {
        "id": "tony_takitani_2004",
        "title": "토니 타키타니",
        "meta": "이치카와 준 감독 · 2004",
        "awards": "심사위원특별상",
        "poster": "posters/tony_takitani_2004.jpg"
      }
    ]
  },
  {
    "id": "locarno-05",
    "title": "05 로카르노 국제영화제",
    "subtitle": "제58회 로카르노 국제영화제 · 2005.08",
    "shortTitle": "58회 로카르노 국제영화제",
    "date": "2005.08",
    "year": 2005,
    "trophy": "locarno",
    "movies": [
      {
        "id": "nine_lives_2005",
        "title": "나인 라이브즈",
        "meta": "로드리고 가르시아 감독 · 2005",
        "awards": "황금표범상 · 여우주연상(Robin Wright, Glenn Close 외)",
        "poster": "posters/nine_lives_2005.jpg"
      },
      {
        "id": "fratricide_2005",
        "title": "Fratricide",
        "meta": "Yılmaz Arslan 감독 · 2005",
        "awards": "은표범상",
        "poster": "posters/fratricide_2005.jpg"
      },
      {
        "id": "3_degrees_colder_2005",
        "title": "3 Degrees Colder",
        "meta": "플로리안 호프마이스터 감독 · 2005",
        "awards": "은표범상",
        "poster": "posters/3_degrees_colder_2005.jpg"
      },
      {
        "id": "the_novena_2005",
        "title": "The Novena",
        "meta": "Bernard Émond 감독 · 2005",
        "awards": "남우주연상(Patrick Drolet)",
        "poster": "posters/the_novena_2005.jpg"
      },
      {
        "id": "a_perfect_couple_2005",
        "title": "퍼펙트 커플",
        "meta": "스와 노부히로 감독 · 2005",
        "awards": "심사위원특별상",
        "poster": "posters/a_perfect_couple_2005.jpg"
      },
      {
        "id": "the_piano_tuner_of_earthquakes_2005",
        "title": "The Piano Tuner of Earthquakes",
        "meta": "Quay Brothers 감독 · 2005",
        "awards": "심사위원 특별언급",
        "poster": "posters/the_piano_tuner_of_earthquakes_2005.jpg"
      }
    ]
  },
  {
    "id": "locarno-06",
    "title": "06 로카르노 국제영화제",
    "subtitle": "제59회 로카르노 국제영화제 · 2006.08",
    "shortTitle": "59회 로카르노 국제영화제",
    "date": "2006.08",
    "year": 2006,
    "trophy": "locarno",
    "movies": [
      {
        "id": "das_fraulein_2006",
        "title": "Das Fräulein",
        "meta": "Andrea Štaka 감독 · 2006",
        "awards": "황금표범상",
        "poster": "posters/das_fraulein_2006.jpg"
      },
      {
        "id": "half_nelson_2006",
        "title": "하프 넬슨",
        "meta": "라이언 플렉 감독 · 2006",
        "awards": "심사위원특별상",
        "poster": "posters/half_nelson_2006.jpg"
      },
      {
        "id": "stephanie_daley_2006",
        "title": "Stephanie Daley",
        "meta": "Hilary Brougher 감독 · 2006",
        "awards": "여우주연상(Amber Tamblyn)",
        "poster": "posters/stephanie_daley_2006.jpg"
      },
      {
        "id": "the_man_from_the_embassy_2006",
        "title": "The Man from the Embassy",
        "meta": "디토 친차체 감독 · 2006",
        "awards": "남우주연상(Burghart Klaußner)",
        "poster": "posters/the_man_from_the_embassy_2006.jpg"
      },
      {
        "id": "le_dernier_des_fous_2006",
        "title": "Le Dernier des fous",
        "meta": "Laurent Achard 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/le_dernier_des_fous_2006.jpg"
      },
      {
        "id": "defteri_fisi_2006",
        "title": "Defteri Fisi",
        "meta": "Vardis Marinakis 감독 · 2006",
        "awards": "심사위원 특별언급",
        "poster": ""
      }
    ]
  },
  {
    "id": "locarno-07",
    "title": "07 로카르노 국제영화제",
    "subtitle": "제60회 로카르노 국제영화제 · 2007.08",
    "shortTitle": "60회 로카르노 국제영화제",
    "date": "2007.08",
    "year": 2007,
    "trophy": "locarno",
    "movies": [
      {
        "id": "the_rebirth_2007",
        "title": "The Rebirth",
        "meta": "코바야시 마사히로 감독 · 2007",
        "awards": "황금표범상",
        "poster": "posters/the_rebirth_2007.jpg"
      },
      {
        "id": "memories_2007",
        "title": "Memories",
        "meta": "Eugène Green, Pedro Costa 감독 · 2007",
        "awards": "심사위원특별상",
        "poster": ""
      },
      {
        "id": "the_best_of_me_2007",
        "title": "The Best of Me",
        "meta": "Roser Aguilar 감독 · 2007",
        "awards": "여우주연상(Marian Álvarez)",
        "poster": "posters/the_best_of_me_2007.jpg"
      },
      {
        "id": "beneath_the_rooftops_of_paris_2007",
        "title": "Beneath the Rooftops of Paris",
        "meta": "이네 살림 감독 · 2007",
        "awards": "남우주연상(Michel Piccoli)",
        "poster": "posters/beneath_the_rooftops_of_paris_2007.jpg"
      },
      {
        "id": "captain_ahab_2007",
        "title": "Captain Ahab",
        "meta": "Philippe Ramos 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/captain_ahab_2007.jpg"
      },
      {
        "id": "boys_of_tomorrow_2006",
        "title": "우리에게 내일은 없다",
        "meta": "Noh Dong-seok 감독 · 2006",
        "awards": "심사위원 특별언급",
        "poster": "posters/boys_of_tomorrow_2006.jpg"
      }
    ]
  },
  {
    "id": "locarno-08",
    "title": "08 로카르노 국제영화제",
    "subtitle": "제61회 로카르노 국제영화제 · 2008.08",
    "shortTitle": "61회 로카르노 국제영화제",
    "date": "2008.08",
    "year": 2008,
    "trophy": "locarno",
    "movies": [
      {
        "id": "parque_via_2008",
        "title": "Parque via",
        "meta": "Enrique Rivero 감독 · 2008",
        "awards": "황금표범상",
        "poster": "posters/parque_via_2008.jpg"
      },
      {
        "id": "black_sea_2008",
        "title": "Black Sea",
        "meta": "Federico Bondi 감독 · 2008",
        "awards": "여우주연상(Ilaria Occhini)",
        "poster": "posters/black_sea_2008.jpg"
      },
      {
        "id": "the_market_2008",
        "title": "The Market",
        "meta": "Ben Hopkins 감독 · 2008",
        "awards": "남우주연상(Tayanc Ayaydin)",
        "poster": "posters/the_market_2008.jpg"
      },
      {
        "id": "all_that_she_wants_2008",
        "title": "All That She Wants",
        "meta": "Denis Côté 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/all_that_she_wants_2008.jpg"
      },
      {
        "id": "33_scenes_from_life_2008",
        "title": "33 Scenes from Life",
        "meta": "마우고자타 슈모프스카 감독 · 2008",
        "awards": "심사위원특별상",
        "poster": "posters/33_scenes_from_life_2008.jpg"
      },
      {
        "id": "natsul_2008",
        "title": "낮술",
        "meta": "노영석 감독 · 2008",
        "awards": "심사위원 특별언급",
        "poster": "posters/natsul_2008.jpg"
      }
    ]
  },
  {
    "id": "locarno-09",
    "title": "09 로카르노 국제영화제",
    "subtitle": "제62회 로카르노 국제영화제 · 2009.08",
    "shortTitle": "62회 로카르노 국제영화제",
    "date": "2009.08",
    "year": 2009,
    "trophy": "locarno",
    "movies": [
      {
        "id": "she_a_chinese_2009",
        "title": "She, a Chinese",
        "meta": "궈샤오루 감독 · 2009",
        "awards": "황금표범상",
        "poster": "posters/she_a_chinese_2009.jpg"
      },
      {
        "id": "nothing_personal_2009",
        "title": "낫씽 퍼스널",
        "meta": "우르슐라 안토니아크 감독 · 2009",
        "awards": "여우주연상(Lotte Verbeek)",
        "poster": "posters/nothing_personal_2009.jpg"
      },
      {
        "id": "plato_s_academy_2009",
        "title": "Plato's Academy",
        "meta": "Filippos Tsitos 감독 · 2009",
        "awards": "남우주연상(Antonis Kafetzopoulos)",
        "poster": "posters/plato_s_academy_2009.jpg"
      },
      {
        "id": "buben_baraban_2009",
        "title": "Buben, baraban",
        "meta": "Alexei Mizgiryov 감독 · 2009",
        "awards": "심사위원특별상 · 감독상",
        "poster": "posters/buben_baraban_2009.jpg"
      }
    ]
  },
  {
    "id": "locarno-10",
    "title": "10 로카르노 국제영화제",
    "subtitle": "제63회 로카르노 국제영화제 · 2010.08",
    "shortTitle": "63회 로카르노 국제영화제",
    "date": "2010.08",
    "year": 2010,
    "trophy": "locarno",
    "movies": [
      {
        "id": "winter_vacation_2010",
        "title": "Winter Vacation",
        "meta": "Hongqi Li 감독 · 2010",
        "awards": "황금표범상",
        "poster": "posters/winter_vacation_2010.jpg"
      },
      {
        "id": "white_white_world_2010",
        "title": "White White World",
        "meta": "올레그 노브코비치 감독 · 2010",
        "awards": "여우주연상(Jasna Đuričić)",
        "poster": "posters/white_white_world_2010.jpg"
      },
      {
        "id": "curling_2010",
        "title": "Curling",
        "meta": "Denis Côté 감독 · 2010",
        "awards": "남우주연상(Emmanuel Bilodeau) · 감독상",
        "poster": "posters/curling_2010.jpg"
      },
      {
        "id": "morgen_2010",
        "title": "Morgen",
        "meta": "Marian Crișan 감독 · 2010",
        "awards": "심사위원특별상",
        "poster": "posters/morgen_2010.jpg"
      }
    ]
  },
  {
    "id": "locarno-11",
    "title": "11 로카르노 국제영화제",
    "subtitle": "제64회 로카르노 국제영화제 · 2011.08",
    "shortTitle": "64회 로카르노 국제영화제",
    "date": "2011.08",
    "year": 2011,
    "trophy": "locarno",
    "movies": [
      {
        "id": "back_to_stay_2011",
        "title": "Back to Stay",
        "meta": "Milagros Mumenthaler 감독 · 2011",
        "awards": "황금표범상 · 여우주연상(María Canale)",
        "poster": "posters/back_to_stay_2011.jpg"
      },
      {
        "id": "tokyo_park_2011",
        "title": "도쿄 공원",
        "meta": "아오야마 신지 감독 · 2011",
        "awards": "황금표범 특별상",
        "poster": "posters/tokyo_park_2011.jpg"
      },
      {
        "id": "policeman_2011",
        "title": "Policeman",
        "meta": "나다브 라피드 감독 · 2011",
        "awards": "심사위원특별상",
        "poster": "posters/policeman_2011.jpg"
      },
      {
        "id": "best_intentions_2011",
        "title": "Best Intentions",
        "meta": "아드리안 시타루 감독 · 2011",
        "awards": "감독상 · 남우주연상(Bogdan Dumitrache)",
        "poster": "posters/best_intentions_2011.jpg"
      },
      {
        "id": "goodbye_first_love_2011",
        "title": "Goodbye First Love",
        "meta": "미아 한센뢰베 감독 · 2011",
        "awards": "심사위원 특별언급",
        "poster": "posters/goodbye_first_love_2011.jpg"
      }
    ]
  },
  {
    "id": "locarno-12",
    "title": "12 로카르노 국제영화제",
    "subtitle": "제65회 로카르노 국제영화제 · 2012.08",
    "shortTitle": "65회 로카르노 국제영화제",
    "date": "2012.08",
    "year": 2012,
    "trophy": "locarno",
    "movies": [
      {
        "id": "the_girl_from_nowhere_2012",
        "title": "The Girl from Nowhere",
        "meta": "장클로드 브리소 감독 · 2012",
        "awards": "황금표범상",
        "poster": "posters/the_girl_from_nowhere_2012.jpg"
      },
      {
        "id": "somebody_up_there_likes_me_2012",
        "title": "Somebody Up There Likes Me",
        "meta": "Bob Byington 감독 · 2012",
        "awards": "심사위원특별상",
        "poster": "posters/somebody_up_there_likes_me_2012.jpg"
      },
      {
        "id": "when_night_falls_2012",
        "title": "When Night Falls",
        "meta": "Ying Liang 감독 · 2012",
        "awards": "감독상 · 여우주연상(An Nai)",
        "poster": "posters/when_night_falls_2012.jpg"
      },
      {
        "id": "the_shine_of_day_2012",
        "title": "The Shine of Day",
        "meta": "Rainer Frimmel, Tizza Covi 감독 · 2012",
        "awards": "남우주연상(Walter Saabel)",
        "poster": "posters/the_shine_of_day_2012.jpg"
      },
      {
        "id": "the_last_time_i_saw_macao_2012",
        "title": "The Last Time I Saw Macao",
        "meta": "주앙 페드루 호드리게스, João Rui Guerra da Mata 감독 · 2012",
        "awards": "심사위원 특별언급",
        "poster": "posters/the_last_time_i_saw_macao_2012.jpg"
      }
    ]
  },
  {
    "id": "locarno-13",
    "title": "13 로카르노 국제영화제",
    "subtitle": "제66회 로카르노 국제영화제 · 2013.08",
    "shortTitle": "66회 로카르노 국제영화제",
    "date": "2013.08",
    "year": 2013,
    "trophy": "locarno",
    "movies": [
      {
        "id": "story_of_my_death_2013",
        "title": "Story of My Death",
        "meta": "알베르트 세라 감독 · 2013",
        "awards": "황금표범상",
        "poster": "posters/story_of_my_death_2013.jpg"
      },
      {
        "id": "what_now_remind_me_2013",
        "title": "What Now? Remind Me",
        "meta": "조아킹 핀투 감독 · 2013",
        "awards": "심사위원특별상",
        "poster": "posters/what_now_remind_me_2013.jpg"
      },
      {
        "id": "our_sunhi_2013",
        "title": "우리 선희",
        "meta": "홍상수 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/our_sunhi_2013.jpg"
      },
      {
        "id": "short_term_12_2013",
        "title": "숏텀 12",
        "meta": "데스틴 대니얼 크레턴 감독 · 2013",
        "awards": "여우주연상(Brie Larson)",
        "poster": "posters/short_term_12_2013.jpg"
      },
      {
        "id": "el_mudo_2013",
        "title": "El Mudo",
        "meta": "Daniel Vega Vidal, Diego Vega Vidal 감독 · 2013",
        "awards": "남우주연상(Fernando Bacilio)",
        "poster": "posters/el_mudo_2013.jpg"
      },
      {
        "id": "tableau_noir_2013",
        "title": "Tableau Noir",
        "meta": "Yves Yersin 감독 · 2013",
        "awards": "심사위원 특별언급",
        "poster": "posters/tableau_noir_2013.jpg"
      }
    ]
  },
  {
    "id": "locarno-14",
    "title": "14 로카르노 국제영화제",
    "subtitle": "제67회 로카르노 국제영화제 · 2014.08",
    "shortTitle": "67회 로카르노 국제영화제",
    "date": "2014.08",
    "year": 2014,
    "trophy": "locarno",
    "movies": [
      {
        "id": "from_what_is_before_2014",
        "title": "From What Is Before",
        "meta": "라브 디아스 감독 · 2014",
        "awards": "황금표범상",
        "poster": "posters/from_what_is_before_2014.jpg"
      },
      {
        "id": "listen_up_philip_2014",
        "title": "Listen Up Philip",
        "meta": "알렉스 로스 페리 감독 · 2014",
        "awards": "심사위원특별상",
        "poster": "posters/listen_up_philip_2014.jpg"
      },
      {
        "id": "horse_money_2014",
        "title": "Horse Money",
        "meta": "페드루 코스타 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/horse_money_2014.jpg"
      },
      {
        "id": "fidelio_2014",
        "title": "Fidelio",
        "meta": "Lucie Borleteau 감독 · 2014",
        "awards": "여우주연상(Ariane Labed)",
        "poster": "posters/fidelio_2014.jpg"
      },
      {
        "id": "the_fool_2014",
        "title": "얼간이들",
        "meta": "유리 비코프 감독 · 2014",
        "awards": "남우주연상(Artem Bystrov)",
        "poster": "posters/the_fool_2014.jpg"
      },
      {
        "id": "august_winds_2014",
        "title": "August Winds",
        "meta": "가브리엘 마스카루 감독 · 2014",
        "awards": "심사위원 특별언급",
        "poster": "posters/august_winds_2014.jpg"
      }
    ]
  },
  {
    "id": "locarno-15",
    "title": "15 로카르노 국제영화제",
    "subtitle": "제68회 로카르노 국제영화제 · 2015.08",
    "shortTitle": "68회 로카르노 국제영화제",
    "date": "2015.08",
    "year": 2015,
    "trophy": "locarno",
    "movies": [
      {
        "id": "right_now_wrong_then_2015",
        "title": "지금은맞고그때는틀리다",
        "meta": "홍상수 감독 · 2015",
        "awards": "황금표범상 · 남우주연상(정재영)",
        "poster": "posters/right_now_wrong_then_2015.jpg"
      },
      {
        "id": "tikkun_2015",
        "title": "Tikkun",
        "meta": "Avishai Sivan 감독 · 2015",
        "awards": "심사위원특별상",
        "poster": "posters/tikkun_2015.jpg"
      },
      {
        "id": "cosmos_2015",
        "title": "Cosmos",
        "meta": "안제이 주와프스키 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/cosmos_2015.jpg"
      },
      {
        "id": "happy_hour_2015",
        "title": "해피 아워",
        "meta": "하마구치 류스케 감독 · 2015",
        "awards": "여우주연상(다나카 사치에 외)",
        "poster": "posters/happy_hour_2015.jpg"
      }
    ]
  },
  {
    "id": "locarno-16",
    "title": "16 로카르노 국제영화제",
    "subtitle": "제69회 로카르노 국제영화제 · 2016.08",
    "shortTitle": "69회 로카르노 국제영화제",
    "date": "2016.08",
    "year": 2016,
    "trophy": "locarno",
    "movies": [
      {
        "id": "godless_2016",
        "title": "Godless",
        "meta": "Ralitza Petrova 감독 · 2016",
        "awards": "황금표범상 · 여우주연상(Irena Ivanova)",
        "poster": "posters/godless_2016.jpg"
      },
      {
        "id": "scarred_hearts_2016",
        "title": "Scarred Hearts",
        "meta": "라두 주데 감독 · 2016",
        "awards": "심사위원특별상",
        "poster": "posters/scarred_hearts_2016.jpg"
      },
      {
        "id": "o_ornitologo_2016",
        "title": "O Ornitólogo",
        "meta": "주앙 페드루 호드리게스 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/o_ornitologo_2016.jpg"
      },
      {
        "id": "the_last_family_2016",
        "title": "The Last Family",
        "meta": "Jan P. Matuszyński 감독 · 2016",
        "awards": "남우주연상(Andrzej Seweryn)",
        "poster": "posters/the_last_family_2016.jpg"
      },
      {
        "id": "mister_universo_2016",
        "title": "Mister Universo",
        "meta": "Tizza Covi, Rainer Frimmel 감독 · 2016",
        "awards": "심사위원 특별언급",
        "poster": "posters/mister_universo_2016.jpg"
      }
    ]
  },
  {
    "id": "locarno-17",
    "title": "17 로카르노 국제영화제",
    "subtitle": "제70회 로카르노 국제영화제 · 2017.08",
    "shortTitle": "70회 로카르노 국제영화제",
    "date": "2017.08",
    "year": 2017,
    "trophy": "locarno",
    "movies": [
      {
        "id": "mrs_fang_2017",
        "title": "Mrs. Fang",
        "meta": "왕빙 감독 · 2017",
        "awards": "황금표범상",
        "poster": "posters/mrs_fang_2017.jpg"
      },
      {
        "id": "good_manners_2017",
        "title": "Good Manners",
        "meta": "줄리아나 호헤스, 마르코 두트라 감독 · 2017",
        "awards": "심사위원특별상",
        "poster": "posters/good_manners_2017.jpg"
      },
      {
        "id": "9_fingers_2017",
        "title": "9 Fingers",
        "meta": "F. J. Ossang 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/9_fingers_2017.jpg"
      },
      {
        "id": "madame_hyde_2017",
        "title": "Madame Hyde",
        "meta": "세르쥬 보종 감독 · 2017",
        "awards": "여우주연상(Isabelle Huppert)",
        "poster": "posters/madame_hyde_2017.jpg"
      },
      {
        "id": "winter_brothers_2017",
        "title": "Winter Brothers",
        "meta": "흘리누르 팔메이슨 감독 · 2017",
        "awards": "남우주연상(Elliott Crosset Hove)",
        "poster": "posters/winter_brothers_2017.jpg"
      }
    ]
  },
  {
    "id": "locarno-18",
    "title": "18 로카르노 국제영화제",
    "subtitle": "제71회 로카르노 국제영화제 · 2018.08",
    "shortTitle": "71회 로카르노 국제영화제",
    "date": "2018.08",
    "year": 2018,
    "trophy": "locarno",
    "movies": [
      {
        "id": "a_land_imagined_2018",
        "title": "환토: 상상의 땅",
        "meta": "크리스 여 감독 · 2018",
        "awards": "황금표범상",
        "poster": "posters/a_land_imagined_2018.jpg"
      },
      {
        "id": "m_2018",
        "title": "M",
        "meta": "Yolande Zauberman 감독 · 2018",
        "awards": "심사위원특별상",
        "poster": "posters/m_2018.jpg"
      },
      {
        "id": "too_late_to_die_young_2018",
        "title": "Too Late to Die Young",
        "meta": "Dominga Sotomayor Castillo 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/too_late_to_die_young_2018.jpg"
      },
      {
        "id": "alice_t_2018",
        "title": "Alice T.",
        "meta": "Radu Muntean 감독 · 2018",
        "awards": "여우주연상(Andra Guți)",
        "poster": "posters/alice_t_2018.jpg"
      },
      {
        "id": "hotel_by_the_river_2018",
        "title": "강변호텔",
        "meta": "홍상수 감독 · 2018",
        "awards": "남우주연상(기주봉)",
        "poster": "posters/hotel_by_the_river_2018.jpg"
      },
      {
        "id": "ray_and_liz_2018",
        "title": "Ray & Liz",
        "meta": "Richard Billingham 감독 · 2018",
        "awards": "심사위원 특별언급",
        "poster": "posters/ray_and_liz_2018.jpg"
      }
    ]
  },
  {
    "id": "locarno-19",
    "title": "19 로카르노 국제영화제",
    "subtitle": "제72회 로카르노 국제영화제 · 2019.08",
    "shortTitle": "72회 로카르노 국제영화제",
    "date": "2019.08",
    "year": 2019,
    "trophy": "locarno",
    "movies": [
      {
        "id": "vitalina_varela_2019",
        "title": "Vitalina Varela",
        "meta": "페드루 코스타 감독 · 2019",
        "awards": "황금표범상 · 여우주연상(Vitalina Varela)",
        "poster": "posters/vitalina_varela_2019.jpg"
      },
      {
        "id": "height_of_the_wave_2019",
        "title": "파고",
        "meta": "박정범 감독 · 2019",
        "awards": "심사위원특별상",
        "poster": "posters/height_of_the_wave_2019.jpg"
      },
      {
        "id": "isadora_s_children_2019",
        "title": "Isadora's Children",
        "meta": "Damien Manivel 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/isadora_s_children_2019.jpg"
      },
      {
        "id": "the_fever_2019",
        "title": "The Fever",
        "meta": "Maya Da-Rin 감독 · 2019",
        "awards": "남우주연상(Regis Myrupu)",
        "poster": "posters/the_fever_2019.jpg"
      },
      {
        "id": "the_science_of_fictions_2019",
        "title": "The Science of Fictions",
        "meta": "요셉 앙기 눈 감독 · 2019",
        "awards": "심사위원 특별언급",
        "poster": "posters/the_science_of_fictions_2019.jpg"
      }
    ]
  },
  {
    "id": "locarno-21",
    "title": "21 로카르노 국제영화제",
    "subtitle": "제74회 로카르노 국제영화제 · 2021.08",
    "shortTitle": "74회 로카르노 국제영화제",
    "date": "2021.08",
    "year": 2021,
    "trophy": "locarno",
    "movies": [
      {
        "id": "vengeance_is_mine_all_others_pay_cash_2021",
        "title": "Vengeance Is Mine, All Others Pay Cash",
        "meta": "Edwin 감독 · 2021",
        "awards": "황금표범상",
        "poster": "posters/vengeance_is_mine_all_others_pay_cash_2021.jpg"
      },
      {
        "id": "a_new_old_play_2022",
        "title": "A New Old Play",
        "meta": "Qiu Jiongjiong 감독 · 2022",
        "awards": "심사위원특별상",
        "poster": "posters/a_new_old_play_2022.jpg"
      },
      {
        "id": "zeros_and_ones_2021",
        "title": "제로스 앤 원스",
        "meta": "에이블 페라라 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/zeros_and_ones_2021.jpg"
      },
      {
        "id": "the_odd_job_men_2021",
        "title": "The Odd-Job Men",
        "meta": "네우스 발류스 감독 · 2021",
        "awards": "남우주연상(Mohamed Mellali, Valero Escolar)",
        "poster": "posters/the_odd_job_men_2021.jpg"
      },
      {
        "id": "gerda_2021",
        "title": "Gerda",
        "meta": "Natalya Kudryashova 감독 · 2021",
        "awards": "여우주연상(Anastasiya Krasovskaya)",
        "poster": "posters/gerda_2021.jpg"
      },
      {
        "id": "the_sacred_spirit_2021",
        "title": "The Sacred Spirit",
        "meta": "Chema García Ibarra 감독 · 2021",
        "awards": "심사위원 특별언급",
        "poster": "posters/the_sacred_spirit_2021.jpg"
      }
    ]
  },
  {
    "id": "locarno-22",
    "title": "22 로카르노 국제영화제",
    "subtitle": "제75회 로카르노 국제영화제 · 2022.08",
    "shortTitle": "75회 로카르노 국제영화제",
    "date": "2022.08",
    "year": 2022,
    "trophy": "locarno",
    "movies": [
      {
        "id": "rule_34_2022",
        "title": "Rule 34",
        "meta": "Júlia Murat 감독 · 2022",
        "awards": "황금표범상",
        "poster": "posters/rule_34_2022.jpg"
      },
      {
        "id": "the_adventures_of_gigi_the_law_2022",
        "title": "The Adventures of Gigi the Law",
        "meta": "Alessandro Comodin 감독 · 2022",
        "awards": "심사위원특별상",
        "poster": "posters/the_adventures_of_gigi_the_law_2022.jpg"
      },
      {
        "id": "i_have_electric_dreams_2022",
        "title": "I Have Electric Dreams",
        "meta": "Valentina Maurel 감독 · 2022",
        "awards": "감독상 · 남우주연상(Reinaldo Amien Gutiérrez) · 여우주연상(Daniela Marín Navarro)",
        "poster": "posters/i_have_electric_dreams_2022.jpg"
      }
    ]
  },
  {
    "id": "locarno-23",
    "title": "23 로카르노 국제영화제",
    "subtitle": "제76회 로카르노 국제영화제 · 2023.08",
    "shortTitle": "76회 로카르노 국제영화제",
    "date": "2023.08",
    "year": 2023,
    "trophy": "locarno",
    "movies": [
      {
        "id": "critical_zone_2023",
        "title": "Critical Zone",
        "meta": "Ali Ahmadzadeh 감독 · 2023",
        "awards": "황금표범상",
        "poster": "posters/critical_zone_2023.jpg"
      },
      {
        "id": "do_not_expect_too_much_from_the_end_of_the_world_2023",
        "title": "Do Not Expect Too Much from the End of the World",
        "meta": "라두 주데 감독 · 2023",
        "awards": "심사위원특별상",
        "poster": "posters/do_not_expect_too_much_from_the_end_of_the_world_2023.jpg"
      },
      {
        "id": "stepne_2023",
        "title": "Stepne",
        "meta": "Maryna Vroda 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/stepne_2023.jpg"
      },
      {
        "id": "animal_2023",
        "title": "Animal",
        "meta": "Sofia Exarchou 감독 · 2023",
        "awards": "연기상(Dimitra Vlagopoulou)",
        "poster": "posters/animal_2023.jpg"
      },
      {
        "id": "sweet_dreams_2023",
        "title": "Sweet Dreams",
        "meta": "Ena Sendijarević 감독 · 2023",
        "awards": "연기상(Renée Soutendijk)",
        "poster": "posters/sweet_dreams_2023.jpg"
      },
      {
        "id": "obscure_night_goodbye_here_anywhere_2023",
        "title": "Obscure Night – Goodbye Here, Anywhere",
        "meta": "Sylvain George 감독 · 2023",
        "awards": "심사위원 특별언급",
        "poster": "posters/obscure_night_goodbye_here_anywhere_2023.jpg"
      }
    ]
  },
  {
    "id": "locarno-24",
    "title": "24 로카르노 국제영화제",
    "subtitle": "제77회 로카르노 국제영화제 · 2024.08",
    "shortTitle": "77회 로카르노 국제영화제",
    "date": "2024.08",
    "year": 2024,
    "trophy": "locarno",
    "movies": [
      {
        "id": "toxic_2024",
        "title": "Toxic",
        "meta": "Saulė Bliuvaitė 감독 · 2024",
        "awards": "황금표범상",
        "poster": "posters/toxic_2024.jpg"
      },
      {
        "id": "moon_2024",
        "title": "Moon",
        "meta": "Kurdwin Ayub 감독 · 2024",
        "awards": "심사위원특별상",
        "poster": "posters/moon_2024.jpg"
      },
      {
        "id": "drowning_dry_2024",
        "title": "Drowning Dry",
        "meta": "Laurynas Bareiša 감독 · 2024",
        "awards": "감독상 · 연기상(Gelminė Glemžaitė 외)",
        "poster": "posters/drowning_dry_2024.jpg"
      },
      {
        "id": "by_the_stream_2024",
        "title": "수유천",
        "meta": "홍상수 감독 · 2024",
        "awards": "연기상(김민희)",
        "poster": "posters/by_the_stream_2024.jpg"
      },
      {
        "id": "youth_hard_times_2024",
        "title": "Youth (Hard Times)",
        "meta": "왕빙 감독 · 2024",
        "awards": "심사위원 특별언급",
        "poster": "posters/youth_hard_times_2024.jpg"
      },
      {
        "id": "salve_maria_2024",
        "title": "Salve Maria",
        "meta": "Mar Coll 감독 · 2024",
        "awards": "심사위원 특별언급",
        "poster": "posters/salve_maria_2024.jpg"
      }
    ]
  },
  {
    "id": "locarno-25",
    "title": "25 로카르노 국제영화제",
    "subtitle": "제78회 로카르노 국제영화제 · 2025.08",
    "shortTitle": "78회 로카르노 국제영화제",
    "date": "2025.08",
    "year": 2025,
    "trophy": "locarno",
    "movies": [
      {
        "id": "two_seasons_two_strangers_2025",
        "title": "여행과 나날",
        "meta": "미야케 쇼 감독 · 2025",
        "awards": "황금표범상",
        "poster": "posters/two_seasons_two_strangers_2025.jpg"
      },
      {
        "id": "white_snail_2025",
        "title": "White Snail",
        "meta": "Elsa Kremser, Levin Peter 감독 · 2025",
        "awards": "심사위원특별상 · 연기상(Marya Imbro, Mikhail Senkov)",
        "poster": "posters/white_snail_2025.jpg"
      },
      {
        "id": "tales_of_the_wounded_land_2025",
        "title": "Tales of the Wounded Land",
        "meta": "Abbas Fahdel 감독 · 2025",
        "awards": "감독상",
        "poster": "posters/tales_of_the_wounded_land_2025.jpg"
      },
      {
        "id": "god_will_not_help_2025",
        "title": "God Will Not Help",
        "meta": "Hana Jušić 감독 · 2025",
        "awards": "연기상(Manuela Martelli, Ana Marija Veselčić)",
        "poster": "posters/god_will_not_help_2025.jpg"
      },
      {
        "id": "dry_leaf_2025",
        "title": "Dry Leaf",
        "meta": "Aleksandre Koberidze 감독 · 2025",
        "awards": "심사위원 특별언급",
        "poster": "posters/dry_leaf_2025.jpg"
      }
    ]
  },
  {
    "id": "locarno-26",
    "title": "26 로카르노 국제영화제",
    "subtitle": "제79회 로카르노 국제영화제 · 2026.08",
    "shortTitle": "79회 로카르노 국제영화제",
    "date": "2026.08",
    "year": 2026,
    "trophy": "locarno",
    "movies": [
      {
        "id": "you_don_t_belong_here_2026",
        "title": "You Don't Belong Here",
        "meta": "Florin Șerban 감독 · 2026",
        "awards": "황금표범상",
        "poster": "posters/you_don_t_belong_here_2026.jpg"
      },
      {
        "id": "the_riverbank_2026",
        "title": "The Riverbank",
        "meta": "Matheus Farias, Enock Carvalho 감독 · 2026",
        "awards": "심사위원특별상",
        "poster": "posters/the_riverbank_2026.jpg"
      },
      {
        "id": "nowhere_to_lay_my_eyes_2026",
        "title": "눈 둘 데가 없네",
        "meta": "홍상수 감독 · 2026",
        "awards": "감독상 · 연기상(김민희)",
        "poster": "posters/nowhere_to_lay_my_eyes_2026.jpg"
      },
      {
        "id": "kettice_2026",
        "title": "Ketticè",
        "meta": "Giovanni Tortorici 감독 · 2026",
        "awards": "연기상(Monica Bellucci)",
        "poster": "posters/kettice_2026.jpg"
      },
      {
        "id": "nobody_s_violence_2026",
        "title": "Nobody's Violence",
        "meta": "Denis Côté 감독 · 2026",
        "awards": "심사위원 특별언급",
        "poster": "posters/nobody_s_violence_2026.jpg"
      }
    ]
  },

  // ---- 2026-12-23 추가: 1차 핵심 비평가상 6종(영평상·NYFCC·LAFCA·런던비평가·NSFC·NBR) ----
  {
    "id": "kafcc-90",
    "title": "90 한국영화평론가협회상",
    "subtitle": "제10회 한국영화평론가협회상 · 1990.11",
    "shortTitle": "10회 한국영화평론가협회상",
    "date": "1990.11",
    "year": 1990,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "q16262046_1990",
        "title": "청송으로 가는 길",
        "meta": "이두용 감독 · 1990",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/q16262046_1990.jpg"
      },
      {
        "id": "the_lovers_of_woomook_baemi_1990",
        "title": "우묵배미의 사랑",
        "meta": "장선우 감독 · 1990",
        "awards": "남우주연상(박중훈)",
        "poster": "posters/the_lovers_of_woomook_baemi_1990.jpg"
      },
      {
        "id": "all_that_falls_has_wings_1990",
        "title": "추락하는 것에는 날개가 있다",
        "meta": "장길수 감독 · 1990",
        "awards": "여우주연상(강수연)",
        "poster": "posters/all_that_falls_has_wings_1990.jpg"
      },
      {
        "id": "q27952114_1990",
        "title": "수탉",
        "meta": "신승수 감독 · 1990",
        "awards": "각본상",
        "poster": "posters/q27952114_1990.jpg"
      }
    ]
  },
  {
    "id": "kafcc-91",
    "title": "91 한국영화평론가협회상",
    "subtitle": "제11회 한국영화평론가협회상 · 1991.11",
    "shortTitle": "11회 한국영화평론가협회상",
    "date": "1991.11",
    "year": 1991,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "black_republic_1990",
        "title": "그들도 우리처럼",
        "meta": "박광수 감독 · 1990",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/black_republic_1990.jpg"
      },
      {
        "id": "q16164539_1990",
        "title": "단지 그대가 여자라는 이유만으로",
        "meta": "김유진 감독 · 1990",
        "awards": "남우주연상(이영하)",
        "poster": "posters/q16164539_1990.jpg"
      },
      {
        "id": "silver_stallion_1991",
        "title": "은마는 오지 않는다",
        "meta": "장길수 감독 · 1991",
        "awards": "여우주연상(이혜숙)",
        "poster": "posters/silver_stallion_1991.jpg"
      },
      {
        "id": "my_love_my_bride_1990",
        "title": "나의 사랑 나의 신부",
        "meta": "이명세 감독 · 1990",
        "awards": "각본상",
        "poster": "posters/my_love_my_bride_1990.jpg"
      }
    ]
  },
  {
    "id": "kafcc-92",
    "title": "92 한국영화평론가협회상",
    "subtitle": "제12회 한국영화평론가협회상 · 1992.11",
    "shortTitle": "12회 한국영화평론가협회상",
    "date": "1992.11",
    "year": 1992,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "q12583623_1991",
        "title": "경마장 가는 길",
        "meta": "장선우 감독 · 1991",
        "awards": "최우수작품상 · 감독상 · 남우주연상(문성근)",
        "poster": "posters/q12583623_1991.jpg"
      },
      {
        "id": "q21709641_1992",
        "title": "눈꽃",
        "meta": "박철수 감독 · 1992",
        "awards": "여우주연상(윤정희)",
        "poster": "posters/q21709641_1992.jpg"
      },
      {
        "id": "berlin_report_1991",
        "title": "베를린 리포트",
        "meta": "박광수 감독 · 1991",
        "awards": "각본상",
        "poster": "posters/berlin_report_1991.jpg"
      }
    ]
  },
  {
    "id": "kafcc-93",
    "title": "93 한국영화평론가협회상",
    "subtitle": "제13회 한국영화평론가협회상 · 1993.11",
    "shortTitle": "13회 한국영화평론가협회상",
    "date": "1993.11",
    "year": 1993,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "seopyeonje_1993",
        "title": "서편제",
        "meta": "임권택 감독 · 1993",
        "awards": "최우수작품상 · 감독상 · 남우주연상(김명곤)",
        "poster": "posters/seopyeonje_1993.jpg"
      },
      {
        "id": "marriage_story_1992",
        "title": "결혼 이야기 (Marriage Story)",
        "meta": "김의석 감독 · 1992",
        "awards": "여우주연상(심혜진)",
        "poster": "posters/marriage_story_1992.jpg"
      },
      {
        "id": "q16261009_1992",
        "title": "가슴에 돋는 칼로 슬픔을 자르고",
        "meta": "홍기선 감독 · 1992",
        "awards": "각본상",
        "poster": "posters/q16261009_1992.jpg"
      }
    ]
  },
  {
    "id": "kafcc-94",
    "title": "94 한국영화평론가협회상",
    "subtitle": "제14회 한국영화평론가협회상 · 1994.11",
    "shortTitle": "14회 한국영화평론가협회상",
    "date": "1994.11",
    "year": 1994,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "hwa_om_kyung_1993",
        "title": "화엄경",
        "meta": "장선우 감독 · 1993",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/hwa_om_kyung_1993.jpg"
      },
      {
        "id": "two_cops_1993",
        "title": "투캅스",
        "meta": "강우석 감독 · 1993",
        "awards": "남우주연상(안성기)",
        "poster": "posters/two_cops_1993.jpg"
      },
      {
        "id": "the_story_of_two_women_1994",
        "title": "두 여자 이야기",
        "meta": "이정국 감독 · 1994",
        "awards": "여우주연상(김서라)",
        "poster": "posters/the_story_of_two_women_1994.jpg"
      },
      {
        "id": "i_will_survive_1993",
        "title": "살어리랏다",
        "meta": "윤삼륙 감독 · 1993",
        "awards": "각본상",
        "poster": "posters/i_will_survive_1993.jpg"
      }
    ]
  },
  {
    "id": "kafcc-95",
    "title": "95 한국영화평론가협회상",
    "subtitle": "제15회 한국영화평론가협회상 · 1995.11",
    "shortTitle": "15회 한국영화평론가협회상",
    "date": "1995.11",
    "year": 1995,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_eternal_empire_1994",
        "title": "영원한 제국",
        "meta": "박종원 감독 · 1994",
        "awards": "최우수작품상 · 남우주연상(안성기)",
        "poster": "posters/the_eternal_empire_1994.jpg"
      },
      {
        "id": "mom_the_star_and_the_sea_anemone_1995",
        "title": "말미잘",
        "meta": "유현목 감독 · 1995",
        "awards": "감독상",
        "poster": "posters/mom_the_star_and_the_sea_anemone_1995.jpg"
      },
      {
        "id": "q16169680_1994",
        "title": "장미빛 인생",
        "meta": "이원식 감독 · 1994",
        "awards": "여우주연상(최명길) · 각본상",
        "poster": "posters/q16169680_1994.jpg"
      }
    ]
  },
  {
    "id": "kafcc-96",
    "title": "96 한국영화평론가협회상",
    "subtitle": "제16회 한국영화평론가협회상 · 1996.11",
    "shortTitle": "16회 한국영화평론가협회상",
    "date": "1996.11",
    "year": 1996,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "festival_1996",
        "title": "축제",
        "meta": "임권택 감독 · 1996",
        "awards": "최우수작품상 · 남우주연상(안성기)",
        "poster": "posters/festival_1996.jpg"
      },
      {
        "id": "q16192047_1996",
        "title": "학생부군신위",
        "meta": "박철수 감독 · 1996",
        "awards": "감독상",
        "poster": "posters/q16192047_1996.jpg"
      },
      {
        "id": "301_302_1995",
        "title": "301 302",
        "meta": "박철수 감독 · 1995",
        "awards": "여우주연상(방은진)",
        "poster": "posters/301_302_1995.jpg"
      },
      {
        "id": "love_story_1996",
        "title": "러브스토리",
        "meta": "배창호 감독 · 1996",
        "awards": "각본상",
        "poster": "posters/love_story_1996.jpg"
      }
    ]
  },
  {
    "id": "kafcc-97",
    "title": "97 한국영화평론가협회상",
    "subtitle": "제17회 한국영화평론가협회상 · 1997.11",
    "shortTitle": "17회 한국영화평론가협회상",
    "date": "1997.11",
    "year": 1997,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "green_fish_1997",
        "title": "초록물고기",
        "meta": "이창동 감독 · 1997",
        "awards": "최우수작품상 · 남우주연상(한석규) · 각본상",
        "poster": "posters/green_fish_1997.jpg"
      },
      {
        "id": "time_lasts_1996",
        "title": "시간은 오래 지속된다",
        "meta": "김응수 감독 · 1996",
        "awards": "여우주연상(김선재)",
        "poster": "posters/time_lasts_1996.jpg"
      }
    ]
  },
  {
    "id": "kafcc-98",
    "title": "98 한국영화평론가협회상",
    "subtitle": "제18회 한국영화평론가협회상 · 1998.11",
    "shortTitle": "18회 한국영화평론가협회상",
    "date": "1998.11",
    "year": 1998,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "christmas_in_august_1998",
        "title": "8월의 크리스마스",
        "meta": "허진호 감독 · 1998",
        "awards": "최우수작품상 · 감독상 · 여우주연상(심은하)",
        "poster": "posters/christmas_in_august_1998.jpg"
      },
      {
        "id": "the_quiet_family_1998",
        "title": "조용한 가족",
        "meta": "김지운 감독 · 1998",
        "awards": "남우주연상(송강호)",
        "poster": "posters/the_quiet_family_1998.jpg"
      }
    ]
  },
  {
    "id": "kafcc-99",
    "title": "99 한국영화평론가협회상",
    "subtitle": "제19회 한국영화평론가협회상 · 1999.11",
    "shortTitle": "19회 한국영화평론가협회상",
    "date": "1999.11",
    "year": 1999,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "spring_in_my_hometown_1998",
        "title": "아름다운 시절",
        "meta": "이광모 감독 · 1998",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/spring_in_my_hometown_1998.jpg"
      },
      {
        "id": "city_of_the_rising_sun_1999",
        "title": "태양은 없다",
        "meta": "김성수 감독 · 1999",
        "awards": "남우주연상(이정재)",
        "poster": "posters/city_of_the_rising_sun_1999.jpg"
      },
      {
        "id": "an_affair_1998",
        "title": "정사",
        "meta": "이재용 감독 · 1998",
        "awards": "여우주연상(이미숙)",
        "poster": "posters/an_affair_1998.jpg"
      },
      {
        "id": "shiri_1999",
        "title": "쉬리",
        "meta": "강제규 감독 · 1999",
        "awards": "각본상",
        "poster": "posters/shiri_1999.jpg"
      }
    ]
  },
  {
    "id": "kafcc-00",
    "title": "00 한국영화평론가협회상",
    "subtitle": "제20회 한국영화평론가협회상 · 2000.11",
    "shortTitle": "20회 한국영화평론가협회상",
    "date": "2000.11",
    "year": 2000,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "peppermint_candy_2000",
        "title": "박하사탕",
        "meta": "이창동 감독 · 2000",
        "awards": "최우수작품상 · 감독상 · 각본상",
        "poster": "posters/peppermint_candy_2000.jpg"
      },
      {
        "id": "nowhere_to_hide_1999",
        "title": "인정사정 볼 것 없다",
        "meta": "이명세 감독 · 1999",
        "awards": "남우주연상(박중훈)",
        "poster": "posters/nowhere_to_hide_1999.jpg"
      },
      {
        "id": "happy_end_1999",
        "title": "해피엔드",
        "meta": "정지우 감독 · 1999",
        "awards": "여우주연상(전도연)",
        "poster": "posters/happy_end_1999.jpg"
      }
    ]
  },
  {
    "id": "kafcc-01",
    "title": "01 한국영화평론가협회상",
    "subtitle": "제21회 한국영화평론가협회상 · 2001.11",
    "shortTitle": "21회 한국영화평론가협회상",
    "date": "2001.11",
    "year": 2001,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "one_fine_spring_day_2001",
        "title": "봄날은 간다",
        "meta": "허진호 감독 · 2001",
        "awards": "최우수작품상",
        "poster": "posters/one_fine_spring_day_2001.jpg"
      },
      {
        "id": "waikiki_brothers_2001",
        "title": "와이키키 브라더스",
        "meta": "임순례 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/waikiki_brothers_2001.jpg"
      },
      {
        "id": "failan_2001",
        "title": "파이란",
        "meta": "송해성 감독 · 2001",
        "awards": "남우주연상(최민식)",
        "poster": "posters/failan_2001.jpg"
      },
      {
        "id": "take_care_of_my_cat_2001",
        "title": "고양이를 부탁해",
        "meta": "정재은 감독 · 2001",
        "awards": "여우주연상(배두나)",
        "poster": "posters/take_care_of_my_cat_2001.jpg"
      },
      {
        "id": "address_unknown_2001",
        "title": "수취인불명",
        "meta": "김기덕 감독 · 2001",
        "awards": "각본상",
        "poster": "posters/address_unknown_2001.jpg"
      }
    ]
  },
  {
    "id": "kafcc-02",
    "title": "02 한국영화평론가협회상",
    "subtitle": "제22회 한국영화평론가협회상 · 2002.11",
    "shortTitle": "22회 한국영화평론가협회상",
    "date": "2002.11",
    "year": 2002,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "oasis_2002",
        "title": "오아시스",
        "meta": "이창동 감독 · 2002",
        "awards": "최우수작품상 · 남우주연상(설경구) · 여우주연상(문소리)",
        "poster": "posters/oasis_2002.jpg"
      },
      {
        "id": "sympathy_for_mr_vengeance_2002",
        "title": "복수는 나의 것",
        "meta": "박찬욱 감독 · 2002",
        "awards": "감독상 · 각본상",
        "poster": "posters/sympathy_for_mr_vengeance_2002.jpg"
      }
    ]
  },
  {
    "id": "kafcc-03",
    "title": "03 한국영화평론가협회상",
    "subtitle": "제23회 한국영화평론가협회상 · 2003.11",
    "shortTitle": "23회 한국영화평론가협회상",
    "date": "2003.11",
    "year": 2003,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "memories_of_murder_2003",
        "title": "살인의 추억",
        "meta": "봉준호 감독 · 2003",
        "awards": "최우수작품상 · 감독상 · 남우주연상(송강호)",
        "poster": "posters/memories_of_murder_2003.jpg"
      },
      {
        "id": "untold_scandal_2003",
        "title": "스캔들: 조선남녀상열지사",
        "meta": "이재용 감독 · 2003",
        "awards": "여우주연상(이미숙)",
        "poster": "posters/untold_scandal_2003.jpg"
      },
      {
        "id": "a_good_lawyer_s_wife_2003",
        "title": "바람난 가족",
        "meta": "임상수 감독 · 2003",
        "awards": "각본상",
        "poster": "posters/a_good_lawyer_s_wife_2003.jpg"
      }
    ]
  },
  {
    "id": "kafcc-04",
    "title": "04 한국영화평론가협회상",
    "subtitle": "제24회 한국영화평론가협회상 · 2004.11",
    "shortTitle": "24회 한국영화평론가협회상",
    "date": "2004.11",
    "year": 2004,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "oldboy_2003",
        "title": "올드보이",
        "meta": "박찬욱 감독 · 2003",
        "awards": "최우수작품상 · 감독상 · 남우주연상(최민식)",
        "poster": "posters/oldboy_2003.jpg"
      },
      {
        "id": "the_big_swindle_2004",
        "title": "범죄의 재구성",
        "meta": "최동훈 감독 · 2004",
        "awards": "여우주연상(염정아)",
        "poster": "posters/the_big_swindle_2004.jpg"
      },
      {
        "id": "3_iron_2004",
        "title": "빈 집",
        "meta": "김기덕 감독 · 2004",
        "awards": "각본상",
        "poster": "posters/3_iron_2004.jpg"
      }
    ]
  },
  {
    "id": "kafcc-05",
    "title": "05 한국영화평론가협회상",
    "subtitle": "제25회 한국영화평론가협회상 · 2005.11",
    "shortTitle": "25회 한국영화평론가협회상",
    "date": "2005.11",
    "year": 2005,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "duelist_2005",
        "title": "형사 Duelist",
        "meta": "이명세 감독 · 2005",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/duelist_2005.jpg"
      },
      {
        "id": "a_bittersweet_life_2005",
        "title": "달콤한 인생",
        "meta": "김지운 감독 · 2005",
        "awards": "남우주연상(이병헌)",
        "poster": "posters/a_bittersweet_life_2005.jpg"
      },
      {
        "id": "you_are_my_sunshine_2005",
        "title": "너는 내 운명",
        "meta": "박진표 감독 · 2005",
        "awards": "여우주연상(전도연)",
        "poster": "posters/you_are_my_sunshine_2005.jpg"
      },
      {
        "id": "blood_rain_2005",
        "title": "혈의 누",
        "meta": "김대승 감독 · 2005",
        "awards": "각본상",
        "poster": "posters/blood_rain_2005.jpg"
      }
    ]
  },
  {
    "id": "kafcc-06",
    "title": "06 한국영화평론가협회상",
    "subtitle": "제26회 한국영화평론가협회상 · 2006.11",
    "shortTitle": "26회 한국영화평론가협회상",
    "date": "2006.11",
    "year": 2006,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "family_ties_2006",
        "title": "가족의 탄생",
        "meta": "김태용 감독 · 2006",
        "awards": "최우수작품상",
        "poster": "posters/family_ties_2006.jpg"
      },
      {
        "id": "a_dirty_carnival_2006",
        "title": "비열한 거리",
        "meta": "유하 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/a_dirty_carnival_2006.jpg"
      },
      {
        "id": "radio_star_2006",
        "title": "라디오 스타",
        "meta": "이준익 감독 · 2006",
        "awards": "남우주연상(안성기)",
        "poster": "posters/radio_star_2006.jpg"
      },
      {
        "id": "forbidden_quest_2006",
        "title": "음란서생",
        "meta": "김대우 감독 · 2006",
        "awards": "각본상",
        "poster": "posters/forbidden_quest_2006.jpg"
      }
    ]
  },
  {
    "id": "kafcc-07",
    "title": "07 한국영화평론가협회상",
    "subtitle": "제27회 한국영화평론가협회상 · 2007.11",
    "shortTitle": "27회 한국영화평론가협회상",
    "date": "2007.11",
    "year": 2007,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_show_must_go_on_2007",
        "title": "우아한 세계",
        "meta": "한재림 감독 · 2007",
        "awards": "최우수작품상 · 남우주연상(송강호)",
        "poster": "posters/the_show_must_go_on_2007.jpg"
      },
      {
        "id": "m_2007",
        "title": "M",
        "meta": "이명세 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/m_2007.jpg"
      },
      {
        "id": "secret_sunshine_2007",
        "title": "밀양",
        "meta": "이창동 감독 · 2007",
        "awards": "여우주연상(전도연)",
        "poster": "posters/secret_sunshine_2007.jpg"
      },
      {
        "id": "happiness_2007",
        "title": "행복",
        "meta": "허진호 감독 · 2007",
        "awards": "각본상",
        "poster": "posters/happiness_2007.jpg"
      }
    ]
  },
  {
    "id": "kafcc-08",
    "title": "08 한국영화평론가협회상",
    "subtitle": "제28회 한국영화평론가협회상 · 2008.11",
    "shortTitle": "28회 한국영화평론가협회상",
    "date": "2008.11",
    "year": 2008,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "night_and_day_2008",
        "title": "밤과 낮",
        "meta": "홍상수 감독 · 2008",
        "awards": "최우수작품상 · 각본상",
        "poster": "posters/night_and_day_2008.jpg"
      },
      {
        "id": "dream_2008",
        "title": "비몽",
        "meta": "김기덕 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/dream_2008.jpg"
      },
      {
        "id": "rough_cut_2008",
        "title": "영화는 영화다",
        "meta": "장훈 감독 · 2008",
        "awards": "남우주연상(소지섭)",
        "poster": "posters/rough_cut_2008.jpg"
      },
      {
        "id": "sunny_2008",
        "title": "님은 먼곳에",
        "meta": "이준익 감독 · 2008",
        "awards": "여우주연상(수애)",
        "poster": "posters/sunny_2008.jpg"
      }
    ]
  },
  {
    "id": "kafcc-09",
    "title": "09 한국영화평론가협회상",
    "subtitle": "제29회 한국영화평론가협회상 · 2009.11",
    "shortTitle": "29회 한국영화평론가협회상",
    "date": "2009.11",
    "year": 2009,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "mother_2009",
        "title": "마더",
        "meta": "봉준호 감독 · 2009",
        "awards": "최우수작품상 · 여우주연상(김혜자) · 각본상",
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
        "id": "bronze_medalist_2009",
        "title": "킹콩을 들다",
        "meta": "박건용 감독 · 2009",
        "awards": "남우주연상(이범수)",
        "poster": "posters/bronze_medalist_2009.jpg"
      }
    ]
  },
  {
    "id": "kafcc-10",
    "title": "10 한국영화평론가협회상",
    "subtitle": "제30회 한국영화평론가협회상 · 2010.11",
    "shortTitle": "30회 한국영화평론가협회상",
    "date": "2010.11",
    "year": 2010,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "poetry_2010",
        "title": "시",
        "meta": "이창동 감독 · 2010",
        "awards": "최우수작품상 · 각본상",
        "poster": "posters/poetry_2010.jpg"
      },
      {
        "id": "secret_reunion_2010",
        "title": "의형제",
        "meta": "장훈 감독 · 2010",
        "awards": "감독상 · 남우주연상(강동원)",
        "poster": "posters/secret_reunion_2010.jpg"
      },
      {
        "id": "bedevilled_2010_2",
        "title": "Bedevilled",
        "meta": "JANG Cheol Su 감독 · 2010",
        "awards": "여우주연상(서영희)",
        "poster": "posters/bedevilled_2010_2.jpg"
      }
    ]
  },
  {
    "id": "kafcc-11",
    "title": "11 한국영화평론가협회상",
    "subtitle": "제31회 한국영화평론가협회상 · 2011.11",
    "shortTitle": "31회 한국영화평론가협회상",
    "date": "2011.11",
    "year": 2011,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_front_line_2011",
        "title": "고지전",
        "meta": "장훈 감독 · 2011",
        "awards": "최우수작품상 · 감독상 · 각본상",
        "poster": "posters/the_front_line_2011.jpg"
      },
      {
        "id": "the_yellow_sea_2011",
        "title": "The Yellow Sea",
        "meta": "NA Hong Jin 감독 · 2011",
        "awards": "남우주연상(하정우)",
        "poster": "posters/the_yellow_sea_2011.jpg"
      },
      {
        "id": "late_autumn_2011",
        "title": "만추",
        "meta": "김태용 감독 · 2011",
        "awards": "여우주연상(탕웨이)",
        "poster": "posters/late_autumn_2011.jpg"
      }
    ]
  },
  {
    "id": "kafcc-12",
    "title": "12 한국영화평론가협회상",
    "subtitle": "제32회 한국영화평론가협회상 · 2012.11",
    "shortTitle": "32회 한국영화평론가협회상",
    "date": "2012.11",
    "year": 2012,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "pieta_2012",
        "title": "피에타",
        "meta": "김기덕 감독 · 2012",
        "awards": "최우수작품상 · 감독상 · 여우주연상(조민수)",
        "poster": "posters/pieta_2012.jpg"
      },
      {
        "id": "broken_arrow_2012",
        "title": "부러진 화살",
        "meta": "정지영 감독 · 2012",
        "awards": "남우주연상(안성기)",
        "poster": "posters/broken_arrow_2012.jpg"
      },
      {
        "id": "nameless_gangster_rules_of_the_time_2012",
        "title": "범죄와의 전쟁: 나쁜놈들 전성시대",
        "meta": "윤종빈 감독 · 2012",
        "awards": "각본상",
        "poster": "posters/nameless_gangster_rules_of_the_time_2012.jpg"
      }
    ]
  },
  {
    "id": "kafcc-13",
    "title": "13 한국영화평론가협회상",
    "subtitle": "제33회 한국영화평론가협회상 · 2013.11",
    "shortTitle": "33회 한국영화평론가협회상",
    "date": "2013.11",
    "year": 2013,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "snowpiercer_2013",
        "title": "설국열차",
        "meta": "봉준호 감독 · 2013",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/snowpiercer_2013.jpg"
      },
      {
        "id": "the_face_reader_2013",
        "title": "관상",
        "meta": "한재림 감독 · 2013",
        "awards": "남우주연상(송강호)",
        "poster": "posters/the_face_reader_2013.jpg"
      },
      {
        "id": "hope_2013",
        "title": "소원",
        "meta": "이준익 감독 · 2013",
        "awards": "여우주연상(엄지원)",
        "poster": "posters/hope_2013.jpg"
      },
      {
        "id": "the_russian_novel_2012",
        "title": "러시안 소설",
        "meta": "신연식 감독 · 2012",
        "awards": "각본상",
        "poster": "posters/the_russian_novel_2012.jpg"
      }
    ]
  },
  {
    "id": "kafcc-14",
    "title": "14 한국영화평론가협회상",
    "subtitle": "제34회 한국영화평론가협회상 · 2014.11",
    "shortTitle": "34회 한국영화평론가협회상",
    "date": "2014.11",
    "year": 2014,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "hill_of_freedom_2014",
        "title": "자유의 언덕",
        "meta": "홍상수 감독 · 2014",
        "awards": "최우수작품상",
        "poster": "posters/hill_of_freedom_2014.jpg"
      },
      {
        "id": "gyeongju_2014",
        "title": "경주",
        "meta": "장률 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/gyeongju_2014.jpg"
      },
      {
        "id": "the_admiral_roaring_currents_2014",
        "title": "명량",
        "meta": "김한민 감독 · 2014",
        "awards": "남우주연상(최민식)",
        "poster": "posters/the_admiral_roaring_currents_2014.jpg"
      },
      {
        "id": "han_gong_ju_2013",
        "title": "한공주",
        "meta": "이수진 감독 · 2013",
        "awards": "여우주연상(천우희) · 각본상",
        "poster": "posters/han_gong_ju_2013.jpg"
      }
    ]
  },
  {
    "id": "kafcc-15",
    "title": "15 한국영화평론가협회상",
    "subtitle": "제35회 한국영화평론가협회상 · 2015.11",
    "shortTitle": "35회 한국영화평론가협회상",
    "date": "2015.11",
    "year": 2015,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_throne_2015",
        "title": "사도",
        "meta": "이준익 감독 · 2015",
        "awards": "최우수작품상 · 각본상",
        "poster": "posters/the_throne_2015.jpg"
      },
      {
        "id": "veteran_2015",
        "title": "베테랑",
        "meta": "류승완 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/veteran_2015.jpg"
      },
      {
        "id": "right_now_wrong_then_2015",
        "title": "지금은맞고그때는틀리다",
        "meta": "홍상수 감독 · 2015",
        "awards": "남우주연상(정재영)",
        "poster": "posters/right_now_wrong_then_2015.jpg"
      },
      {
        "id": "coin_locker_girl_2015",
        "title": "Coin Locker Girl",
        "meta": "HAN Jun Hee 감독 · 2015",
        "awards": "여우주연상(김혜수)",
        "poster": "posters/coin_locker_girl_2015.jpg"
      }
    ]
  },
  {
    "id": "kafcc-16",
    "title": "16 한국영화평론가협회상",
    "subtitle": "제36회 한국영화평론가협회상 · 2016.11",
    "shortTitle": "36회 한국영화평론가협회상",
    "date": "2016.11",
    "year": 2016,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_age_of_shadows_2016",
        "title": "밀정",
        "meta": "김지운 감독 · 2016",
        "awards": "최우수작품상",
        "poster": "posters/the_age_of_shadows_2016.jpg"
      },
      {
        "id": "the_truth_beneath_2016",
        "title": "비밀은 없다",
        "meta": "이경미 감독 · 2016",
        "awards": "감독상 · 여우주연상(손예진)",
        "poster": "posters/the_truth_beneath_2016.jpg"
      },
      {
        "id": "inside_men_2015",
        "title": "내부자들",
        "meta": "우민호 감독 · 2015",
        "awards": "남우주연상(이병헌)",
        "poster": "posters/inside_men_2015.jpg"
      },
      {
        "id": "dongju_the_portrait_of_a_poet_2016",
        "title": "동주",
        "meta": "이준익 감독 · 2016",
        "awards": "각본상",
        "poster": "posters/dongju_the_portrait_of_a_poet_2016.jpg"
      }
    ]
  },
  {
    "id": "kafcc-17",
    "title": "17 한국영화평론가협회상",
    "subtitle": "제37회 한국영화평론가협회상 · 2017.11",
    "shortTitle": "37회 한국영화평론가협회상",
    "date": "2017.11",
    "year": 2017,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_fortress_2017",
        "title": "남한산성",
        "meta": "황동혁 감독 · 2017",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/the_fortress_2017.jpg"
      },
      {
        "id": "anarchist_from_colony_2017",
        "title": "박열",
        "meta": "이준익 감독 · 2017",
        "awards": "각본상",
        "poster": "posters/anarchist_from_colony_2017.jpg"
      },
      {
        "id": "the_merciless_2017",
        "title": "불한당: 나쁜 놈들의 세상",
        "meta": "변성현 감독 · 2017",
        "awards": "남우주연상(설경구)",
        "poster": "posters/the_merciless_2017.jpg"
      },
      {
        "id": "i_can_speak_2017",
        "title": "아이 캔 스피크",
        "meta": "김현석 감독 · 2017",
        "awards": "여우주연상(나문희)",
        "poster": "posters/i_can_speak_2017.jpg"
      }
    ]
  },
  {
    "id": "kafcc-18",
    "title": "18 한국영화평론가협회상",
    "subtitle": "제38회 한국영화평론가협회상 · 2018.11",
    "shortTitle": "38회 한국영화평론가협회상",
    "date": "2018.11",
    "year": 2018,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "1987_when_the_day_comes_2017",
        "title": "1987",
        "meta": "장준환 감독 · 2017",
        "awards": "최우수작품상",
        "poster": "posters/1987_when_the_day_comes_2017.jpg"
      },
      {
        "id": "the_spy_gone_north_2018",
        "title": "공작",
        "meta": "윤종빈 감독 · 2018",
        "awards": "감독상 · 남우주연상(이성민)",
        "poster": "posters/the_spy_gone_north_2018.jpg"
      },
      {
        "id": "dark_figure_of_crime_2018",
        "title": "암수살인",
        "meta": "김태균 감독 · 2018",
        "awards": "각본상",
        "poster": "posters/dark_figure_of_crime_2018.jpg"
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
    "id": "kafcc-19",
    "title": "19 한국영화평론가협회상",
    "subtitle": "제39회 한국영화평론가협회상 · 2019.11",
    "shortTitle": "39회 한국영화평론가협회상",
    "date": "2019.11",
    "year": 2019,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "최우수작품상 · 감독상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "inseparable_bros_2019",
        "title": "나의 특별한 형제",
        "meta": "육상효 감독 · 2019",
        "awards": "남우주연상(신하균) · 각본상",
        "poster": "posters/inseparable_bros_2019.jpg"
      },
      {
        "id": "innocent_witness_2019",
        "title": "증인",
        "meta": "이한 감독 · 2019",
        "awards": "여우주연상(김향기)",
        "poster": "posters/innocent_witness_2019.jpg"
      }
    ]
  },
  {
    "id": "kafcc-20",
    "title": "20 한국영화평론가협회상",
    "subtitle": "제40회 한국영화평론가협회상 · 2020.11",
    "shortTitle": "40회 한국영화평론가협회상",
    "date": "2020.11",
    "year": 2020,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_man_standing_next_2020",
        "title": "남산의 부장들",
        "meta": "우민호 감독 · 2020",
        "awards": "최우수작품상 · 남우주연상(이병헌)",
        "poster": "posters/the_man_standing_next_2020.jpg"
      },
      {
        "id": "moonlit_winter_2019",
        "title": "윤희에게",
        "meta": "임대형 감독 · 2019",
        "awards": "감독상 · 각본상",
        "poster": "posters/moonlit_winter_2019.jpg"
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
    "id": "kafcc-21",
    "title": "21 한국영화평론가협회상",
    "subtitle": "제41회 한국영화평론가협회상 · 2021.11",
    "shortTitle": "41회 한국영화평론가협회상",
    "date": "2021.11",
    "year": 2021,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_book_of_fish_2021",
        "title": "자산어보",
        "meta": "이준익 감독 · 2021",
        "awards": "최우수작품상 · 남우주연상(설경구) · 각본상",
        "poster": "posters/the_book_of_fish_2021.jpg"
      },
      {
        "id": "escape_from_mogadishu_2021",
        "title": "모가디슈",
        "meta": "류승완 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/escape_from_mogadishu_2021.jpg"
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
    "id": "kafcc-22",
    "title": "22 한국영화평론가협회상",
    "subtitle": "제42회 한국영화평론가협회상 · 2022.11",
    "shortTitle": "42회 한국영화평론가협회상",
    "date": "2022.11",
    "year": 2022,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "decision_to_leave_2022",
        "title": "헤어질 결심",
        "meta": "박찬욱 감독 · 2022",
        "awards": "최우수작품상 · 감독상 · 여우주연상(탕웨이) · 각본상",
        "poster": "posters/decision_to_leave_2022.jpg"
      },
      {
        "id": "hunt_2022",
        "title": "헌트",
        "meta": "이정재 감독 · 2022",
        "awards": "남우주연상(정우성)",
        "poster": "posters/hunt_2022.jpg"
      }
    ]
  },
  {
    "id": "kafcc-23",
    "title": "23 한국영화평론가협회상",
    "subtitle": "제43회 한국영화평론가협회상 · 2023.11",
    "shortTitle": "43회 한국영화평론가협회상",
    "date": "2023.11",
    "year": 2023,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "next_sohee_2023",
        "title": "다음 소희",
        "meta": "정주리 감독 · 2023",
        "awards": "최우수작품상",
        "poster": "posters/next_sohee_2023.jpg"
      },
      {
        "id": "dream_palace_2023",
        "title": "드림팰리스",
        "meta": "가성문 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/dream_palace_2023.jpg"
      },
      {
        "id": "on_the_sand_house_2023",
        "title": "흐르다",
        "meta": "김현정 감독 · 2023",
        "awards": "각본상",
        "poster": "posters/on_the_sand_house_2023.jpg"
      },
      {
        "id": "the_night_owl_2022",
        "title": "올빼미",
        "meta": "안태진 감독 · 2022",
        "awards": "남우주연상(류준열)",
        "poster": "posters/the_night_owl_2022.jpg"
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
    "id": "kafcc-24",
    "title": "24 한국영화평론가협회상",
    "subtitle": "제44회 한국영화평론가협회상 · 2024.11",
    "shortTitle": "44회 한국영화평론가협회상",
    "date": "2024.11",
    "year": 2024,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "a_wild_roomer_2022",
        "title": "a Wild Roomer",
        "meta": "Lee Jeong-hong 감독 · 2022",
        "awards": "최우수작품상",
        "poster": "posters/a_wild_roomer_2022.jpg"
      },
      {
        "id": "12_12_the_day_2023",
        "title": "서울의 봄",
        "meta": "김성수 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/12_12_the_day_2023.jpg"
      },
      {
        "id": "faq_2024",
        "title": "막걸리가 알려줄거야",
        "meta": "김다민 감독 · 2024",
        "awards": "각본상",
        "poster": "posters/faq_2024.jpg"
      },
      {
        "id": "handsome_guys_2024",
        "title": "핸섬가이즈",
        "meta": "Nam Dong-hyup 감독 · 2024",
        "awards": "남우주연상(이희준)",
        "poster": "posters/handsome_guys_2024.jpg"
      },
      {
        "id": "blesser_2024",
        "title": "그녀에게",
        "meta": "이상철 감독 · 2024",
        "awards": "여우주연상(김재화)",
        "poster": "posters/blesser_2024.jpg"
      }
    ]
  },
  {
    "id": "kafcc-25",
    "title": "25 한국영화평론가협회상",
    "subtitle": "제45회 한국영화평론가협회상 · 2025.11",
    "shortTitle": "45회 한국영화평론가협회상",
    "date": "2025.11",
    "year": 2025,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "the_final_semester_2025",
        "title": "3학년 2학기",
        "meta": "이란희 감독 · 2025",
        "awards": "최우수작품상 · 각본상",
        "poster": "posters/the_final_semester_2025.jpg"
      },
      {
        "id": "when_this_summer_is_over_2025",
        "title": "여름이 지나가면",
        "meta": "장병기 감독 · 2025",
        "awards": "감독상",
        "poster": "posters/when_this_summer_is_over_2025.jpg"
      },
      {
        "id": "the_ugly",
        "title": "얼굴",
        "meta": "연상호 감독 · 2025",
        "awards": "남우주연상(박정민)",
        "poster": "posters/the_ugly.jpg"
      },
      {
        "id": "hong_i_2024",
        "title": "홍이",
        "meta": "황슬기 감독 · 2024",
        "awards": "여우주연상(장선)",
        "poster": "posters/hong_i_2024.jpg"
      }
    ]
  },
  {
    "id": "kafcc-26",
    "title": "26 한국영화평론가협회상",
    "subtitle": "제46회 한국영화평론가협회상 · 2026.11",
    "shortTitle": "46회 한국영화평론가협회상",
    "date": "2026.11",
    "year": 2026,
    "trophy": "kafcc",
    "movies": [
      {
        "id": "possible_love",
        "title": "가능한 사랑",
        "meta": "이창동 감독 · 2026",
        "awards": "최우수작품상 · 여우주연상(전도연)",
        "poster": "posters/possible_love.jpg"
      },
      {
        "id": "hope",
        "title": "호프",
        "meta": "나홍진 감독 · 2026",
        "awards": "감독상 · 남우주연상(조인성)",
        "poster": "posters/hope.jpg"
      },
      {
        "id": "good_news",
        "title": "굿뉴스",
        "meta": "변성현 감독 · 2025",
        "awards": "각본상",
        "poster": "posters/good_news.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-90",
    "title": "90 뉴욕 영화 비평가 협회상",
    "subtitle": "제56회 뉴욕 영화 비평가 협회상 · 1990.12",
    "shortTitle": "56회 뉴욕 영화 비평가 협회상",
    "date": "1990.12",
    "year": 1990,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "goodfellas_1990",
        "title": "좋은 친구들",
        "meta": "마틴 스코세이지 감독 · 1990",
        "awards": "작품상 · 감독상 · 남우주연상(로버트 드니로)",
        "poster": "posters/goodfellas_1990.jpg"
      },
      {
        "id": "awakenings_1990",
        "title": "사랑의 기적",
        "meta": "페니 마셜 감독 · 1990",
        "awards": "남우주연상(로버트 드니로)",
        "poster": "posters/awakenings_1990.jpg"
      },
      {
        "id": "mr_and_mrs_bridge_1990",
        "title": "Mr. and Mrs. Bridge",
        "meta": "제임스 아이보리 감독 · 1990",
        "awards": "여우주연상(조앤 우드워드)",
        "poster": "posters/mr_and_mrs_bridge_1990.jpg"
      },
      {
        "id": "the_nasty_girl_1990",
        "title": "더 걸",
        "meta": "미하엘 페어회벤 감독 · 1990",
        "awards": "외국어영화상",
        "poster": "posters/the_nasty_girl_1990.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-91",
    "title": "91 뉴욕 영화 비평가 협회상",
    "subtitle": "제57회 뉴욕 영화 비평가 협회상 · 1991.12",
    "shortTitle": "57회 뉴욕 영화 비평가 협회상",
    "date": "1991.12",
    "year": 1991,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "the_silence_of_the_lambs_1991",
        "title": "양들의 침묵",
        "meta": "조너선 데미 감독 · 1991",
        "awards": "작품상 · 감독상 · 남우주연상(앤서니 홉킨스) · 여우주연상(조디 포스터)",
        "poster": "posters/the_silence_of_the_lambs_1991.jpg"
      },
      {
        "id": "europa_europa_1990",
        "title": "유로파 유로파",
        "meta": "아그니에슈카 홀란트 감독 · 1990",
        "awards": "외국어영화상",
        "poster": "posters/europa_europa_1990.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-92",
    "title": "92 뉴욕 영화 비평가 협회상",
    "subtitle": "제58회 뉴욕 영화 비평가 협회상 · 1992.12",
    "shortTitle": "58회 뉴욕 영화 비평가 협회상",
    "date": "1992.12",
    "year": 1992,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "the_player_1992",
        "title": "플레이어",
        "meta": "로버트 올트먼 감독 · 1992",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_player_1992.jpg"
      },
      {
        "id": "malcolm_x_1992",
        "title": "말콤 X",
        "meta": "스파이크 리 감독 · 1992",
        "awards": "남우주연상(덴절 워싱턴)",
        "poster": "posters/malcolm_x_1992.jpg"
      },
      {
        "id": "howards_end_1992",
        "title": "하워즈 엔드",
        "meta": "제임스 아이보리 감독 · 1992",
        "awards": "여우주연상(에마 톰프슨)",
        "poster": "posters/howards_end_1992.jpg"
      },
      {
        "id": "raise_the_red_lantern_1991",
        "title": "홍등",
        "meta": "장이머우 감독 · 1991",
        "awards": "외국어영화상",
        "poster": "posters/raise_the_red_lantern_1991.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-93",
    "title": "93 뉴욕 영화 비평가 협회상",
    "subtitle": "제59회 뉴욕 영화 비평가 협회상 · 1993.12",
    "shortTitle": "59회 뉴욕 영화 비평가 협회상",
    "date": "1993.12",
    "year": 1993,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "schindler_s_list_1993",
        "title": "쉰들러 리스트",
        "meta": "스티븐 스필버그 감독 · 1993",
        "awards": "작품상",
        "poster": "posters/schindler_s_list_1993.jpg"
      },
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "감독상 · 여우주연상(홀리 헌터)",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "naked_1993",
        "title": "네이키드",
        "meta": "마이크 리 감독 · 1993",
        "awards": "남우주연상(데이비드 슐리스)",
        "poster": "posters/naked_1993.jpg"
      },
      {
        "id": "farewell_my_concubine_1993",
        "title": "패왕별희",
        "meta": "천카이거 감독 · 1993",
        "awards": "외국어영화상",
        "poster": "posters/farewell_my_concubine_1993.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-94",
    "title": "94 뉴욕 영화 비평가 협회상",
    "subtitle": "제60회 뉴욕 영화 비평가 협회상 · 1994.12",
    "shortTitle": "60회 뉴욕 영화 비평가 협회상",
    "date": "1994.12",
    "year": 1994,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "quiz_show_1994",
        "title": "퀴즈 쇼",
        "meta": "로버트 레드퍼드 감독 · 1994",
        "awards": "작품상",
        "poster": "posters/quiz_show_1994.jpg"
      },
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "감독상",
        "poster": "posters/pulp_fiction_1994.jpg"
      },
      {
        "id": "nobody_s_fool_1994",
        "title": "노스바스의 추억",
        "meta": "로버트 벤턴 감독 · 1994",
        "awards": "남우주연상(폴 뉴먼)",
        "poster": "posters/nobody_s_fool_1994.jpg"
      },
      {
        "id": "the_last_seduction_1994",
        "title": "라스트 시덕션",
        "meta": "존 달 감독 · 1994",
        "awards": "여우주연상(린다 피오렌티노)",
        "poster": "posters/the_last_seduction_1994.jpg"
      },
      {
        "id": "three_colours_red_1994",
        "title": "세 가지 색: 레드",
        "meta": "크지슈토프 키에실로브스키 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/three_colours_red_1994.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-95",
    "title": "95 뉴욕 영화 비평가 협회상",
    "subtitle": "제61회 뉴욕 영화 비평가 협회상 · 1995.12",
    "shortTitle": "61회 뉴욕 영화 비평가 협회상",
    "date": "1995.12",
    "year": 1995,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "leaving_las_vegas_1995",
        "title": "라스베가스를 떠나며",
        "meta": "마이크 피기스 감독 · 1995",
        "awards": "작품상 · 남우주연상(니콜라스 케이지)",
        "poster": "posters/leaving_las_vegas_1995.jpg"
      },
      {
        "id": "sense_and_sensibility_1995",
        "title": "센스 앤 센서빌리티",
        "meta": "리안 감독 · 1995",
        "awards": "감독상",
        "poster": "posters/sense_and_sensibility_1995.jpg"
      },
      {
        "id": "georgia_1995",
        "title": "Georgia",
        "meta": "울루 그로스바드 감독 · 1995",
        "awards": "여우주연상(제니퍼 제이슨 리)",
        "poster": "posters/georgia_1995.jpg"
      },
      {
        "id": "wild_reeds_1994",
        "title": "야생 갈대",
        "meta": "앙드레 테시네 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/wild_reeds_1994.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-96",
    "title": "96 뉴욕 영화 비평가 협회상",
    "subtitle": "제62회 뉴욕 영화 비평가 협회상 · 1996.12",
    "shortTitle": "62회 뉴욕 영화 비평가 협회상",
    "date": "1996.12",
    "year": 1996,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "fargo_1996",
        "title": "파고",
        "meta": "조엘 코엔 · 이선 코엔 감독 · 1996",
        "awards": "작품상",
        "poster": "posters/fargo_1996.jpg"
      },
      {
        "id": "breaking_the_waves_1996",
        "title": "브레이킹 더 웨이브",
        "meta": "라르스 폰 트리에르 감독 · 1996",
        "awards": "감독상 · 여우주연상(에밀리 왓슨)",
        "poster": "posters/breaking_the_waves_1996.jpg"
      },
      {
        "id": "shine_1996",
        "title": "샤인",
        "meta": "스콧 힉스 감독 · 1996",
        "awards": "남우주연상(제프리 러시)",
        "poster": "posters/shine_1996.jpg"
      },
      {
        "id": "the_white_balloon_1994",
        "title": "하얀 풍선",
        "meta": "자파르 파나히 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/the_white_balloon_1994.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-97",
    "title": "97 뉴욕 영화 비평가 협회상",
    "subtitle": "제63회 뉴욕 영화 비평가 협회상 · 1997.12",
    "shortTitle": "63회 뉴욕 영화 비평가 협회상",
    "date": "1997.12",
    "year": 1997,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "l_a_confidential_1997",
        "title": "LA 컨피덴셜",
        "meta": "커티스 핸슨 감독 · 1997",
        "awards": "작품상 · 감독상",
        "poster": "posters/l_a_confidential_1997.jpg"
      },
      {
        "id": "ulee_s_gold_1997",
        "title": "율리스 골드",
        "meta": "Victor Nuñez 감독 · 1997",
        "awards": "남우주연상(피터 폰다)",
        "poster": "posters/ulee_s_gold_1997.jpg"
      },
      {
        "id": "afterglow_1997",
        "title": "회상",
        "meta": "앨런 루돌프 감독 · 1997",
        "awards": "여우주연상(줄리 크리스티)",
        "poster": "posters/afterglow_1997.jpg"
      },
      {
        "id": "ponette_1996",
        "title": "뽀네뜨",
        "meta": "자크 두아용 감독 · 1996",
        "awards": "외국어영화상",
        "poster": "posters/ponette_1996.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-98",
    "title": "98 뉴욕 영화 비평가 협회상",
    "subtitle": "제64회 뉴욕 영화 비평가 협회상 · 1998.12",
    "shortTitle": "64회 뉴욕 영화 비평가 협회상",
    "date": "1998.12",
    "year": 1998,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "saving_private_ryan_1998",
        "title": "라이언 일병 구하기",
        "meta": "스티븐 스필버그 감독 · 1998",
        "awards": "작품상",
        "poster": "posters/saving_private_ryan_1998.jpg"
      },
      {
        "id": "the_thin_red_line_1998",
        "title": "씬 레드 라인",
        "meta": "테런스 맬릭 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/the_thin_red_line_1998.jpg"
      },
      {
        "id": "affliction_1997",
        "title": "어플릭션",
        "meta": "폴 슈레이더 감독 · 1997",
        "awards": "남우주연상(닉 놀티)",
        "poster": "posters/affliction_1997.jpg"
      },
      {
        "id": "there_s_something_about_mary_1998",
        "title": "메리에겐 뭔가 특별한 것이 있다",
        "meta": "피터 패럴리, 바비 패럴리 감독 · 1998",
        "awards": "여우주연상(캐머런 디애즈)",
        "poster": "posters/there_s_something_about_mary_1998.jpg"
      },
      {
        "id": "the_celebration_1998",
        "title": "셀레브레이션",
        "meta": "토마스 빈터베르 감독 · 1998",
        "awards": "외국어영화상",
        "poster": "posters/the_celebration_1998.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-99",
    "title": "99 뉴욕 영화 비평가 협회상",
    "subtitle": "제65회 뉴욕 영화 비평가 협회상 · 1999.12",
    "shortTitle": "65회 뉴욕 영화 비평가 협회상",
    "date": "1999.12",
    "year": 1999,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "topsy_turvy_1999",
        "title": "뒤죽박죽",
        "meta": "마이크 리 감독 · 1999",
        "awards": "작품상 · 감독상",
        "poster": "posters/topsy_turvy_1999.jpg"
      },
      {
        "id": "the_straight_story_1999",
        "title": "스트레이트 스토리",
        "meta": "데이비드 린치 감독 · 1999",
        "awards": "남우주연상(리처드 판즈워스)",
        "poster": "posters/the_straight_story_1999.jpg"
      },
      {
        "id": "boys_don_t_cry_1999",
        "title": "소년은 울지 않는다",
        "meta": "킴벌리 피어스 감독 · 1999",
        "awards": "여우주연상(힐러리 스왱크)",
        "poster": "posters/boys_don_t_cry_1999.jpg"
      },
      {
        "id": "all_about_my_mother_1999",
        "title": "내 어머니의 모든 것",
        "meta": "페드로 알모도바르 감독 · 1999",
        "awards": "외국어영화상",
        "poster": "posters/all_about_my_mother_1999.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-00",
    "title": "00 뉴욕 영화 비평가 협회상",
    "subtitle": "제66회 뉴욕 영화 비평가 협회상 · 2000.12",
    "shortTitle": "66회 뉴욕 영화 비평가 협회상",
    "date": "2000.12",
    "year": 2000,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "traffic_2000",
        "title": "트래픽",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "작품상 · 감독상",
        "poster": "posters/traffic_2000.jpg"
      },
      {
        "id": "erin_brockovich_2000",
        "title": "에린 브로코비치",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/erin_brockovich_2000.jpg"
      },
      {
        "id": "cast_away_2000",
        "title": "캐스트 어웨이",
        "meta": "로버트 저메키스 감독 · 2000",
        "awards": "남우주연상(톰 행크스)",
        "poster": "posters/cast_away_2000.jpg"
      },
      {
        "id": "you_can_count_on_me_2000",
        "title": "유 캔 카운트 온 미",
        "meta": "케네스 로너건 감독 · 2000",
        "awards": "여우주연상(로라 리니)",
        "poster": "posters/you_can_count_on_me_2000.jpg"
      },
      {
        "id": "yi_yi_2000",
        "title": "하나 그리고 둘",
        "meta": "에드워드 양 감독 · 2000",
        "awards": "외국어영화상",
        "poster": "posters/yi_yi_2000.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-01",
    "title": "01 뉴욕 영화 비평가 협회상",
    "subtitle": "제67회 뉴욕 영화 비평가 협회상 · 2001.12",
    "shortTitle": "67회 뉴욕 영화 비평가 협회상",
    "date": "2001.12",
    "year": 2001,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "mulholland_drive_2001",
        "title": "멀홀랜드 드라이브",
        "meta": "데이비드 린치 감독 · 2001",
        "awards": "작품상",
        "poster": "posters/mulholland_drive_2001.jpg"
      },
      {
        "id": "gosford_park_2001",
        "title": "고스포드 파크",
        "meta": "로버트 올트먼 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/gosford_park_2001.jpg"
      },
      {
        "id": "in_the_bedroom_2001",
        "title": "침실에서",
        "meta": "토드 필드 감독 · 2001",
        "awards": "남우주연상(톰 윌킨슨) · 여우주연상(시시 스파이섹)",
        "poster": "posters/in_the_bedroom_2001.jpg"
      },
      {
        "id": "in_the_mood_for_love_2000",
        "title": "화양연화",
        "meta": "왕가위 감독 · 2000",
        "awards": "외국어영화상",
        "poster": "posters/in_the_mood_for_love_2000.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-02",
    "title": "02 뉴욕 영화 비평가 협회상",
    "subtitle": "제68회 뉴욕 영화 비평가 협회상 · 2002.12",
    "shortTitle": "68회 뉴욕 영화 비평가 협회상",
    "date": "2002.12",
    "year": 2002,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "far_from_heaven_2002",
        "title": "파 프롬 헤븐",
        "meta": "토드 헤인즈 감독 · 2002",
        "awards": "작품상 · 감독상",
        "poster": "posters/far_from_heaven_2002.jpg"
      },
      {
        "id": "gangs_of_new_york_2002",
        "title": "갱스 오브 뉴욕",
        "meta": "마틴 스코세이지 감독 · 2002",
        "awards": "남우주연상(대니얼 데이루이스)",
        "poster": "posters/gangs_of_new_york_2002.jpg"
      },
      {
        "id": "unfaithful_2002",
        "title": "언페이스풀",
        "meta": "에이드리언 라인 감독 · 2002",
        "awards": "여우주연상(다이앤 레인)",
        "poster": "posters/unfaithful_2002.jpg"
      },
      {
        "id": "y_tu_mama_tambien_2001",
        "title": "이 투 마마",
        "meta": "알폰소 쿠아론 감독 · 2001",
        "awards": "외국어영화상",
        "poster": "posters/y_tu_mama_tambien_2001.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-03",
    "title": "03 뉴욕 영화 비평가 협회상",
    "subtitle": "제69회 뉴욕 영화 비평가 협회상 · 2003.12",
    "shortTitle": "69회 뉴욕 영화 비평가 협회상",
    "date": "2003.12",
    "year": 2003,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "the_lord_of_the_rings_the_return_of_the_king_2003",
        "title": "반지의 제왕: 왕의 귀환",
        "meta": "피터 잭슨 감독 · 2003",
        "awards": "작품상",
        "poster": "posters/the_lord_of_the_rings_the_return_of_the_king_2003.jpg"
      },
      {
        "id": "lost_in_translation_2003",
        "title": "사랑도 통역이 되나요?",
        "meta": "소피아 코폴라 감독 · 2003",
        "awards": "감독상 · 남우주연상(빌 머리)",
        "poster": "posters/lost_in_translation_2003.jpg"
      },
      {
        "id": "american_splendor_2003",
        "title": "아메리칸 스플렌더",
        "meta": "샤리 스프링어 버만 · 로버트 풀치니 감독 · 2003",
        "awards": "여우주연상(호프 데이비스)",
        "poster": "posters/american_splendor_2003.jpg"
      },
      {
        "id": "the_secret_lives_of_dentists_2002",
        "title": "The Secret Lives of Dentists",
        "meta": "앨런 루돌프 감독 · 2002",
        "awards": "여우주연상(호프 데이비스)",
        "poster": "posters/the_secret_lives_of_dentists_2002.jpg"
      },
      {
        "id": "city_of_god_2002",
        "title": "시티 오브 갓",
        "meta": "페르난두 메이렐리스, 카티아 런드 감독 · 2002",
        "awards": "외국어영화상",
        "poster": "posters/city_of_god_2002.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-04",
    "title": "04 뉴욕 영화 비평가 협회상",
    "subtitle": "제70회 뉴욕 영화 비평가 협회상 · 2004.12",
    "shortTitle": "70회 뉴욕 영화 비평가 협회상",
    "date": "2004.12",
    "year": 2004,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "sideways_2004",
        "title": "사이드웨이",
        "meta": "알렉산더 페인 감독 · 2004",
        "awards": "작품상 · 남우주연상(폴 지어마티)",
        "poster": "posters/sideways_2004.jpg"
      },
      {
        "id": "million_dollar_baby_2004",
        "title": "밀리언 달러 베이비",
        "meta": "클린트 이스트우드 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/million_dollar_baby_2004.jpg"
      },
      {
        "id": "vera_drake_2004",
        "title": "베라 드레이크",
        "meta": "마이크 리 감독 · 2004",
        "awards": "여우주연상(이멜다 스탠턴)",
        "poster": "posters/vera_drake_2004.jpg"
      },
      {
        "id": "bad_education_2004",
        "title": "나쁜 교육",
        "meta": "페드로 알모도바르 감독 · 2004",
        "awards": "외국어영화상",
        "poster": "posters/bad_education_2004.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-05",
    "title": "05 뉴욕 영화 비평가 협회상",
    "subtitle": "제71회 뉴욕 영화 비평가 협회상 · 2005.12",
    "shortTitle": "71회 뉴욕 영화 비평가 협회상",
    "date": "2005.12",
    "year": 2005,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "brokeback_mountain_2005",
        "title": "브로크백 마운틴",
        "meta": "리안 감독 · 2005",
        "awards": "작품상 · 감독상 · 남우주연상(히스 레저)",
        "poster": "posters/brokeback_mountain_2005.jpg"
      },
      {
        "id": "walk_the_line_2005",
        "title": "앙코르",
        "meta": "제임스 맨골드 감독 · 2005",
        "awards": "여우주연상(리스 위더스푼)",
        "poster": "posters/walk_the_line_2005.jpg"
      },
      {
        "id": "2046_2004",
        "title": "2046",
        "meta": "왕가위 감독 · 2004",
        "awards": "외국어영화상",
        "poster": "posters/2046_2004.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-06",
    "title": "06 뉴욕 영화 비평가 협회상",
    "subtitle": "제72회 뉴욕 영화 비평가 협회상 · 2006.12",
    "shortTitle": "72회 뉴욕 영화 비평가 협회상",
    "date": "2006.12",
    "year": 2006,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "united_93_2006",
        "title": "플라이트 93",
        "meta": "폴 그린그래스 감독 · 2006",
        "awards": "작품상",
        "poster": "posters/united_93_2006.jpg"
      },
      {
        "id": "the_departed_2006",
        "title": "디파티드",
        "meta": "마틴 스코세이지 감독 · 2006",
        "awards": "감독상",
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
      },
      {
        "id": "army_of_shadows_2006",
        "title": "그림자 군단",
        "meta": "장피에르 멜빌 감독 · 2006",
        "awards": "외국어영화상",
        "poster": "posters/army_of_shadows_2006.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-07",
    "title": "07 뉴욕 영화 비평가 협회상",
    "subtitle": "제73회 뉴욕 영화 비평가 협회상 · 2007.12",
    "shortTitle": "73회 뉴욕 영화 비평가 협회상",
    "date": "2007.12",
    "year": 2007,
    "trophy": "nyfcc",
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
        "awards": "남우주연상(대니얼 데이루이스)",
        "poster": "posters/there_will_be_blood_2007.jpg"
      },
      {
        "id": "away_from_her_2006",
        "title": "어웨이 프롬 허",
        "meta": "세라 폴리 감독 · 2006",
        "awards": "여우주연상(줄리 크리스티)",
        "poster": "posters/away_from_her_2006.jpg"
      },
      {
        "id": "the_lives_of_others_2006",
        "title": "타인의 삶",
        "meta": "플로리안 헨켈 폰 도너스마르크 감독 · 2006",
        "awards": "외국어영화상",
        "poster": "posters/the_lives_of_others_2006.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-08",
    "title": "08 뉴욕 영화 비평가 협회상",
    "subtitle": "제74회 뉴욕 영화 비평가 협회상 · 2008.12",
    "shortTitle": "74회 뉴욕 영화 비평가 협회상",
    "date": "2008.12",
    "year": 2008,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "milk_2008",
        "title": "밀크",
        "meta": "거스 밴샌트 감독 · 2008",
        "awards": "작품상 · 남우주연상(숀 펜)",
        "poster": "posters/milk_2008.jpg"
      },
      {
        "id": "happy_go_lucky_2008",
        "title": "해피 고 럭키",
        "meta": "마이크 리 감독 · 2008",
        "awards": "감독상 · 여우주연상(샐리 호킨스)",
        "poster": "posters/happy_go_lucky_2008.jpg"
      },
      {
        "id": "4_months_3_weeks_and_2_days_2007",
        "title": "4개월, 3주... 그리고 2일",
        "meta": "크리스티안 문지우 감독 · 2007",
        "awards": "외국어영화상",
        "poster": "posters/4_months_3_weeks_and_2_days_2007.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-09",
    "title": "09 뉴욕 영화 비평가 협회상",
    "subtitle": "제75회 뉴욕 영화 비평가 협회상 · 2009.12",
    "shortTitle": "75회 뉴욕 영화 비평가 협회상",
    "date": "2009.12",
    "year": 2009,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "the_hurt_locker_2008",
        "title": "허트 로커",
        "meta": "캐스린 비글로 감독 · 2008",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_hurt_locker_2008.jpg"
      },
      {
        "id": "up_in_the_air_2009",
        "title": "인 디 에어",
        "meta": "제이슨 라이트먼 감독 · 2009",
        "awards": "남우주연상(조지 클루니)",
        "poster": "posters/up_in_the_air_2009.jpg"
      },
      {
        "id": "julie_julia_2009",
        "title": "줄리 & 줄리아",
        "meta": "노라 에프런 감독 · 2009",
        "awards": "여우주연상(메릴 스트립)",
        "poster": "posters/julie_julia_2009.jpg"
      },
      {
        "id": "summer_hours_2008",
        "title": "여름의 조각들",
        "meta": "올리비에 아사야스 감독 · 2008",
        "awards": "외국어영화상",
        "poster": "posters/summer_hours_2008.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-10",
    "title": "10 뉴욕 영화 비평가 협회상",
    "subtitle": "제76회 뉴욕 영화 비평가 협회상 · 2010.12",
    "shortTitle": "76회 뉴욕 영화 비평가 협회상",
    "date": "2010.12",
    "year": 2010,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "the_social_network_2010",
        "title": "소셜 네트워크",
        "meta": "데이비드 핀처 감독 · 2010",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "the_king_s_speech_2010",
        "title": "킹스 스피치",
        "meta": "톰 후퍼 감독 · 2010",
        "awards": "남우주연상(콜린 퍼스)",
        "poster": "posters/the_king_s_speech_2010.jpg"
      },
      {
        "id": "the_kids_are_all_right_2010",
        "title": "에브리바디 올라잇",
        "meta": "리사 촐로덴코 감독 · 2010",
        "awards": "여우주연상(아네트 베닝)",
        "poster": "posters/the_kids_are_all_right_2010.jpg"
      },
      {
        "id": "carlos_2010",
        "title": "Carlos",
        "meta": "올리비에 아사야스 감독 · 2010",
        "awards": "외국어영화상",
        "poster": "posters/carlos_2010.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-11",
    "title": "11 뉴욕 영화 비평가 협회상",
    "subtitle": "제77회 뉴욕 영화 비평가 협회상 · 2011.12",
    "shortTitle": "77회 뉴욕 영화 비평가 협회상",
    "date": "2011.12",
    "year": 2011,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "the_artist_2011",
        "title": "아티스트",
        "meta": "미셸 하자나비시우스 감독 · 2011",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_artist_2011.jpg"
      },
      {
        "id": "moneyball_2011",
        "title": "머니볼",
        "meta": "베넷 밀러 감독 · 2011",
        "awards": "남우주연상(브래드 피트)",
        "poster": "posters/moneyball_2011.jpg"
      },
      {
        "id": "the_tree_of_life_2011",
        "title": "트리 오브 라이프",
        "meta": "테런스 맬릭 감독 · 2011",
        "awards": "남우주연상(브래드 피트)",
        "poster": "posters/the_tree_of_life_2011.jpg"
      },
      {
        "id": "the_iron_lady_2011",
        "title": "철의 여인",
        "meta": "필리다 로이드 감독 · 2011",
        "awards": "여우주연상(메릴 스트립)",
        "poster": "posters/the_iron_lady_2011.jpg"
      },
      {
        "id": "a_separation_2011",
        "title": "씨민과 나데르의 별거",
        "meta": "아스가르 파르하디 감독 · 2011",
        "awards": "외국어영화상",
        "poster": "posters/a_separation_2011.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-12",
    "title": "12 뉴욕 영화 비평가 협회상",
    "subtitle": "제78회 뉴욕 영화 비평가 협회상 · 2012.12",
    "shortTitle": "78회 뉴욕 영화 비평가 협회상",
    "date": "2012.12",
    "year": 2012,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "zero_dark_thirty_2012",
        "title": "빈라덴 암살작전 - 제로 다크 서티",
        "meta": "캐스린 비글로 감독 · 2012",
        "awards": "작품상 · 감독상",
        "poster": "posters/zero_dark_thirty_2012.jpg"
      },
      {
        "id": "lincoln_2012",
        "title": "링컨",
        "meta": "스티븐 스필버그 감독 · 2012",
        "awards": "남우주연상(대니얼 데이루이스)",
        "poster": "posters/lincoln_2012.jpg"
      },
      {
        "id": "the_deep_blue_sea_2011",
        "title": "더 딥 블루 씨",
        "meta": "테렌스 데이비스 감독 · 2011",
        "awards": "여우주연상(레이철 바이스)",
        "poster": "posters/the_deep_blue_sea_2011.jpg"
      },
      {
        "id": "amour_2012",
        "title": "아무르",
        "meta": "미하엘 하네케 감독 · 2012",
        "awards": "외국어영화상",
        "poster": "posters/amour_2012.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-13",
    "title": "13 뉴욕 영화 비평가 협회상",
    "subtitle": "제79회 뉴욕 영화 비평가 협회상 · 2013.12",
    "shortTitle": "79회 뉴욕 영화 비평가 협회상",
    "date": "2013.12",
    "year": 2013,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "american_hustle_2013",
        "title": "아메리칸 허슬",
        "meta": "데이비드 O. 러셀 감독 · 2013",
        "awards": "작품상",
        "poster": "posters/american_hustle_2013.jpg"
      },
      {
        "id": "12_years_a_slave_2013",
        "title": "노예 12년",
        "meta": "스티브 매퀸 감독 · 2013",
        "awards": "감독상",
        "poster": "posters/12_years_a_slave_2013.jpg"
      },
      {
        "id": "all_is_lost_2013",
        "title": "올 이즈 로스트",
        "meta": "J.C. 챈더 감독 · 2013",
        "awards": "남우주연상(로버트 레드퍼드)",
        "poster": "posters/all_is_lost_2013.jpg"
      },
      {
        "id": "blue_jasmine_2013",
        "title": "블루 재스민",
        "meta": "우디 앨런 감독 · 2013",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/blue_jasmine_2013.jpg"
      },
      {
        "id": "blue_is_the_warmest_colour_2013",
        "title": "가장 따뜻한 색, 블루",
        "meta": "압둘라티프 케시시 감독 · 2013",
        "awards": "외국어영화상",
        "poster": "posters/blue_is_the_warmest_colour_2013.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-14",
    "title": "14 뉴욕 영화 비평가 협회상",
    "subtitle": "제80회 뉴욕 영화 비평가 협회상 · 2014.12",
    "shortTitle": "80회 뉴욕 영화 비평가 협회상",
    "date": "2014.12",
    "year": 2014,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "boyhood_2014",
        "title": "보이후드",
        "meta": "리처드 링클레이터 감독 · 2014",
        "awards": "작품상 · 감독상",
        "poster": "posters/boyhood_2014.jpg"
      },
      {
        "id": "mr_turner_2014",
        "title": "미스터 터너",
        "meta": "마이크 리 감독 · 2014",
        "awards": "남우주연상(티머시 스폴)",
        "poster": "posters/mr_turner_2014.jpg"
      },
      {
        "id": "the_immigrant_2013",
        "title": "이민자",
        "meta": "제임스 그레이 감독 · 2013",
        "awards": "여우주연상(마리옹 코티야르)",
        "poster": "posters/the_immigrant_2013.jpg"
      },
      {
        "id": "two_days_one_night_2014",
        "title": "투 데이즈 원 나잇",
        "meta": "장피에르 다르덴, 뤼크 다르덴 감독 · 2014",
        "awards": "여우주연상(마리옹 코티야르)",
        "poster": "posters/two_days_one_night_2014.jpg"
      },
      {
        "id": "ida_2013",
        "title": "이다",
        "meta": "파베우 파블리코프스키 감독 · 2013",
        "awards": "외국어영화상",
        "poster": "posters/ida_2013.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-15",
    "title": "15 뉴욕 영화 비평가 협회상",
    "subtitle": "제81회 뉴욕 영화 비평가 협회상 · 2015.12",
    "shortTitle": "81회 뉴욕 영화 비평가 협회상",
    "date": "2015.12",
    "year": 2015,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "carol_2015",
        "title": "캐롤",
        "meta": "토드 헤인즈 감독 · 2015",
        "awards": "작품상 · 감독상",
        "poster": "posters/carol_2015.jpg"
      },
      {
        "id": "spotlight_2015",
        "title": "스포트라이트",
        "meta": "토머스 매카시 감독 · 2015",
        "awards": "남우주연상(마이클 키튼)",
        "poster": "posters/spotlight_2015.jpg"
      },
      {
        "id": "brooklyn_2015",
        "title": "브루클린",
        "meta": "존 크롤리 감독 · 2015",
        "awards": "여우주연상(시얼샤 로넌)",
        "poster": "posters/brooklyn_2015.jpg"
      },
      {
        "id": "timbuktu_2014",
        "title": "팀북투",
        "meta": "아브데라만 시사코 감독 · 2014",
        "awards": "외국어영화상",
        "poster": "posters/timbuktu_2014.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-16",
    "title": "16 뉴욕 영화 비평가 협회상",
    "subtitle": "제82회 뉴욕 영화 비평가 협회상 · 2016.12",
    "shortTitle": "82회 뉴욕 영화 비평가 협회상",
    "date": "2016.12",
    "year": 2016,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "la_la_land_2016",
        "title": "라라랜드",
        "meta": "데이미언 셔젤 감독 · 2016",
        "awards": "작품상",
        "poster": "posters/la_la_land_2016.jpg"
      },
      {
        "id": "moonlight_2016",
        "title": "문라이트",
        "meta": "배리 젱킨스 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/moonlight_2016.jpg"
      },
      {
        "id": "manchester_by_the_sea_2016",
        "title": "맨체스터 바이 더 씨",
        "meta": "케네스 로너건 감독 · 2016",
        "awards": "남우주연상(케이시 애플렉)",
        "poster": "posters/manchester_by_the_sea_2016.jpg"
      },
      {
        "id": "elle_2016",
        "title": "엘르",
        "meta": "파울 페르후번 감독 · 2016",
        "awards": "여우주연상(이자벨 위페르)",
        "poster": "posters/elle_2016.jpg"
      },
      {
        "id": "toni_erdmann_2016",
        "title": "토니 에르트만",
        "meta": "마렌 아데 감독 · 2016",
        "awards": "외국어영화상",
        "poster": "posters/toni_erdmann_2016.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-17",
    "title": "17 뉴욕 영화 비평가 협회상",
    "subtitle": "제83회 뉴욕 영화 비평가 협회상 · 2017.12",
    "shortTitle": "83회 뉴욕 영화 비평가 협회상",
    "date": "2017.12",
    "year": 2017,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "lady_bird_2017",
        "title": "레이디 버드",
        "meta": "그레타 거윅 감독 · 2017",
        "awards": "작품상 · 여우주연상(시얼샤 로넌)",
        "poster": "posters/lady_bird_2017.jpg"
      },
      {
        "id": "the_florida_project_2017",
        "title": "플로리다 프로젝트",
        "meta": "션 베이커 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/the_florida_project_2017.jpg"
      },
      {
        "id": "call_me_by_your_name_2017",
        "title": "콜 미 바이 유어 네임",
        "meta": "루카 구아다니노 감독 · 2017",
        "awards": "남우주연상(티모시 샬라메)",
        "poster": "posters/call_me_by_your_name_2017.jpg"
      },
      {
        "id": "bpm_beats_per_minute_2017_2",
        "title": "BPM (Beats per Minute)",
        "meta": "로뱅 캉피요 감독 · 2017",
        "awards": "외국어영화상",
        "poster": "posters/bpm_beats_per_minute_2017_2.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-18",
    "title": "18 뉴욕 영화 비평가 협회상",
    "subtitle": "제84회 뉴욕 영화 비평가 협회상 · 2018.12",
    "shortTitle": "84회 뉴욕 영화 비평가 협회상",
    "date": "2018.12",
    "year": 2018,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "작품상 · 감독상",
        "poster": "posters/roma_2018.jpg"
      },
      {
        "id": "first_reformed_2017",
        "title": "퍼스트 리폼드",
        "meta": "폴 슈레이더 감독 · 2017",
        "awards": "남우주연상(이선 호크)",
        "poster": "posters/first_reformed_2017.jpg"
      },
      {
        "id": "support_the_girls_2018",
        "title": "그녀들을 도와줘",
        "meta": "앤드루 부잘스키 감독 · 2018",
        "awards": "여우주연상(레지나 홀)",
        "poster": "posters/support_the_girls_2018.jpg"
      },
      {
        "id": "cold_war_2018",
        "title": "콜드 워",
        "meta": "파베우 파블리코프스키 감독 · 2018",
        "awards": "외국어영화상",
        "poster": "posters/cold_war_2018.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-19",
    "title": "19 뉴욕 영화 비평가 협회상",
    "subtitle": "제85회 뉴욕 영화 비평가 협회상 · 2019.12",
    "shortTitle": "85회 뉴욕 영화 비평가 협회상",
    "date": "2019.12",
    "year": 2019,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "the_irishman_2019",
        "title": "아이리시맨",
        "meta": "마틴 스코세이지 감독 · 2019",
        "awards": "작품상",
        "poster": "posters/the_irishman_2019.jpg"
      },
      {
        "id": "uncut_gems_2019",
        "title": "언컷 젬스",
        "meta": "베니 샤프디, 조쉬 사프디 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/uncut_gems_2019.jpg"
      },
      {
        "id": "pain_and_glory_2019",
        "title": "페인 앤 글로리",
        "meta": "페드로 알모도바르 감독 · 2019",
        "awards": "남우주연상(안토니오 반데라스)",
        "poster": "posters/pain_and_glory_2019.jpg"
      },
      {
        "id": "us_2019",
        "title": "어스",
        "meta": "조던 필 감독 · 2019",
        "awards": "여우주연상(루피타 뇽오)",
        "poster": "posters/us_2019.jpg"
      },
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "외국어영화상",
        "poster": "posters/parasite_2019.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-20",
    "title": "20 뉴욕 영화 비평가 협회상",
    "subtitle": "제86회 뉴욕 영화 비평가 협회상 · 2020.12",
    "shortTitle": "86회 뉴욕 영화 비평가 협회상",
    "date": "2020.12",
    "year": 2020,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "first_cow_2019",
        "title": "퍼스트 카우",
        "meta": "켈리 라이카트 감독 · 2019",
        "awards": "작품상",
        "poster": "posters/first_cow_2019.jpg"
      },
      {
        "id": "nomadland_2020",
        "title": "노마드랜드",
        "meta": "클로이 자오 감독 · 2020",
        "awards": "감독상",
        "poster": "posters/nomadland_2020.jpg"
      },
      {
        "id": "da_5_bloods_2020",
        "title": "다 5 블러즈",
        "meta": "스파이크 리 감독 · 2020",
        "awards": "남우주연상(델로이 린도)",
        "poster": "posters/da_5_bloods_2020.jpg"
      },
      {
        "id": "never_rarely_sometimes_always_2020",
        "title": "네버 레얼리 썸타임즈 올웨이즈",
        "meta": "일라이자 히트먼 감독 · 2020",
        "awards": "여우주연상(시드니 플래니건)",
        "poster": "posters/never_rarely_sometimes_always_2020.jpg"
      },
      {
        "id": "bacurau_2019",
        "title": "바쿠라우",
        "meta": "클레베르 멘돈사 필류 감독 · 2019",
        "awards": "외국어영화상",
        "poster": "posters/bacurau_2019.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-21",
    "title": "21 뉴욕 영화 비평가 협회상",
    "subtitle": "제87회 뉴욕 영화 비평가 협회상 · 2021.12",
    "shortTitle": "87회 뉴욕 영화 비평가 협회상",
    "date": "2021.12",
    "year": 2021,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "drive_my_car_2021",
        "title": "내 차를 운전",
        "meta": "하마구치 류스케 감독 · 2021",
        "awards": "작품상",
        "poster": "posters/drive_my_car_2021.jpg"
      },
      {
        "id": "the_power_of_the_dog_2021",
        "title": "파워 오브 도그",
        "meta": "제인 캠피언 감독 · 2021",
        "awards": "감독상 · 남우주연상(베네딕트 컴버배치)",
        "poster": "posters/the_power_of_the_dog_2021.jpg"
      },
      {
        "id": "house_of_gucci_2021",
        "title": "하우스 오브 구찌",
        "meta": "리들리 스콧 감독 · 2021",
        "awards": "여우주연상(레이디 가가)",
        "poster": "posters/house_of_gucci_2021.jpg"
      },
      {
        "id": "the_worst_person_in_the_world_2021",
        "title": "사랑할 땐 누구나 최악이 된다",
        "meta": "요아킴 트리에르 감독 · 2021",
        "awards": "외국어영화상",
        "poster": "posters/the_worst_person_in_the_world_2021.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-22",
    "title": "22 뉴욕 영화 비평가 협회상",
    "subtitle": "제88회 뉴욕 영화 비평가 협회상 · 2022.12",
    "shortTitle": "88회 뉴욕 영화 비평가 협회상",
    "date": "2022.12",
    "year": 2022,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "tar_2022",
        "title": "타르",
        "meta": "토드 필드 감독 · 2022",
        "awards": "작품상 · 여우주연상(케이트 블란쳇)",
        "poster": "posters/tar_2022.jpg"
      },
      {
        "id": "rrr_2022",
        "title": "RRR: 라이즈 로어 리볼트",
        "meta": "S. S. 라자몰리 감독 · 2022",
        "awards": "감독상",
        "poster": "posters/rrr_2022.jpg"
      },
      {
        "id": "after_yang_2021",
        "title": "애프터 양",
        "meta": "코고나다 감독 · 2021",
        "awards": "남우주연상(콜린 패럴)",
        "poster": "posters/after_yang_2021.jpg"
      },
      {
        "id": "the_banshees_of_inisherin_2022",
        "title": "더 밴쉬즈 오브 이니셔린",
        "meta": "마틴 맥도나 감독 · 2022",
        "awards": "남우주연상(콜린 패럴)",
        "poster": "posters/the_banshees_of_inisherin_2022.jpg"
      },
      {
        "id": "eo_2022",
        "title": "EO",
        "meta": "예지 스콜리모프스키 감독 · 2022",
        "awards": "외국어영화상",
        "poster": "posters/eo_2022.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-23",
    "title": "23 뉴욕 영화 비평가 협회상",
    "subtitle": "제89회 뉴욕 영화 비평가 협회상 · 2023.12",
    "shortTitle": "89회 뉴욕 영화 비평가 협회상",
    "date": "2023.12",
    "year": 2023,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "killers_of_the_flower_moon_2023",
        "title": "플라워 킬링 문",
        "meta": "마틴 스코세이지 감독 · 2023",
        "awards": "작품상 · 여우주연상(릴리 글래드스턴)",
        "poster": "posters/killers_of_the_flower_moon_2023.jpg"
      },
      {
        "id": "oppenheimer_2023",
        "title": "오펜하이머",
        "meta": "크리스토퍼 놀런 감독 · 2023",
        "awards": "감독상",
        "poster": "posters/oppenheimer_2023.jpg"
      },
      {
        "id": "passages_2023",
        "title": "패시지스",
        "meta": "아이라 잭스 감독 · 2023",
        "awards": "남우주연상(프란츠 로고프스키)",
        "poster": "posters/passages_2023.jpg"
      },
      {
        "id": "anatomy_of_a_fall_2023",
        "title": "추락의 해부",
        "meta": "쥐스틴 트리에 감독 · 2023",
        "awards": "외국어영화상",
        "poster": "posters/anatomy_of_a_fall_2023.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-24",
    "title": "24 뉴욕 영화 비평가 협회상",
    "subtitle": "제90회 뉴욕 영화 비평가 협회상 · 2024.12",
    "shortTitle": "90회 뉴욕 영화 비평가 협회상",
    "date": "2024.12",
    "year": 2024,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "the_brutalist_2024",
        "title": "브루탈리스트",
        "meta": "브레이디 코베이 감독 · 2024",
        "awards": "작품상 · 남우주연상(에이드리언 브로디)",
        "poster": "posters/the_brutalist_2024.jpg"
      },
      {
        "id": "nickel_boys_2024",
        "title": "니클의 소년들",
        "meta": "RaMell Ross 감독 · 2024",
        "awards": "감독상",
        "poster": "posters/nickel_boys_2024.jpg"
      },
      {
        "id": "hard_truths_2024",
        "title": "하드 트루스",
        "meta": "마이크 리 감독 · 2024",
        "awards": "여우주연상(마리애나 장 밥티스트)",
        "poster": "posters/hard_truths_2024.jpg"
      },
      {
        "id": "all_we_imagine_as_light_2024",
        "title": "빛으로 상상하는 모든 것",
        "meta": "파얄 카파디아 감독 · 2024",
        "awards": "외국어영화상",
        "poster": "posters/all_we_imagine_as_light_2024.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-25",
    "title": "25 뉴욕 영화 비평가 협회상",
    "subtitle": "제91회 뉴욕 영화 비평가 협회상 · 2025.12",
    "shortTitle": "91회 뉴욕 영화 비평가 협회상",
    "date": "2025.12",
    "year": 2025,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "one_battle",
        "title": "원 배틀 애프터 어나더",
        "meta": "폴 토마스 앤더슨 감독 · 2025",
        "awards": "작품상",
        "poster": "posters/one_battle.jpg"
      },
      {
        "id": "it_was_just_an_accident_2025",
        "title": "It Was Just an Accident",
        "meta": "자파르 파나히 감독 · 2025",
        "awards": "감독상",
        "poster": "posters/it_was_just_an_accident_2025.jpg"
      },
      {
        "id": "the_secret_agent_2025",
        "title": "The Secret Agent",
        "meta": "클레베르 멘돈사 필류 감독 · 2025",
        "awards": "남우주연상(바그네르 모라) · 외국어영화상",
        "poster": "posters/the_secret_agent_2025.jpg"
      },
      {
        "id": "if_i_had_legs_i_d_kick_you_2025",
        "title": "다리가 있다면 너를 걷어찰거야",
        "meta": "메리 브론스타인 감독 · 2025",
        "awards": "여우주연상(로즈 번)",
        "poster": "posters/if_i_had_legs_i_d_kick_you_2025.jpg"
      }
    ]
  },
  {
    "id": "nyfcc-26",
    "title": "26 뉴욕 영화 비평가 협회상",
    "subtitle": "제92회 뉴욕 영화 비평가 협회상 · 2026.12",
    "shortTitle": "92회 뉴욕 영화 비평가 협회상",
    "date": "2026.12",
    "year": 2026,
    "trophy": "nyfcc",
    "movies": [
      {
        "id": "you_can_see_everything_2026",
        "title": "유 캔 씨 에브리씽",
        "meta": "Lance Oppenheim, 네이선 필더 감독 · 2026",
        "awards": "작품상",
        "poster": "posters/you_can_see_everything_2026.jpg"
      },
      {
        "id": "paper_tiger_2026",
        "title": "페이퍼 타이거",
        "meta": "제임스 그레이 감독 · 2026",
        "awards": "감독상",
        "poster": "posters/paper_tiger_2026.jpg"
      },
      {
        "id": "the_only_living_pickpocket_in_new_york_2026",
        "title": "The Only Living Pickpocket In New York",
        "meta": "노아 시건 감독 · 2026",
        "awards": "남우주연상(존 터투로)",
        "poster": "posters/the_only_living_pickpocket_in_new_york_2026.jpg"
      },
      {
        "id": "possible_love",
        "title": "가능한 사랑",
        "meta": "이창동 감독 · 2026",
        "awards": "여우주연상(전도연)",
        "poster": "posters/possible_love.jpg"
      },
      {
        "id": "all_of_a_sudden_2026",
        "title": "갑자기 병세가 악화되다",
        "meta": "하마구치 류스케 감독 · 2026",
        "awards": "외국어영화상",
        "poster": "posters/all_of_a_sudden_2026.jpg"
      }
    ]
  },
  {
    "id": "lafca-90",
    "title": "90 LA 영화 비평가 협회상",
    "subtitle": "제16회 LA 영화 비평가 협회상 · 1990.12",
    "shortTitle": "16회 LA 영화 비평가 협회상",
    "date": "1990.12",
    "year": 1990,
    "trophy": "lafca",
    "movies": [
      {
        "id": "goodfellas_1990",
        "title": "좋은 친구들",
        "meta": "마틴 스코세이지 감독 · 1990",
        "awards": "작품상 · 감독상",
        "poster": "posters/goodfellas_1990.jpg"
      },
      {
        "id": "reversal_of_fortune_1990",
        "title": "행운의 반전",
        "meta": "바르베 슈뢰더 감독 · 1990",
        "awards": "남우주연상(제러미 아이언스)",
        "poster": "posters/reversal_of_fortune_1990.jpg"
      },
      {
        "id": "the_grifters_1990",
        "title": "그리프터스",
        "meta": "스티븐 프리어스 감독 · 1990",
        "awards": "여우주연상(앤젤리카 휴스턴)",
        "poster": "posters/the_grifters_1990.jpg"
      },
      {
        "id": "the_witches_1990",
        "title": "마녀와 루크",
        "meta": "니컬러스 로그 감독 · 1990",
        "awards": "여우주연상(앤젤리카 휴스턴)",
        "poster": "posters/the_witches_1990.jpg"
      },
      {
        "id": "life_and_nothing_but_1989",
        "title": "라이프 앤 낫씽 벗",
        "meta": "베르트랑 타베르니에 감독 · 1989",
        "awards": "외국어영화상",
        "poster": "posters/life_and_nothing_but_1989.jpg"
      }
    ]
  },
  {
    "id": "lafca-91",
    "title": "91 LA 영화 비평가 협회상",
    "subtitle": "제17회 LA 영화 비평가 협회상 · 1991.12",
    "shortTitle": "17회 LA 영화 비평가 협회상",
    "date": "1991.12",
    "year": 1991,
    "trophy": "lafca",
    "movies": [
      {
        "id": "bugsy_1991",
        "title": "벅시",
        "meta": "배리 레빈슨 감독 · 1991",
        "awards": "작품상 · 감독상",
        "poster": "posters/bugsy_1991.jpg"
      },
      {
        "id": "the_prince_of_tides_1991",
        "title": "사랑과 추억",
        "meta": "바브라 스트라이샌드 감독 · 1991",
        "awards": "남우주연상(닉 놀티)",
        "poster": "posters/the_prince_of_tides_1991.jpg"
      },
      {
        "id": "the_fisher_king_1991",
        "title": "피셔 킹",
        "meta": "테리 길리엄 감독 · 1991",
        "awards": "여우주연상(머세이디스 룰)",
        "poster": "posters/the_fisher_king_1991.jpg"
      },
      {
        "id": "la_belle_noiseuse_1991",
        "title": "누드 모델",
        "meta": "자크 리베트 감독 · 1991",
        "awards": "외국어영화상",
        "poster": "posters/la_belle_noiseuse_1991.jpg"
      }
    ]
  },
  {
    "id": "lafca-92",
    "title": "92 LA 영화 비평가 협회상",
    "subtitle": "제18회 LA 영화 비평가 협회상 · 1992.12",
    "shortTitle": "18회 LA 영화 비평가 협회상",
    "date": "1992.12",
    "year": 1992,
    "trophy": "lafca",
    "movies": [
      {
        "id": "unforgiven_1992",
        "title": "용서받지 못한 자 (Unforgiven)",
        "meta": "클린트 이스트우드 감독 · 1992",
        "awards": "작품상 · 감독상 · 남우주연상(클린트 이스트우드)",
        "poster": "posters/unforgiven_1992.jpg"
      },
      {
        "id": "howards_end_1992",
        "title": "하워즈 엔드",
        "meta": "제임스 아이보리 감독 · 1992",
        "awards": "여우주연상(에마 톰프슨)",
        "poster": "posters/howards_end_1992.jpg"
      },
      {
        "id": "the_crying_game_1992",
        "title": "크라잉 게임",
        "meta": "닐 조던 감독 · 1992",
        "awards": "외국어영화상",
        "poster": "posters/the_crying_game_1992.jpg"
      }
    ]
  },
  {
    "id": "lafca-93",
    "title": "93 LA 영화 비평가 협회상",
    "subtitle": "제19회 LA 영화 비평가 협회상 · 1993.12",
    "shortTitle": "19회 LA 영화 비평가 협회상",
    "date": "1993.12",
    "year": 1993,
    "trophy": "lafca",
    "movies": [
      {
        "id": "schindler_s_list_1993",
        "title": "쉰들러 리스트",
        "meta": "스티븐 스필버그 감독 · 1993",
        "awards": "작품상",
        "poster": "posters/schindler_s_list_1993.jpg"
      },
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "감독상 · 여우주연상(홀리 헌터)",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "the_remains_of_the_day_1993",
        "title": "남아있는 나날",
        "meta": "제임스 아이보리 감독 · 1993",
        "awards": "남우주연상(앤서니 홉킨스)",
        "poster": "posters/the_remains_of_the_day_1993.jpg"
      },
      {
        "id": "shadowlands_1993",
        "title": "샤도우랜드",
        "meta": "리처드 애튼버러 감독 · 1993",
        "awards": "남우주연상(앤서니 홉킨스)",
        "poster": "posters/shadowlands_1993.jpg"
      },
      {
        "id": "farewell_my_concubine_1993",
        "title": "패왕별희",
        "meta": "천카이거 감독 · 1993",
        "awards": "외국어영화상",
        "poster": "posters/farewell_my_concubine_1993.jpg"
      }
    ]
  },
  {
    "id": "lafca-94",
    "title": "94 LA 영화 비평가 협회상",
    "subtitle": "제20회 LA 영화 비평가 협회상 · 1994.12",
    "shortTitle": "20회 LA 영화 비평가 협회상",
    "date": "1994.12",
    "year": 1994,
    "trophy": "lafca",
    "movies": [
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "작품상 · 감독상 · 남우주연상(존 트라볼타)",
        "poster": "posters/pulp_fiction_1994.jpg"
      },
      {
        "id": "blue_sky_1994",
        "title": "블루 스카이",
        "meta": "토니 리처드슨 감독 · 1994",
        "awards": "여우주연상(제시카 랭)",
        "poster": "posters/blue_sky_1994.jpg"
      },
      {
        "id": "three_colours_red_1994",
        "title": "세 가지 색: 레드",
        "meta": "크지슈토프 키에실로브스키 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/three_colours_red_1994.jpg"
      }
    ]
  },
  {
    "id": "lafca-95",
    "title": "95 LA 영화 비평가 협회상",
    "subtitle": "제21회 LA 영화 비평가 협회상 · 1995.12",
    "shortTitle": "21회 LA 영화 비평가 협회상",
    "date": "1995.12",
    "year": 1995,
    "trophy": "lafca",
    "movies": [
      {
        "id": "leaving_las_vegas_1995",
        "title": "라스베가스를 떠나며",
        "meta": "마이크 피기스 감독 · 1995",
        "awards": "작품상 · 감독상 · 남우주연상(니콜라스 케이지) · 여우주연상(엘리자베스 슈)",
        "poster": "posters/leaving_las_vegas_1995.jpg"
      },
      {
        "id": "wild_reeds_1994",
        "title": "야생 갈대",
        "meta": "앙드레 테시네 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/wild_reeds_1994.jpg"
      }
    ]
  },
  {
    "id": "lafca-96",
    "title": "96 LA 영화 비평가 협회상",
    "subtitle": "제22회 LA 영화 비평가 협회상 · 1996.12",
    "shortTitle": "22회 LA 영화 비평가 협회상",
    "date": "1996.12",
    "year": 1996,
    "trophy": "lafca",
    "movies": [
      {
        "id": "secrets_lies_1996",
        "title": "비밀과 거짓말",
        "meta": "마이크 리 감독 · 1996",
        "awards": "작품상 · 감독상 · 여우주연상(브렌다 블레신)",
        "poster": "posters/secrets_lies_1996.jpg"
      },
      {
        "id": "shine_1996",
        "title": "샤인",
        "meta": "스콧 힉스 감독 · 1996",
        "awards": "남우주연상(제프리 러시)",
        "poster": "posters/shine_1996.jpg"
      },
      {
        "id": "la_ceremonie_1995",
        "title": "의식",
        "meta": "클로드 샤브롤 감독 · 1995",
        "awards": "외국어영화상",
        "poster": "posters/la_ceremonie_1995.jpg"
      }
    ]
  },
  {
    "id": "lafca-97",
    "title": "97 LA 영화 비평가 협회상",
    "subtitle": "제23회 LA 영화 비평가 협회상 · 1997.12",
    "shortTitle": "23회 LA 영화 비평가 협회상",
    "date": "1997.12",
    "year": 1997,
    "trophy": "lafca",
    "movies": [
      {
        "id": "l_a_confidential_1997",
        "title": "LA 컨피덴셜",
        "meta": "커티스 핸슨 감독 · 1997",
        "awards": "작품상 · 감독상",
        "poster": "posters/l_a_confidential_1997.jpg"
      },
      {
        "id": "the_apostle_1997",
        "title": "사도",
        "meta": "로버트 듀발 감독 · 1997",
        "awards": "남우주연상(로버트 듀발)",
        "poster": "posters/the_apostle_1997.jpg"
      },
      {
        "id": "the_wings_of_the_dove_1997",
        "title": "도브",
        "meta": "이언 소프틀리 감독 · 1997",
        "awards": "여우주연상(헬레나 보넘 카터)",
        "poster": "posters/the_wings_of_the_dove_1997.jpg"
      },
      {
        "id": "la_promesse_1996",
        "title": "La Promesse",
        "meta": "뤼크 다르덴, 장피에르 다르덴 감독 · 1996",
        "awards": "외국어영화상",
        "poster": "posters/la_promesse_1996.jpg"
      }
    ]
  },
  {
    "id": "lafca-98",
    "title": "98 LA 영화 비평가 협회상",
    "subtitle": "제24회 LA 영화 비평가 협회상 · 1998.12",
    "shortTitle": "24회 LA 영화 비평가 협회상",
    "date": "1998.12",
    "year": 1998,
    "trophy": "lafca",
    "movies": [
      {
        "id": "saving_private_ryan_1998",
        "title": "라이언 일병 구하기",
        "meta": "스티븐 스필버그 감독 · 1998",
        "awards": "작품상 · 감독상",
        "poster": "posters/saving_private_ryan_1998.jpg"
      },
      {
        "id": "gods_and_monsters_1998",
        "title": "갓 앤 몬스터",
        "meta": "빌 콘던 감독 · 1998",
        "awards": "남우주연상(이언 매켈런)",
        "poster": "posters/gods_and_monsters_1998.jpg"
      },
      {
        "id": "central_station_1998",
        "title": "중앙역",
        "meta": "바우테르 살리스 감독 · 1998",
        "awards": "여우주연상(페르난다 몬테네그루)",
        "poster": "posters/central_station_1998.jpg"
      },
      {
        "id": "high_art_1998",
        "title": "High Art",
        "meta": "리사 촐로덴코 감독 · 1998",
        "awards": "여우주연상(앨리 시디)",
        "poster": "posters/high_art_1998.jpg"
      },
      {
        "id": "the_celebration_1998",
        "title": "셀레브레이션",
        "meta": "토마스 빈터베르 감독 · 1998",
        "awards": "외국어영화상",
        "poster": "posters/the_celebration_1998.jpg"
      }
    ]
  },
  {
    "id": "lafca-99",
    "title": "99 LA 영화 비평가 협회상",
    "subtitle": "제25회 LA 영화 비평가 협회상 · 1999.12",
    "shortTitle": "25회 LA 영화 비평가 협회상",
    "date": "1999.12",
    "year": 1999,
    "trophy": "lafca",
    "movies": [
      {
        "id": "the_insider_1999",
        "title": "인사이더",
        "meta": "마이클 맨 감독 · 1999",
        "awards": "작품상 · 남우주연상(러셀 크로)",
        "poster": "posters/the_insider_1999.jpg"
      },
      {
        "id": "american_beauty_1999",
        "title": "아메리칸 뷰티",
        "meta": "샘 멘디스 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/american_beauty_1999.jpg"
      },
      {
        "id": "boys_don_t_cry_1999",
        "title": "소년은 울지 않는다",
        "meta": "킴벌리 피어스 감독 · 1999",
        "awards": "여우주연상(힐러리 스왱크)",
        "poster": "posters/boys_don_t_cry_1999.jpg"
      },
      {
        "id": "all_about_my_mother_1999",
        "title": "내 어머니의 모든 것",
        "meta": "페드로 알모도바르 감독 · 1999",
        "awards": "외국어영화상",
        "poster": "posters/all_about_my_mother_1999.jpg"
      }
    ]
  },
  {
    "id": "lafca-00",
    "title": "00 LA 영화 비평가 협회상",
    "subtitle": "제26회 LA 영화 비평가 협회상 · 2000.12",
    "shortTitle": "26회 LA 영화 비평가 협회상",
    "date": "2000.12",
    "year": 2000,
    "trophy": "lafca",
    "movies": [
      {
        "id": "crouching_tiger_hidden_dragon_2000",
        "title": "와호장룡",
        "meta": "리안 감독 · 2000",
        "awards": "작품상",
        "poster": "posters/crouching_tiger_hidden_dragon_2000.jpg"
      },
      {
        "id": "erin_brockovich_2000",
        "title": "에린 브로코비치",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "감독상 · 여우주연상(줄리아 로버츠)",
        "poster": "posters/erin_brockovich_2000.jpg"
      },
      {
        "id": "traffic_2000",
        "title": "트래픽",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/traffic_2000.jpg"
      },
      {
        "id": "wonder_boys_2000",
        "title": "원더 보이즈",
        "meta": "커티스 핸슨 감독 · 2000",
        "awards": "남우주연상(마이클 더글러스)",
        "poster": "posters/wonder_boys_2000.jpg"
      },
      {
        "id": "yi_yi_2000",
        "title": "하나 그리고 둘",
        "meta": "에드워드 양 감독 · 2000",
        "awards": "외국어영화상",
        "poster": "posters/yi_yi_2000.jpg"
      }
    ]
  },
  {
    "id": "lafca-01",
    "title": "01 LA 영화 비평가 협회상",
    "subtitle": "제27회 LA 영화 비평가 협회상 · 2001.12",
    "shortTitle": "27회 LA 영화 비평가 협회상",
    "date": "2001.12",
    "year": 2001,
    "trophy": "lafca",
    "movies": [
      {
        "id": "in_the_bedroom_2001",
        "title": "침실에서",
        "meta": "토드 필드 감독 · 2001",
        "awards": "작품상 · 여우주연상(시시 스파이섹)",
        "poster": "posters/in_the_bedroom_2001.jpg"
      },
      {
        "id": "mulholland_drive_2001",
        "title": "멀홀랜드 드라이브",
        "meta": "데이비드 린치 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/mulholland_drive_2001.jpg"
      },
      {
        "id": "training_day_2001",
        "title": "트레이닝 데이",
        "meta": "앤트완 퓨콰 감독 · 2001",
        "awards": "남우주연상(덴절 워싱턴)",
        "poster": "posters/training_day_2001.jpg"
      },
      {
        "id": "no_man_s_land_2001",
        "title": "노 맨스 랜드",
        "meta": "다니스 타노비치 감독 · 2001",
        "awards": "외국어영화상",
        "poster": "posters/no_man_s_land_2001.jpg"
      }
    ]
  },
  {
    "id": "lafca-02",
    "title": "02 LA 영화 비평가 협회상",
    "subtitle": "제28회 LA 영화 비평가 협회상 · 2002.12",
    "shortTitle": "28회 LA 영화 비평가 협회상",
    "date": "2002.12",
    "year": 2002,
    "trophy": "lafca",
    "movies": [
      {
        "id": "about_schmidt_2002",
        "title": "어바웃 슈미트",
        "meta": "알렉산더 페인 감독 · 2002",
        "awards": "작품상 · 남우주연상(잭 니콜슨)",
        "poster": "posters/about_schmidt_2002.jpg"
      },
      {
        "id": "talk_to_her_2002",
        "title": "그녀에게",
        "meta": "페드로 알모도바르 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/talk_to_her_2002.jpg"
      },
      {
        "id": "gangs_of_new_york_2002",
        "title": "갱스 오브 뉴욕",
        "meta": "마틴 스코세이지 감독 · 2002",
        "awards": "남우주연상(대니얼 데이루이스)",
        "poster": "posters/gangs_of_new_york_2002.jpg"
      },
      {
        "id": "far_from_heaven_2002",
        "title": "파 프롬 헤븐",
        "meta": "토드 헤인즈 감독 · 2002",
        "awards": "여우주연상(줄리앤 무어)",
        "poster": "posters/far_from_heaven_2002.jpg"
      },
      {
        "id": "the_hours_2002",
        "title": "디 아워스",
        "meta": "스티븐 돌드리 감독 · 2002",
        "awards": "여우주연상(줄리앤 무어)",
        "poster": "posters/the_hours_2002.jpg"
      },
      {
        "id": "y_tu_mama_tambien_2001",
        "title": "이 투 마마",
        "meta": "알폰소 쿠아론 감독 · 2001",
        "awards": "외국어영화상",
        "poster": "posters/y_tu_mama_tambien_2001.jpg"
      }
    ]
  },
  {
    "id": "lafca-03",
    "title": "03 LA 영화 비평가 협회상",
    "subtitle": "제29회 LA 영화 비평가 협회상 · 2003.12",
    "shortTitle": "29회 LA 영화 비평가 협회상",
    "date": "2003.12",
    "year": 2003,
    "trophy": "lafca",
    "movies": [
      {
        "id": "american_splendor_2003",
        "title": "아메리칸 스플렌더",
        "meta": "샤리 스프링어 버만 · 로버트 풀치니 감독 · 2003",
        "awards": "작품상",
        "poster": "posters/american_splendor_2003.jpg"
      },
      {
        "id": "the_lord_of_the_rings_the_return_of_the_king_2003",
        "title": "반지의 제왕: 왕의 귀환",
        "meta": "피터 잭슨 감독 · 2003",
        "awards": "감독상",
        "poster": "posters/the_lord_of_the_rings_the_return_of_the_king_2003.jpg"
      },
      {
        "id": "lost_in_translation_2003",
        "title": "사랑도 통역이 되나요?",
        "meta": "소피아 코폴라 감독 · 2003",
        "awards": "남우주연상(빌 머리)",
        "poster": "posters/lost_in_translation_2003.jpg"
      },
      {
        "id": "21_grams_2003",
        "title": "21그램",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2003",
        "awards": "여우주연상(나오미 와츠)",
        "poster": "posters/21_grams_2003.jpg"
      },
      {
        "id": "the_man_on_the_train_2002",
        "title": "기차를 타고 온 남자",
        "meta": "파트리스 르콩트 감독 · 2002",
        "awards": "외국어영화상",
        "poster": "posters/the_man_on_the_train_2002.jpg"
      }
    ]
  },
  {
    "id": "lafca-04",
    "title": "04 LA 영화 비평가 협회상",
    "subtitle": "제30회 LA 영화 비평가 협회상 · 2004.12",
    "shortTitle": "30회 LA 영화 비평가 협회상",
    "date": "2004.12",
    "year": 2004,
    "trophy": "lafca",
    "movies": [
      {
        "id": "sideways_2004",
        "title": "사이드웨이",
        "meta": "알렉산더 페인 감독 · 2004",
        "awards": "작품상 · 감독상",
        "poster": "posters/sideways_2004.jpg"
      },
      {
        "id": "kinsey_2004",
        "title": "킨제이 보고서",
        "meta": "빌 콘던 감독 · 2004",
        "awards": "남우주연상(리암 니슨)",
        "poster": "posters/kinsey_2004.jpg"
      },
      {
        "id": "vera_drake_2004",
        "title": "베라 드레이크",
        "meta": "마이크 리 감독 · 2004",
        "awards": "여우주연상(이멜다 스탠턴)",
        "poster": "posters/vera_drake_2004.jpg"
      },
      {
        "id": "house_of_flying_daggers_2004",
        "title": "연인",
        "meta": "장이머우 감독 · 2004",
        "awards": "외국어영화상",
        "poster": "posters/house_of_flying_daggers_2004.jpg"
      }
    ]
  },
  {
    "id": "lafca-05",
    "title": "05 LA 영화 비평가 협회상",
    "subtitle": "제31회 LA 영화 비평가 협회상 · 2005.12",
    "shortTitle": "31회 LA 영화 비평가 협회상",
    "date": "2005.12",
    "year": 2005,
    "trophy": "lafca",
    "movies": [
      {
        "id": "brokeback_mountain_2005",
        "title": "브로크백 마운틴",
        "meta": "리안 감독 · 2005",
        "awards": "작품상 · 감독상",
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
        "id": "down_to_the_bone_2004",
        "title": "Down to the Bone",
        "meta": "데브라 그레닉 감독 · 2004",
        "awards": "여우주연상(베라 파미가)",
        "poster": "posters/down_to_the_bone_2004.jpg"
      },
      {
        "id": "cache_2005",
        "title": "히든",
        "meta": "미하엘 하네케 감독 · 2005",
        "awards": "외국어영화상",
        "poster": "posters/cache_2005.jpg"
      }
    ]
  },
  {
    "id": "lafca-06",
    "title": "06 LA 영화 비평가 협회상",
    "subtitle": "제32회 LA 영화 비평가 협회상 · 2006.12",
    "shortTitle": "32회 LA 영화 비평가 협회상",
    "date": "2006.12",
    "year": 2006,
    "trophy": "lafca",
    "movies": [
      {
        "id": "letters_from_iwo_jima_2006",
        "title": "이오지마에서 온 편지",
        "meta": "클린트 이스트우드 감독 · 2006",
        "awards": "작품상",
        "poster": "posters/letters_from_iwo_jima_2006.jpg"
      },
      {
        "id": "united_93_2006",
        "title": "플라이트 93",
        "meta": "폴 그린그래스 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/united_93_2006.jpg"
      },
      {
        "id": "borat_2006",
        "title": "보랏: 카자흐스탄 킹카의 미국 문화 빨아들이기",
        "meta": "래리 찰스 감독 · 2006",
        "awards": "남우주연상(사샤 바론 코헨)",
        "poster": "posters/borat_2006.jpg"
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
      },
      {
        "id": "the_lives_of_others_2006",
        "title": "타인의 삶",
        "meta": "플로리안 헨켈 폰 도너스마르크 감독 · 2006",
        "awards": "외국어영화상",
        "poster": "posters/the_lives_of_others_2006.jpg"
      }
    ]
  },
  {
    "id": "lafca-07",
    "title": "07 LA 영화 비평가 협회상",
    "subtitle": "제33회 LA 영화 비평가 협회상 · 2007.12",
    "shortTitle": "33회 LA 영화 비평가 협회상",
    "date": "2007.12",
    "year": 2007,
    "trophy": "lafca",
    "movies": [
      {
        "id": "there_will_be_blood_2007",
        "title": "데어 윌 비 블러드",
        "meta": "폴 토머스 앤더슨 감독 · 2007",
        "awards": "작품상 · 감독상 · 남우주연상(대니얼 데이루이스)",
        "poster": "posters/there_will_be_blood_2007.jpg"
      },
      {
        "id": "la_vie_en_rose_2007",
        "title": "라 비 앙 로즈",
        "meta": "올리비에 다한 감독 · 2007",
        "awards": "여우주연상(마리옹 코티야르)",
        "poster": "posters/la_vie_en_rose_2007.jpg"
      },
      {
        "id": "4_months_3_weeks_and_2_days_2007",
        "title": "4개월, 3주... 그리고 2일",
        "meta": "크리스티안 문지우 감독 · 2007",
        "awards": "외국어영화상",
        "poster": "posters/4_months_3_weeks_and_2_days_2007.jpg"
      }
    ]
  },
  {
    "id": "lafca-08",
    "title": "08 LA 영화 비평가 협회상",
    "subtitle": "제34회 LA 영화 비평가 협회상 · 2008.12",
    "shortTitle": "34회 LA 영화 비평가 협회상",
    "date": "2008.12",
    "year": 2008,
    "trophy": "lafca",
    "movies": [
      {
        "id": "wall_e_2008",
        "title": "월-E",
        "meta": "앤드루 스탠턴 감독 · 2008",
        "awards": "작품상",
        "poster": "posters/wall_e_2008.jpg"
      },
      {
        "id": "slumdog_millionaire_2008",
        "title": "슬럼독 밀리어네어",
        "meta": "대니 보일, Loveleen Tandan 감독 · 2008",
        "awards": "감독상",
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
        "id": "happy_go_lucky_2008",
        "title": "해피 고 럭키",
        "meta": "마이크 리 감독 · 2008",
        "awards": "여우주연상(샐리 호킨스)",
        "poster": "posters/happy_go_lucky_2008.jpg"
      },
      {
        "id": "still_life_2006",
        "title": "스틸 라이프",
        "meta": "지아장커 감독 · 2006",
        "awards": "외국어영화상",
        "poster": "posters/still_life_2006.jpg"
      }
    ]
  },
  {
    "id": "lafca-09",
    "title": "09 LA 영화 비평가 협회상",
    "subtitle": "제35회 LA 영화 비평가 협회상 · 2009.12",
    "shortTitle": "35회 LA 영화 비평가 협회상",
    "date": "2009.12",
    "year": 2009,
    "trophy": "lafca",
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
        "id": "seraphine_2008",
        "title": "세라핀",
        "meta": "마르탱 프로보스트 감독 · 2008",
        "awards": "여우주연상(욜랑드 모로)",
        "poster": "posters/seraphine_2008.jpg"
      },
      {
        "id": "summer_hours_2008",
        "title": "여름의 조각들",
        "meta": "올리비에 아사야스 감독 · 2008",
        "awards": "외국어영화상",
        "poster": "posters/summer_hours_2008.jpg"
      }
    ]
  },
  {
    "id": "lafca-10",
    "title": "10 LA 영화 비평가 협회상",
    "subtitle": "제36회 LA 영화 비평가 협회상 · 2010.12",
    "shortTitle": "36회 LA 영화 비평가 협회상",
    "date": "2010.12",
    "year": 2010,
    "trophy": "lafca",
    "movies": [
      {
        "id": "the_social_network_2010",
        "title": "소셜 네트워크",
        "meta": "데이비드 핀처 감독 · 2010",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "carlos_2010",
        "title": "Carlos",
        "meta": "올리비에 아사야스 감독 · 2010",
        "awards": "감독상 · 외국어영화상",
        "poster": "posters/carlos_2010.jpg"
      },
      {
        "id": "the_king_s_speech_2010",
        "title": "킹스 스피치",
        "meta": "톰 후퍼 감독 · 2010",
        "awards": "남우주연상(콜린 퍼스)",
        "poster": "posters/the_king_s_speech_2010.jpg"
      },
      {
        "id": "mother_2009",
        "title": "마더",
        "meta": "봉준호 감독 · 2009",
        "awards": "여우주연상(김혜자)",
        "poster": "posters/mother_2009.jpg"
      }
    ]
  },
  {
    "id": "lafca-11",
    "title": "11 LA 영화 비평가 협회상",
    "subtitle": "제37회 LA 영화 비평가 협회상 · 2011.12",
    "shortTitle": "37회 LA 영화 비평가 협회상",
    "date": "2011.12",
    "year": 2011,
    "trophy": "lafca",
    "movies": [
      {
        "id": "the_descendants_2011",
        "title": "디센던트",
        "meta": "알렉산더 페인 감독 · 2011",
        "awards": "작품상",
        "poster": "posters/the_descendants_2011.jpg"
      },
      {
        "id": "the_tree_of_life_2011",
        "title": "트리 오브 라이프",
        "meta": "테런스 맬릭 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/the_tree_of_life_2011.jpg"
      },
      {
        "id": "a_dangerous_method_2011",
        "title": "데인저러스 메소드",
        "meta": "데이비드 크로넌버그 감독 · 2011",
        "awards": "남우주연상(마이클 패스벤더)",
        "poster": "posters/a_dangerous_method_2011.jpg"
      },
      {
        "id": "jane_eyre_2011",
        "title": "제인 에어",
        "meta": "캐리 후쿠나가 감독 · 2011",
        "awards": "남우주연상(마이클 패스벤더)",
        "poster": "posters/jane_eyre_2011.jpg"
      },
      {
        "id": "shame_2011",
        "title": "셰임",
        "meta": "스티브 매퀸 감독 · 2011",
        "awards": "남우주연상(마이클 패스벤더)",
        "poster": "posters/shame_2011.jpg"
      },
      {
        "id": "x_men_first_class_2011",
        "title": "엑스맨: 퍼스트 클래스",
        "meta": "매슈 본 감독 · 2011",
        "awards": "남우주연상(마이클 패스벤더)",
        "poster": "posters/x_men_first_class_2011.jpg"
      },
      {
        "id": "poetry_2010",
        "title": "시",
        "meta": "이창동 감독 · 2010",
        "awards": "여우주연상(윤정희)",
        "poster": "posters/poetry_2010.jpg"
      },
      {
        "id": "city_of_life_and_death_2009",
        "title": "난징! 난징!",
        "meta": "루추안 감독 · 2009",
        "awards": "외국어영화상",
        "poster": "posters/city_of_life_and_death_2009.jpg"
      }
    ]
  },
  {
    "id": "lafca-12",
    "title": "12 LA 영화 비평가 협회상",
    "subtitle": "제38회 LA 영화 비평가 협회상 · 2012.12",
    "shortTitle": "38회 LA 영화 비평가 협회상",
    "date": "2012.12",
    "year": 2012,
    "trophy": "lafca",
    "movies": [
      {
        "id": "amour_2012",
        "title": "아무르",
        "meta": "미하엘 하네케 감독 · 2012",
        "awards": "작품상 · 여우주연상(에마뉘엘 리바)",
        "poster": "posters/amour_2012.jpg"
      },
      {
        "id": "the_master_2012",
        "title": "더 마스터",
        "meta": "폴 토머스 앤더슨 감독 · 2012",
        "awards": "감독상 · 남우주연상(호아킨 피닉스)",
        "poster": "posters/the_master_2012.jpg"
      },
      {
        "id": "silver_linings_playbook_2012",
        "title": "실버 라이닝스 플레이북",
        "meta": "데이비드 O. 러셀 감독 · 2012",
        "awards": "여우주연상(제니퍼 로렌스)",
        "poster": "posters/silver_linings_playbook_2012.jpg"
      },
      {
        "id": "holy_motors_2012",
        "title": "홀리 모터스",
        "meta": "레오스 카락스 감독 · 2012",
        "awards": "외국어영화상",
        "poster": "posters/holy_motors_2012.jpg"
      }
    ]
  },
  {
    "id": "lafca-13",
    "title": "13 LA 영화 비평가 협회상",
    "subtitle": "제39회 LA 영화 비평가 협회상 · 2013.12",
    "shortTitle": "39회 LA 영화 비평가 협회상",
    "date": "2013.12",
    "year": 2013,
    "trophy": "lafca",
    "movies": [
      {
        "id": "gravity_2013",
        "title": "그래비티",
        "meta": "알폰소 쿠아론 감독 · 2013",
        "awards": "작품상 · 감독상",
        "poster": "posters/gravity_2013.jpg"
      },
      {
        "id": "her_2013",
        "title": "허",
        "meta": "스파이크 존스 감독 · 2013",
        "awards": "작품상",
        "poster": "posters/her_2013.jpg"
      },
      {
        "id": "nebraska_2013",
        "title": "네브래스카",
        "meta": "알렉산더 페인 감독 · 2013",
        "awards": "남우주연상(브루스 던)",
        "poster": "posters/nebraska_2013.jpg"
      },
      {
        "id": "blue_jasmine_2013",
        "title": "블루 재스민",
        "meta": "우디 앨런 감독 · 2013",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/blue_jasmine_2013.jpg"
      },
      {
        "id": "blue_is_the_warmest_colour_2013",
        "title": "가장 따뜻한 색, 블루",
        "meta": "압둘라티프 케시시 감독 · 2013",
        "awards": "여우주연상(아델 에그자르코풀로스) · 외국어영화상",
        "poster": "posters/blue_is_the_warmest_colour_2013.jpg"
      }
    ]
  },
  {
    "id": "lafca-14",
    "title": "14 LA 영화 비평가 협회상",
    "subtitle": "제40회 LA 영화 비평가 협회상 · 2014.12",
    "shortTitle": "40회 LA 영화 비평가 협회상",
    "date": "2014.12",
    "year": 2014,
    "trophy": "lafca",
    "movies": [
      {
        "id": "boyhood_2014",
        "title": "보이후드",
        "meta": "리처드 링클레이터 감독 · 2014",
        "awards": "작품상 · 감독상 · 여우주연상(퍼트리샤 아켓)",
        "poster": "posters/boyhood_2014.jpg"
      },
      {
        "id": "locke_2013",
        "title": "로크",
        "meta": "스티븐 나이트 감독 · 2013",
        "awards": "남우주연상(톰 하디)",
        "poster": "posters/locke_2013.jpg"
      },
      {
        "id": "ida_2013",
        "title": "이다",
        "meta": "파베우 파블리코프스키 감독 · 2013",
        "awards": "외국어영화상",
        "poster": "posters/ida_2013.jpg"
      }
    ]
  },
  {
    "id": "lafca-15",
    "title": "15 LA 영화 비평가 협회상",
    "subtitle": "제41회 LA 영화 비평가 협회상 · 2015.12",
    "shortTitle": "41회 LA 영화 비평가 협회상",
    "date": "2015.12",
    "year": 2015,
    "trophy": "lafca",
    "movies": [
      {
        "id": "spotlight_2015",
        "title": "스포트라이트",
        "meta": "토머스 매카시 감독 · 2015",
        "awards": "작품상",
        "poster": "posters/spotlight_2015.jpg"
      },
      {
        "id": "mad_max_fury_road_2015",
        "title": "매드 맥스: 분노의 도로",
        "meta": "조지 밀러 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/mad_max_fury_road_2015.jpg"
      },
      {
        "id": "steve_jobs_2015",
        "title": "스티브 잡스",
        "meta": "대니 보일 감독 · 2015",
        "awards": "남우주연상(마이클 패스벤더)",
        "poster": "posters/steve_jobs_2015.jpg"
      },
      {
        "id": "45_years_2015",
        "title": "45년 후",
        "meta": "앤드루 헤이그 감독 · 2015",
        "awards": "여우주연상(샬럿 램플링)",
        "poster": "posters/45_years_2015.jpg"
      },
      {
        "id": "son_of_saul_2015",
        "title": "사울의 아들",
        "meta": "네메시 옐레시 라슬로 감독 · 2015",
        "awards": "외국어영화상",
        "poster": "posters/son_of_saul_2015.jpg"
      }
    ]
  },
  {
    "id": "lafca-16",
    "title": "16 LA 영화 비평가 협회상",
    "subtitle": "제42회 LA 영화 비평가 협회상 · 2016.12",
    "shortTitle": "42회 LA 영화 비평가 협회상",
    "date": "2016.12",
    "year": 2016,
    "trophy": "lafca",
    "movies": [
      {
        "id": "moonlight_2016",
        "title": "문라이트",
        "meta": "배리 젱킨스 감독 · 2016",
        "awards": "작품상 · 감독상",
        "poster": "posters/moonlight_2016.jpg"
      },
      {
        "id": "paterson_2016",
        "title": "패터슨",
        "meta": "짐 자무시 감독 · 2016",
        "awards": "남우주연상(애덤 드라이버)",
        "poster": "posters/paterson_2016.jpg"
      },
      {
        "id": "elle_2016",
        "title": "엘르",
        "meta": "파울 페르후번 감독 · 2016",
        "awards": "여우주연상(이자벨 위페르)",
        "poster": "posters/elle_2016.jpg"
      },
      {
        "id": "things_to_come_2016",
        "title": "다가오는 것들",
        "meta": "미아 한센뢰베 감독 · 2016",
        "awards": "여우주연상(이자벨 위페르)",
        "poster": "posters/things_to_come_2016.jpg"
      },
      {
        "id": "the_handmaiden_2016",
        "title": "아가씨",
        "meta": "박찬욱 감독 · 2016",
        "awards": "외국어영화상",
        "poster": "posters/the_handmaiden_2016.jpg"
      }
    ]
  },
  {
    "id": "lafca-17",
    "title": "17 LA 영화 비평가 협회상",
    "subtitle": "제43회 LA 영화 비평가 협회상 · 2017.12",
    "shortTitle": "43회 LA 영화 비평가 협회상",
    "date": "2017.12",
    "year": 2017,
    "trophy": "lafca",
    "movies": [
      {
        "id": "call_me_by_your_name_2017",
        "title": "콜 미 바이 유어 네임",
        "meta": "루카 구아다니노 감독 · 2017",
        "awards": "작품상 · 감독상 · 남우주연상(티모시 샬라메)",
        "poster": "posters/call_me_by_your_name_2017.jpg"
      },
      {
        "id": "the_shape_of_water_2017",
        "title": "셰이프 오브 워터: 사랑의 모양",
        "meta": "기예르모 델 토로 감독 · 2017",
        "awards": "감독상 · 여우주연상(샐리 호킨스)",
        "poster": "posters/the_shape_of_water_2017.jpg"
      },
      {
        "id": "bpm_beats_per_minute_2017_2",
        "title": "BPM (Beats per Minute)",
        "meta": "로뱅 캉피요 감독 · 2017",
        "awards": "외국어영화상",
        "poster": "posters/bpm_beats_per_minute_2017_2.jpg"
      },
      {
        "id": "loveless_2017",
        "title": "러브리스",
        "meta": "안드레이 즈뱌긴체프 감독 · 2017",
        "awards": "외국어영화상",
        "poster": "posters/loveless_2017.jpg"
      }
    ]
  },
  {
    "id": "lafca-18",
    "title": "18 LA 영화 비평가 협회상",
    "subtitle": "제44회 LA 영화 비평가 협회상 · 2018.12",
    "shortTitle": "44회 LA 영화 비평가 협회상",
    "date": "2018.12",
    "year": 2018,
    "trophy": "lafca",
    "movies": [
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "작품상",
        "poster": "posters/roma_2018.jpg"
      },
      {
        "id": "leave_no_trace_2018",
        "title": "흔적 없는 삶",
        "meta": "데브라 그레닉 감독 · 2018",
        "awards": "감독상",
        "poster": "posters/leave_no_trace_2018.jpg"
      },
      {
        "id": "first_reformed_2017",
        "title": "퍼스트 리폼드",
        "meta": "폴 슈레이더 감독 · 2017",
        "awards": "남우주연상(이선 호크)",
        "poster": "posters/first_reformed_2017.jpg"
      },
      {
        "id": "the_favourite_2018",
        "title": "더 페이버릿: 여왕의 여자",
        "meta": "요르고스 란티모스 감독 · 2018",
        "awards": "여우주연상(올리비아 콜먼)",
        "poster": "posters/the_favourite_2018.jpg"
      },
      {
        "id": "burning_2018",
        "title": "버닝",
        "meta": "이창동 감독 · 2018",
        "awards": "외국어영화상",
        "poster": "posters/burning_2018.jpg"
      },
      {
        "id": "shoplifters_2018",
        "title": "어느 가족",
        "meta": "고레에다 히로카즈 감독 · 2018",
        "awards": "외국어영화상",
        "poster": "posters/shoplifters_2018.jpg"
      }
    ]
  },
  {
    "id": "lafca-19",
    "title": "19 LA 영화 비평가 협회상",
    "subtitle": "제45회 LA 영화 비평가 협회상 · 2019.12",
    "shortTitle": "45회 LA 영화 비평가 협회상",
    "date": "2019.12",
    "year": 2019,
    "trophy": "lafca",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "작품상 · 감독상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "pain_and_glory_2019",
        "title": "페인 앤 글로리",
        "meta": "페드로 알모도바르 감독 · 2019",
        "awards": "남우주연상(안토니오 반데라스) · 외국어영화상",
        "poster": "posters/pain_and_glory_2019.jpg"
      },
      {
        "id": "diane_2018",
        "title": "Diane",
        "meta": "Kent Jones 감독 · 2018",
        "awards": "여우주연상(메리 케이 플레이스)",
        "poster": "posters/diane_2018.jpg"
      }
    ]
  },
  {
    "id": "lafca-20",
    "title": "20 LA 영화 비평가 협회상",
    "subtitle": "제46회 LA 영화 비평가 협회상 · 2020.12",
    "shortTitle": "46회 LA 영화 비평가 협회상",
    "date": "2020.12",
    "year": 2020,
    "trophy": "lafca",
    "movies": [
      {
        "id": "small_axe_2020",
        "title": "Small Axe",
        "meta": "스티브 매퀸 감독 · 2020",
        "awards": "작품상",
        "poster": "posters/small_axe_2020.jpg"
      },
      {
        "id": "nomadland_2020",
        "title": "노마드랜드",
        "meta": "클로이 자오 감독 · 2020",
        "awards": "감독상",
        "poster": "posters/nomadland_2020.jpg"
      },
      {
        "id": "ma_rainey_s_black_bottom_2020",
        "title": "마 레이니의 검은 엉덩이",
        "meta": "조지 C. 울프 감독 · 2020",
        "awards": "남우주연상(채드윅 보즈먼)",
        "poster": "posters/ma_rainey_s_black_bottom_2020.jpg"
      },
      {
        "id": "promising_young_woman_2020",
        "title": "프로미싱 영 우먼",
        "meta": "에머럴드 피넬 감독 · 2020",
        "awards": "여우주연상(케리 멀리건)",
        "poster": "posters/promising_young_woman_2020.jpg"
      },
      {
        "id": "beanpole_2019",
        "title": "빈폴",
        "meta": "칸테미르 발라고프 감독 · 2019",
        "awards": "외국어영화상",
        "poster": "posters/beanpole_2019.jpg"
      }
    ]
  },
  {
    "id": "lafca-21",
    "title": "21 LA 영화 비평가 협회상",
    "subtitle": "제47회 LA 영화 비평가 협회상 · 2021.12",
    "shortTitle": "47회 LA 영화 비평가 협회상",
    "date": "2021.12",
    "year": 2021,
    "trophy": "lafca",
    "movies": [
      {
        "id": "drive_my_car_2021",
        "title": "내 차를 운전",
        "meta": "하마구치 류스케 감독 · 2021",
        "awards": "작품상",
        "poster": "posters/drive_my_car_2021.jpg"
      },
      {
        "id": "the_power_of_the_dog_2021",
        "title": "파워 오브 도그",
        "meta": "제인 캠피언 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/the_power_of_the_dog_2021.jpg"
      },
      {
        "id": "red_rocket_2021",
        "title": "레드 로켓",
        "meta": "션 베이커 감독 · 2021",
        "awards": "남우주연상(사이먼 렉스)",
        "poster": "posters/red_rocket_2021.jpg"
      },
      {
        "id": "parallel_mothers_2021",
        "title": "마드레스 파랄렐라스",
        "meta": "페드로 알모도바르 감독 · 2021",
        "awards": "여우주연상(페넬로페 크루스)",
        "poster": "posters/parallel_mothers_2021.jpg"
      },
      {
        "id": "petite_maman_2021",
        "title": "쁘띠 마망",
        "meta": "셀린 시아마 감독 · 2021",
        "awards": "외국어영화상",
        "poster": "posters/petite_maman_2021.jpg"
      }
    ]
  },
  {
    "id": "lafca-22",
    "title": "22 LA 영화 비평가 협회상",
    "subtitle": "제48회 LA 영화 비평가 협회상 · 2022.12",
    "shortTitle": "48회 LA 영화 비평가 협회상",
    "date": "2022.12",
    "year": 2022,
    "trophy": "lafca",
    "movies": [
      {
        "id": "everything_everywhere_all_at_once_2022",
        "title": "에브리씽 에브리웨어 올 앤 원스",
        "meta": "대니얼 콴, 대니얼 샤이너트 감독 · 2022",
        "awards": "작품상",
        "poster": "posters/everything_everywhere_all_at_once_2022.jpg"
      },
      {
        "id": "tar_2022",
        "title": "타르",
        "meta": "토드 필드 감독 · 2022",
        "awards": "작품상 · 감독상 · 주연상(케이트 블란쳇)",
        "poster": "posters/tar_2022.jpg"
      },
      {
        "id": "eo_2022",
        "title": "EO",
        "meta": "예지 스콜리모프스키 감독 · 2022",
        "awards": "외국어영화상",
        "poster": "posters/eo_2022.jpg"
      },
      {
        "id": "living_2022",
        "title": "리빙",
        "meta": "올리버 허머너스 감독 · 2022",
        "awards": "주연상(빌 나이)",
        "poster": "posters/living_2022.jpg"
      }
    ]
  },
  {
    "id": "lafca-23",
    "title": "23 LA 영화 비평가 협회상",
    "subtitle": "제49회 LA 영화 비평가 협회상 · 2023.12",
    "shortTitle": "49회 LA 영화 비평가 협회상",
    "date": "2023.12",
    "year": 2023,
    "trophy": "lafca",
    "movies": [
      {
        "id": "the_zone_of_interest_2023",
        "title": "더 존 오브 인터레스트",
        "meta": "조너선 글레이저 감독 · 2023",
        "awards": "작품상 · 감독상 · 주연상(잔드라 휠러)",
        "poster": "posters/the_zone_of_interest_2023.jpg"
      },
      {
        "id": "anatomy_of_a_fall_2023",
        "title": "추락의 해부",
        "meta": "쥐스틴 트리에 감독 · 2023",
        "awards": "주연상(잔드라 휠러) · 외국어영화상",
        "poster": "posters/anatomy_of_a_fall_2023.jpg"
      },
      {
        "id": "poor_things_2023",
        "title": "가여운 것들",
        "meta": "요르고스 란티모스 감독 · 2023",
        "awards": "주연상(엠마 스톤)",
        "poster": "posters/poor_things_2023.jpg"
      }
    ]
  },
  {
    "id": "lafca-24",
    "title": "24 LA 영화 비평가 협회상",
    "subtitle": "제50회 LA 영화 비평가 협회상 · 2024.12",
    "shortTitle": "50회 LA 영화 비평가 협회상",
    "date": "2024.12",
    "year": 2024,
    "trophy": "lafca",
    "movies": [
      {
        "id": "anora_2024",
        "title": "아노라",
        "meta": "션 베이커 감독 · 2024",
        "awards": "작품상 · 주연상(마이키 매디슨)",
        "poster": "posters/anora_2024.jpg"
      },
      {
        "id": "the_seed_of_the_sacred_fig_2024",
        "title": "신성한 나무의 씨앗",
        "meta": "Mohammad Rasoulof 감독 · 2024",
        "awards": "감독상",
        "poster": "posters/the_seed_of_the_sacred_fig_2024.jpg"
      },
      {
        "id": "all_we_imagine_as_light_2024",
        "title": "빛으로 상상하는 모든 것",
        "meta": "파얄 카파디아 감독 · 2024",
        "awards": "외국어영화상",
        "poster": "posters/all_we_imagine_as_light_2024.jpg"
      },
      {
        "id": "hard_truths_2024",
        "title": "하드 트루스",
        "meta": "마이크 리 감독 · 2024",
        "awards": "주연상(마리애나 장 밥티스트)",
        "poster": "posters/hard_truths_2024.jpg"
      }
    ]
  },
  {
    "id": "lafca-25",
    "title": "25 LA 영화 비평가 협회상",
    "subtitle": "제51회 LA 영화 비평가 협회상 · 2025.12",
    "shortTitle": "51회 LA 영화 비평가 협회상",
    "date": "2025.12",
    "year": 2025,
    "trophy": "lafca",
    "movies": [
      {
        "id": "one_battle",
        "title": "원 배틀 애프터 어나더",
        "meta": "폴 토마스 앤더슨 감독 · 2025",
        "awards": "작품상 · 감독상",
        "poster": "posters/one_battle.jpg"
      },
      {
        "id": "the_secret_agent_2025",
        "title": "The Secret Agent",
        "meta": "클레베르 멘돈사 필류 감독 · 2025",
        "awards": "외국어영화상",
        "poster": "posters/the_secret_agent_2025.jpg"
      },
      {
        "id": "if_i_had_legs_i_d_kick_you_2025",
        "title": "다리가 있다면 너를 걷어찰거야",
        "meta": "메리 브론스타인 감독 · 2025",
        "awards": "주연상(로즈 번)",
        "poster": "posters/if_i_had_legs_i_d_kick_you_2025.jpg"
      },
      {
        "id": "blue_moon_2025",
        "title": "Blue Moon",
        "meta": "리처드 링클레이터 감독 · 2025",
        "awards": "주연상(이선 호크)",
        "poster": "posters/blue_moon_2025.jpg"
      }
    ]
  },
  {
    "id": "lafca-26",
    "title": "26 LA 영화 비평가 협회상",
    "subtitle": "제52회 LA 영화 비평가 협회상 · 2026.12",
    "shortTitle": "52회 LA 영화 비평가 협회상",
    "date": "2026.12",
    "year": 2026,
    "trophy": "lafca",
    "movies": [
      {
        "id": "possible_love",
        "title": "가능한 사랑",
        "meta": "이창동 감독 · 2026",
        "awards": "작품상 · 주연상(전도연)",
        "poster": "posters/possible_love.jpg"
      },
      {
        "id": "all_of_a_sudden_2026",
        "title": "갑자기 병세가 악화되다",
        "meta": "하마구치 류스케 감독 · 2026",
        "awards": "감독상",
        "poster": "posters/all_of_a_sudden_2026.jpg"
      },
      {
        "id": "la_gradiva_2026",
        "title": "La Gradiva",
        "meta": "Marine Atlan 감독 · 2026",
        "awards": "외국어영화상",
        "poster": "posters/la_gradiva_2026.jpg"
      },
      {
        "id": "elsinore_2026",
        "title": "엘시노어",
        "meta": "Simon Stone 감독 · 2026",
        "awards": "주연상(앤드루 스콧)",
        "poster": "posters/elsinore_2026.jpg"
      }
    ]
  },
  {
    "id": "alfs-90",
    "title": "90 런던 영화 비평가 협회상",
    "subtitle": "제11회 런던 영화 비평가 협회상 · 1991.02",
    "shortTitle": "11회 런던 영화 비평가 협회상",
    "date": "1991.02",
    "year": 1990,
    "trophy": "alfs",
    "movies": [
      {
        "id": "crimes_and_misdemeanors_1989",
        "title": "범죄와 비행",
        "meta": "우디 앨런 감독 · 1989",
        "awards": "작품상 · 감독상",
        "poster": "posters/crimes_and_misdemeanors_1989.jpg"
      },
      {
        "id": "cinema_paradiso_1988",
        "title": "시네마 천국",
        "meta": "주세페 토르나토레 감독 · 1988",
        "awards": "남우주연상(필리프 누아레) · 외국어영화상",
        "poster": "posters/cinema_paradiso_1988.jpg"
      }
    ]
  },
  {
    "id": "alfs-91",
    "title": "91 런던 영화 비평가 협회상",
    "subtitle": "제12회 런던 영화 비평가 협회상 · 1992.02",
    "shortTitle": "12회 런던 영화 비평가 협회상",
    "date": "1992.02",
    "year": 1991,
    "trophy": "alfs",
    "movies": [
      {
        "id": "thelma_louise_1991",
        "title": "델마와 루이스",
        "meta": "리들리 스콧 감독 · 1991",
        "awards": "작품상 · 감독상 · 여우주연상(수전 서랜던)",
        "poster": "posters/thelma_louise_1991.jpg"
      },
      {
        "id": "cyrano_de_bergerac_1990",
        "title": "시라노",
        "meta": "장폴 라프노 감독 · 1990",
        "awards": "남우주연상(제라르 드파르디외) · 외국어영화상",
        "poster": "posters/cyrano_de_bergerac_1990.jpg"
      },
      {
        "id": "white_palace_1990",
        "title": "하얀 궁전",
        "meta": "Luis Mandoki 감독 · 1990",
        "awards": "여우주연상(수전 서랜던)",
        "poster": "posters/white_palace_1990.jpg"
      }
    ]
  },
  {
    "id": "alfs-92",
    "title": "92 런던 영화 비평가 협회상",
    "subtitle": "제13회 런던 영화 비평가 협회상 · 1993.02",
    "shortTitle": "13회 런던 영화 비평가 협회상",
    "date": "1993.02",
    "year": 1992,
    "trophy": "alfs",
    "movies": [
      {
        "id": "unforgiven_1992",
        "title": "용서받지 못한 자 (Unforgiven)",
        "meta": "클린트 이스트우드 감독 · 1992",
        "awards": "작품상",
        "poster": "posters/unforgiven_1992.jpg"
      },
      {
        "id": "the_player_1992",
        "title": "플레이어",
        "meta": "로버트 올트먼 감독 · 1992",
        "awards": "감독상",
        "poster": "posters/the_player_1992.jpg"
      },
      {
        "id": "chaplin_1992",
        "title": "채플린",
        "meta": "리처드 애튼버러 감독 · 1992",
        "awards": "남우주연상(로버트 다우니 주니어)",
        "poster": "posters/chaplin_1992.jpg"
      },
      {
        "id": "husbands_and_wives_1992",
        "title": "부부 일기",
        "meta": "우디 앨런 감독 · 1992",
        "awards": "여우주연상(주디 데이비스)",
        "poster": "posters/husbands_and_wives_1992.jpg"
      },
      {
        "id": "barton_fink_1991",
        "title": "바톤 핑크",
        "meta": "조엘 코엔 · 이선 코엔 감독 · 1991",
        "awards": "여우주연상(주디 데이비스)",
        "poster": "posters/barton_fink_1991.jpg"
      },
      {
        "id": "naked_lunch_1991",
        "title": "네이키드 런치",
        "meta": "데이비드 크로넌버그 감독 · 1991",
        "awards": "여우주연상(주디 데이비스)",
        "poster": "posters/naked_lunch_1991.jpg"
      },
      {
        "id": "raise_the_red_lantern_1991",
        "title": "홍등",
        "meta": "장이머우 감독 · 1991",
        "awards": "외국어영화상",
        "poster": "posters/raise_the_red_lantern_1991.jpg"
      }
    ]
  },
  {
    "id": "alfs-93",
    "title": "93 런던 영화 비평가 협회상",
    "subtitle": "제14회 런던 영화 비평가 협회상 · 1994.02",
    "shortTitle": "14회 런던 영화 비평가 협회상",
    "date": "1994.02",
    "year": 1993,
    "trophy": "alfs",
    "movies": [
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "작품상 · 여우주연상(홀리 헌터)",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "the_remains_of_the_day_1993",
        "title": "남아있는 나날",
        "meta": "제임스 아이보리 감독 · 1993",
        "awards": "감독상 · 남우주연상(앤서니 홉킨스)",
        "poster": "posters/the_remains_of_the_day_1993.jpg"
      },
      {
        "id": "a_heart_in_winter_1992",
        "title": "금지된 사랑",
        "meta": "클로드 소테 감독 · 1992",
        "awards": "외국어영화상",
        "poster": "posters/a_heart_in_winter_1992.jpg"
      }
    ]
  },
  {
    "id": "alfs-94",
    "title": "94 런던 영화 비평가 협회상",
    "subtitle": "제15회 런던 영화 비평가 협회상 · 1995.02",
    "shortTitle": "15회 런던 영화 비평가 협회상",
    "date": "1995.02",
    "year": 1994,
    "trophy": "alfs",
    "movies": [
      {
        "id": "schindler_s_list_1993",
        "title": "쉰들러 리스트",
        "meta": "스티븐 스필버그 감독 · 1993",
        "awards": "작품상 · 감독상",
        "poster": "posters/schindler_s_list_1993.jpg"
      },
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "남우주연상(존 트라볼타)",
        "poster": "posters/pulp_fiction_1994.jpg"
      },
      {
        "id": "the_last_seduction_1994",
        "title": "라스트 시덕션",
        "meta": "존 달 감독 · 1994",
        "awards": "여우주연상(린다 피오렌티노)",
        "poster": "posters/the_last_seduction_1994.jpg"
      },
      {
        "id": "farewell_my_concubine_1993",
        "title": "패왕별희",
        "meta": "천카이거 감독 · 1993",
        "awards": "외국어영화상",
        "poster": "posters/farewell_my_concubine_1993.jpg"
      }
    ]
  },
  {
    "id": "alfs-95",
    "title": "95 런던 영화 비평가 협회상",
    "subtitle": "제16회 런던 영화 비평가 협회상 · 1996.02",
    "shortTitle": "16회 런던 영화 비평가 협회상",
    "date": "1996.02",
    "year": 1995,
    "trophy": "alfs",
    "movies": [
      {
        "id": "babe_1995",
        "title": "꼬마돼지 베이브",
        "meta": "Chris Noonan 감독 · 1995",
        "awards": "작품상",
        "poster": "posters/babe_1995.jpg"
      },
      {
        "id": "heavenly_creatures_1994",
        "title": "천상의 피조물",
        "meta": "피터 잭슨 감독 · 1994",
        "awards": "감독상",
        "poster": "posters/heavenly_creatures_1994.jpg"
      },
      {
        "id": "ed_wood_1994",
        "title": "에드 우드",
        "meta": "팀 버턴 감독 · 1994",
        "awards": "남우주연상(조니 뎁)",
        "poster": "posters/ed_wood_1994.jpg"
      },
      {
        "id": "don_juan_demarco_1995",
        "title": "돈 쥬앙",
        "meta": "Jeremy Leven 감독 · 1995",
        "awards": "남우주연상(조니 뎁)",
        "poster": "posters/don_juan_demarco_1995.jpg"
      },
      {
        "id": "to_die_for_1995",
        "title": "투 다이 포",
        "meta": "거스 밴샌트 감독 · 1995",
        "awards": "여우주연상(니콜 키드먼)",
        "poster": "posters/to_die_for_1995.jpg"
      },
      {
        "id": "il_postino_the_postman_1994",
        "title": "일 포스티노",
        "meta": "마이클 래드퍼드 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/il_postino_the_postman_1994.jpg"
      }
    ]
  },
  {
    "id": "alfs-96",
    "title": "96 런던 영화 비평가 협회상",
    "subtitle": "제17회 런던 영화 비평가 협회상 · 1997.02",
    "shortTitle": "17회 런던 영화 비평가 협회상",
    "date": "1997.02",
    "year": 1996,
    "trophy": "alfs",
    "movies": [
      {
        "id": "fargo_1996",
        "title": "파고",
        "meta": "조엘 코엔 · 이선 코엔 감독 · 1996",
        "awards": "작품상 · 감독상 · 여우주연상(프랜시스 맥도먼드)",
        "poster": "posters/fargo_1996.jpg"
      },
      {
        "id": "seven_1995",
        "title": "세븐",
        "meta": "데이비드 핀처 감독 · 1995",
        "awards": "남우주연상(모건 프리먼)",
        "poster": "posters/seven_1995.jpg"
      },
      {
        "id": "les_miserables_1995",
        "title": "레 미제라블",
        "meta": "클로드 를루슈 감독 · 1995",
        "awards": "외국어영화상",
        "poster": "posters/les_miserables_1995.jpg"
      }
    ]
  },
  {
    "id": "alfs-97",
    "title": "97 런던 영화 비평가 협회상",
    "subtitle": "제18회 런던 영화 비평가 협회상 · 1998.02",
    "shortTitle": "18회 런던 영화 비평가 협회상",
    "date": "1998.02",
    "year": 1997,
    "trophy": "alfs",
    "movies": [
      {
        "id": "l_a_confidential_1997",
        "title": "LA 컨피덴셜",
        "meta": "커티스 핸슨 감독 · 1997",
        "awards": "작품상 · 감독상",
        "poster": "posters/l_a_confidential_1997.jpg"
      },
      {
        "id": "shine_1996",
        "title": "샤인",
        "meta": "스콧 힉스 감독 · 1996",
        "awards": "남우주연상(제프리 러시)",
        "poster": "posters/shine_1996.jpg"
      },
      {
        "id": "romeo_juliet_1996",
        "title": "로미오와 줄리엣",
        "meta": "배즈 루어먼 감독 · 1996",
        "awards": "여우주연상(클레어 데인스)",
        "poster": "posters/romeo_juliet_1996.jpg"
      },
      {
        "id": "ridicule_1996",
        "title": "리디큘",
        "meta": "파트리스 르콩트 감독 · 1996",
        "awards": "외국어영화상",
        "poster": "posters/ridicule_1996.jpg"
      }
    ]
  },
  {
    "id": "alfs-98",
    "title": "98 런던 영화 비평가 협회상",
    "subtitle": "제19회 런던 영화 비평가 협회상 · 1999.02",
    "shortTitle": "19회 런던 영화 비평가 협회상",
    "date": "1999.02",
    "year": 1998,
    "trophy": "alfs",
    "movies": [
      {
        "id": "saving_private_ryan_1998",
        "title": "라이언 일병 구하기",
        "meta": "스티븐 스필버그 감독 · 1998",
        "awards": "작품상",
        "poster": "posters/saving_private_ryan_1998.jpg"
      },
      {
        "id": "the_truman_show_1998",
        "title": "트루먼 쇼",
        "meta": "피터 위어 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/the_truman_show_1998.jpg"
      },
      {
        "id": "as_good_as_it_gets_1997",
        "title": "이보다 더 좋을 순 없다",
        "meta": "제임스 L. 브룩스 감독 · 1997",
        "awards": "남우주연상(잭 니콜슨)",
        "poster": "posters/as_good_as_it_gets_1997.jpg"
      },
      {
        "id": "elizabeth_1998",
        "title": "엘리자베스",
        "meta": "세자르 카푸르 감독 · 1998",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/elizabeth_1998.jpg"
      },
      {
        "id": "shall_we_dance_1996",
        "title": "쉘 위 댄스",
        "meta": "스오 마사유키 감독 · 1996",
        "awards": "외국어영화상",
        "poster": "posters/shall_we_dance_1996.jpg"
      }
    ]
  },
  {
    "id": "alfs-99",
    "title": "99 런던 영화 비평가 협회상",
    "subtitle": "제20회 런던 영화 비평가 협회상 · 2000.02",
    "shortTitle": "20회 런던 영화 비평가 협회상",
    "date": "2000.02",
    "year": 1999,
    "trophy": "alfs",
    "movies": [
      {
        "id": "american_beauty_1999",
        "title": "아메리칸 뷰티",
        "meta": "샘 멘디스 감독 · 1999",
        "awards": "작품상 · 감독상 · 남우주연상(케빈 스페이시) · 여우주연상(아네트 베닝)",
        "poster": "posters/american_beauty_1999.jpg"
      },
      {
        "id": "all_about_my_mother_1999",
        "title": "내 어머니의 모든 것",
        "meta": "페드로 알모도바르 감독 · 1999",
        "awards": "외국어영화상",
        "poster": "posters/all_about_my_mother_1999.jpg"
      }
    ]
  },
  {
    "id": "alfs-00",
    "title": "00 런던 영화 비평가 협회상",
    "subtitle": "제21회 런던 영화 비평가 협회상 · 2001.02",
    "shortTitle": "21회 런던 영화 비평가 협회상",
    "date": "2001.02",
    "year": 2000,
    "trophy": "alfs",
    "movies": [
      {
        "id": "being_john_malkovich_1999",
        "title": "존 말코비치 되기",
        "meta": "스파이크 존스 감독 · 1999",
        "awards": "작품상 · 감독상",
        "poster": "posters/being_john_malkovich_1999.jpg"
      },
      {
        "id": "gladiator_2000",
        "title": "글래디에이터",
        "meta": "리들리 스콧 감독 · 2000",
        "awards": "남우주연상(러셀 크로)",
        "poster": "posters/gladiator_2000.jpg"
      },
      {
        "id": "erin_brockovich_2000",
        "title": "에린 브로코비치",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "여우주연상(줄리아 로버츠)",
        "poster": "posters/erin_brockovich_2000.jpg"
      },
      {
        "id": "crouching_tiger_hidden_dragon_2000",
        "title": "와호장룡",
        "meta": "리안 감독 · 2000",
        "awards": "외국어영화상",
        "poster": "posters/crouching_tiger_hidden_dragon_2000.jpg"
      }
    ]
  },
  {
    "id": "alfs-01",
    "title": "01 런던 영화 비평가 협회상",
    "subtitle": "제22회 런던 영화 비평가 협회상 · 2002.02",
    "shortTitle": "22회 런던 영화 비평가 협회상",
    "date": "2002.02",
    "year": 2001,
    "trophy": "alfs",
    "movies": [
      {
        "id": "moulin_rouge_2001",
        "title": "물랑 루즈",
        "meta": "배즈 루어먼 감독 · 2001",
        "awards": "작품상 · 여우주연상(니콜 키드먼)",
        "poster": "posters/moulin_rouge_2001.jpg"
      },
      {
        "id": "amores_perros_2000",
        "title": "아모레스 페로스",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/amores_perros_2000.jpg"
      },
      {
        "id": "the_man_who_wasn_t_there_2001",
        "title": "그 남자는 거기 없었다",
        "meta": "조엘 코엔 감독 · 2001",
        "awards": "남우주연상(빌리 밥 손턴)",
        "poster": "posters/the_man_who_wasn_t_there_2001.jpg"
      },
      {
        "id": "the_others_2001",
        "title": "디 아더스",
        "meta": "알레한드로 아메나바르 감독 · 2001",
        "awards": "여우주연상(니콜 키드먼)",
        "poster": "posters/the_others_2001.jpg"
      },
      {
        "id": "amelie_2001",
        "title": "아멜리에",
        "meta": "장피에르 죄네 감독 · 2001",
        "awards": "외국어영화상",
        "poster": "posters/amelie_2001.jpg"
      }
    ]
  },
  {
    "id": "alfs-02",
    "title": "02 런던 영화 비평가 협회상",
    "subtitle": "제23회 런던 영화 비평가 협회상 · 2003.02",
    "shortTitle": "23회 런던 영화 비평가 협회상",
    "date": "2003.02",
    "year": 2002,
    "trophy": "alfs",
    "movies": [
      {
        "id": "about_schmidt_2002",
        "title": "어바웃 슈미트",
        "meta": "알렉산더 페인 감독 · 2002",
        "awards": "작품상",
        "poster": "posters/about_schmidt_2002.jpg"
      },
      {
        "id": "the_quiet_american_2002",
        "title": "콰이어트 아메리칸",
        "meta": "필립 노이스 감독 · 2002",
        "awards": "감독상 · 남우주연상(마이클 케인)",
        "poster": "posters/the_quiet_american_2002.jpg"
      },
      {
        "id": "rabbit_proof_fence_2002",
        "title": "토끼 울타리",
        "meta": "필립 노이스 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/rabbit_proof_fence_2002.jpg"
      },
      {
        "id": "the_business_of_strangers_2001",
        "title": "The Business of Strangers",
        "meta": "Patrick Stettner 감독 · 2001",
        "awards": "여우주연상(스토커드 채닝)",
        "poster": "posters/the_business_of_strangers_2001.jpg"
      },
      {
        "id": "y_tu_mama_tambien_2001",
        "title": "이 투 마마",
        "meta": "알폰소 쿠아론 감독 · 2001",
        "awards": "외국어영화상",
        "poster": "posters/y_tu_mama_tambien_2001.jpg"
      }
    ]
  },
  {
    "id": "alfs-03",
    "title": "03 런던 영화 비평가 협회상",
    "subtitle": "제24회 런던 영화 비평가 협회상 · 2004.02",
    "shortTitle": "24회 런던 영화 비평가 협회상",
    "date": "2004.02",
    "year": 2003,
    "trophy": "alfs",
    "movies": [
      {
        "id": "master_and_commander_the_far_side_of_the_world_2003",
        "title": "마스터 앤드 커맨더: 위대한 정복자",
        "meta": "피터 위어 감독 · 2003",
        "awards": "작품상",
        "poster": "posters/master_and_commander_the_far_side_of_the_world_2003.jpg"
      },
      {
        "id": "mystic_river_2003",
        "title": "미스틱 리버",
        "meta": "클린트 이스트우드 감독 · 2003",
        "awards": "감독상 · 남우주연상(숀 펜)",
        "poster": "posters/mystic_river_2003.jpg"
      },
      {
        "id": "far_from_heaven_2002",
        "title": "파 프롬 헤븐",
        "meta": "토드 헤인즈 감독 · 2002",
        "awards": "여우주연상(줄리앤 무어)",
        "poster": "posters/far_from_heaven_2002.jpg"
      },
      {
        "id": "good_bye_lenin_2003",
        "title": "굿바이 레닌",
        "meta": "볼프강 베커 감독 · 2003",
        "awards": "외국어영화상",
        "poster": "posters/good_bye_lenin_2003.jpg"
      }
    ]
  },
  {
    "id": "alfs-04",
    "title": "04 런던 영화 비평가 협회상",
    "subtitle": "제25회 런던 영화 비평가 협회상 · 2005.02",
    "shortTitle": "25회 런던 영화 비평가 협회상",
    "date": "2005.02",
    "year": 2004,
    "trophy": "alfs",
    "movies": [
      {
        "id": "sideways_2004",
        "title": "사이드웨이",
        "meta": "알렉산더 페인 감독 · 2004",
        "awards": "작품상",
        "poster": "posters/sideways_2004.jpg"
      },
      {
        "id": "the_aviator_2004",
        "title": "에비에이터",
        "meta": "마틴 스코세이지 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/the_aviator_2004.jpg"
      },
      {
        "id": "ray_2004",
        "title": "레이",
        "meta": "테일러 핵퍼드 감독 · 2004",
        "awards": "남우주연상(제이미 폭스)",
        "poster": "posters/ray_2004.jpg"
      },
      {
        "id": "vera_drake_2004",
        "title": "베라 드레이크",
        "meta": "마이크 리 감독 · 2004",
        "awards": "여우주연상(이멜다 스탠턴)",
        "poster": "posters/vera_drake_2004.jpg"
      },
      {
        "id": "the_motorcycle_diaries_2004",
        "title": "모터싸이클 다이어리",
        "meta": "바우테르 살리스 감독 · 2004",
        "awards": "외국어영화상",
        "poster": "posters/the_motorcycle_diaries_2004.jpg"
      }
    ]
  },
  {
    "id": "alfs-05",
    "title": "05 런던 영화 비평가 협회상",
    "subtitle": "제26회 런던 영화 비평가 협회상 · 2006.02",
    "shortTitle": "26회 런던 영화 비평가 협회상",
    "date": "2006.02",
    "year": 2005,
    "trophy": "alfs",
    "movies": [
      {
        "id": "brokeback_mountain_2005",
        "title": "브로크백 마운틴",
        "meta": "리안 감독 · 2005",
        "awards": "작품상 · 감독상",
        "poster": "posters/brokeback_mountain_2005.jpg"
      },
      {
        "id": "downfall_2004",
        "title": "다운폴",
        "meta": "올리버 히르슈비겔 감독 · 2004",
        "awards": "남우주연상(브루노 간츠) · 외국어영화상",
        "poster": "posters/downfall_2004.jpg"
      },
      {
        "id": "king_kong_2005",
        "title": "킹콩",
        "meta": "피터 잭슨 감독 · 2005",
        "awards": "여우주연상(나오미 와츠)",
        "poster": "posters/king_kong_2005.jpg"
      }
    ]
  },
  {
    "id": "alfs-06",
    "title": "06 런던 영화 비평가 협회상",
    "subtitle": "제27회 런던 영화 비평가 협회상 · 2007.02",
    "shortTitle": "27회 런던 영화 비평가 협회상",
    "date": "2007.02",
    "year": 2006,
    "trophy": "alfs",
    "movies": [
      {
        "id": "united_93_2006",
        "title": "플라이트 93",
        "meta": "폴 그린그래스 감독 · 2006",
        "awards": "작품상 · 감독상",
        "poster": "posters/united_93_2006.jpg"
      },
      {
        "id": "the_last_king_of_scotland_2006",
        "title": "라스트 킹",
        "meta": "케빈 맥도널드 감독 · 2006",
        "awards": "남우주연상(포리스트 휘터커)",
        "poster": "posters/the_last_king_of_scotland_2006.jpg"
      },
      {
        "id": "the_devil_wears_prada_2006",
        "title": "악마는 프라다를 입는다",
        "meta": "데이비드 프랭클 감독 · 2006",
        "awards": "여우주연상(메릴 스트립)",
        "poster": "posters/the_devil_wears_prada_2006.jpg"
      },
      {
        "id": "volver_2006",
        "title": "귀향",
        "meta": "페드로 알모도바르 감독 · 2006",
        "awards": "외국어영화상",
        "poster": "posters/volver_2006.jpg"
      }
    ]
  },
  {
    "id": "alfs-07",
    "title": "07 런던 영화 비평가 협회상",
    "subtitle": "제28회 런던 영화 비평가 협회상 · 2008.02",
    "shortTitle": "28회 런던 영화 비평가 협회상",
    "date": "2008.02",
    "year": 2007,
    "trophy": "alfs",
    "movies": [
      {
        "id": "no_country_for_old_men_2007",
        "title": "노인을 위한 나라는 없다",
        "meta": "조엘 코엔, 이선 코엔 감독 · 2007",
        "awards": "작품상",
        "poster": "posters/no_country_for_old_men_2007.jpg"
      },
      {
        "id": "there_will_be_blood_2007",
        "title": "데어 윌 비 블러드",
        "meta": "폴 토머스 앤더슨 감독 · 2007",
        "awards": "감독상 · 남우주연상(대니얼 데이루이스)",
        "poster": "posters/there_will_be_blood_2007.jpg"
      },
      {
        "id": "la_vie_en_rose_2007",
        "title": "라 비 앙 로즈",
        "meta": "올리비에 다한 감독 · 2007",
        "awards": "여우주연상(마리옹 코티야르)",
        "poster": "posters/la_vie_en_rose_2007.jpg"
      },
      {
        "id": "the_lives_of_others_2006",
        "title": "타인의 삶",
        "meta": "플로리안 헨켈 폰 도너스마르크 감독 · 2006",
        "awards": "외국어영화상",
        "poster": "posters/the_lives_of_others_2006.jpg"
      }
    ]
  },
  {
    "id": "alfs-08",
    "title": "08 런던 영화 비평가 협회상",
    "subtitle": "제29회 런던 영화 비평가 협회상 · 2009.02",
    "shortTitle": "29회 런던 영화 비평가 협회상",
    "date": "2009.02",
    "year": 2008,
    "trophy": "alfs",
    "movies": [
      {
        "id": "the_wrestler_2008",
        "title": "더 레슬러",
        "meta": "대런 아로노프스키 감독 · 2008",
        "awards": "작품상 · 남우주연상(미키 루크)",
        "poster": "posters/the_wrestler_2008.jpg"
      },
      {
        "id": "the_curious_case_of_benjamin_button_2008",
        "title": "벤자민 버튼의 시간은 거꾸로 간다",
        "meta": "데이비드 핀처 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/the_curious_case_of_benjamin_button_2008.jpg"
      },
      {
        "id": "the_reader_2008",
        "title": "더 리더: 책 읽어주는 남자",
        "meta": "스티븐 돌드리 감독 · 2008",
        "awards": "여우주연상(케이트 윈즐릿)",
        "poster": "posters/the_reader_2008.jpg"
      },
      {
        "id": "revolutionary_road_2008",
        "title": "레볼루셔너리 로드",
        "meta": "샘 멘디스 감독 · 2008",
        "awards": "여우주연상(케이트 윈즐릿)",
        "poster": "posters/revolutionary_road_2008.jpg"
      },
      {
        "id": "waltz_with_bashir_2008",
        "title": "바시르와 왈츠를",
        "meta": "아리 폴만 감독 · 2008",
        "awards": "외국어영화상",
        "poster": "posters/waltz_with_bashir_2008.jpg"
      }
    ]
  },
  {
    "id": "alfs-09",
    "title": "09 런던 영화 비평가 협회상",
    "subtitle": "제30회 런던 영화 비평가 협회상 · 2010.02",
    "shortTitle": "30회 런던 영화 비평가 협회상",
    "date": "2010.02",
    "year": 2009,
    "trophy": "alfs",
    "movies": [
      {
        "id": "a_prophet_2009",
        "title": "예언자",
        "meta": "자크 오디아르 감독 · 2009",
        "awards": "작품상",
        "poster": "posters/a_prophet_2009.jpg"
      },
      {
        "id": "the_hurt_locker_2008",
        "title": "허트 로커",
        "meta": "캐스린 비글로 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/the_hurt_locker_2008.jpg"
      },
      {
        "id": "inglourious_basterds_2009",
        "title": "바스터즈: 거친 녀석들",
        "meta": "쿠엔틴 타란티노 감독 · 2009",
        "awards": "남우주연상(크리스토프 발츠)",
        "poster": "posters/inglourious_basterds_2009.jpg"
      },
      {
        "id": "precious_2009",
        "title": "프레셔스",
        "meta": "리 대니얼스 감독 · 2009",
        "awards": "여우주연상(모니크)",
        "poster": "posters/precious_2009.jpg"
      },
      {
        "id": "let_the_right_one_in_2008",
        "title": "Let the Right One In",
        "meta": "Tomas ALFREDSON 감독 · 2008",
        "awards": "외국어영화상",
        "poster": "posters/let_the_right_one_in_2008.jpg"
      }
    ]
  },
  {
    "id": "alfs-10",
    "title": "10 런던 영화 비평가 협회상",
    "subtitle": "제31회 런던 영화 비평가 협회상 · 2011.02",
    "shortTitle": "31회 런던 영화 비평가 협회상",
    "date": "2011.02",
    "year": 2010,
    "trophy": "alfs",
    "movies": [
      {
        "id": "the_social_network_2010",
        "title": "소셜 네트워크",
        "meta": "데이비드 핀처 감독 · 2010",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "the_king_s_speech_2010",
        "title": "킹스 스피치",
        "meta": "톰 후퍼 감독 · 2010",
        "awards": "남우주연상(콜린 퍼스)",
        "poster": "posters/the_king_s_speech_2010.jpg"
      },
      {
        "id": "the_kids_are_all_right_2010",
        "title": "에브리바디 올라잇",
        "meta": "리사 촐로덴코 감독 · 2010",
        "awards": "여우주연상(아네트 베닝)",
        "poster": "posters/the_kids_are_all_right_2010.jpg"
      },
      {
        "id": "of_gods_and_men_2010",
        "title": "신과 인간",
        "meta": "그자비에 보부아 감독 · 2010",
        "awards": "외국어영화상",
        "poster": "posters/of_gods_and_men_2010.jpg"
      }
    ]
  },
  {
    "id": "alfs-11",
    "title": "11 런던 영화 비평가 협회상",
    "subtitle": "제32회 런던 영화 비평가 협회상 · 2012.02",
    "shortTitle": "32회 런던 영화 비평가 협회상",
    "date": "2012.02",
    "year": 2011,
    "trophy": "alfs",
    "movies": [
      {
        "id": "the_artist_2011",
        "title": "아티스트",
        "meta": "미셸 하자나비시우스 감독 · 2011",
        "awards": "작품상 · 감독상 · 남우주연상(장 뒤자르댕)",
        "poster": "posters/the_artist_2011.jpg"
      },
      {
        "id": "margaret_2011",
        "title": "마가렛",
        "meta": "케네스 로너건 감독 · 2011",
        "awards": "여우주연상(애나 패퀸)",
        "poster": "posters/margaret_2011.jpg"
      },
      {
        "id": "the_iron_lady_2011",
        "title": "철의 여인",
        "meta": "필리다 로이드 감독 · 2011",
        "awards": "여우주연상(메릴 스트립)",
        "poster": "posters/the_iron_lady_2011.jpg"
      },
      {
        "id": "a_separation_2011",
        "title": "씨민과 나데르의 별거",
        "meta": "아스가르 파르하디 감독 · 2011",
        "awards": "외국어영화상",
        "poster": "posters/a_separation_2011.jpg"
      }
    ]
  },
  {
    "id": "alfs-12",
    "title": "12 런던 영화 비평가 협회상",
    "subtitle": "제33회 런던 영화 비평가 협회상 · 2013.02",
    "shortTitle": "33회 런던 영화 비평가 협회상",
    "date": "2013.02",
    "year": 2012,
    "trophy": "alfs",
    "movies": [
      {
        "id": "amour_2012",
        "title": "아무르",
        "meta": "미하엘 하네케 감독 · 2012",
        "awards": "작품상 · 여우주연상(에마뉘엘 리바)",
        "poster": "posters/amour_2012.jpg"
      },
      {
        "id": "life_of_pi_2012",
        "title": "라이프 오브 파이",
        "meta": "리안 감독 · 2012",
        "awards": "감독상",
        "poster": "posters/life_of_pi_2012.jpg"
      },
      {
        "id": "the_master_2012",
        "title": "더 마스터",
        "meta": "폴 토머스 앤더슨 감독 · 2012",
        "awards": "남우주연상(호아킨 피닉스)",
        "poster": "posters/the_master_2012.jpg"
      },
      {
        "id": "rust_and_bone_2012",
        "title": "러스트 앤 본",
        "meta": "자크 오디아르 감독 · 2012",
        "awards": "외국어영화상",
        "poster": "posters/rust_and_bone_2012.jpg"
      }
    ]
  },
  {
    "id": "alfs-13",
    "title": "13 런던 영화 비평가 협회상",
    "subtitle": "제34회 런던 영화 비평가 협회상 · 2014.02",
    "shortTitle": "34회 런던 영화 비평가 협회상",
    "date": "2014.02",
    "year": 2013,
    "trophy": "alfs",
    "movies": [
      {
        "id": "12_years_a_slave_2013",
        "title": "노예 12년",
        "meta": "스티브 매퀸 감독 · 2013",
        "awards": "작품상 · 남우주연상(추이텔 에지오포)",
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
        "id": "blue_jasmine_2013",
        "title": "블루 재스민",
        "meta": "우디 앨런 감독 · 2013",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/blue_jasmine_2013.jpg"
      },
      {
        "id": "blue_is_the_warmest_colour_2013",
        "title": "가장 따뜻한 색, 블루",
        "meta": "압둘라티프 케시시 감독 · 2013",
        "awards": "외국어영화상",
        "poster": "posters/blue_is_the_warmest_colour_2013.jpg"
      }
    ]
  },
  {
    "id": "alfs-14",
    "title": "14 런던 영화 비평가 협회상",
    "subtitle": "제35회 런던 영화 비평가 협회상 · 2015.02",
    "shortTitle": "35회 런던 영화 비평가 협회상",
    "date": "2015.02",
    "year": 2014,
    "trophy": "alfs",
    "movies": [
      {
        "id": "boyhood_2014",
        "title": "보이후드",
        "meta": "리처드 링클레이터 감독 · 2014",
        "awards": "작품상 · 감독상",
        "poster": "posters/boyhood_2014.jpg"
      },
      {
        "id": "birdman_2014",
        "title": "버드맨",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2014",
        "awards": "남우주연상(마이클 키튼)",
        "poster": "posters/birdman_2014.jpg"
      },
      {
        "id": "still_alice_2014",
        "title": "스틸 앨리스",
        "meta": "워시 웨스트모얼랜드, 리처드 글랫저 감독 · 2014",
        "awards": "여우주연상(줄리앤 무어)",
        "poster": "posters/still_alice_2014.jpg"
      },
      {
        "id": "leviathan_2014",
        "title": "리바이어던",
        "meta": "안드레이 즈뱌긴체프 감독 · 2014",
        "awards": "외국어영화상",
        "poster": "posters/leviathan_2014.jpg"
      }
    ]
  },
  {
    "id": "alfs-15",
    "title": "15 런던 영화 비평가 협회상",
    "subtitle": "제36회 런던 영화 비평가 협회상 · 2016.02",
    "shortTitle": "36회 런던 영화 비평가 협회상",
    "date": "2016.02",
    "year": 2015,
    "trophy": "alfs",
    "movies": [
      {
        "id": "mad_max_fury_road_2015",
        "title": "매드 맥스: 분노의 도로",
        "meta": "조지 밀러 감독 · 2015",
        "awards": "작품상 · 감독상",
        "poster": "posters/mad_max_fury_road_2015.jpg"
      },
      {
        "id": "45_years_2015",
        "title": "45년 후",
        "meta": "앤드루 헤이그 감독 · 2015",
        "awards": "남우주연상(톰 코트니) · 여우주연상(샬럿 램플링)",
        "poster": "posters/45_years_2015.jpg"
      },
      {
        "id": "the_look_of_silence_2014",
        "title": "침묵의 시선",
        "meta": "조슈아 오펜하이머 감독 · 2014",
        "awards": "외국어영화상",
        "poster": "posters/the_look_of_silence_2014.jpg"
      }
    ]
  },
  {
    "id": "alfs-16",
    "title": "16 런던 영화 비평가 협회상",
    "subtitle": "제37회 런던 영화 비평가 협회상 · 2017.02",
    "shortTitle": "37회 런던 영화 비평가 협회상",
    "date": "2017.02",
    "year": 2016,
    "trophy": "alfs",
    "movies": [
      {
        "id": "la_la_land_2016",
        "title": "라라랜드",
        "meta": "데이미언 셔젤 감독 · 2016",
        "awards": "작품상",
        "poster": "posters/la_la_land_2016.jpg"
      },
      {
        "id": "son_of_saul_2015",
        "title": "사울의 아들",
        "meta": "네메시 옐레시 라슬로 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/son_of_saul_2015.jpg"
      },
      {
        "id": "manchester_by_the_sea_2016",
        "title": "맨체스터 바이 더 씨",
        "meta": "케네스 로너건 감독 · 2016",
        "awards": "남우주연상(케이시 애플렉)",
        "poster": "posters/manchester_by_the_sea_2016.jpg"
      },
      {
        "id": "things_to_come_2016",
        "title": "다가오는 것들",
        "meta": "미아 한센뢰베 감독 · 2016",
        "awards": "여우주연상(이자벨 위페르)",
        "poster": "posters/things_to_come_2016.jpg"
      },
      {
        "id": "toni_erdmann_2016",
        "title": "토니 에르트만",
        "meta": "마렌 아데 감독 · 2016",
        "awards": "외국어영화상",
        "poster": "posters/toni_erdmann_2016.jpg"
      }
    ]
  },
  {
    "id": "alfs-17",
    "title": "17 런던 영화 비평가 협회상",
    "subtitle": "제38회 런던 영화 비평가 협회상 · 2018.02",
    "shortTitle": "38회 런던 영화 비평가 협회상",
    "date": "2018.02",
    "year": 2017,
    "trophy": "alfs",
    "movies": [
      {
        "id": "three_billboards_outside_ebbing_missouri_2017",
        "title": "쓰리 빌보드",
        "meta": "마틴 맥도나 감독 · 2017",
        "awards": "작품상 · 여우주연상(프랜시스 맥도먼드)",
        "poster": "posters/three_billboards_outside_ebbing_missouri_2017.jpg"
      },
      {
        "id": "the_florida_project_2017",
        "title": "플로리다 프로젝트",
        "meta": "션 베이커 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/the_florida_project_2017.jpg"
      },
      {
        "id": "call_me_by_your_name_2017",
        "title": "콜 미 바이 유어 네임",
        "meta": "루카 구아다니노 감독 · 2017",
        "awards": "남우주연상(티모시 샬라메)",
        "poster": "posters/call_me_by_your_name_2017.jpg"
      },
      {
        "id": "elle_2016",
        "title": "엘르",
        "meta": "파울 페르후번 감독 · 2016",
        "awards": "외국어영화상",
        "poster": "posters/elle_2016.jpg"
      }
    ]
  },
  {
    "id": "alfs-18",
    "title": "18 런던 영화 비평가 협회상",
    "subtitle": "제39회 런던 영화 비평가 협회상 · 2019.02",
    "shortTitle": "39회 런던 영화 비평가 협회상",
    "date": "2019.02",
    "year": 2018,
    "trophy": "alfs",
    "movies": [
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "작품상 · 감독상",
        "poster": "posters/roma_2018.jpg"
      },
      {
        "id": "first_reformed_2017",
        "title": "퍼스트 리폼드",
        "meta": "폴 슈레이더 감독 · 2017",
        "awards": "남우주연상(이선 호크)",
        "poster": "posters/first_reformed_2017.jpg"
      },
      {
        "id": "the_favourite_2018",
        "title": "더 페이버릿: 여왕의 여자",
        "meta": "요르고스 란티모스 감독 · 2018",
        "awards": "여우주연상(올리비아 콜먼)",
        "poster": "posters/the_favourite_2018.jpg"
      },
      {
        "id": "cold_war_2018",
        "title": "콜드 워",
        "meta": "파베우 파블리코프스키 감독 · 2018",
        "awards": "외국어영화상",
        "poster": "posters/cold_war_2018.jpg"
      }
    ]
  },
  {
    "id": "alfs-19",
    "title": "19 런던 영화 비평가 협회상",
    "subtitle": "제40회 런던 영화 비평가 협회상 · 2020.02",
    "shortTitle": "40회 런던 영화 비평가 협회상",
    "date": "2020.02",
    "year": 2019,
    "trophy": "alfs",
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
      },
      {
        "id": "portrait_of_a_lady_on_fire_2019",
        "title": "타오르는 여인의 초상",
        "meta": "셀린 시아마 감독 · 2019",
        "awards": "외국어영화상",
        "poster": "posters/portrait_of_a_lady_on_fire_2019.jpg"
      }
    ]
  },
  {
    "id": "alfs-20",
    "title": "20 런던 영화 비평가 협회상",
    "subtitle": "제41회 런던 영화 비평가 협회상 · 2021.02",
    "shortTitle": "41회 런던 영화 비평가 협회상",
    "date": "2021.02",
    "year": 2020,
    "trophy": "alfs",
    "movies": [
      {
        "id": "nomadland_2020",
        "title": "노마드랜드",
        "meta": "클로이 자오 감독 · 2020",
        "awards": "작품상 · 여우주연상(프랜시스 맥도먼드)",
        "poster": "posters/nomadland_2020.jpg"
      },
      {
        "id": "small_axe_2020",
        "title": "Small Axe",
        "meta": "스티브 매퀸 감독 · 2020",
        "awards": "감독상",
        "poster": "posters/small_axe_2020.jpg"
      },
      {
        "id": "ma_rainey_s_black_bottom_2020",
        "title": "마 레이니의 검은 엉덩이",
        "meta": "조지 C. 울프 감독 · 2020",
        "awards": "남우주연상(채드윅 보즈먼)",
        "poster": "posters/ma_rainey_s_black_bottom_2020.jpg"
      },
      {
        "id": "another_round_2020",
        "title": "어나더 라운드",
        "meta": "토마스 빈터베르 감독 · 2020",
        "awards": "외국어영화상",
        "poster": "posters/another_round_2020.jpg"
      }
    ]
  },
  {
    "id": "alfs-21",
    "title": "21 런던 영화 비평가 협회상",
    "subtitle": "제42회 런던 영화 비평가 협회상 · 2022.02",
    "shortTitle": "42회 런던 영화 비평가 협회상",
    "date": "2022.02",
    "year": 2021,
    "trophy": "alfs",
    "movies": [
      {
        "id": "the_power_of_the_dog_2021",
        "title": "파워 오브 도그",
        "meta": "제인 캠피언 감독 · 2021",
        "awards": "작품상 · 감독상 · 남우주연상(베네딕트 컴버배치)",
        "poster": "posters/the_power_of_the_dog_2021.jpg"
      },
      {
        "id": "the_lost_daughter_2021",
        "title": "더 로스트 도터",
        "meta": "매기 질런홀 감독 · 2021",
        "awards": "여우주연상(올리비아 콜먼)",
        "poster": "posters/the_lost_daughter_2021.jpg"
      },
      {
        "id": "drive_my_car_2021",
        "title": "내 차를 운전",
        "meta": "하마구치 류스케 감독 · 2021",
        "awards": "외국어영화상",
        "poster": "posters/drive_my_car_2021.jpg"
      }
    ]
  },
  {
    "id": "alfs-22",
    "title": "22 런던 영화 비평가 협회상",
    "subtitle": "제43회 런던 영화 비평가 협회상 · 2023.02",
    "shortTitle": "43회 런던 영화 비평가 협회상",
    "date": "2023.02",
    "year": 2022,
    "trophy": "alfs",
    "movies": [
      {
        "id": "tar_2022",
        "title": "타르",
        "meta": "토드 필드 감독 · 2022",
        "awards": "작품상 · 감독상 · 여우주연상(케이트 블란쳇)",
        "poster": "posters/tar_2022.jpg"
      },
      {
        "id": "the_banshees_of_inisherin_2022",
        "title": "더 밴쉬즈 오브 이니셔린",
        "meta": "마틴 맥도나 감독 · 2022",
        "awards": "남우주연상(콜린 패럴)",
        "poster": "posters/the_banshees_of_inisherin_2022.jpg"
      },
      {
        "id": "decision_to_leave_2022",
        "title": "헤어질 결심",
        "meta": "박찬욱 감독 · 2022",
        "awards": "외국어영화상",
        "poster": "posters/decision_to_leave_2022.jpg"
      },
      {
        "id": "the_quiet_girl_2022",
        "title": "말없는 소녀",
        "meta": "Colm Bairéad 감독 · 2022",
        "awards": "외국어영화상",
        "poster": "posters/the_quiet_girl_2022.jpg"
      }
    ]
  },
  {
    "id": "alfs-23",
    "title": "23 런던 영화 비평가 협회상",
    "subtitle": "제44회 런던 영화 비평가 협회상 · 2024.02",
    "shortTitle": "44회 런던 영화 비평가 협회상",
    "date": "2024.02",
    "year": 2023,
    "trophy": "alfs",
    "movies": [
      {
        "id": "the_zone_of_interest_2023",
        "title": "더 존 오브 인터레스트",
        "meta": "조너선 글레이저 감독 · 2023",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_zone_of_interest_2023.jpg"
      },
      {
        "id": "all_of_us_strangers_2023",
        "title": "올 오브 어스 스트레인저스",
        "meta": "앤드루 헤이그 감독 · 2023",
        "awards": "남우주연상(앤드루 스콧)",
        "poster": "posters/all_of_us_strangers_2023.jpg"
      },
      {
        "id": "poor_things_2023",
        "title": "가여운 것들",
        "meta": "요르고스 란티모스 감독 · 2023",
        "awards": "여우주연상(엠마 스톤)",
        "poster": "posters/poor_things_2023.jpg"
      },
      {
        "id": "past_lives_2023",
        "title": "전생",
        "meta": "셀린 송 감독 · 2023",
        "awards": "외국어영화상",
        "poster": "posters/past_lives_2023.jpg"
      }
    ]
  },
  {
    "id": "alfs-24",
    "title": "24 런던 영화 비평가 협회상",
    "subtitle": "제45회 런던 영화 비평가 협회상 · 2025.02",
    "shortTitle": "45회 런던 영화 비평가 협회상",
    "date": "2025.02",
    "year": 2024,
    "trophy": "alfs",
    "movies": [
      {
        "id": "the_brutalist_2024",
        "title": "브루탈리스트",
        "meta": "브레이디 코베이 감독 · 2024",
        "awards": "작품상",
        "poster": "posters/the_brutalist_2024.jpg"
      },
      {
        "id": "nickel_boys_2024",
        "title": "니클의 소년들",
        "meta": "RaMell Ross 감독 · 2024",
        "awards": "감독상",
        "poster": "posters/nickel_boys_2024.jpg"
      },
      {
        "id": "conclave_2024",
        "title": "콘클라베",
        "meta": "에드바르트 베르거 감독 · 2024",
        "awards": "남우주연상(레이프 파인스)",
        "poster": "posters/conclave_2024.jpg"
      },
      {
        "id": "hard_truths_2024",
        "title": "하드 트루스",
        "meta": "마이크 리 감독 · 2024",
        "awards": "여우주연상(마리애나 장 밥티스트)",
        "poster": "posters/hard_truths_2024.jpg"
      },
      {
        "id": "all_we_imagine_as_light_2024",
        "title": "빛으로 상상하는 모든 것",
        "meta": "파얄 카파디아 감독 · 2024",
        "awards": "외국어영화상",
        "poster": "posters/all_we_imagine_as_light_2024.jpg"
      }
    ]
  },
  {
    "id": "alfs-25",
    "title": "25 런던 영화 비평가 협회상",
    "subtitle": "제46회 런던 영화 비평가 협회상 · 2026.02",
    "shortTitle": "46회 런던 영화 비평가 협회상",
    "date": "2026.02",
    "year": 2025,
    "trophy": "alfs",
    "movies": [
      {
        "id": "one_battle",
        "title": "원 배틀 애프터 어나더",
        "meta": "폴 토마스 앤더슨 감독 · 2025",
        "awards": "작품상 · 감독상",
        "poster": "posters/one_battle.jpg"
      },
      {
        "id": "marty_supreme",
        "title": "마티 슈프림",
        "meta": "조쉬 사프디 감독 · 2025",
        "awards": "남우주연상(티모시 샬라메)",
        "poster": "posters/marty_supreme.jpg"
      },
      {
        "id": "hamnet",
        "title": "햄넷 (Hamnet)",
        "meta": "클로이 자오 감독 · 2025",
        "awards": "여우주연상(제시 버클리)",
        "poster": "posters/hamnet.jpg"
      },
      {
        "id": "sentimental_value",
        "title": "센티멘탈 밸류",
        "meta": "요아킴 트리에 감독 · 2025",
        "awards": "외국어영화상",
        "poster": "posters/sentimental_value.jpg"
      }
    ]
  },
  {
    "id": "nsfc-90",
    "title": "90 전미 비평가 협회상",
    "subtitle": "제25회 전미 비평가 협회상 · 1991.01",
    "shortTitle": "25회 전미 비평가 협회상",
    "date": "1991.01",
    "year": 1990,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "goodfellas_1990",
        "title": "좋은 친구들",
        "meta": "마틴 스코세이지 감독 · 1990",
        "awards": "작품상 · 감독상",
        "poster": "posters/goodfellas_1990.jpg"
      },
      {
        "id": "reversal_of_fortune_1990",
        "title": "행운의 반전",
        "meta": "바르베 슈뢰더 감독 · 1990",
        "awards": "남우주연상(제러미 아이언스)",
        "poster": "posters/reversal_of_fortune_1990.jpg"
      },
      {
        "id": "the_grifters_1990",
        "title": "그리프터스",
        "meta": "스티븐 프리어스 감독 · 1990",
        "awards": "여우주연상(앤젤리카 휴스턴)",
        "poster": "posters/the_grifters_1990.jpg"
      },
      {
        "id": "the_witches_1990",
        "title": "마녀와 루크",
        "meta": "니컬러스 로그 감독 · 1990",
        "awards": "여우주연상(앤젤리카 휴스턴)",
        "poster": "posters/the_witches_1990.jpg"
      },
      {
        "id": "ariel_1988",
        "title": "아리엘",
        "meta": "아키 카우리스매키 감독 · 1988",
        "awards": "외국어영화상",
        "poster": "posters/ariel_1988.jpg"
      }
    ]
  },
  {
    "id": "nsfc-91",
    "title": "91 전미 비평가 협회상",
    "subtitle": "제26회 전미 비평가 협회상 · 1992.01",
    "shortTitle": "26회 전미 비평가 협회상",
    "date": "1992.01",
    "year": 1991,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "life_is_sweet_1990",
        "title": "인생은 향기로워",
        "meta": "마이크 리 감독 · 1990",
        "awards": "작품상 · 여우주연상(앨리슨 스테드먼)",
        "poster": "posters/life_is_sweet_1990.jpg"
      },
      {
        "id": "naked_lunch_1991",
        "title": "네이키드 런치",
        "meta": "데이비드 크로넌버그 감독 · 1991",
        "awards": "감독상",
        "poster": "posters/naked_lunch_1991.jpg"
      },
      {
        "id": "my_own_private_idaho_1991",
        "title": "아이다호",
        "meta": "거스 밴샌트 감독 · 1991",
        "awards": "남우주연상(리버 피닉스)",
        "poster": "posters/my_own_private_idaho_1991.jpg"
      },
      {
        "id": "the_double_life_of_veronique_1991",
        "title": "베로니카의 이중 생활",
        "meta": "크지슈토프 키에실로브스키 감독 · 1991",
        "awards": "외국어영화상",
        "poster": "posters/the_double_life_of_veronique_1991.jpg"
      }
    ]
  },
  {
    "id": "nsfc-92",
    "title": "92 전미 비평가 협회상",
    "subtitle": "제27회 전미 비평가 협회상 · 1993.01",
    "shortTitle": "27회 전미 비평가 협회상",
    "date": "1993.01",
    "year": 1992,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "unforgiven_1992",
        "title": "용서받지 못한 자 (Unforgiven)",
        "meta": "클린트 이스트우드 감독 · 1992",
        "awards": "작품상 · 감독상",
        "poster": "posters/unforgiven_1992.jpg"
      },
      {
        "id": "the_crying_game_1992",
        "title": "크라잉 게임",
        "meta": "닐 조던 감독 · 1992",
        "awards": "남우주연상(스티븐 레아)",
        "poster": "posters/the_crying_game_1992.jpg"
      },
      {
        "id": "howards_end_1992",
        "title": "하워즈 엔드",
        "meta": "제임스 아이보리 감독 · 1992",
        "awards": "여우주연상(에마 톰프슨)",
        "poster": "posters/howards_end_1992.jpg"
      },
      {
        "id": "raise_the_red_lantern_1991",
        "title": "홍등",
        "meta": "장이머우 감독 · 1991",
        "awards": "외국어영화상",
        "poster": "posters/raise_the_red_lantern_1991.jpg"
      }
    ]
  },
  {
    "id": "nsfc-93",
    "title": "93 전미 비평가 협회상",
    "subtitle": "제28회 전미 비평가 협회상 · 1994.01",
    "shortTitle": "28회 전미 비평가 협회상",
    "date": "1994.01",
    "year": 1993,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "schindler_s_list_1993",
        "title": "쉰들러 리스트",
        "meta": "스티븐 스필버그 감독 · 1993",
        "awards": "작품상 · 감독상",
        "poster": "posters/schindler_s_list_1993.jpg"
      },
      {
        "id": "naked_1993",
        "title": "네이키드",
        "meta": "마이크 리 감독 · 1993",
        "awards": "남우주연상(데이비드 슐리스)",
        "poster": "posters/naked_1993.jpg"
      },
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "여우주연상(홀리 헌터)",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "the_story_of_qiu_ju_1992",
        "title": "귀주 이야기",
        "meta": "장이머우 감독 · 1992",
        "awards": "외국어영화상",
        "poster": "posters/the_story_of_qiu_ju_1992.jpg"
      }
    ]
  },
  {
    "id": "nsfc-94",
    "title": "94 전미 비평가 협회상",
    "subtitle": "제29회 전미 비평가 협회상 · 1995.01",
    "shortTitle": "29회 전미 비평가 협회상",
    "date": "1995.01",
    "year": 1994,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "작품상 · 감독상",
        "poster": "posters/pulp_fiction_1994.jpg"
      },
      {
        "id": "nobody_s_fool_1994",
        "title": "노스바스의 추억",
        "meta": "로버트 벤턴 감독 · 1994",
        "awards": "남우주연상(폴 뉴먼)",
        "poster": "posters/nobody_s_fool_1994.jpg"
      },
      {
        "id": "mrs_parker_and_the_vicious_circle_1994",
        "title": "Mrs. Parker and the Vicious Circle",
        "meta": "앨런 루돌프 감독 · 1994",
        "awards": "여우주연상(제니퍼 제이슨 리)",
        "poster": "posters/mrs_parker_and_the_vicious_circle_1994.jpg"
      },
      {
        "id": "three_colours_red_1994",
        "title": "세 가지 색: 레드",
        "meta": "크지슈토프 키에실로브스키 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/three_colours_red_1994.jpg"
      }
    ]
  },
  {
    "id": "nsfc-95",
    "title": "95 전미 비평가 협회상",
    "subtitle": "제30회 전미 비평가 협회상 · 1996.01",
    "shortTitle": "30회 전미 비평가 협회상",
    "date": "1996.01",
    "year": 1995,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "babe_1995",
        "title": "꼬마돼지 베이브",
        "meta": "Chris Noonan 감독 · 1995",
        "awards": "작품상",
        "poster": "posters/babe_1995.jpg"
      },
      {
        "id": "leaving_las_vegas_1995",
        "title": "라스베가스를 떠나며",
        "meta": "마이크 피기스 감독 · 1995",
        "awards": "감독상 · 남우주연상(니콜라스 케이지) · 여우주연상(엘리자베스 슈)",
        "poster": "posters/leaving_las_vegas_1995.jpg"
      },
      {
        "id": "wild_reeds_1994",
        "title": "야생 갈대",
        "meta": "앙드레 테시네 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/wild_reeds_1994.jpg"
      }
    ]
  },
  {
    "id": "nsfc-96",
    "title": "96 전미 비평가 협회상",
    "subtitle": "제31회 전미 비평가 협회상 · 1997.01",
    "shortTitle": "31회 전미 비평가 협회상",
    "date": "1997.01",
    "year": 1996,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "breaking_the_waves_1996",
        "title": "브레이킹 더 웨이브",
        "meta": "라르스 폰 트리에르 감독 · 1996",
        "awards": "작품상 · 감독상 · 여우주연상(에밀리 왓슨)",
        "poster": "posters/breaking_the_waves_1996.jpg"
      },
      {
        "id": "the_nutty_professor_1996",
        "title": "너티 프로세서",
        "meta": "톰 새디악 감독 · 1996",
        "awards": "남우주연상(에디 머피)",
        "poster": "posters/the_nutty_professor_1996.jpg"
      },
      {
        "id": "la_ceremonie_1995",
        "title": "의식",
        "meta": "클로드 샤브롤 감독 · 1995",
        "awards": "외국어영화상",
        "poster": "posters/la_ceremonie_1995.jpg"
      }
    ]
  },
  {
    "id": "nsfc-97",
    "title": "97 전미 비평가 협회상",
    "subtitle": "제32회 전미 비평가 협회상 · 1998.01",
    "shortTitle": "32회 전미 비평가 협회상",
    "date": "1998.01",
    "year": 1997,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "l_a_confidential_1997",
        "title": "LA 컨피덴셜",
        "meta": "커티스 핸슨 감독 · 1997",
        "awards": "작품상 · 감독상",
        "poster": "posters/l_a_confidential_1997.jpg"
      },
      {
        "id": "the_apostle_1997",
        "title": "사도",
        "meta": "로버트 듀발 감독 · 1997",
        "awards": "남우주연상(로버트 듀발)",
        "poster": "posters/the_apostle_1997.jpg"
      },
      {
        "id": "afterglow_1997",
        "title": "회상",
        "meta": "앨런 루돌프 감독 · 1997",
        "awards": "여우주연상(줄리 크리스티)",
        "poster": "posters/afterglow_1997.jpg"
      },
      {
        "id": "la_promesse_1996",
        "title": "La Promesse",
        "meta": "뤼크 다르덴, 장피에르 다르덴 감독 · 1996",
        "awards": "외국어영화상",
        "poster": "posters/la_promesse_1996.jpg"
      }
    ]
  },
  {
    "id": "nsfc-98",
    "title": "98 전미 비평가 협회상",
    "subtitle": "제33회 전미 비평가 협회상 · 1999.01",
    "shortTitle": "33회 전미 비평가 협회상",
    "date": "1999.01",
    "year": 1998,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "out_of_sight_1998",
        "title": "표적",
        "meta": "스티븐 소더버그 감독 · 1998",
        "awards": "작품상 · 감독상",
        "poster": "posters/out_of_sight_1998.jpg"
      },
      {
        "id": "affliction_1997",
        "title": "어플릭션",
        "meta": "폴 슈레이더 감독 · 1997",
        "awards": "남우주연상(닉 놀티)",
        "poster": "posters/affliction_1997.jpg"
      },
      {
        "id": "high_art_1998",
        "title": "High Art",
        "meta": "리사 촐로덴코 감독 · 1998",
        "awards": "여우주연상(앨리 시디)",
        "poster": "posters/high_art_1998.jpg"
      },
      {
        "id": "taste_of_cherry_1997",
        "title": "체리 향기",
        "meta": "아바스 키아로스타미 감독 · 1997",
        "awards": "외국어영화상",
        "poster": "posters/taste_of_cherry_1997.jpg"
      }
    ]
  },
  {
    "id": "nsfc-99",
    "title": "99 전미 비평가 협회상",
    "subtitle": "제34회 전미 비평가 협회상 · 2000.01",
    "shortTitle": "34회 전미 비평가 협회상",
    "date": "2000.01",
    "year": 1999,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "being_john_malkovich_1999",
        "title": "존 말코비치 되기",
        "meta": "스파이크 존스 감독 · 1999",
        "awards": "작품상",
        "poster": "posters/being_john_malkovich_1999.jpg"
      },
      {
        "id": "topsy_turvy_1999",
        "title": "뒤죽박죽",
        "meta": "마이크 리 감독 · 1999",
        "awards": "작품상 · 감독상",
        "poster": "posters/topsy_turvy_1999.jpg"
      },
      {
        "id": "the_insider_1999",
        "title": "인사이더",
        "meta": "마이클 맨 감독 · 1999",
        "awards": "남우주연상(러셀 크로)",
        "poster": "posters/the_insider_1999.jpg"
      },
      {
        "id": "election_1999",
        "title": "일렉션",
        "meta": "알렉산더 페인 감독 · 1999",
        "awards": "여우주연상(리스 위더스푼)",
        "poster": "posters/election_1999.jpg"
      },
      {
        "id": "autumn_tale_1998",
        "title": "가을 이야기",
        "meta": "에리크 로메르 감독 · 1998",
        "awards": "외국어영화상",
        "poster": "posters/autumn_tale_1998.jpg"
      }
    ]
  },
  {
    "id": "nsfc-00",
    "title": "00 전미 비평가 협회상",
    "subtitle": "제35회 전미 비평가 협회상 · 2001.01",
    "shortTitle": "35회 전미 비평가 협회상",
    "date": "2001.01",
    "year": 2000,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "yi_yi_2000",
        "title": "하나 그리고 둘",
        "meta": "에드워드 양 감독 · 2000",
        "awards": "작품상",
        "poster": "posters/yi_yi_2000.jpg"
      },
      {
        "id": "erin_brockovich_2000",
        "title": "에린 브로코비치",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/erin_brockovich_2000.jpg"
      },
      {
        "id": "traffic_2000",
        "title": "트래픽",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/traffic_2000.jpg"
      },
      {
        "id": "before_night_falls_2000",
        "title": "비포 나잇 폴스",
        "meta": "줄리언 슈나벨 감독 · 2000",
        "awards": "남우주연상(하비에르 바르뎀)",
        "poster": "posters/before_night_falls_2000.jpg"
      },
      {
        "id": "you_can_count_on_me_2000",
        "title": "유 캔 카운트 온 미",
        "meta": "케네스 로너건 감독 · 2000",
        "awards": "여우주연상(로라 리니)",
        "poster": "posters/you_can_count_on_me_2000.jpg"
      }
    ]
  },
  {
    "id": "nsfc-01",
    "title": "01 전미 비평가 협회상",
    "subtitle": "제36회 전미 비평가 협회상 · 2002.01",
    "shortTitle": "36회 전미 비평가 협회상",
    "date": "2002.01",
    "year": 2001,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "mulholland_drive_2001",
        "title": "멀홀랜드 드라이브",
        "meta": "데이비드 린치 감독 · 2001",
        "awards": "작품상 · 여우주연상(나오미 와츠)",
        "poster": "posters/mulholland_drive_2001.jpg"
      },
      {
        "id": "gosford_park_2001",
        "title": "고스포드 파크",
        "meta": "로버트 올트먼 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/gosford_park_2001.jpg"
      },
      {
        "id": "the_royal_tenenbaums_2001",
        "title": "로얄 테넌바움",
        "meta": "웨스 앤더슨 감독 · 2001",
        "awards": "남우주연상(진 해크먼)",
        "poster": "posters/the_royal_tenenbaums_2001.jpg"
      },
      {
        "id": "in_the_mood_for_love_2000",
        "title": "화양연화",
        "meta": "왕가위 감독 · 2000",
        "awards": "외국어영화상",
        "poster": "posters/in_the_mood_for_love_2000.jpg"
      }
    ]
  },
  {
    "id": "nsfc-02",
    "title": "02 전미 비평가 협회상",
    "subtitle": "제37회 전미 비평가 협회상 · 2003.01",
    "shortTitle": "37회 전미 비평가 협회상",
    "date": "2003.01",
    "year": 2002,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "the_pianist_2002",
        "title": "피아니스트 (The Pianist)",
        "meta": "로만 폴란스키 감독 · 2002",
        "awards": "작품상 · 감독상 · 남우주연상(에이드리언 브로디)",
        "poster": "posters/the_pianist_2002.jpg"
      },
      {
        "id": "unfaithful_2002",
        "title": "언페이스풀",
        "meta": "에이드리언 라인 감독 · 2002",
        "awards": "여우주연상(다이앤 레인)",
        "poster": "posters/unfaithful_2002.jpg"
      },
      {
        "id": "y_tu_mama_tambien_2001",
        "title": "이 투 마마",
        "meta": "알폰소 쿠아론 감독 · 2001",
        "awards": "외국어영화상",
        "poster": "posters/y_tu_mama_tambien_2001.jpg"
      }
    ]
  },
  {
    "id": "nsfc-03",
    "title": "03 전미 비평가 협회상",
    "subtitle": "제38회 전미 비평가 협회상 · 2004.01",
    "shortTitle": "38회 전미 비평가 협회상",
    "date": "2004.01",
    "year": 2003,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "american_splendor_2003",
        "title": "아메리칸 스플렌더",
        "meta": "샤리 스프링어 버만 · 로버트 풀치니 감독 · 2003",
        "awards": "작품상",
        "poster": "posters/american_splendor_2003.jpg"
      },
      {
        "id": "mystic_river_2003",
        "title": "미스틱 리버",
        "meta": "클린트 이스트우드 감독 · 2003",
        "awards": "감독상",
        "poster": "posters/mystic_river_2003.jpg"
      },
      {
        "id": "lost_in_translation_2003",
        "title": "사랑도 통역이 되나요?",
        "meta": "소피아 코폴라 감독 · 2003",
        "awards": "남우주연상(빌 머리)",
        "poster": "posters/lost_in_translation_2003.jpg"
      },
      {
        "id": "monster_2003",
        "title": "몬스터",
        "meta": "패티 젱킨스 감독 · 2003",
        "awards": "여우주연상(샤를리즈 테론)",
        "poster": "posters/monster_2003.jpg"
      },
      {
        "id": "the_man_without_a_past_2002",
        "title": "과거가 없는 남자",
        "meta": "아키 카우리스매키 감독 · 2002",
        "awards": "외국어영화상",
        "poster": "posters/the_man_without_a_past_2002.jpg"
      }
    ]
  },
  {
    "id": "nsfc-04",
    "title": "04 전미 비평가 협회상",
    "subtitle": "제39회 전미 비평가 협회상 · 2005.01",
    "shortTitle": "39회 전미 비평가 협회상",
    "date": "2005.01",
    "year": 2004,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "million_dollar_baby_2004",
        "title": "밀리언 달러 베이비",
        "meta": "클린트 이스트우드 감독 · 2004",
        "awards": "작품상 · 여우주연상(힐러리 스왱크)",
        "poster": "posters/million_dollar_baby_2004.jpg"
      },
      {
        "id": "hero_2002",
        "title": "영웅",
        "meta": "장이머우 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/hero_2002.jpg"
      },
      {
        "id": "house_of_flying_daggers_2004",
        "title": "연인",
        "meta": "장이머우 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/house_of_flying_daggers_2004.jpg"
      },
      {
        "id": "collateral_2004",
        "title": "콜래트럴",
        "meta": "마이클 맨 감독 · 2004",
        "awards": "남우주연상(제이미 폭스)",
        "poster": "posters/collateral_2004.jpg"
      },
      {
        "id": "ray_2004",
        "title": "레이",
        "meta": "테일러 핵퍼드 감독 · 2004",
        "awards": "남우주연상(제이미 폭스)",
        "poster": "posters/ray_2004.jpg"
      },
      {
        "id": "vera_drake_2004",
        "title": "베라 드레이크",
        "meta": "마이크 리 감독 · 2004",
        "awards": "여우주연상(이멜다 스탠턴)",
        "poster": "posters/vera_drake_2004.jpg"
      },
      {
        "id": "moolaade_2004",
        "title": "물라데",
        "meta": "우스만 셈벤 감독 · 2004",
        "awards": "외국어영화상",
        "poster": "posters/moolaade_2004.jpg"
      }
    ]
  },
  {
    "id": "nsfc-05",
    "title": "05 전미 비평가 협회상",
    "subtitle": "제40회 전미 비평가 협회상 · 2006.01",
    "shortTitle": "40회 전미 비평가 협회상",
    "date": "2006.01",
    "year": 2005,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "capote_2005",
        "title": "카포티",
        "meta": "베넷 밀러 감독 · 2005",
        "awards": "작품상 · 남우주연상(필립 시모어 호프먼)",
        "poster": "posters/capote_2005.jpg"
      },
      {
        "id": "a_history_of_violence_2005",
        "title": "폭력의 역사",
        "meta": "데이비드 크로넌버그 감독 · 2005",
        "awards": "감독상",
        "poster": "posters/a_history_of_violence_2005.jpg"
      },
      {
        "id": "walk_the_line_2005",
        "title": "앙코르",
        "meta": "제임스 맨골드 감독 · 2005",
        "awards": "여우주연상(리스 위더스푼)",
        "poster": "posters/walk_the_line_2005.jpg"
      },
      {
        "id": "head_on_2004",
        "title": "미치고 싶을 때",
        "meta": "파티흐 아킨 감독 · 2004",
        "awards": "외국어영화상",
        "poster": "posters/head_on_2004.jpg"
      }
    ]
  },
  {
    "id": "nsfc-06",
    "title": "06 전미 비평가 협회상",
    "subtitle": "제41회 전미 비평가 협회상 · 2007.01",
    "shortTitle": "41회 전미 비평가 협회상",
    "date": "2007.01",
    "year": 2006,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "pan_s_labyrinth_2006",
        "title": "판의 미로",
        "meta": "기예르모 델 토로 감독 · 2006",
        "awards": "작품상",
        "poster": "posters/pan_s_labyrinth_2006.jpg"
      },
      {
        "id": "united_93_2006",
        "title": "플라이트 93",
        "meta": "폴 그린그래스 감독 · 2006",
        "awards": "감독상",
        "poster": "posters/united_93_2006.jpg"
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
    "id": "nsfc-07",
    "title": "07 전미 비평가 협회상",
    "subtitle": "제42회 전미 비평가 협회상 · 2008.01",
    "shortTitle": "42회 전미 비평가 협회상",
    "date": "2008.01",
    "year": 2007,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "there_will_be_blood_2007",
        "title": "데어 윌 비 블러드",
        "meta": "폴 토머스 앤더슨 감독 · 2007",
        "awards": "작품상 · 감독상 · 남우주연상(대니얼 데이루이스)",
        "poster": "posters/there_will_be_blood_2007.jpg"
      },
      {
        "id": "away_from_her_2006",
        "title": "어웨이 프롬 허",
        "meta": "세라 폴리 감독 · 2006",
        "awards": "여우주연상(줄리 크리스티)",
        "poster": "posters/away_from_her_2006.jpg"
      },
      {
        "id": "4_months_3_weeks_and_2_days_2007",
        "title": "4개월, 3주... 그리고 2일",
        "meta": "크리스티안 문지우 감독 · 2007",
        "awards": "외국어영화상",
        "poster": "posters/4_months_3_weeks_and_2_days_2007.jpg"
      }
    ]
  },
  {
    "id": "nsfc-08",
    "title": "08 전미 비평가 협회상",
    "subtitle": "제43회 전미 비평가 협회상 · 2009.01",
    "shortTitle": "43회 전미 비평가 협회상",
    "date": "2009.01",
    "year": 2008,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "waltz_with_bashir_2008",
        "title": "바시르와 왈츠를",
        "meta": "아리 폴만 감독 · 2008",
        "awards": "작품상",
        "poster": "posters/waltz_with_bashir_2008.jpg"
      },
      {
        "id": "happy_go_lucky_2008",
        "title": "해피 고 럭키",
        "meta": "마이크 리 감독 · 2008",
        "awards": "감독상 · 여우주연상(샐리 호킨스)",
        "poster": "posters/happy_go_lucky_2008.jpg"
      },
      {
        "id": "milk_2008",
        "title": "밀크",
        "meta": "거스 밴샌트 감독 · 2008",
        "awards": "남우주연상(숀 펜)",
        "poster": "posters/milk_2008.jpg"
      }
    ]
  },
  {
    "id": "nsfc-09",
    "title": "09 전미 비평가 협회상",
    "subtitle": "제44회 전미 비평가 협회상 · 2010.01",
    "shortTitle": "44회 전미 비평가 협회상",
    "date": "2010.01",
    "year": 2009,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "the_hurt_locker_2008",
        "title": "허트 로커",
        "meta": "캐스린 비글로 감독 · 2008",
        "awards": "작품상 · 감독상 · 남우주연상(제러미 레너)",
        "poster": "posters/the_hurt_locker_2008.jpg"
      },
      {
        "id": "seraphine_2008",
        "title": "세라핀",
        "meta": "마르탱 프로보스트 감독 · 2008",
        "awards": "여우주연상(욜랑드 모로)",
        "poster": "posters/seraphine_2008.jpg"
      },
      {
        "id": "summer_hours_2008",
        "title": "여름의 조각들",
        "meta": "올리비에 아사야스 감독 · 2008",
        "awards": "외국어영화상",
        "poster": "posters/summer_hours_2008.jpg"
      }
    ]
  },
  {
    "id": "nsfc-10",
    "title": "10 전미 비평가 협회상",
    "subtitle": "제45회 전미 비평가 협회상 · 2011.01",
    "shortTitle": "45회 전미 비평가 협회상",
    "date": "2011.01",
    "year": 2010,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "the_social_network_2010",
        "title": "소셜 네트워크",
        "meta": "데이비드 핀처 감독 · 2010",
        "awards": "작품상 · 감독상 · 남우주연상(제시 아이젠버그)",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "vincere_2009",
        "title": "Vincere",
        "meta": "마르코 벨로키오 감독 · 2009",
        "awards": "여우주연상(조반나 메초조르노)",
        "poster": "posters/vincere_2009.jpg"
      },
      {
        "id": "carlos_2010",
        "title": "Carlos",
        "meta": "올리비에 아사야스 감독 · 2010",
        "awards": "외국어영화상",
        "poster": "posters/carlos_2010.jpg"
      }
    ]
  },
  {
    "id": "nsfc-11",
    "title": "11 전미 비평가 협회상",
    "subtitle": "제46회 전미 비평가 협회상 · 2012.01",
    "shortTitle": "46회 전미 비평가 협회상",
    "date": "2012.01",
    "year": 2011,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "melancholia_2011",
        "title": "멜랑콜리아",
        "meta": "라르스 폰 트리에르 감독 · 2011",
        "awards": "작품상 · 여우주연상(커스틴 던스트)",
        "poster": "posters/melancholia_2011.jpg"
      },
      {
        "id": "the_tree_of_life_2011",
        "title": "트리 오브 라이프",
        "meta": "테런스 맬릭 감독 · 2011",
        "awards": "감독상 · 남우주연상(브래드 피트)",
        "poster": "posters/the_tree_of_life_2011.jpg"
      },
      {
        "id": "moneyball_2011",
        "title": "머니볼",
        "meta": "베넷 밀러 감독 · 2011",
        "awards": "남우주연상(브래드 피트)",
        "poster": "posters/moneyball_2011.jpg"
      },
      {
        "id": "a_separation_2011",
        "title": "씨민과 나데르의 별거",
        "meta": "아스가르 파르하디 감독 · 2011",
        "awards": "외국어영화상",
        "poster": "posters/a_separation_2011.jpg"
      }
    ]
  },
  {
    "id": "nsfc-12",
    "title": "12 전미 비평가 협회상",
    "subtitle": "제47회 전미 비평가 협회상 · 2013.01",
    "shortTitle": "47회 전미 비평가 협회상",
    "date": "2013.01",
    "year": 2012,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "amour_2012",
        "title": "아무르",
        "meta": "미하엘 하네케 감독 · 2012",
        "awards": "작품상 · 감독상 · 여우주연상(에마뉘엘 리바)",
        "poster": "posters/amour_2012.jpg"
      },
      {
        "id": "lincoln_2012",
        "title": "링컨",
        "meta": "스티븐 스필버그 감독 · 2012",
        "awards": "남우주연상(대니얼 데이루이스)",
        "poster": "posters/lincoln_2012.jpg"
      }
    ]
  },
  {
    "id": "nsfc-13",
    "title": "13 전미 비평가 협회상",
    "subtitle": "제48회 전미 비평가 협회상 · 2014.01",
    "shortTitle": "48회 전미 비평가 협회상",
    "date": "2014.01",
    "year": 2013,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "inside_llewyn_davis_2013",
        "title": "인사이드 르윈",
        "meta": "조엘 코엔, 이선 코엔 감독 · 2013",
        "awards": "작품상 · 감독상 · 남우주연상(오스카 아이작)",
        "poster": "posters/inside_llewyn_davis_2013.jpg"
      },
      {
        "id": "blue_jasmine_2013",
        "title": "블루 재스민",
        "meta": "우디 앨런 감독 · 2013",
        "awards": "여우주연상(케이트 블란쳇)",
        "poster": "posters/blue_jasmine_2013.jpg"
      },
      {
        "id": "blue_is_the_warmest_colour_2013",
        "title": "가장 따뜻한 색, 블루",
        "meta": "압둘라티프 케시시 감독 · 2013",
        "awards": "외국어영화상",
        "poster": "posters/blue_is_the_warmest_colour_2013.jpg"
      }
    ]
  },
  {
    "id": "nsfc-14",
    "title": "14 전미 비평가 협회상",
    "subtitle": "제49회 전미 비평가 협회상 · 2015.01",
    "shortTitle": "49회 전미 비평가 협회상",
    "date": "2015.01",
    "year": 2014,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "goodbye_to_language_2014",
        "title": "언어와의 작별",
        "meta": "장뤼크 고다르 감독 · 2014",
        "awards": "작품상",
        "poster": "posters/goodbye_to_language_2014.jpg"
      },
      {
        "id": "boyhood_2014",
        "title": "보이후드",
        "meta": "리처드 링클레이터 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/boyhood_2014.jpg"
      },
      {
        "id": "mr_turner_2014",
        "title": "미스터 터너",
        "meta": "마이크 리 감독 · 2014",
        "awards": "남우주연상(티머시 스폴)",
        "poster": "posters/mr_turner_2014.jpg"
      },
      {
        "id": "the_immigrant_2013",
        "title": "이민자",
        "meta": "제임스 그레이 감독 · 2013",
        "awards": "여우주연상(마리옹 코티야르)",
        "poster": "posters/the_immigrant_2013.jpg"
      },
      {
        "id": "two_days_one_night_2014",
        "title": "투 데이즈 원 나잇",
        "meta": "장피에르 다르덴, 뤼크 다르덴 감독 · 2014",
        "awards": "여우주연상(마리옹 코티야르)",
        "poster": "posters/two_days_one_night_2014.jpg"
      }
    ]
  },
  {
    "id": "nsfc-15",
    "title": "15 전미 비평가 협회상",
    "subtitle": "제50회 전미 비평가 협회상 · 2016.01",
    "shortTitle": "50회 전미 비평가 협회상",
    "date": "2016.01",
    "year": 2015,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "spotlight_2015",
        "title": "스포트라이트",
        "meta": "토머스 매카시 감독 · 2015",
        "awards": "작품상",
        "poster": "posters/spotlight_2015.jpg"
      },
      {
        "id": "carol_2015",
        "title": "캐롤",
        "meta": "토드 헤인즈 감독 · 2015",
        "awards": "감독상",
        "poster": "posters/carol_2015.jpg"
      },
      {
        "id": "creed_2015",
        "title": "크리드",
        "meta": "라이언 쿠글러 감독 · 2015",
        "awards": "남우주연상(마이클 B. 조던)",
        "poster": "posters/creed_2015.jpg"
      },
      {
        "id": "45_years_2015",
        "title": "45년 후",
        "meta": "앤드루 헤이그 감독 · 2015",
        "awards": "여우주연상(샬럿 램플링)",
        "poster": "posters/45_years_2015.jpg"
      },
      {
        "id": "timbuktu_2014",
        "title": "팀북투",
        "meta": "아브데라만 시사코 감독 · 2014",
        "awards": "외국어영화상",
        "poster": "posters/timbuktu_2014.jpg"
      }
    ]
  },
  {
    "id": "nsfc-16",
    "title": "16 전미 비평가 협회상",
    "subtitle": "제51회 전미 비평가 협회상 · 2017.01",
    "shortTitle": "51회 전미 비평가 협회상",
    "date": "2017.01",
    "year": 2016,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "moonlight_2016",
        "title": "문라이트",
        "meta": "배리 젱킨스 감독 · 2016",
        "awards": "작품상 · 감독상",
        "poster": "posters/moonlight_2016.jpg"
      },
      {
        "id": "manchester_by_the_sea_2016",
        "title": "맨체스터 바이 더 씨",
        "meta": "케네스 로너건 감독 · 2016",
        "awards": "남우주연상(케이시 애플렉)",
        "poster": "posters/manchester_by_the_sea_2016.jpg"
      },
      {
        "id": "elle_2016",
        "title": "엘르",
        "meta": "파울 페르후번 감독 · 2016",
        "awards": "여우주연상(이자벨 위페르)",
        "poster": "posters/elle_2016.jpg"
      },
      {
        "id": "things_to_come_2016",
        "title": "다가오는 것들",
        "meta": "미아 한센뢰베 감독 · 2016",
        "awards": "여우주연상(이자벨 위페르)",
        "poster": "posters/things_to_come_2016.jpg"
      },
      {
        "id": "toni_erdmann_2016",
        "title": "토니 에르트만",
        "meta": "마렌 아데 감독 · 2016",
        "awards": "외국어영화상",
        "poster": "posters/toni_erdmann_2016.jpg"
      }
    ]
  },
  {
    "id": "nsfc-17",
    "title": "17 전미 비평가 협회상",
    "subtitle": "제52회 전미 비평가 협회상 · 2018.01",
    "shortTitle": "52회 전미 비평가 협회상",
    "date": "2018.01",
    "year": 2017,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "lady_bird_2017",
        "title": "레이디 버드",
        "meta": "그레타 거윅 감독 · 2017",
        "awards": "작품상 · 감독상",
        "poster": "posters/lady_bird_2017.jpg"
      },
      {
        "id": "get_out_2017",
        "title": "겟 아웃",
        "meta": "조던 필 감독 · 2017",
        "awards": "남우주연상(대니얼 칼루야)",
        "poster": "posters/get_out_2017.jpg"
      },
      {
        "id": "the_shape_of_water_2017",
        "title": "셰이프 오브 워터: 사랑의 모양",
        "meta": "기예르모 델 토로 감독 · 2017",
        "awards": "여우주연상(샐리 호킨스)",
        "poster": "posters/the_shape_of_water_2017.jpg"
      },
      {
        "id": "maudie_2016",
        "title": "내 사랑",
        "meta": "Aisling Walsh 감독 · 2016",
        "awards": "여우주연상(샐리 호킨스)",
        "poster": "posters/maudie_2016.jpg"
      },
      {
        "id": "graduation_2016",
        "title": "바칼로레아",
        "meta": "크리스티안 문지우 감독 · 2016",
        "awards": "외국어영화상",
        "poster": "posters/graduation_2016.jpg"
      }
    ]
  },
  {
    "id": "nsfc-18",
    "title": "18 전미 비평가 협회상",
    "subtitle": "제53회 전미 비평가 협회상 · 2019.01",
    "shortTitle": "53회 전미 비평가 협회상",
    "date": "2019.01",
    "year": 2018,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "the_rider_2018",
        "title": "로데오 카우보이",
        "meta": "클로이 자오 감독 · 2018",
        "awards": "작품상",
        "poster": "posters/the_rider_2018.jpg"
      },
      {
        "id": "roma_2018",
        "title": "로마",
        "meta": "알폰소 쿠아론 감독 · 2018",
        "awards": "감독상 · 외국어영화상",
        "poster": "posters/roma_2018.jpg"
      },
      {
        "id": "first_reformed_2017",
        "title": "퍼스트 리폼드",
        "meta": "폴 슈레이더 감독 · 2017",
        "awards": "남우주연상(이선 호크)",
        "poster": "posters/first_reformed_2017.jpg"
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
    "id": "nsfc-19",
    "title": "19 전미 비평가 협회상",
    "subtitle": "제54회 전미 비평가 협회상 · 2020.01",
    "shortTitle": "54회 전미 비평가 협회상",
    "date": "2020.01",
    "year": 2019,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "작품상",
        "poster": "posters/parasite_2019.jpg"
      },
      {
        "id": "little_women_2019",
        "title": "작은 아씨들",
        "meta": "그레타 거윅 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/little_women_2019.jpg"
      },
      {
        "id": "pain_and_glory_2019",
        "title": "페인 앤 글로리",
        "meta": "페드로 알모도바르 감독 · 2019",
        "awards": "남우주연상(안토니오 반데라스)",
        "poster": "posters/pain_and_glory_2019.jpg"
      },
      {
        "id": "diane_2018",
        "title": "Diane",
        "meta": "Kent Jones 감독 · 2018",
        "awards": "여우주연상(메리 케이 플레이스)",
        "poster": "posters/diane_2018.jpg"
      }
    ]
  },
  {
    "id": "nsfc-20",
    "title": "20 전미 비평가 협회상",
    "subtitle": "제55회 전미 비평가 협회상 · 2021.01",
    "shortTitle": "55회 전미 비평가 협회상",
    "date": "2021.01",
    "year": 2020,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "nomadland_2020",
        "title": "노마드랜드",
        "meta": "클로이 자오 감독 · 2020",
        "awards": "작품상 · 감독상 · 여우주연상(프랜시스 맥도먼드)",
        "poster": "posters/nomadland_2020.jpg"
      },
      {
        "id": "da_5_bloods_2020",
        "title": "다 5 블러즈",
        "meta": "스파이크 리 감독 · 2020",
        "awards": "남우주연상(델로이 린도)",
        "poster": "posters/da_5_bloods_2020.jpg"
      },
      {
        "id": "collective_2019",
        "title": "콜렉티브",
        "meta": "알레그잔데르 나나우 감독 · 2019",
        "awards": "외국어영화상",
        "poster": "posters/collective_2019.jpg"
      }
    ]
  },
  {
    "id": "nsfc-21",
    "title": "21 전미 비평가 협회상",
    "subtitle": "제56회 전미 비평가 협회상 · 2022.01",
    "shortTitle": "56회 전미 비평가 협회상",
    "date": "2022.01",
    "year": 2021,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "drive_my_car_2021",
        "title": "내 차를 운전",
        "meta": "하마구치 류스케 감독 · 2021",
        "awards": "작품상 · 감독상 · 남우주연상(니시지마 히데토시)",
        "poster": "posters/drive_my_car_2021.jpg"
      },
      {
        "id": "wheel_of_fortune_and_fantasy_2021",
        "title": "우연과 상상",
        "meta": "하마구치 류스케 감독 · 2021",
        "awards": "감독상",
        "poster": "posters/wheel_of_fortune_and_fantasy_2021.jpg"
      },
      {
        "id": "parallel_mothers_2021",
        "title": "마드레스 파랄렐라스",
        "meta": "페드로 알모도바르 감독 · 2021",
        "awards": "여우주연상(페넬로페 크루스)",
        "poster": "posters/parallel_mothers_2021.jpg"
      }
    ]
  },
  {
    "id": "nsfc-22",
    "title": "22 전미 비평가 협회상",
    "subtitle": "제57회 전미 비평가 협회상 · 2023.01",
    "shortTitle": "57회 전미 비평가 협회상",
    "date": "2023.01",
    "year": 2022,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "tar_2022",
        "title": "타르",
        "meta": "토드 필드 감독 · 2022",
        "awards": "작품상 · 여우주연상(케이트 블란쳇)",
        "poster": "posters/tar_2022.jpg"
      },
      {
        "id": "aftersun_2022",
        "title": "에프터선",
        "meta": "샬럿 웰스 감독 · 2022",
        "awards": "감독상",
        "poster": "posters/aftersun_2022.jpg"
      },
      {
        "id": "after_yang_2021",
        "title": "애프터 양",
        "meta": "코고나다 감독 · 2021",
        "awards": "남우주연상(콜린 패럴)",
        "poster": "posters/after_yang_2021.jpg"
      },
      {
        "id": "the_banshees_of_inisherin_2022",
        "title": "더 밴쉬즈 오브 이니셔린",
        "meta": "마틴 맥도나 감독 · 2022",
        "awards": "남우주연상(콜린 패럴)",
        "poster": "posters/the_banshees_of_inisherin_2022.jpg"
      },
      {
        "id": "eo_2022",
        "title": "EO",
        "meta": "예지 스콜리모프스키 감독 · 2022",
        "awards": "외국어영화상",
        "poster": "posters/eo_2022.jpg"
      }
    ]
  },
  {
    "id": "nsfc-23",
    "title": "23 전미 비평가 협회상",
    "subtitle": "제58회 전미 비평가 협회상 · 2024.01",
    "shortTitle": "58회 전미 비평가 협회상",
    "date": "2024.01",
    "year": 2023,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "past_lives_2023",
        "title": "전생",
        "meta": "셀린 송 감독 · 2023",
        "awards": "작품상",
        "poster": "posters/past_lives_2023.jpg"
      },
      {
        "id": "the_zone_of_interest_2023",
        "title": "더 존 오브 인터레스트",
        "meta": "조너선 글레이저 감독 · 2023",
        "awards": "감독상 · 여우주연상(잔드라 휠러)",
        "poster": "posters/the_zone_of_interest_2023.jpg"
      },
      {
        "id": "all_of_us_strangers_2023",
        "title": "올 오브 어스 스트레인저스",
        "meta": "앤드루 헤이그 감독 · 2023",
        "awards": "남우주연상(앤드루 스콧)",
        "poster": "posters/all_of_us_strangers_2023.jpg"
      },
      {
        "id": "anatomy_of_a_fall_2023",
        "title": "추락의 해부",
        "meta": "쥐스틴 트리에 감독 · 2023",
        "awards": "여우주연상(잔드라 휠러)",
        "poster": "posters/anatomy_of_a_fall_2023.jpg"
      },
      {
        "id": "fallen_leaves_2023",
        "title": "사랑은 낙엽을 타고",
        "meta": "아키 카우리스매키 감독 · 2023",
        "awards": "외국어영화상",
        "poster": "posters/fallen_leaves_2023.jpg"
      }
    ]
  },
  {
    "id": "nsfc-24",
    "title": "24 전미 비평가 협회상",
    "subtitle": "제59회 전미 비평가 협회상 · 2025.01",
    "shortTitle": "59회 전미 비평가 협회상",
    "date": "2025.01",
    "year": 2024,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "nickel_boys_2024",
        "title": "니클의 소년들",
        "meta": "RaMell Ross 감독 · 2024",
        "awards": "작품상",
        "poster": "posters/nickel_boys_2024.jpg"
      },
      {
        "id": "all_we_imagine_as_light_2024",
        "title": "빛으로 상상하는 모든 것",
        "meta": "파얄 카파디아 감독 · 2024",
        "awards": "감독상 · 외국어영화상",
        "poster": "posters/all_we_imagine_as_light_2024.jpg"
      },
      {
        "id": "sing_sing_2023",
        "title": "싱싱",
        "meta": "그레그 퀘다르 감독 · 2023",
        "awards": "남우주연상(콜먼 도밍고)",
        "poster": "posters/sing_sing_2023.jpg"
      },
      {
        "id": "hard_truths_2024",
        "title": "하드 트루스",
        "meta": "마이크 리 감독 · 2024",
        "awards": "여우주연상(마리애나 장 밥티스트)",
        "poster": "posters/hard_truths_2024.jpg"
      }
    ]
  },
  {
    "id": "nsfc-25",
    "title": "25 전미 비평가 협회상",
    "subtitle": "제60회 전미 비평가 협회상 · 2026.01",
    "shortTitle": "60회 전미 비평가 협회상",
    "date": "2026.01",
    "year": 2025,
    "trophy": "nsfc",
    "movies": [
      {
        "id": "one_battle",
        "title": "원 배틀 애프터 어나더",
        "meta": "폴 토마스 앤더슨 감독 · 2025",
        "awards": "작품상 · 감독상",
        "poster": "posters/one_battle.jpg"
      },
      {
        "id": "blue_moon_2025",
        "title": "Blue Moon",
        "meta": "리처드 링클레이터 감독 · 2025",
        "awards": "남우주연상(이선 호크)",
        "poster": "posters/blue_moon_2025.jpg"
      },
      {
        "id": "familiar_touch_2024",
        "title": "Familiar Touch",
        "meta": "Sarah Friedland 감독 · 2024",
        "awards": "여우주연상(캐슬린 챌펀트)",
        "poster": "posters/familiar_touch_2024.jpg"
      },
      {
        "id": "the_secret_agent_2025",
        "title": "The Secret Agent",
        "meta": "클레베르 멘돈사 필류 감독 · 2025",
        "awards": "외국어영화상",
        "poster": "posters/the_secret_agent_2025.jpg"
      }
    ]
  },
  {
    "id": "nbr-90",
    "title": "90 전미 비평가 위원회상",
    "subtitle": "제62회 전미 비평가 위원회상 · 1990.12",
    "shortTitle": "62회 전미 비평가 위원회상",
    "date": "1990.12",
    "year": 1990,
    "trophy": "nbr",
    "movies": [
      {
        "id": "dances_with_wolves_1990",
        "title": "늑대와 춤을",
        "meta": "케빈 코스트너 감독 · 1990",
        "awards": "작품상 · 감독상",
        "poster": "posters/dances_with_wolves_1990.jpg"
      },
      {
        "id": "awakenings_1990",
        "title": "사랑의 기적",
        "meta": "페니 마셜 감독 · 1990",
        "awards": "남우주연상(로버트 드니로 · 로빈 윌리엄스)",
        "poster": "posters/awakenings_1990.jpg"
      },
      {
        "id": "alice_1990",
        "title": "중년의 위기",
        "meta": "우디 앨런 감독 · 1990",
        "awards": "여우주연상(미아 패로)",
        "poster": "posters/alice_1990.jpg"
      },
      {
        "id": "cyrano_de_bergerac_1990",
        "title": "시라노",
        "meta": "장폴 라프노 감독 · 1990",
        "awards": "외국어영화상",
        "poster": "posters/cyrano_de_bergerac_1990.jpg"
      }
    ]
  },
  {
    "id": "nbr-91",
    "title": "91 전미 비평가 위원회상",
    "subtitle": "제63회 전미 비평가 위원회상 · 1991.12",
    "shortTitle": "63회 전미 비평가 위원회상",
    "date": "1991.12",
    "year": 1991,
    "trophy": "nbr",
    "movies": [
      {
        "id": "the_silence_of_the_lambs_1991",
        "title": "양들의 침묵",
        "meta": "조너선 데미 감독 · 1991",
        "awards": "작품상 · 감독상",
        "poster": "posters/the_silence_of_the_lambs_1991.jpg"
      },
      {
        "id": "bugsy_1991",
        "title": "벅시",
        "meta": "배리 레빈슨 감독 · 1991",
        "awards": "남우주연상(워런 비티)",
        "poster": "posters/bugsy_1991.jpg"
      },
      {
        "id": "thelma_louise_1991",
        "title": "델마와 루이스",
        "meta": "리들리 스콧 감독 · 1991",
        "awards": "여우주연상(지나 데이비스 · 수전 서랜던)",
        "poster": "posters/thelma_louise_1991.jpg"
      },
      {
        "id": "europa_europa_1990",
        "title": "유로파 유로파",
        "meta": "아그니에슈카 홀란트 감독 · 1990",
        "awards": "외국어영화상",
        "poster": "posters/europa_europa_1990.jpg"
      }
    ]
  },
  {
    "id": "nbr-92",
    "title": "92 전미 비평가 위원회상",
    "subtitle": "제64회 전미 비평가 위원회상 · 1992.12",
    "shortTitle": "64회 전미 비평가 위원회상",
    "date": "1992.12",
    "year": 1992,
    "trophy": "nbr",
    "movies": [
      {
        "id": "howards_end_1992",
        "title": "하워즈 엔드",
        "meta": "제임스 아이보리 감독 · 1992",
        "awards": "작품상 · 감독상 · 여우주연상(에마 톰프슨)",
        "poster": "posters/howards_end_1992.jpg"
      },
      {
        "id": "glengarry_glen_ross_1992",
        "title": "글렌게리 글렌 로스",
        "meta": "제임스 폴리 감독 · 1992",
        "awards": "남우주연상(잭 레먼)",
        "poster": "posters/glengarry_glen_ross_1992.jpg"
      },
      {
        "id": "indochine_1992",
        "title": "인도차이나",
        "meta": "레지스 바르니에 감독 · 1992",
        "awards": "외국어영화상",
        "poster": "posters/indochine_1992.jpg"
      }
    ]
  },
  {
    "id": "nbr-93",
    "title": "93 전미 비평가 위원회상",
    "subtitle": "제65회 전미 비평가 위원회상 · 1993.12",
    "shortTitle": "65회 전미 비평가 위원회상",
    "date": "1993.12",
    "year": 1993,
    "trophy": "nbr",
    "movies": [
      {
        "id": "schindler_s_list_1993",
        "title": "쉰들러 리스트",
        "meta": "스티븐 스필버그 감독 · 1993",
        "awards": "작품상",
        "poster": "posters/schindler_s_list_1993.jpg"
      },
      {
        "id": "the_age_of_innocence_1993",
        "title": "순수의 시대",
        "meta": "마틴 스코세이지 감독 · 1993",
        "awards": "감독상",
        "poster": "posters/the_age_of_innocence_1993.jpg"
      },
      {
        "id": "the_remains_of_the_day_1993",
        "title": "남아있는 나날",
        "meta": "제임스 아이보리 감독 · 1993",
        "awards": "남우주연상(앤서니 홉킨스)",
        "poster": "posters/the_remains_of_the_day_1993.jpg"
      },
      {
        "id": "shadowlands_1993",
        "title": "샤도우랜드",
        "meta": "리처드 애튼버러 감독 · 1993",
        "awards": "남우주연상(앤서니 홉킨스)",
        "poster": "posters/shadowlands_1993.jpg"
      },
      {
        "id": "the_piano_1993",
        "title": "피아노",
        "meta": "제인 캠피언 감독 · 1993",
        "awards": "여우주연상(홀리 헌터)",
        "poster": "posters/the_piano_1993.jpg"
      },
      {
        "id": "farewell_my_concubine_1993",
        "title": "패왕별희",
        "meta": "천카이거 감독 · 1993",
        "awards": "외국어영화상",
        "poster": "posters/farewell_my_concubine_1993.jpg"
      }
    ]
  },
  {
    "id": "nbr-94",
    "title": "94 전미 비평가 위원회상",
    "subtitle": "제66회 전미 비평가 위원회상 · 1994.12",
    "shortTitle": "66회 전미 비평가 위원회상",
    "date": "1994.12",
    "year": 1994,
    "trophy": "nbr",
    "movies": [
      {
        "id": "forrest_gump_1994",
        "title": "포레스트 검프",
        "meta": "로버트 저메키스 감독 · 1994",
        "awards": "작품상 · 남우주연상(톰 행크스)",
        "poster": "posters/forrest_gump_1994.jpg"
      },
      {
        "id": "pulp_fiction_1994",
        "title": "펄프 픽션",
        "meta": "쿠엔틴 타란티노 감독 · 1994",
        "awards": "작품상 · 감독상",
        "poster": "posters/pulp_fiction_1994.jpg"
      },
      {
        "id": "tom_and_viv_1994",
        "title": "Tom & Viv",
        "meta": "브라이언 길버트 감독 · 1994",
        "awards": "여우주연상(미란다 리처드슨)",
        "poster": "posters/tom_and_viv_1994.jpg"
      },
      {
        "id": "eat_drink_man_woman_1994",
        "title": "음식남녀",
        "meta": "리안 감독 · 1994",
        "awards": "외국어영화상",
        "poster": "posters/eat_drink_man_woman_1994.jpg"
      }
    ]
  },
  {
    "id": "nbr-95",
    "title": "95 전미 비평가 위원회상",
    "subtitle": "제67회 전미 비평가 위원회상 · 1995.12",
    "shortTitle": "67회 전미 비평가 위원회상",
    "date": "1995.12",
    "year": 1995,
    "trophy": "nbr",
    "movies": [
      {
        "id": "sense_and_sensibility_1995",
        "title": "센스 앤 센서빌리티",
        "meta": "리안 감독 · 1995",
        "awards": "작품상 · 감독상 · 여우주연상(에마 톰프슨)",
        "poster": "posters/sense_and_sensibility_1995.jpg"
      },
      {
        "id": "leaving_las_vegas_1995",
        "title": "라스베가스를 떠나며",
        "meta": "마이크 피기스 감독 · 1995",
        "awards": "남우주연상(니콜라스 케이지)",
        "poster": "posters/leaving_las_vegas_1995.jpg"
      },
      {
        "id": "shanghai_triad_1995",
        "title": "트라이어드",
        "meta": "장이머우 감독 · 1995",
        "awards": "외국어영화상",
        "poster": "posters/shanghai_triad_1995.jpg"
      }
    ]
  },
  {
    "id": "nbr-96",
    "title": "96 전미 비평가 위원회상",
    "subtitle": "제68회 전미 비평가 위원회상 · 1996.12",
    "shortTitle": "68회 전미 비평가 위원회상",
    "date": "1996.12",
    "year": 1996,
    "trophy": "nbr",
    "movies": [
      {
        "id": "shine_1996",
        "title": "샤인",
        "meta": "스콧 힉스 감독 · 1996",
        "awards": "작품상",
        "poster": "posters/shine_1996.jpg"
      },
      {
        "id": "fargo_1996",
        "title": "파고",
        "meta": "조엘 코엔 · 이선 코엔 감독 · 1996",
        "awards": "감독상 · 여우주연상(프랜시스 맥도먼드)",
        "poster": "posters/fargo_1996.jpg"
      },
      {
        "id": "jerry_maguire_1996",
        "title": "제리 맥과이어",
        "meta": "캐머런 크로 감독 · 1996",
        "awards": "남우주연상(톰 크루즈)",
        "poster": "posters/jerry_maguire_1996.jpg"
      },
      {
        "id": "ridicule_1996",
        "title": "리디큘",
        "meta": "파트리스 르콩트 감독 · 1996",
        "awards": "외국어영화상",
        "poster": "posters/ridicule_1996.jpg"
      }
    ]
  },
  {
    "id": "nbr-97",
    "title": "97 전미 비평가 위원회상",
    "subtitle": "제69회 전미 비평가 위원회상 · 1997.12",
    "shortTitle": "69회 전미 비평가 위원회상",
    "date": "1997.12",
    "year": 1997,
    "trophy": "nbr",
    "movies": [
      {
        "id": "l_a_confidential_1997",
        "title": "LA 컨피덴셜",
        "meta": "커티스 핸슨 감독 · 1997",
        "awards": "작품상 · 감독상",
        "poster": "posters/l_a_confidential_1997.jpg"
      },
      {
        "id": "as_good_as_it_gets_1997",
        "title": "이보다 더 좋을 순 없다",
        "meta": "제임스 L. 브룩스 감독 · 1997",
        "awards": "남우주연상(잭 니콜슨)",
        "poster": "posters/as_good_as_it_gets_1997.jpg"
      },
      {
        "id": "the_wings_of_the_dove_1997",
        "title": "도브",
        "meta": "이언 소프틀리 감독 · 1997",
        "awards": "여우주연상(헬레나 보넘 카터)",
        "poster": "posters/the_wings_of_the_dove_1997.jpg"
      },
      {
        "id": "shall_we_dance_1996",
        "title": "쉘 위 댄스",
        "meta": "스오 마사유키 감독 · 1996",
        "awards": "외국어영화상",
        "poster": "posters/shall_we_dance_1996.jpg"
      }
    ]
  },
  {
    "id": "nbr-98",
    "title": "98 전미 비평가 위원회상",
    "subtitle": "제70회 전미 비평가 위원회상 · 1998.12",
    "shortTitle": "70회 전미 비평가 위원회상",
    "date": "1998.12",
    "year": 1998,
    "trophy": "nbr",
    "movies": [
      {
        "id": "gods_and_monsters_1998",
        "title": "갓 앤 몬스터",
        "meta": "빌 콘던 감독 · 1998",
        "awards": "작품상 · 남우주연상(이언 매켈런)",
        "poster": "posters/gods_and_monsters_1998.jpg"
      },
      {
        "id": "elizabeth_1998",
        "title": "엘리자베스",
        "meta": "세자르 카푸르 감독 · 1998",
        "awards": "감독상",
        "poster": "posters/elizabeth_1998.jpg"
      },
      {
        "id": "central_station_1998",
        "title": "중앙역",
        "meta": "바우테르 살리스 감독 · 1998",
        "awards": "여우주연상(페르난다 몬테네그루) · 외국어영화상",
        "poster": "posters/central_station_1998.jpg"
      }
    ]
  },
  {
    "id": "nbr-99",
    "title": "99 전미 비평가 위원회상",
    "subtitle": "제71회 전미 비평가 위원회상 · 1999.12",
    "shortTitle": "71회 전미 비평가 위원회상",
    "date": "1999.12",
    "year": 1999,
    "trophy": "nbr",
    "movies": [
      {
        "id": "american_beauty_1999",
        "title": "아메리칸 뷰티",
        "meta": "샘 멘디스 감독 · 1999",
        "awards": "작품상",
        "poster": "posters/american_beauty_1999.jpg"
      },
      {
        "id": "the_talented_mr_ripley_1999",
        "title": "리플리",
        "meta": "앤서니 밍겔라 감독 · 1999",
        "awards": "감독상",
        "poster": "posters/the_talented_mr_ripley_1999.jpg"
      },
      {
        "id": "the_insider_1999",
        "title": "인사이더",
        "meta": "마이클 맨 감독 · 1999",
        "awards": "남우주연상(러셀 크로)",
        "poster": "posters/the_insider_1999.jpg"
      },
      {
        "id": "tumbleweeds_1999",
        "title": "Tumbleweeds",
        "meta": "개빈 오코너 감독 · 1999",
        "awards": "여우주연상(재닛 맥티어)",
        "poster": "posters/tumbleweeds_1999.jpg"
      },
      {
        "id": "all_about_my_mother_1999",
        "title": "내 어머니의 모든 것",
        "meta": "페드로 알모도바르 감독 · 1999",
        "awards": "외국어영화상",
        "poster": "posters/all_about_my_mother_1999.jpg"
      }
    ]
  },
  {
    "id": "nbr-00",
    "title": "00 전미 비평가 위원회상",
    "subtitle": "제72회 전미 비평가 위원회상 · 2000.12",
    "shortTitle": "72회 전미 비평가 위원회상",
    "date": "2000.12",
    "year": 2000,
    "trophy": "nbr",
    "movies": [
      {
        "id": "quills_2000",
        "title": "퀼스",
        "meta": "필립 코프먼 감독 · 2000",
        "awards": "작품상",
        "poster": "posters/quills_2000.jpg"
      },
      {
        "id": "erin_brockovich_2000",
        "title": "에린 브로코비치",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "감독상 · 여우주연상(줄리아 로버츠)",
        "poster": "posters/erin_brockovich_2000.jpg"
      },
      {
        "id": "traffic_2000",
        "title": "트래픽",
        "meta": "스티븐 소더버그 감독 · 2000",
        "awards": "감독상",
        "poster": "posters/traffic_2000.jpg"
      },
      {
        "id": "before_night_falls_2000",
        "title": "비포 나잇 폴스",
        "meta": "줄리언 슈나벨 감독 · 2000",
        "awards": "남우주연상(하비에르 바르뎀)",
        "poster": "posters/before_night_falls_2000.jpg"
      },
      {
        "id": "crouching_tiger_hidden_dragon_2000",
        "title": "와호장룡",
        "meta": "리안 감독 · 2000",
        "awards": "외국어영화상",
        "poster": "posters/crouching_tiger_hidden_dragon_2000.jpg"
      }
    ]
  },
  {
    "id": "nbr-01",
    "title": "01 전미 비평가 위원회상",
    "subtitle": "제73회 전미 비평가 위원회상 · 2001.12",
    "shortTitle": "73회 전미 비평가 위원회상",
    "date": "2001.12",
    "year": 2001,
    "trophy": "nbr",
    "movies": [
      {
        "id": "moulin_rouge_2001",
        "title": "물랑 루즈",
        "meta": "배즈 루어먼 감독 · 2001",
        "awards": "작품상",
        "poster": "posters/moulin_rouge_2001.jpg"
      },
      {
        "id": "in_the_bedroom_2001",
        "title": "침실에서",
        "meta": "토드 필드 감독 · 2001",
        "awards": "감독상",
        "poster": "posters/in_the_bedroom_2001.jpg"
      },
      {
        "id": "bandits_2001",
        "title": "밴디츠",
        "meta": "배리 레빈슨 감독 · 2001",
        "awards": "남우주연상(빌리 밥 손턴)",
        "poster": "posters/bandits_2001.jpg"
      },
      {
        "id": "the_man_who_wasn_t_there_2001",
        "title": "그 남자는 거기 없었다",
        "meta": "조엘 코엔 감독 · 2001",
        "awards": "남우주연상(빌리 밥 손턴)",
        "poster": "posters/the_man_who_wasn_t_there_2001.jpg"
      },
      {
        "id": "monster_s_ball_2001",
        "title": "몬스터 볼",
        "meta": "마르크 포르스터 감독 · 2001",
        "awards": "남우주연상(빌리 밥 손턴) · 여우주연상(핼리 베리)",
        "poster": "posters/monster_s_ball_2001.jpg"
      },
      {
        "id": "amores_perros_2000",
        "title": "아모레스 페로스",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2000",
        "awards": "외국어영화상",
        "poster": "posters/amores_perros_2000.jpg"
      }
    ]
  },
  {
    "id": "nbr-02",
    "title": "02 전미 비평가 위원회상",
    "subtitle": "제74회 전미 비평가 위원회상 · 2002.12",
    "shortTitle": "74회 전미 비평가 위원회상",
    "date": "2002.12",
    "year": 2002,
    "trophy": "nbr",
    "movies": [
      {
        "id": "the_hours_2002",
        "title": "디 아워스",
        "meta": "스티븐 돌드리 감독 · 2002",
        "awards": "작품상",
        "poster": "posters/the_hours_2002.jpg"
      },
      {
        "id": "the_quiet_american_2002",
        "title": "콰이어트 아메리칸",
        "meta": "필립 노이스 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/the_quiet_american_2002.jpg"
      },
      {
        "id": "rabbit_proof_fence_2002",
        "title": "토끼 울타리",
        "meta": "필립 노이스 감독 · 2002",
        "awards": "감독상",
        "poster": "posters/rabbit_proof_fence_2002.jpg"
      },
      {
        "id": "roger_dodger_2002",
        "title": "Roger Dodger",
        "meta": "딜런 키드 감독 · 2002",
        "awards": "남우주연상(캠벨 스콧)",
        "poster": "posters/roger_dodger_2002.jpg"
      },
      {
        "id": "far_from_heaven_2002",
        "title": "파 프롬 헤븐",
        "meta": "토드 헤인즈 감독 · 2002",
        "awards": "여우주연상(줄리앤 무어)",
        "poster": "posters/far_from_heaven_2002.jpg"
      },
      {
        "id": "talk_to_her_2002",
        "title": "그녀에게",
        "meta": "페드로 알모도바르 감독 · 2002",
        "awards": "외국어영화상",
        "poster": "posters/talk_to_her_2002.jpg"
      }
    ]
  },
  {
    "id": "nbr-03",
    "title": "03 전미 비평가 위원회상",
    "subtitle": "제75회 전미 비평가 위원회상 · 2003.12",
    "shortTitle": "75회 전미 비평가 위원회상",
    "date": "2003.12",
    "year": 2003,
    "trophy": "nbr",
    "movies": [
      {
        "id": "mystic_river_2003",
        "title": "미스틱 리버",
        "meta": "클린트 이스트우드 감독 · 2003",
        "awards": "작품상 · 남우주연상(숀 펜)",
        "poster": "posters/mystic_river_2003.jpg"
      },
      {
        "id": "the_last_samurai_2003",
        "title": "라스트 사무라이",
        "meta": "에드워드 즈윅 감독 · 2003",
        "awards": "감독상",
        "poster": "posters/the_last_samurai_2003.jpg"
      },
      {
        "id": "something_s_gotta_give_2003",
        "title": "사랑할 때 버려야 할 아까운 것들",
        "meta": "낸시 마이어스 감독 · 2003",
        "awards": "여우주연상(다이앤 키튼)",
        "poster": "posters/something_s_gotta_give_2003.jpg"
      },
      {
        "id": "the_barbarian_invasions_2003",
        "title": "야만적 침략",
        "meta": "드니 아르캉 감독 · 2003",
        "awards": "외국어영화상",
        "poster": "posters/the_barbarian_invasions_2003.jpg"
      }
    ]
  },
  {
    "id": "nbr-04",
    "title": "04 전미 비평가 위원회상",
    "subtitle": "제76회 전미 비평가 위원회상 · 2004.12",
    "shortTitle": "76회 전미 비평가 위원회상",
    "date": "2004.12",
    "year": 2004,
    "trophy": "nbr",
    "movies": [
      {
        "id": "finding_neverland_2004",
        "title": "네버랜드를 찾아서",
        "meta": "마르크 포르스터 감독 · 2004",
        "awards": "작품상",
        "poster": "posters/finding_neverland_2004.jpg"
      },
      {
        "id": "collateral_2004",
        "title": "콜래트럴",
        "meta": "마이클 맨 감독 · 2004",
        "awards": "감독상",
        "poster": "posters/collateral_2004.jpg"
      },
      {
        "id": "ray_2004",
        "title": "레이",
        "meta": "테일러 핵퍼드 감독 · 2004",
        "awards": "남우주연상(제이미 폭스)",
        "poster": "posters/ray_2004.jpg"
      },
      {
        "id": "being_julia_2004",
        "title": "빙 줄리아",
        "meta": "이스트반 자보 감독 · 2004",
        "awards": "여우주연상(아네트 베닝)",
        "poster": "posters/being_julia_2004.jpg"
      },
      {
        "id": "the_sea_inside_2004",
        "title": "씨 인사이드",
        "meta": "알레한드로 아메나바르 감독 · 2004",
        "awards": "외국어영화상",
        "poster": "posters/the_sea_inside_2004.jpg"
      }
    ]
  },
  {
    "id": "nbr-05",
    "title": "05 전미 비평가 위원회상",
    "subtitle": "제77회 전미 비평가 위원회상 · 2005.12",
    "shortTitle": "77회 전미 비평가 위원회상",
    "date": "2005.12",
    "year": 2005,
    "trophy": "nbr",
    "movies": [
      {
        "id": "good_night_and_good_luck_2005",
        "title": "굿 나잇 앤 굿 럭",
        "meta": "조지 클루니 감독 · 2005",
        "awards": "작품상",
        "poster": "posters/good_night_and_good_luck_2005.jpg"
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
        "id": "transamerica_2005",
        "title": "트랜스아메리카",
        "meta": "던컨 터커 감독 · 2005",
        "awards": "여우주연상(펠리시티 허프만)",
        "poster": "posters/transamerica_2005.jpg"
      },
      {
        "id": "paradise_now_2005",
        "title": "천국을 향하여",
        "meta": "하니 아부아사드 감독 · 2005",
        "awards": "외국어영화상",
        "poster": "posters/paradise_now_2005.jpg"
      }
    ]
  },
  {
    "id": "nbr-06",
    "title": "06 전미 비평가 위원회상",
    "subtitle": "제78회 전미 비평가 위원회상 · 2006.12",
    "shortTitle": "78회 전미 비평가 위원회상",
    "date": "2006.12",
    "year": 2006,
    "trophy": "nbr",
    "movies": [
      {
        "id": "letters_from_iwo_jima_2006",
        "title": "이오지마에서 온 편지",
        "meta": "클린트 이스트우드 감독 · 2006",
        "awards": "작품상",
        "poster": "posters/letters_from_iwo_jima_2006.jpg"
      },
      {
        "id": "the_departed_2006",
        "title": "디파티드",
        "meta": "마틴 스코세이지 감독 · 2006",
        "awards": "감독상",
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
      },
      {
        "id": "volver_2006",
        "title": "귀향",
        "meta": "페드로 알모도바르 감독 · 2006",
        "awards": "외국어영화상",
        "poster": "posters/volver_2006.jpg"
      }
    ]
  },
  {
    "id": "nbr-07",
    "title": "07 전미 비평가 위원회상",
    "subtitle": "제79회 전미 비평가 위원회상 · 2007.12",
    "shortTitle": "79회 전미 비평가 위원회상",
    "date": "2007.12",
    "year": 2007,
    "trophy": "nbr",
    "movies": [
      {
        "id": "no_country_for_old_men_2007",
        "title": "노인을 위한 나라는 없다",
        "meta": "조엘 코엔, 이선 코엔 감독 · 2007",
        "awards": "작품상",
        "poster": "posters/no_country_for_old_men_2007.jpg"
      },
      {
        "id": "sweeney_todd_the_demon_barber_of_fleet_street_2007",
        "title": "스위니 토드: 어느 잔혹한 이발사 이야기",
        "meta": "팀 버턴 감독 · 2007",
        "awards": "감독상",
        "poster": "posters/sweeney_todd_the_demon_barber_of_fleet_street_2007.jpg"
      },
      {
        "id": "michael_clayton_2007",
        "title": "마이클 클레이튼",
        "meta": "토니 길로이 감독 · 2007",
        "awards": "남우주연상(조지 클루니)",
        "poster": "posters/michael_clayton_2007.jpg"
      },
      {
        "id": "away_from_her_2006",
        "title": "어웨이 프롬 허",
        "meta": "세라 폴리 감독 · 2006",
        "awards": "여우주연상(줄리 크리스티)",
        "poster": "posters/away_from_her_2006.jpg"
      },
      {
        "id": "the_diving_bell_and_the_butterfly_2007",
        "title": "잠수종과 나비",
        "meta": "줄리언 슈나벨 감독 · 2007",
        "awards": "외국어영화상",
        "poster": "posters/the_diving_bell_and_the_butterfly_2007.jpg"
      }
    ]
  },
  {
    "id": "nbr-08",
    "title": "08 전미 비평가 위원회상",
    "subtitle": "제80회 전미 비평가 위원회상 · 2008.12",
    "shortTitle": "80회 전미 비평가 위원회상",
    "date": "2008.12",
    "year": 2008,
    "trophy": "nbr",
    "movies": [
      {
        "id": "slumdog_millionaire_2008",
        "title": "슬럼독 밀리어네어",
        "meta": "대니 보일, Loveleen Tandan 감독 · 2008",
        "awards": "작품상",
        "poster": "posters/slumdog_millionaire_2008.jpg"
      },
      {
        "id": "the_curious_case_of_benjamin_button_2008",
        "title": "벤자민 버튼의 시간은 거꾸로 간다",
        "meta": "데이비드 핀처 감독 · 2008",
        "awards": "감독상",
        "poster": "posters/the_curious_case_of_benjamin_button_2008.jpg"
      },
      {
        "id": "gran_torino_2008",
        "title": "그랜 토리노",
        "meta": "클린트 이스트우드 감독 · 2008",
        "awards": "남우주연상(클린트 이스트우드)",
        "poster": "posters/gran_torino_2008.jpg"
      },
      {
        "id": "rachel_getting_married_2008",
        "title": "레이첼, 결혼하다",
        "meta": "조너선 데미 감독 · 2008",
        "awards": "여우주연상(앤 해서웨이)",
        "poster": "posters/rachel_getting_married_2008.jpg"
      },
      {
        "id": "mongol_2007",
        "title": "몽골",
        "meta": "세르게이 보드로프 감독 · 2007",
        "awards": "외국어영화상",
        "poster": "posters/mongol_2007.jpg"
      }
    ]
  },
  {
    "id": "nbr-09",
    "title": "09 전미 비평가 위원회상",
    "subtitle": "제81회 전미 비평가 위원회상 · 2009.12",
    "shortTitle": "81회 전미 비평가 위원회상",
    "date": "2009.12",
    "year": 2009,
    "trophy": "nbr",
    "movies": [
      {
        "id": "up_in_the_air_2009",
        "title": "인 디 에어",
        "meta": "제이슨 라이트먼 감독 · 2009",
        "awards": "작품상 · 남우주연상(조지 클루니)",
        "poster": "posters/up_in_the_air_2009.jpg"
      },
      {
        "id": "invictus_2009",
        "title": "우리가 꿈꾸는 기적: 인빅터스",
        "meta": "클린트 이스트우드 감독 · 2009",
        "awards": "감독상 · 남우주연상(모건 프리먼)",
        "poster": "posters/invictus_2009.jpg"
      },
      {
        "id": "an_education_2009",
        "title": "언 애듀케이션",
        "meta": "로네 셰르피 감독 · 2009",
        "awards": "여우주연상(케리 멀리건)",
        "poster": "posters/an_education_2009.jpg"
      },
      {
        "id": "a_prophet_2009",
        "title": "예언자",
        "meta": "자크 오디아르 감독 · 2009",
        "awards": "외국어영화상",
        "poster": "posters/a_prophet_2009.jpg"
      }
    ]
  },
  {
    "id": "nbr-10",
    "title": "10 전미 비평가 위원회상",
    "subtitle": "제82회 전미 비평가 위원회상 · 2010.12",
    "shortTitle": "82회 전미 비평가 위원회상",
    "date": "2010.12",
    "year": 2010,
    "trophy": "nbr",
    "movies": [
      {
        "id": "the_social_network_2010",
        "title": "소셜 네트워크",
        "meta": "데이비드 핀처 감독 · 2010",
        "awards": "작품상 · 감독상 · 남우주연상(제시 아이젠버그)",
        "poster": "posters/the_social_network_2010.jpg"
      },
      {
        "id": "another_year_2010",
        "title": "어나더 이어",
        "meta": "마이크 리 감독 · 2010",
        "awards": "여우주연상(레슬리 맨빌)",
        "poster": "posters/another_year_2010.jpg"
      },
      {
        "id": "of_gods_and_men_2010",
        "title": "신과 인간",
        "meta": "그자비에 보부아 감독 · 2010",
        "awards": "외국어영화상",
        "poster": "posters/of_gods_and_men_2010.jpg"
      }
    ]
  },
  {
    "id": "nbr-11",
    "title": "11 전미 비평가 위원회상",
    "subtitle": "제83회 전미 비평가 위원회상 · 2011.12",
    "shortTitle": "83회 전미 비평가 위원회상",
    "date": "2011.12",
    "year": 2011,
    "trophy": "nbr",
    "movies": [
      {
        "id": "hugo_2011",
        "title": "휴고",
        "meta": "마틴 스코세이지 감독 · 2011",
        "awards": "작품상 · 감독상",
        "poster": "posters/hugo_2011.jpg"
      },
      {
        "id": "the_descendants_2011",
        "title": "디센던트",
        "meta": "알렉산더 페인 감독 · 2011",
        "awards": "남우주연상(조지 클루니)",
        "poster": "posters/the_descendants_2011.jpg"
      },
      {
        "id": "we_need_to_talk_about_kevin_2011",
        "title": "케빈에 대하여",
        "meta": "린 램지 감독 · 2011",
        "awards": "여우주연상(틸다 스윈턴)",
        "poster": "posters/we_need_to_talk_about_kevin_2011.jpg"
      },
      {
        "id": "a_separation_2011",
        "title": "씨민과 나데르의 별거",
        "meta": "아스가르 파르하디 감독 · 2011",
        "awards": "외국어영화상",
        "poster": "posters/a_separation_2011.jpg"
      }
    ]
  },
  {
    "id": "nbr-12",
    "title": "12 전미 비평가 위원회상",
    "subtitle": "제84회 전미 비평가 위원회상 · 2012.12",
    "shortTitle": "84회 전미 비평가 위원회상",
    "date": "2012.12",
    "year": 2012,
    "trophy": "nbr",
    "movies": [
      {
        "id": "zero_dark_thirty_2012",
        "title": "빈라덴 암살작전 - 제로 다크 서티",
        "meta": "캐스린 비글로 감독 · 2012",
        "awards": "작품상 · 감독상 · 여우주연상(제시카 채스테인)",
        "poster": "posters/zero_dark_thirty_2012.jpg"
      },
      {
        "id": "silver_linings_playbook_2012",
        "title": "실버 라이닝스 플레이북",
        "meta": "데이비드 O. 러셀 감독 · 2012",
        "awards": "남우주연상(브래들리 쿠퍼)",
        "poster": "posters/silver_linings_playbook_2012.jpg"
      },
      {
        "id": "amour_2012",
        "title": "아무르",
        "meta": "미하엘 하네케 감독 · 2012",
        "awards": "외국어영화상",
        "poster": "posters/amour_2012.jpg"
      }
    ]
  },
  {
    "id": "nbr-13",
    "title": "13 전미 비평가 위원회상",
    "subtitle": "제85회 전미 비평가 위원회상 · 2013.12",
    "shortTitle": "85회 전미 비평가 위원회상",
    "date": "2013.12",
    "year": 2013,
    "trophy": "nbr",
    "movies": [
      {
        "id": "her_2013",
        "title": "허",
        "meta": "스파이크 존스 감독 · 2013",
        "awards": "작품상 · 감독상",
        "poster": "posters/her_2013.jpg"
      },
      {
        "id": "nebraska_2013",
        "title": "네브래스카",
        "meta": "알렉산더 페인 감독 · 2013",
        "awards": "남우주연상(브루스 던)",
        "poster": "posters/nebraska_2013.jpg"
      },
      {
        "id": "saving_mr_banks_2013",
        "title": "세이빙 미스터 뱅크스",
        "meta": "존 리 행콕 감독 · 2013",
        "awards": "여우주연상(에마 톰프슨)",
        "poster": "posters/saving_mr_banks_2013.jpg"
      },
      {
        "id": "the_past_2013",
        "title": "아무도 머물지 않았다",
        "meta": "아스가르 파르하디 감독 · 2013",
        "awards": "외국어영화상",
        "poster": "posters/the_past_2013.jpg"
      }
    ]
  },
  {
    "id": "nbr-14",
    "title": "14 전미 비평가 위원회상",
    "subtitle": "제86회 전미 비평가 위원회상 · 2014.12",
    "shortTitle": "86회 전미 비평가 위원회상",
    "date": "2014.12",
    "year": 2014,
    "trophy": "nbr",
    "movies": [
      {
        "id": "a_most_violent_year_2014",
        "title": "모스트 바이어런트",
        "meta": "J.C. 챈더 감독 · 2014",
        "awards": "작품상 · 남우주연상(오스카 아이작)",
        "poster": "posters/a_most_violent_year_2014.jpg"
      },
      {
        "id": "american_sniper_2014",
        "title": "아메리칸 스나이퍼",
        "meta": "클린트 이스트우드 감독 · 2014",
        "awards": "감독상",
        "poster": "posters/american_sniper_2014.jpg"
      },
      {
        "id": "birdman_2014",
        "title": "버드맨",
        "meta": "알레한드로 곤살레스 이냐리투 감독 · 2014",
        "awards": "남우주연상(마이클 키튼)",
        "poster": "posters/birdman_2014.jpg"
      },
      {
        "id": "still_alice_2014",
        "title": "스틸 앨리스",
        "meta": "워시 웨스트모얼랜드, 리처드 글랫저 감독 · 2014",
        "awards": "여우주연상(줄리앤 무어)",
        "poster": "posters/still_alice_2014.jpg"
      },
      {
        "id": "wild_tales_2014",
        "title": "나에게 일어날 여섯가지 복수: 와일드 테일즈",
        "meta": "데미안 스지프론 감독 · 2014",
        "awards": "외국어영화상",
        "poster": "posters/wild_tales_2014.jpg"
      }
    ]
  },
  {
    "id": "nbr-15",
    "title": "15 전미 비평가 위원회상",
    "subtitle": "제87회 전미 비평가 위원회상 · 2015.12",
    "shortTitle": "87회 전미 비평가 위원회상",
    "date": "2015.12",
    "year": 2015,
    "trophy": "nbr",
    "movies": [
      {
        "id": "mad_max_fury_road_2015",
        "title": "매드 맥스: 분노의 도로",
        "meta": "조지 밀러 감독 · 2015",
        "awards": "작품상",
        "poster": "posters/mad_max_fury_road_2015.jpg"
      },
      {
        "id": "the_martian_2015",
        "title": "마션",
        "meta": "리들리 스콧 감독 · 2015",
        "awards": "감독상 · 남우주연상(맷 데이먼)",
        "poster": "posters/the_martian_2015.jpg"
      },
      {
        "id": "room_2015",
        "title": "룸",
        "meta": "레니 에이브러햄슨 감독 · 2015",
        "awards": "여우주연상(브리 라슨)",
        "poster": "posters/room_2015.jpg"
      },
      {
        "id": "son_of_saul_2015",
        "title": "사울의 아들",
        "meta": "네메시 옐레시 라슬로 감독 · 2015",
        "awards": "외국어영화상",
        "poster": "posters/son_of_saul_2015.jpg"
      }
    ]
  },
  {
    "id": "nbr-16",
    "title": "16 전미 비평가 위원회상",
    "subtitle": "제88회 전미 비평가 위원회상 · 2016.12",
    "shortTitle": "88회 전미 비평가 위원회상",
    "date": "2016.12",
    "year": 2016,
    "trophy": "nbr",
    "movies": [
      {
        "id": "manchester_by_the_sea_2016",
        "title": "맨체스터 바이 더 씨",
        "meta": "케네스 로너건 감독 · 2016",
        "awards": "작품상 · 남우주연상(케이시 애플렉)",
        "poster": "posters/manchester_by_the_sea_2016.jpg"
      },
      {
        "id": "moonlight_2016",
        "title": "문라이트",
        "meta": "배리 젱킨스 감독 · 2016",
        "awards": "감독상",
        "poster": "posters/moonlight_2016.jpg"
      },
      {
        "id": "arrival_2016",
        "title": "컨택트",
        "meta": "드니 빌뇌브 감독 · 2016",
        "awards": "여우주연상(에이미 애덤스)",
        "poster": "posters/arrival_2016.jpg"
      },
      {
        "id": "the_salesman_2016",
        "title": "세일즈맨",
        "meta": "아스가르 파르하디 감독 · 2016",
        "awards": "외국어영화상",
        "poster": "posters/the_salesman_2016.jpg"
      }
    ]
  },
  {
    "id": "nbr-17",
    "title": "17 전미 비평가 위원회상",
    "subtitle": "제89회 전미 비평가 위원회상 · 2017.12",
    "shortTitle": "89회 전미 비평가 위원회상",
    "date": "2017.12",
    "year": 2017,
    "trophy": "nbr",
    "movies": [
      {
        "id": "the_post_2017",
        "title": "더 포스트",
        "meta": "스티븐 스필버그 감독 · 2017",
        "awards": "작품상 · 남우주연상(톰 행크스) · 여우주연상(메릴 스트립)",
        "poster": "posters/the_post_2017.jpg"
      },
      {
        "id": "lady_bird_2017",
        "title": "레이디 버드",
        "meta": "그레타 거윅 감독 · 2017",
        "awards": "감독상",
        "poster": "posters/lady_bird_2017.jpg"
      },
      {
        "id": "foxtrot_2017",
        "title": "폭스트롯",
        "meta": "사무엘 마오즈 감독 · 2017",
        "awards": "외국어영화상",
        "poster": "posters/foxtrot_2017.jpg"
      }
    ]
  },
  {
    "id": "nbr-18",
    "title": "18 전미 비평가 위원회상",
    "subtitle": "제90회 전미 비평가 위원회상 · 2018.12",
    "shortTitle": "90회 전미 비평가 위원회상",
    "date": "2018.12",
    "year": 2018,
    "trophy": "nbr",
    "movies": [
      {
        "id": "green_book_2018",
        "title": "그린 북",
        "meta": "피터 패럴리 감독 · 2018",
        "awards": "작품상 · 남우주연상(비고 모텐슨)",
        "poster": "posters/green_book_2018.jpg"
      },
      {
        "id": "a_star_is_born_2018",
        "title": "스타 이즈 본",
        "meta": "브래들리 쿠퍼 감독 · 2018",
        "awards": "감독상 · 여우주연상(레이디 가가)",
        "poster": "posters/a_star_is_born_2018.jpg"
      },
      {
        "id": "cold_war_2018",
        "title": "콜드 워",
        "meta": "파베우 파블리코프스키 감독 · 2018",
        "awards": "외국어영화상",
        "poster": "posters/cold_war_2018.jpg"
      }
    ]
  },
  {
    "id": "nbr-19",
    "title": "19 전미 비평가 위원회상",
    "subtitle": "제91회 전미 비평가 위원회상 · 2019.12",
    "shortTitle": "91회 전미 비평가 위원회상",
    "date": "2019.12",
    "year": 2019,
    "trophy": "nbr",
    "movies": [
      {
        "id": "the_irishman_2019",
        "title": "아이리시맨",
        "meta": "마틴 스코세이지 감독 · 2019",
        "awards": "작품상",
        "poster": "posters/the_irishman_2019.jpg"
      },
      {
        "id": "once_upon_a_time_in_hollywood_2019",
        "title": "원스 어폰 어 타임 인 할리우드",
        "meta": "쿠엔틴 타란티노 감독 · 2019",
        "awards": "감독상",
        "poster": "posters/once_upon_a_time_in_hollywood_2019.jpg"
      },
      {
        "id": "uncut_gems_2019",
        "title": "언컷 젬스",
        "meta": "베니 샤프디, 조쉬 사프디 감독 · 2019",
        "awards": "남우주연상(애덤 샌들러)",
        "poster": "posters/uncut_gems_2019.jpg"
      },
      {
        "id": "judy_2019",
        "title": "주디",
        "meta": "루퍼트 굴드 감독 · 2019",
        "awards": "여우주연상(러네이 젤위거)",
        "poster": "posters/judy_2019.jpg"
      },
      {
        "id": "parasite_2019",
        "title": "기생충",
        "meta": "봉준호 감독 · 2019",
        "awards": "외국어영화상",
        "poster": "posters/parasite_2019.jpg"
      }
    ]
  },
  {
    "id": "nbr-20",
    "title": "20 전미 비평가 위원회상",
    "subtitle": "제92회 전미 비평가 위원회상 · 2020.12",
    "shortTitle": "92회 전미 비평가 위원회상",
    "date": "2020.12",
    "year": 2020,
    "trophy": "nbr",
    "movies": [
      {
        "id": "da_5_bloods_2020",
        "title": "다 5 블러즈",
        "meta": "스파이크 리 감독 · 2020",
        "awards": "작품상 · 감독상",
        "poster": "posters/da_5_bloods_2020.jpg"
      },
      {
        "id": "sound_of_metal_2019",
        "title": "사운드 오브 메탈",
        "meta": "데리어스 마더 감독 · 2019",
        "awards": "남우주연상(리즈 아메드)",
        "poster": "posters/sound_of_metal_2019.jpg"
      },
      {
        "id": "promising_young_woman_2020",
        "title": "프로미싱 영 우먼",
        "meta": "에머럴드 피넬 감독 · 2020",
        "awards": "여우주연상(케리 멀리건)",
        "poster": "posters/promising_young_woman_2020.jpg"
      },
      {
        "id": "la_llorona_2019",
        "title": "La Llorona",
        "meta": "자이로 부스타만테 감독 · 2019",
        "awards": "외국어영화상",
        "poster": "posters/la_llorona_2019.jpg"
      }
    ]
  },
  {
    "id": "nbr-21",
    "title": "21 전미 비평가 위원회상",
    "subtitle": "제93회 전미 비평가 위원회상 · 2021.12",
    "shortTitle": "93회 전미 비평가 위원회상",
    "date": "2021.12",
    "year": 2021,
    "trophy": "nbr",
    "movies": [
      {
        "id": "licorice_pizza_2021",
        "title": "리커리쉬 피자",
        "meta": "폴 토머스 앤더슨 감독 · 2021",
        "awards": "작품상 · 감독상",
        "poster": "posters/licorice_pizza_2021.jpg"
      },
      {
        "id": "king_richard_2021",
        "title": "킹 리차드",
        "meta": "Reinaldo Marcus Green 감독 · 2021",
        "awards": "남우주연상(윌 스미스)",
        "poster": "posters/king_richard_2021.jpg"
      },
      {
        "id": "west_side_story_2021",
        "title": "웨스트 사이드 스토리",
        "meta": "스티븐 스필버그 감독 · 2021",
        "awards": "여우주연상(레이철 제글러)",
        "poster": "posters/west_side_story_2021.jpg"
      },
      {
        "id": "a_hero_2021",
        "title": "어 히어로",
        "meta": "아스가르 파르하디 감독 · 2021",
        "awards": "외국어영화상",
        "poster": "posters/a_hero_2021.jpg"
      }
    ]
  },
  {
    "id": "nbr-22",
    "title": "22 전미 비평가 위원회상",
    "subtitle": "제94회 전미 비평가 위원회상 · 2022.12",
    "shortTitle": "94회 전미 비평가 위원회상",
    "date": "2022.12",
    "year": 2022,
    "trophy": "nbr",
    "movies": [
      {
        "id": "top_gun_maverick_2022",
        "title": "탑건: 매버릭",
        "meta": "조지프 코신스키 감독 · 2022",
        "awards": "작품상",
        "poster": "posters/top_gun_maverick_2022.jpg"
      },
      {
        "id": "the_fabelmans_2022",
        "title": "더 파벨만스",
        "meta": "스티븐 스필버그 감독 · 2022",
        "awards": "감독상",
        "poster": "posters/the_fabelmans_2022.jpg"
      },
      {
        "id": "the_banshees_of_inisherin_2022",
        "title": "더 밴쉬즈 오브 이니셔린",
        "meta": "마틴 맥도나 감독 · 2022",
        "awards": "남우주연상(콜린 패럴)",
        "poster": "posters/the_banshees_of_inisherin_2022.jpg"
      },
      {
        "id": "everything_everywhere_all_at_once_2022",
        "title": "에브리씽 에브리웨어 올 앤 원스",
        "meta": "대니얼 콴, 대니얼 샤이너트 감독 · 2022",
        "awards": "여우주연상(양자경)",
        "poster": "posters/everything_everywhere_all_at_once_2022.jpg"
      },
      {
        "id": "close_2022",
        "title": "클로즈",
        "meta": "뤼카스 돈트 감독 · 2022",
        "awards": "외국어영화상",
        "poster": "posters/close_2022.jpg"
      }
    ]
  },
  {
    "id": "nbr-23",
    "title": "23 전미 비평가 위원회상",
    "subtitle": "제95회 전미 비평가 위원회상 · 2023.12",
    "shortTitle": "95회 전미 비평가 위원회상",
    "date": "2023.12",
    "year": 2023,
    "trophy": "nbr",
    "movies": [
      {
        "id": "killers_of_the_flower_moon_2023",
        "title": "플라워 킬링 문",
        "meta": "마틴 스코세이지 감독 · 2023",
        "awards": "작품상 · 감독상 · 여우주연상(릴리 글래드스턴)",
        "poster": "posters/killers_of_the_flower_moon_2023.jpg"
      },
      {
        "id": "the_holdovers_2023",
        "title": "더 홀드오버스",
        "meta": "알렉산더 페인 감독 · 2023",
        "awards": "남우주연상(폴 지어마티)",
        "poster": "posters/the_holdovers_2023.jpg"
      },
      {
        "id": "anatomy_of_a_fall_2023",
        "title": "추락의 해부",
        "meta": "쥐스틴 트리에 감독 · 2023",
        "awards": "외국어영화상",
        "poster": "posters/anatomy_of_a_fall_2023.jpg"
      }
    ]
  },
  {
    "id": "nbr-24",
    "title": "24 전미 비평가 위원회상",
    "subtitle": "제96회 전미 비평가 위원회상 · 2024.12",
    "shortTitle": "96회 전미 비평가 위원회상",
    "date": "2024.12",
    "year": 2024,
    "trophy": "nbr",
    "movies": [
      {
        "id": "wicked_2024",
        "title": "위키드",
        "meta": "존 추 감독 · 2024",
        "awards": "작품상 · 감독상",
        "poster": "posters/wicked_2024.jpg"
      },
      {
        "id": "queer_2024",
        "title": "퀴어",
        "meta": "루카 구아다니노 감독 · 2024",
        "awards": "남우주연상(대니얼 크레이그)",
        "poster": "posters/queer_2024.jpg"
      },
      {
        "id": "babygirl_2024",
        "title": "베이비걸",
        "meta": "할리나 레인 감독 · 2024",
        "awards": "여우주연상(니콜 키드먼)",
        "poster": "posters/babygirl_2024.jpg"
      },
      {
        "id": "the_seed_of_the_sacred_fig_2024",
        "title": "신성한 나무의 씨앗",
        "meta": "Mohammad Rasoulof 감독 · 2024",
        "awards": "외국어영화상",
        "poster": "posters/the_seed_of_the_sacred_fig_2024.jpg"
      }
    ]
  },
  {
    "id": "nbr-25",
    "title": "25 전미 비평가 위원회상",
    "subtitle": "제97회 전미 비평가 위원회상 · 2025.12",
    "shortTitle": "97회 전미 비평가 위원회상",
    "date": "2025.12",
    "year": 2025,
    "trophy": "nbr",
    "movies": [
      {
        "id": "one_battle",
        "title": "원 배틀 애프터 어나더",
        "meta": "폴 토마스 앤더슨 감독 · 2025",
        "awards": "작품상 · 감독상 · 남우주연상(레오나르도 디카프리오)",
        "poster": "posters/one_battle.jpg"
      },
      {
        "id": "if_i_had_legs_i_d_kick_you_2025",
        "title": "다리가 있다면 너를 걷어찰거야",
        "meta": "메리 브론스타인 감독 · 2025",
        "awards": "여우주연상(로즈 번)",
        "poster": "posters/if_i_had_legs_i_d_kick_you_2025.jpg"
      },
      {
        "id": "it_was_just_an_accident_2025",
        "title": "It Was Just an Accident",
        "meta": "자파르 파나히 감독 · 2025",
        "awards": "외국어영화상",
        "poster": "posters/it_was_just_an_accident_2025.jpg"
      }
    ]
  },
  {
    "id": "nbr-26",
    "title": "26 전미 비평가 위원회상",
    "subtitle": "제98회 전미 비평가 위원회상 · 2026.12",
    "shortTitle": "98회 전미 비평가 위원회상",
    "date": "2026.12",
    "year": 2026,
    "trophy": "nbr",
    "movies": [
      {
        "id": "project_hail_mary_2026",
        "title": "프로젝트 헤일메리",
        "meta": "필 로드, Christopher Miller 감독 · 2026",
        "awards": "작품상 · 감독상",
        "poster": "posters/project_hail_mary_2026.jpg"
      },
      {
        "id": "wild_horse_nine_2026",
        "title": "와일드 호스 나인 (Wild Horse Nine)",
        "meta": "마틴 맥도나 감독 · 2026",
        "awards": "남우주연상(존 말코비치)",
        "poster": "posters/wild_horse_nine_2026.jpg"
      },
      {
        "id": "rose",
        "title": "로즈 (Rose)",
        "meta": "마르쿠스 슐라인처 감독 · 2026",
        "awards": "여우주연상(잔드라 휠러)",
        "poster": "posters/rose.jpg"
      },
      {
        "id": "minotaur",
        "title": "미노타우로스 (Minotaure)",
        "meta": "안드레이 즈비아긴체프 감독 · 2026",
        "awards": "외국어영화상",
        "poster": "posters/minotaur.jpg"
      }
    ]
  },
  // ---- 2026-12-26 추가: 애니메이션 영화제·시상식 3종(안시 국제애니메이션영화제·부천국제애니메이션페스티벌 · 애니상) ----
  {
    "id": "annecy-91",
    "title": "91 안시 국제애니메이션영화제",
    "subtitle": "제18회 안시 국제애니메이션영화제 · 1991.06",
    "shortTitle": "18회 안시 국제애니메이션영화제",
    "date": "1991.06",
    "year": 1991,
    "trophy": "annecy",
    "movies": [
      {
        "id": "robinson_co_1991",
        "title": "Robinson & Co.",
        "meta": "Jacques Colombat 감독 · 1991",
        "awards": "크리스탈 장편상",
        "poster": ""
      }
    ]
  },
  {
    "id": "annecy-93",
    "title": "93 안시 국제애니메이션영화제",
    "subtitle": "제19회 안시 국제애니메이션영화제 · 1993.06",
    "shortTitle": "19회 안시 국제애니메이션영화제",
    "date": "1993.06",
    "year": 1993,
    "trophy": "annecy",
    "movies": [
      {
        "id": "porco_rosso_1992",
        "title": "붉은 돼지",
        "meta": "미야자키 하야오 감독 · 1992",
        "awards": "크리스탈 장편상",
        "poster": "posters/porco_rosso_1992.jpg"
      }
    ]
  },
  {
    "id": "annecy-95",
    "title": "95 안시 국제애니메이션영화제",
    "subtitle": "제20회 안시 국제애니메이션영화제 · 1995.06",
    "shortTitle": "20회 안시 국제애니메이션영화제",
    "date": "1995.06",
    "year": 1995,
    "trophy": "annecy",
    "movies": [
      {
        "id": "pom_poko_1994",
        "title": "폼포코 너구리 대작전",
        "meta": "다카하타 이사오 감독 · 1994",
        "awards": "크리스탈 장편상",
        "poster": "posters/pom_poko_1994.jpg"
      }
    ]
  },
  {
    "id": "annecy-97",
    "title": "97 안시 국제애니메이션영화제",
    "subtitle": "제21회 안시 국제애니메이션영화제 · 1997.06",
    "shortTitle": "21회 안시 국제애니메이션영화제",
    "date": "1997.06",
    "year": 1997,
    "trophy": "annecy",
    "movies": [
      {
        "id": "james_and_the_giant_peach_1996",
        "title": "제임스와 거대한 복숭아",
        "meta": "헨리 셀릭 감독 · 1996",
        "awards": "크리스탈 장편상",
        "poster": "posters/james_and_the_giant_peach_1996.jpg"
      }
    ]
  },
  {
    "id": "annecy-98",
    "title": "98 안시 국제애니메이션영화제",
    "subtitle": "제22회 안시 국제애니메이션영화제 · 1998.06",
    "shortTitle": "22회 안시 국제애니메이션영화제",
    "date": "1998.06",
    "year": 1998,
    "trophy": "annecy",
    "movies": [
      {
        "id": "i_married_a_strange_person_1997",
        "title": "I Married a Strange Person!",
        "meta": "빌 플림턴 감독 · 1997",
        "awards": "크리스탈 장편상",
        "poster": "posters/i_married_a_strange_person_1997.jpg"
      }
    ]
  },
  {
    "id": "annecy-99",
    "title": "99 안시 국제애니메이션영화제",
    "subtitle": "제23회 안시 국제애니메이션영화제 · 1999.06",
    "shortTitle": "23회 안시 국제애니메이션영화제",
    "date": "1999.06",
    "year": 1999,
    "trophy": "annecy",
    "movies": [
      {
        "id": "kirikou_and_the_sorceress_1998",
        "title": "키리쿠와 마녀",
        "meta": "미셸 오슬로 감독 · 1998",
        "awards": "크리스탈 장편상",
        "poster": "posters/kirikou_and_the_sorceress_1998.jpg"
      }
    ]
  },
  {
    "id": "annecy-01",
    "title": "01 안시 국제애니메이션영화제",
    "subtitle": "제25회 안시 국제애니메이션영화제 · 2001.06",
    "shortTitle": "25회 안시 국제애니메이션영화제",
    "date": "2001.06",
    "year": 2001,
    "trophy": "annecy",
    "movies": [
      {
        "id": "mutant_aliens_2001",
        "title": "Mutant Aliens",
        "meta": "빌 플림턴 감독 · 2001",
        "awards": "크리스탈 장편상",
        "poster": "posters/mutant_aliens_2001.jpg"
      }
    ]
  },
  {
    "id": "annecy-02",
    "title": "02 안시 국제애니메이션영화제",
    "subtitle": "제26회 안시 국제애니메이션영화제 · 2002.06",
    "shortTitle": "26회 안시 국제애니메이션영화제",
    "date": "2002.06",
    "year": 2002,
    "trophy": "annecy",
    "movies": [
      {
        "id": "my_beautiful_girl_mari_2002",
        "title": "마리이야기",
        "meta": "이성강 감독 · 2002",
        "awards": "크리스탈 장편상",
        "poster": "posters/my_beautiful_girl_mari_2002.jpg"
      }
    ]
  },
  {
    "id": "annecy-03",
    "title": "03 안시 국제애니메이션영화제",
    "subtitle": "제27회 안시 국제애니메이션영화제 · 2003.06",
    "shortTitle": "27회 안시 국제애니메이션영화제",
    "date": "2003.06",
    "year": 2003,
    "trophy": "annecy",
    "movies": [
      {
        "id": "my_life_as_mcdull_2001",
        "title": "My Life as McDull",
        "meta": "Toe Yuen 감독 · 2001",
        "awards": "크리스탈 장편상",
        "poster": "posters/my_life_as_mcdull_2001.jpg"
      }
    ]
  },
  {
    "id": "annecy-04",
    "title": "04 안시 국제애니메이션영화제",
    "subtitle": "제28회 안시 국제애니메이션영화제 · 2004.06",
    "shortTitle": "28회 안시 국제애니메이션영화제",
    "date": "2004.06",
    "year": 2004,
    "trophy": "annecy",
    "movies": [
      {
        "id": "oseam_2003",
        "title": "오세암",
        "meta": "성백엽 감독 · 2003",
        "awards": "크리스탈 장편상",
        "poster": "posters/oseam_2003.jpg"
      }
    ]
  },
  {
    "id": "annecy-05",
    "title": "05 안시 국제애니메이션영화제",
    "subtitle": "제29회 안시 국제애니메이션영화제 · 2005.06",
    "shortTitle": "29회 안시 국제애니메이션영화제",
    "date": "2005.06",
    "year": 2005,
    "trophy": "annecy",
    "movies": [
      {
        "id": "the_district_2004",
        "title": "The District!",
        "meta": "Áron Gauder 감독 · 2004",
        "awards": "크리스탈 장편상",
        "poster": "posters/the_district_2004.jpg"
      }
    ]
  },
  {
    "id": "annecy-06",
    "title": "06 안시 국제애니메이션영화제",
    "subtitle": "제30회 안시 국제애니메이션영화제 · 2006.06",
    "shortTitle": "30회 안시 국제애니메이션영화제",
    "date": "2006.06",
    "year": 2006,
    "trophy": "annecy",
    "movies": [
      {
        "id": "renaissance_2006",
        "title": "르네상스",
        "meta": "크리스티앙 볼크망 감독 · 2006",
        "awards": "크리스탈 장편상",
        "poster": "posters/renaissance_2006.jpg"
      }
    ]
  },
  {
    "id": "annecy-07",
    "title": "07 안시 국제애니메이션영화제",
    "subtitle": "제31회 안시 국제애니메이션영화제 · 2007.06",
    "shortTitle": "31회 안시 국제애니메이션영화제",
    "date": "2007.06",
    "year": 2007,
    "trophy": "annecy",
    "movies": [
      {
        "id": "free_jimmy_2006",
        "title": "Free Jimmy",
        "meta": "Christopher Nielsen 감독 · 2006",
        "awards": "크리스탈 장편상",
        "poster": "posters/free_jimmy_2006.jpg"
      }
    ]
  },
  {
    "id": "annecy-08",
    "title": "08 안시 국제애니메이션영화제",
    "subtitle": "제32회 안시 국제애니메이션영화제 · 2008.06",
    "shortTitle": "32회 안시 국제애니메이션영화제",
    "date": "2008.06",
    "year": 2008,
    "trophy": "annecy",
    "movies": [
      {
        "id": "sita_sings_the_blues_2008",
        "title": "블루스를 부르는 시타",
        "meta": "니나 페일리 감독 · 2008",
        "awards": "크리스탈 장편상",
        "poster": "posters/sita_sings_the_blues_2008.jpg"
      }
    ]
  },
  {
    "id": "annecy-09",
    "title": "09 안시 국제애니메이션영화제",
    "subtitle": "제33회 안시 국제애니메이션영화제 · 2009.06",
    "shortTitle": "33회 안시 국제애니메이션영화제",
    "date": "2009.06",
    "year": 2009,
    "trophy": "annecy",
    "movies": [
      {
        "id": "mary_and_max_2009",
        "title": "메리와 맥스",
        "meta": "Adam Elliot 감독 · 2009",
        "awards": "크리스탈 장편상",
        "poster": "posters/mary_and_max_2009.jpg"
      },
      {
        "id": "coraline_2009",
        "title": "코렐라인: 비밀의 문",
        "meta": "헨리 셀릭 감독 · 2009",
        "awards": "크리스탈 장편상",
        "poster": "posters/coraline_2009.jpg"
      }
    ]
  },
  {
    "id": "annecy-10",
    "title": "10 안시 국제애니메이션영화제",
    "subtitle": "제34회 안시 국제애니메이션영화제 · 2010.06",
    "shortTitle": "34회 안시 국제애니메이션영화제",
    "date": "2010.06",
    "year": 2010,
    "trophy": "annecy",
    "movies": [
      {
        "id": "fantastic_mr_fox_2009",
        "title": "판타스틱 Mr. 폭스",
        "meta": "웨스 앤더슨 감독 · 2009",
        "awards": "크리스탈 장편상 · 관객상",
        "poster": "posters/fantastic_mr_fox_2009.jpg"
      },
      {
        "id": "eleanors_secret_2009",
        "title": "Eleanor's Secret",
        "meta": "Dominique Monféry 감독 · 2009",
        "awards": "심사위원 특별언급",
        "poster": "posters/eleanors_secret_2009.jpg"
      }
    ]
  },
  {
    "id": "annecy-11",
    "title": "11 안시 국제애니메이션영화제",
    "subtitle": "제35회 안시 국제애니메이션영화제 · 2011.06",
    "shortTitle": "35회 안시 국제애니메이션영화제",
    "date": "2011.06",
    "year": 2011,
    "trophy": "annecy",
    "movies": [
      {
        "id": "the_rabbis_cat_2011",
        "title": "The Rabbi's Cat",
        "meta": "조안 스파르 · 앙트완 델레스보스 · 2011",
        "awards": "크리스탈 장편상",
        "poster": "posters/the_rabbis_cat_2011.jpg"
      },
      {
        "id": "colorful_2010",
        "title": "컬러풀",
        "meta": "하라 케이이치 감독 · 2010",
        "awards": "관객상 · 심사위원 특별언급",
        "poster": "posters/colorful_2010.jpg"
      }
    ]
  },
  {
    "id": "annecy-12",
    "title": "12 안시 국제애니메이션영화제",
    "subtitle": "제36회 안시 국제애니메이션영화제 · 2012.06",
    "shortTitle": "36회 안시 국제애니메이션영화제",
    "date": "2012.06",
    "year": 2012,
    "trophy": "annecy",
    "movies": [
      {
        "id": "crulic_the_path_to_beyond_2011",
        "title": "Crulic: The Path to Beyond",
        "meta": "안카 다미안 감독 · 2011",
        "awards": "크리스탈 장편상",
        "poster": "posters/crulic_the_path_to_beyond_2011.jpg"
      },
      {
        "id": "approved_for_adoption_2012",
        "title": "피부색깔=꿀색",
        "meta": "Laurent Boileau 감독 · 2012",
        "awards": "관객상",
        "poster": "posters/approved_for_adoption_2012.jpg"
      },
      {
        "id": "wrinkles_2011",
        "title": "Wrinkles",
        "meta": "Ignacio Ferreras 감독 · 2011",
        "awards": "심사위원 특별언급",
        "poster": "posters/wrinkles_2011.jpg"
      }
    ]
  },
  {
    "id": "annecy-13",
    "title": "13 안시 국제애니메이션영화제",
    "subtitle": "제37회 안시 국제애니메이션영화제 · 2013.06",
    "shortTitle": "37회 안시 국제애니메이션영화제",
    "date": "2013.06",
    "year": 2013,
    "trophy": "annecy",
    "movies": [
      {
        "id": "rio_2096_a_story_of_love_and_fury_2013",
        "title": "Rio 2096: A Story of Love and Fury",
        "meta": "Luiz Bolognesi 감독 · 2013",
        "awards": "크리스탈 장편상",
        "poster": "posters/rio_2096_a_story_of_love_and_fury_2013.jpg"
      },
      {
        "id": "the_apostle_2012",
        "title": "The Apostle",
        "meta": "Fernando Cortizo 감독 · 2012",
        "awards": "관객상",
        "poster": "posters/the_apostle_2012.jpg"
      },
      {
        "id": "my_mommy_is_in_america_and_she_met_buffalo_bill_2013",
        "title": "My Mommy Is in America and She Met Buffalo Bill",
        "meta": "Thibaut Chatel · Marc Boréal · 2013",
        "awards": "심사위원 특별언급",
        "poster": ""
      }
    ]
  },
  {
    "id": "annecy-14",
    "title": "14 안시 국제애니메이션영화제",
    "subtitle": "제38회 안시 국제애니메이션영화제 · 2014.06",
    "shortTitle": "38회 안시 국제애니메이션영화제",
    "date": "2014.06",
    "year": 2014,
    "trophy": "annecy",
    "movies": [
      {
        "id": "boy_and_the_world_2013",
        "title": "소년, 세상을 만나다",
        "meta": "Alê Abreu 감독 · 2013",
        "awards": "크리스탈 장편상 · 관객상",
        "poster": "posters/boy_and_the_world_2013.jpg"
      },
      {
        "id": "cheatin_2013",
        "title": "Cheatin'",
        "meta": "빌 플림턴 감독 · 2013",
        "awards": "심사위원상",
        "poster": "posters/cheatin_2013.jpg"
      },
      {
        "id": "giovannis_island_2014",
        "title": "은하철도의 꿈",
        "meta": "니시쿠보 미즈호 감독 · 2014",
        "awards": "심사위원 특별언급",
        "poster": "posters/giovannis_island_2014.jpg"
      }
    ]
  },
  {
    "id": "annecy-15",
    "title": "15 안시 국제애니메이션영화제",
    "subtitle": "제39회 안시 국제애니메이션영화제 · 2015.06",
    "shortTitle": "39회 안시 국제애니메이션영화제",
    "date": "2015.06",
    "year": 2015,
    "trophy": "annecy",
    "movies": [
      {
        "id": "april_and_the_extraordinary_world_2015",
        "title": "아브릴과 조작된 세계",
        "meta": "Christian Desmares · Franck Ekinci · 2015",
        "awards": "크리스탈 장편상",
        "poster": "posters/april_and_the_extraordinary_world_2015.jpg"
      },
      {
        "id": "miss_hokusai_2015",
        "title": "미스 호쿠사이 (Miss Hokusai)",
        "meta": "하라 케이이치 감독 · 2015",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "long_way_north_2015",
        "title": "사샤의 북극 대모험",
        "meta": "Rémi Chayé 감독 · 2015",
        "awards": "관객상",
        "poster": "posters/long_way_north_2015.jpg"
      }
    ]
  },
  {
    "id": "annecy-16",
    "title": "16 안시 국제애니메이션영화제",
    "subtitle": "제40회 안시 국제애니메이션영화제 · 2016.06",
    "shortTitle": "40회 안시 국제애니메이션영화제",
    "date": "2016.06",
    "year": 2016,
    "trophy": "annecy",
    "movies": [
      {
        "id": "my_life_as_a_zucchini_2016",
        "title": "내 이름은 꾸제트",
        "meta": "Claude Barras 감독 · 2016",
        "awards": "크리스탈 장편상 · 관객상",
        "poster": "posters/my_life_as_a_zucchini_2016.jpg"
      },
      {
        "id": "the_girl_without_hands_2016",
        "title": "The Girl Without Hands",
        "meta": "Sébastien Laudenbach 감독 · 2016",
        "awards": "심사위원상",
        "poster": "posters/the_girl_without_hands_2016.jpg"
      }
    ]
  },
  {
    "id": "annecy-17",
    "title": "17 안시 국제애니메이션영화제",
    "subtitle": "제41회 안시 국제애니메이션영화제 · 2017.06",
    "shortTitle": "41회 안시 국제애니메이션영화제",
    "date": "2017.06",
    "year": 2017,
    "trophy": "annecy",
    "movies": [
      {
        "id": "lu_over_the_wall_2017",
        "title": "새벽을 알리는 루의 노래",
        "meta": "유아사 마사아키 감독 · 2017",
        "awards": "크리스탈 장편상",
        "poster": "posters/lu_over_the_wall_2017.jpg"
      },
      {
        "id": "in_this_corner_of_the_world_2016",
        "title": "이 세상의 한구석에",
        "meta": "카타부치 스나오 감독 · 2016",
        "awards": "심사위원상",
        "poster": "posters/in_this_corner_of_the_world_2016.jpg"
      },
      {
        "id": "loving_vincent_2017",
        "title": "러빙 빈센트",
        "meta": "Dorota Kobiela · Hugh Welchman · 2017",
        "awards": "관객상",
        "poster": "posters/loving_vincent_2017.jpg"
      }
    ]
  },
  {
    "id": "annecy-18",
    "title": "18 안시 국제애니메이션영화제",
    "subtitle": "제42회 안시 국제애니메이션영화제 · 2018.06",
    "shortTitle": "42회 안시 국제애니메이션영화제",
    "date": "2018.06",
    "year": 2018,
    "trophy": "annecy",
    "movies": [
      {
        "id": "funan_2018",
        "title": "Funan",
        "meta": "Denis Do 감독 · 2018",
        "awards": "크리스탈 장편상",
        "poster": "posters/funan_2018.jpg"
      },
      {
        "id": "the_breadwinner_2017",
        "title": "더 브레드위너",
        "meta": "노라 투메이 감독 · 2017",
        "awards": "심사위원상 · 관객상",
        "poster": "posters/the_breadwinner_2017.jpg"
      },
      {
        "id": "the_wolf_house_2018",
        "title": "늑대의 집",
        "meta": "Joaquín Cociña · Cristobal León · 2018",
        "awards": "심사위원 특별언급",
        "poster": "posters/the_wolf_house_2018.jpg"
      }
    ]
  },
  {
    "id": "annecy-19",
    "title": "19 안시 국제애니메이션영화제",
    "subtitle": "제43회 안시 국제애니메이션영화제 · 2019.06",
    "shortTitle": "43회 안시 국제애니메이션영화제",
    "date": "2019.06",
    "year": 2019,
    "trophy": "annecy",
    "movies": [
      {
        "id": "i_lost_my_body_2019",
        "title": "내 몸이 사라졌다",
        "meta": "제레미 클라팽 감독 · 2019",
        "awards": "크리스탈 장편상 · 관객상",
        "poster": "posters/i_lost_my_body_2019.jpg"
      },
      {
        "id": "bunuel_in_the_labyrinth_of_the_turtles_2018",
        "title": "Buñuel in the Labyrinth of the Turtles",
        "meta": "Salvador Simó 감독 · 2018",
        "awards": "심사위원 특별언급",
        "poster": "posters/bunuel_in_the_labyrinth_of_the_turtles_2018.jpg"
      }
    ]
  },
  {
    "id": "annecy-20",
    "title": "20 안시 국제애니메이션영화제",
    "subtitle": "제44회 안시 국제애니메이션영화제 · 2020.06",
    "shortTitle": "44회 안시 국제애니메이션영화제",
    "date": "2020.06",
    "year": 2020,
    "trophy": "annecy",
    "movies": [
      {
        "id": "calamity_a_childhood_of_martha_jane_cannary_2020",
        "title": "캘러미티 제인 (Calamity, a Childhood of Martha Jane Cannary)",
        "meta": "Rémi Chayé 감독 · 2020",
        "awards": "크리스탈 장편상",
        "poster": "posters/calamity_a_childhood_of_martha_jane_cannary_2020.jpg"
      },
      {
        "id": "the_nose_or_the_conspiracy_of_mavericks_2020",
        "title": "The Nose or the Conspiracy of Mavericks",
        "meta": "안드레이 흐르자놉스키 감독 · 2020",
        "awards": "심사위원상",
        "poster": "posters/the_nose_or_the_conspiracy_of_mavericks_2020.jpg"
      },
      {
        "id": "kill_it_and_leave_this_town_2020",
        "title": "Kill It and Leave This Town",
        "meta": "Mariusz Wilczyński 감독 · 2020",
        "awards": "심사위원 특별언급",
        "poster": "posters/kill_it_and_leave_this_town_2020.jpg"
      }
    ]
  },
  {
    "id": "annecy-21",
    "title": "21 안시 국제애니메이션영화제",
    "subtitle": "제45회 안시 국제애니메이션영화제 · 2021.06",
    "shortTitle": "45회 안시 국제애니메이션영화제",
    "date": "2021.06",
    "year": 2021,
    "trophy": "annecy",
    "movies": [
      {
        "id": "flee_2021",
        "title": "나의 집은 어디인가",
        "meta": "Jonas Poher Rasmussen 감독 · 2021",
        "awards": "크리스탈 장편상",
        "poster": "posters/flee_2021.jpg"
      },
      {
        "id": "my_sunny_maad_2021",
        "title": "마이 써니 마드 (My Sunny Maad)",
        "meta": "미카엘라 파블라토바 감독 · 2021",
        "awards": "심사위원상",
        "poster": "posters/my_sunny_maad_2021.jpg"
      },
      {
        "id": "the_crossing_2021",
        "title": "남매의 경계선 (The Crossing)",
        "meta": "Florence Miailhe 감독 · 2021",
        "awards": "심사위원 특별언급",
        "poster": ""
      }
    ]
  },
  {
    "id": "annecy-22",
    "title": "22 안시 국제애니메이션영화제",
    "subtitle": "제46회 안시 국제애니메이션영화제 · 2022.06",
    "shortTitle": "46회 안시 국제애니메이션영화제",
    "date": "2022.06",
    "year": 2022,
    "trophy": "annecy",
    "movies": [
      {
        "id": "little_nicholas_happy_as_can_be_2022",
        "title": "꼬마 니콜라 (Little Nicholas: Happy As Can Be)",
        "meta": "Amandine Fredon · Benjamin Massoubre · 2022",
        "awards": "크리스탈 장편상",
        "poster": "posters/little_nicholas_happy_as_can_be_2022.jpg"
      },
      {
        "id": "no_dogs_or_italians_allowed_2022",
        "title": "개와 이탈리아 사람은 출입할 수 없음 (No Dogs or Italians Allowed)",
        "meta": "Alain Ughetto 감독 · 2022",
        "awards": "심사위원상",
        "poster": "posters/no_dogs_or_italians_allowed_2022.jpg"
      },
      {
        "id": "my_love_affair_with_marriage_2022",
        "title": "My Love Affair with Marriage",
        "meta": "Signe Baumane 감독 · 2022",
        "awards": "심사위원 특별언급",
        "poster": "posters/my_love_affair_with_marriage_2022.jpg"
      },
      {
        "id": "blind_willow_sleeping_woman_2022",
        "title": "Blind Willow, Sleeping Woman",
        "meta": "Pierre Földes 감독 · 2022",
        "awards": "심사위원 특별언급",
        "poster": "posters/blind_willow_sleeping_woman_2022.jpg"
      }
    ]
  },
  {
    "id": "annecy-23",
    "title": "23 안시 국제애니메이션영화제",
    "subtitle": "제47회 안시 국제애니메이션영화제 · 2023.06",
    "shortTitle": "47회 안시 국제애니메이션영화제",
    "date": "2023.06",
    "year": 2023,
    "trophy": "annecy",
    "movies": [
      {
        "id": "chicken_for_linda_2023",
        "title": "치킨 포 린다! (Chicken for Linda!)",
        "meta": "Chiara Malta · Sébastien Laudenbach · 2023",
        "awards": "크리스탈 장편상",
        "poster": "posters/chicken_for_linda_2023.jpg"
      },
      {
        "id": "four_souls_of_coyote_2023",
        "title": "Four Souls of Coyote",
        "meta": "Áron Gauder 감독 · 2023",
        "awards": "심사위원상",
        "poster": "posters/four_souls_of_coyote_2023.jpg"
      },
      {
        "id": "sirocco_and_the_kingdom_of_the_winds_2023",
        "title": "시로코와 바람의 왕국 (Sirocco and the Kingdom of the Winds)",
        "meta": "브누아 슈 감독 · 2023",
        "awards": "관객상",
        "poster": "posters/sirocco_and_the_kingdom_of_the_winds_2023.jpg"
      }
    ]
  },
  {
    "id": "annecy-24",
    "title": "24 안시 국제애니메이션영화제",
    "subtitle": "제48회 안시 국제애니메이션영화제 · 2024.06",
    "shortTitle": "48회 안시 국제애니메이션영화제",
    "date": "2024.06",
    "year": 2024,
    "trophy": "annecy",
    "movies": [
      {
        "id": "memoir_of_a_snail_2024",
        "title": "달팽이의 회고록",
        "meta": "Adam Elliot 감독 · 2024",
        "awards": "크리스탈 장편상",
        "poster": "posters/memoir_of_a_snail_2024.jpg"
      },
      {
        "id": "flow_2024",
        "title": "플로우",
        "meta": "긴츠 질발로디스 감독 · 2024",
        "awards": "심사위원상 · 관객상 · 장편애니메이션상",
        "poster": "posters/flow_2024.jpg"
      }
    ]
  },
  {
    "id": "annecy-25",
    "title": "25 안시 국제애니메이션영화제",
    "subtitle": "제49회 안시 국제애니메이션영화제 · 2025.06",
    "shortTitle": "49회 안시 국제애니메이션영화제",
    "date": "2025.06",
    "year": 2025,
    "trophy": "annecy",
    "movies": [
      {
        "id": "arco_2025",
        "title": "아르코",
        "meta": "위고 비앵브뉘 감독 · 2025",
        "awards": "크리스탈 장편상",
        "poster": "posters/arco_2025.jpg"
      },
      {
        "id": "chao_2025",
        "title": "ChaO",
        "meta": "Yasuhiro Aoki 감독 · 2025",
        "awards": "심사위원상",
        "poster": "posters/chao_2025.jpg"
      },
      {
        "id": "little_amelie_or_the_character_of_rain_2025",
        "title": "리틀 아멜리 (Little Amélie or the Character of Rain)",
        "meta": "Maïlys Vallade · Liane-Cho Han · 2025",
        "awards": "관객상",
        "poster": "posters/little_amelie_or_the_character_of_rain_2025.jpg"
      }
    ]
  },
  {
    "id": "annecy-26",
    "title": "26 안시 국제애니메이션영화제",
    "subtitle": "제50회 안시 국제애니메이션영화제 · 2026.06",
    "shortTitle": "50회 안시 국제애니메이션영화제",
    "date": "2026.06",
    "year": 2026,
    "trophy": "annecy",
    "movies": [
      {
        "id": "the_violinist_2026",
        "title": "The Violinist",
        "meta": "Ervin Han · Raúl García · 2026",
        "awards": "크리스탈 장편상",
        "poster": "posters/the_violinist_2026.jpg"
      },
      {
        "id": "iron_boy_2026",
        "title": "Iron Boy",
        "meta": "루이 클리시 감독 · 2026",
        "awards": "심사위원상 · 관객상",
        "poster": "posters/iron_boy_2026.jpg"
      }
    ]
  },
  {
    "id": "biaf-15",
    "title": "15 부천국제애니메이션페스티벌",
    "subtitle": "제17회 부천국제애니메이션페스티벌 · 2015.10",
    "shortTitle": "17회 부천국제애니메이션페스티벌",
    "date": "2015.10",
    "year": 2015,
    "trophy": "biaf",
    "movies": [
      {
        "id": "miss_hokusai_2015",
        "title": "미스 호쿠사이 (Miss Hokusai)",
        "meta": "하라 케이이치 감독 · 2015",
        "awards": "대상",
        "poster": ""
      },
      {
        "id": "eden_s_edge_2014",
        "title": "에덴의 끝 (Eden's Edge)",
        "meta": "Gerhard Treml · Leo Calice · 2014",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "phantom_boy_2015",
        "title": "팬텀 보이 (Phantom Boy)",
        "meta": "Jean-Loup Felicioli · Alain Gagnol · 2015",
        "awards": "우수상",
        "poster": "posters/phantom_boy_2015.jpg"
      },
      {
        "id": "yowamushi_pedal_the_movie_2015",
        "title": "겁쟁이 페달: 더 무비 (Yowamushi Pedal: The Movie)",
        "meta": "나베시마 오사무 감독 · 2015",
        "awards": "관객상",
        "poster": ""
      }
    ]
  },
  {
    "id": "biaf-16",
    "title": "16 부천국제애니메이션페스티벌",
    "subtitle": "제18회 부천국제애니메이션페스티벌 · 2016.10",
    "shortTitle": "18회 부천국제애니메이션페스티벌",
    "date": "2016.10",
    "year": 2016,
    "trophy": "biaf",
    "movies": [
      {
        "id": "the_girl_without_hands_2016",
        "title": "The Girl Without Hands",
        "meta": "Sébastien Laudenbach 감독 · 2016",
        "awards": "대상",
        "poster": "posters/the_girl_without_hands_2016.jpg"
      },
      {
        "id": "window_horses_2016",
        "title": "Window Horses",
        "meta": "Ann Marie Fleming 감독 · 2016",
        "awards": "심사위원상",
        "poster": "posters/window_horses_2016.jpg"
      },
      {
        "id": "your_name_2016",
        "title": "너의 이름은.",
        "meta": "신카이 마코토 감독 · 2016",
        "awards": "우수상 · 관객상",
        "poster": "posters/your_name_2016.jpg"
      }
    ]
  },
  {
    "id": "biaf-17",
    "title": "17 부천국제애니메이션페스티벌",
    "subtitle": "제19회 부천국제애니메이션페스티벌 · 2017.10",
    "shortTitle": "19회 부천국제애니메이션페스티벌",
    "date": "2017.10",
    "year": 2017,
    "trophy": "biaf",
    "movies": [
      {
        "id": "in_this_corner_of_the_world_2016",
        "title": "이 세상의 한구석에",
        "meta": "카타부치 스나오 감독 · 2016",
        "awards": "대상",
        "poster": "posters/in_this_corner_of_the_world_2016.jpg"
      },
      {
        "id": "ethel_ernest_2016",
        "title": "에델과 어니스트",
        "meta": "Roger Mainwood 감독 · 2016",
        "awards": "심사위원상",
        "poster": "posters/ethel_ernest_2016.jpg"
      },
      {
        "id": "revengeance_2016",
        "title": "Revengeance",
        "meta": "빌 플림턴 · Jim Lujan · 2016",
        "awards": "우수상",
        "poster": "posters/revengeance_2016.jpg"
      }
    ]
  },
  {
    "id": "biaf-18",
    "title": "18 부천국제애니메이션페스티벌",
    "subtitle": "제20회 부천국제애니메이션페스티벌 · 2018.10",
    "shortTitle": "20회 부천국제애니메이션페스티벌",
    "date": "2018.10",
    "year": 2018,
    "trophy": "biaf",
    "movies": [
      {
        "id": "this_magnificent_cake_2018",
        "title": "This Magnificent Cake!",
        "meta": "Marc James Roels · Emma De Swaef · 2018",
        "awards": "대상",
        "poster": "posters/this_magnificent_cake_2018.jpg"
      },
      {
        "id": "funan_2018",
        "title": "Funan",
        "meta": "Denis Do 감독 · 2018",
        "awards": "심사위원상",
        "poster": "posters/funan_2018.jpg"
      },
      {
        "id": "okkos_inn_2018",
        "title": "옷코는 초등학생 사장님!",
        "meta": "고사카 기타로 감독 · 2018",
        "awards": "우수상 · 관객상",
        "poster": ""
      }
    ]
  },
  {
    "id": "biaf-19",
    "title": "19 부천국제애니메이션페스티벌",
    "subtitle": "제21회 부천국제애니메이션페스티벌 · 2019.10",
    "shortTitle": "21회 부천국제애니메이션페스티벌",
    "date": "2019.10",
    "year": 2019,
    "trophy": "biaf",
    "movies": [
      {
        "id": "maronas_fantastic_tale_2019",
        "title": "환상의 마로나",
        "meta": "안카 다미안 감독 · 2019",
        "awards": "대상 · 관객상",
        "poster": "posters/maronas_fantastic_tale_2019.jpg"
      },
      {
        "id": "the_swallows_of_kabul_2019",
        "title": "The Swallows of Kabul",
        "meta": "자부 브레이트만 · Éléa Gobbé-Mévellec · 2019",
        "awards": "심사위원상",
        "poster": "posters/the_swallows_of_kabul_2019.jpg"
      },
      {
        "id": "checkered_ninja_2018",
        "title": "Checkered Ninja",
        "meta": "Thorbjørn Christoffersen · 안데르스 마테센 · 2018",
        "awards": "우수상",
        "poster": "posters/checkered_ninja_2018.jpg"
      }
    ]
  },
  {
    "id": "biaf-20",
    "title": "20 부천국제애니메이션페스티벌",
    "subtitle": "제22회 부천국제애니메이션페스티벌 · 2020.10",
    "shortTitle": "22회 부천국제애니메이션페스티벌",
    "date": "2020.10",
    "year": 2020,
    "trophy": "biaf",
    "movies": [
      {
        "id": "children_of_the_sea_2019",
        "title": "해수의 아이",
        "meta": "와타나베 아유무 감독 · 2019",
        "awards": "대상",
        "poster": "posters/children_of_the_sea_2019.jpg"
      },
      {
        "id": "calamity_a_childhood_of_martha_jane_cannary_2020",
        "title": "캘러미티 제인 (Calamity, a Childhood of Martha Jane Cannary)",
        "meta": "Rémi Chayé 감독 · 2020",
        "awards": "심사위원상",
        "poster": "posters/calamity_a_childhood_of_martha_jane_cannary_2020.jpg"
      },
      {
        "id": "my_favorite_war_2020",
        "title": "My Favorite War",
        "meta": "Ilze Burkovska Jacobsen 감독 · 2020",
        "awards": "우수상",
        "poster": "posters/my_favorite_war_2020.jpg"
      },
      {
        "id": "true_north_2020",
        "title": "True North",
        "meta": "Eiji Han Shimizu 감독 · 2020",
        "awards": "우수상",
        "poster": "posters/true_north_2020.jpg"
      },
      {
        "id": "promare_2019",
        "title": "프로메어",
        "meta": "이마이시 히로유키 감독 · 2019",
        "awards": "관객상",
        "poster": "posters/promare_2019.jpg"
      }
    ]
  },
  {
    "id": "biaf-21",
    "title": "21 부천국제애니메이션페스티벌",
    "subtitle": "제23회 부천국제애니메이션페스티벌 · 2021.10",
    "shortTitle": "23회 부천국제애니메이션페스티벌",
    "date": "2021.10",
    "year": 2021,
    "trophy": "biaf",
    "movies": [
      {
        "id": "the_crossing_2021",
        "title": "남매의 경계선 (The Crossing)",
        "meta": "Florence Miailhe 감독 · 2021",
        "awards": "대상 · 관객상",
        "poster": ""
      },
      {
        "id": "my_sunny_maad_2021",
        "title": "마이 써니 마드 (My Sunny Maad)",
        "meta": "미카엘라 파블라토바 감독 · 2021",
        "awards": "심사위원상",
        "poster": "posters/my_sunny_maad_2021.jpg"
      },
      {
        "id": "inu_oh_2021",
        "title": "견왕",
        "meta": "유아사 마사아키 감독 · 2021",
        "awards": "우수상",
        "poster": "posters/inu_oh_2021.jpg"
      },
      {
        "id": "archipelago_2021",
        "title": "Archipelago",
        "meta": "Félix Dufour-Laperrière 감독 · 2021",
        "awards": "우수상",
        "poster": ""
      }
    ]
  },
  {
    "id": "biaf-22",
    "title": "22 부천국제애니메이션페스티벌",
    "subtitle": "제24회 부천국제애니메이션페스티벌 · 2022.10",
    "shortTitle": "24회 부천국제애니메이션페스티벌",
    "date": "2022.10",
    "year": 2022,
    "trophy": "biaf",
    "movies": [
      {
        "id": "no_dogs_or_italians_allowed_2022",
        "title": "개와 이탈리아 사람은 출입할 수 없음 (No Dogs or Italians Allowed)",
        "meta": "Alain Ughetto 감독 · 2022",
        "awards": "대상",
        "poster": "posters/no_dogs_or_italians_allowed_2022.jpg"
      },
      {
        "id": "dozens_of_norths_2022",
        "title": "북쪽 나라에서 (Dozens of Norths)",
        "meta": "야마무라 코지 감독 · 2022",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "my_love_affair_with_marriage_2022",
        "title": "My Love Affair with Marriage",
        "meta": "Signe Baumane 감독 · 2022",
        "awards": "우수상",
        "poster": "posters/my_love_affair_with_marriage_2022.jpg"
      },
      {
        "id": "perlimps_2022",
        "title": "반딧불이의 숲",
        "meta": "Alê Abreu 감독 · 2022",
        "awards": "우수상",
        "poster": "posters/perlimps_2022.jpg"
      },
      {
        "id": "little_nicholas_happy_as_can_be_2022",
        "title": "꼬마 니콜라 (Little Nicholas: Happy As Can Be)",
        "meta": "Amandine Fredon · Benjamin Massoubre · 2022",
        "awards": "관객상",
        "poster": "posters/little_nicholas_happy_as_can_be_2022.jpg"
      }
    ]
  },
  {
    "id": "biaf-23",
    "title": "23 부천국제애니메이션페스티벌",
    "subtitle": "제25회 부천국제애니메이션페스티벌 · 2023.10",
    "shortTitle": "25회 부천국제애니메이션페스티벌",
    "date": "2023.10",
    "year": 2023,
    "trophy": "biaf",
    "movies": [
      {
        "id": "chicken_for_linda_2023",
        "title": "치킨 포 린다! (Chicken for Linda!)",
        "meta": "Chiara Malta · Sébastien Laudenbach · 2023",
        "awards": "대상",
        "poster": "posters/chicken_for_linda_2023.jpg"
      },
      {
        "id": "the_siren_2023",
        "title": "사이렌 (The Siren)",
        "meta": "Sepideh Farsi 감독 · 2023",
        "awards": "심사위원상",
        "poster": "posters/the_siren_2023.jpg"
      },
      {
        "id": "sirocco_and_the_kingdom_of_the_winds_2023",
        "title": "시로코와 바람의 왕국 (Sirocco and the Kingdom of the Winds)",
        "meta": "브누아 슈 감독 · 2023",
        "awards": "우수상",
        "poster": "posters/sirocco_and_the_kingdom_of_the_winds_2023.jpg"
      },
      {
        "id": "mars_express_2023",
        "title": "마스 익스프레스 (Mars Express)",
        "meta": "Jérémie Périn 감독 · 2023",
        "awards": "우수상",
        "poster": "posters/mars_express_2023.jpg"
      },
      {
        "id": "robot_dreams_2023",
        "title": "로봇 드림",
        "meta": "Pablo Berger 감독 · 2023",
        "awards": "관객상",
        "poster": "posters/robot_dreams_2023.jpg"
      }
    ]
  },
  {
    "id": "biaf-24",
    "title": "24 부천국제애니메이션페스티벌",
    "subtitle": "제26회 부천국제애니메이션페스티벌 · 2024.10",
    "shortTitle": "26회 부천국제애니메이션페스티벌",
    "date": "2024.10",
    "year": 2024,
    "trophy": "biaf",
    "movies": [
      {
        "id": "memoir_of_a_snail_2024",
        "title": "달팽이의 회고록",
        "meta": "Adam Elliot 감독 · 2024",
        "awards": "대상",
        "poster": "posters/memoir_of_a_snail_2024.jpg"
      },
      {
        "id": "your_letter_2024",
        "title": "연의 편지",
        "meta": "김용환 감독 · 2024",
        "awards": "심사위원상",
        "poster": "posters/your_letter_2024.jpg"
      },
      {
        "id": "a_boat_in_the_garden_2024",
        "title": "정원의 보트 (A Boat in the Garden)",
        "meta": "Jean-François Laguionie 감독 · 2024",
        "awards": "우수상",
        "poster": "posters/a_boat_in_the_garden_2024.jpg"
      },
      {
        "id": "trapezium_2024",
        "title": "트라페지움 (Trapezium)",
        "meta": "Masahiro Shinohara 감독 · 2024",
        "awards": "우수상",
        "poster": ""
      },
      {
        "id": "gridman_universe_2023",
        "title": "그리드맨 유니버스",
        "meta": "Akira Amemiya 감독 · 2023",
        "awards": "관객상",
        "poster": "posters/gridman_universe_2023.jpg"
      }
    ]
  },
  {
    "id": "biaf-25",
    "title": "25 부천국제애니메이션페스티벌",
    "subtitle": "제27회 부천국제애니메이션페스티벌 · 2025.10",
    "shortTitle": "27회 부천국제애니메이션페스티벌",
    "date": "2025.10",
    "year": 2025,
    "trophy": "biaf",
    "movies": [
      {
        "id": "little_amelie_or_the_character_of_rain_2025",
        "title": "리틀 아멜리 (Little Amélie or the Character of Rain)",
        "meta": "Maïlys Vallade · Liane-Cho Han · 2025",
        "awards": "대상",
        "poster": "posters/little_amelie_or_the_character_of_rain_2025.jpg"
      },
      {
        "id": "dandelions_odyssey_2025",
        "title": "민들레의 오디세이 (Dandelion's Odyssey)",
        "meta": "Momoko Seto 감독 · 2025",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "a_story_about_fire_2025",
        "title": "불의 원숭이, 란비와 (A Story About Fire)",
        "meta": "Li Wenyu 감독 · 2025",
        "awards": "우수상",
        "poster": "posters/a_story_about_fire_2025.jpg"
      },
      {
        "id": "zombie_land_saga_yumeginga_paradise_2025",
        "title": "좀비 랜드 사가: 유메긴가 파라다이스",
        "meta": "우다 고노스케 · 사토 다케루 · 이시다 다카후미 · 2025",
        "awards": "관객상",
        "poster": "posters/zombie_land_saga_yumeginga_paradise_2025.jpg"
      }
    ]
  },
  {
    "id": "biaf-26",
    "title": "26 부천국제애니메이션페스티벌",
    "subtitle": "제28회 부천국제애니메이션페스티벌 · 2026.10",
    "shortTitle": "28회 부천국제애니메이션페스티벌",
    "date": "2026.10",
    "year": 2026,
    "trophy": "biaf",
    "movies": [
      {
        "id": "tangles_2026",
        "title": "탱글스 (Tangles)",
        "meta": "Leah Nelson 감독 · 2026",
        "awards": "대상",
        "poster": "posters/tangles_2026.jpg"
      },
      {
        "id": "heart_of_darkness_2025",
        "title": "암흑의 핵심 (Heart of Darkness)",
        "meta": "Rogério Nunes 감독 · 2025",
        "awards": "심사위원상",
        "poster": ""
      },
      {
        "id": "blaise_2026",
        "title": "블레즈 (Blaise)",
        "meta": "Jean-Paul Guigue · Dimitri Planchon · 2026",
        "awards": "우수상",
        "poster": ""
      },
      {
        "id": "sound_euphonium_the_final_movie_2026",
        "title": "최종악장 울려라! 유포니엄",
        "meta": "오가와 타이치 감독 · 2026",
        "awards": "관객상",
        "poster": ""
      },
      {
        "id": "chimney_town_frozen_in_time_2026",
        "title": "굴뚝마을의 푸펠: 약속의 시계탑 (Chimney Town: Frozen in Time)",
        "meta": "히로타 유스케 감독 · 2026",
        "awards": "심사위원 특별언급",
        "poster": ""
      }
    ]
  },
  {
    "id": "annie-92",
    "title": "92 애니상",
    "subtitle": "제20회 애니상 · 1992.11",
    "shortTitle": "20회 애니상",
    "date": "1992.11",
    "year": 1992,
    "trophy": "annie",
    "movies": [
      {
        "id": "beauty_and_the_beast_1991",
        "title": "미녀와 야수",
        "meta": "커크 와이즈 · 게리 트러스데일 감독 · 1991",
        "awards": "장편애니메이션상",
        "poster": "posters/beauty_and_the_beast_1991.jpg"
      }
    ]
  },
  {
    "id": "annie-93",
    "title": "93 애니상",
    "subtitle": "제21회 애니상 · 1993.11",
    "shortTitle": "21회 애니상",
    "date": "1993.11",
    "year": 1993,
    "trophy": "annie",
    "movies": [
      {
        "id": "aladdin_1992",
        "title": "알라딘",
        "meta": "존 머스커 · 론 클레먼츠 · 1992",
        "awards": "장편애니메이션상",
        "poster": "posters/aladdin_1992.jpg"
      }
    ]
  },
  {
    "id": "annie-94",
    "title": "94 애니상",
    "subtitle": "제22회 애니상 · 1994.11",
    "shortTitle": "22회 애니상",
    "date": "1994.11",
    "year": 1994,
    "trophy": "annie",
    "movies": [
      {
        "id": "the_lion_king_1994",
        "title": "라이온 킹",
        "meta": "로저 알러스 · 롭 민코프 감독 · 1994",
        "awards": "장편애니메이션상",
        "poster": "posters/the_lion_king_1994.jpg"
      }
    ]
  },
  {
    "id": "annie-95",
    "title": "95 애니상",
    "subtitle": "제23회 애니상 · 1995.11",
    "shortTitle": "23회 애니상",
    "date": "1995.11",
    "year": 1995,
    "trophy": "annie",
    "movies": [
      {
        "id": "pocahontas_1995",
        "title": "포카혼타스",
        "meta": "Mike Gabriel · 에릭 골드버그 · 1995",
        "awards": "장편애니메이션상",
        "poster": "posters/pocahontas_1995.jpg"
      }
    ]
  },
  {
    "id": "annie-96",
    "title": "96 애니상",
    "subtitle": "제24회 애니상 · 1996.11",
    "shortTitle": "24회 애니상",
    "date": "1996.11",
    "year": 1996,
    "trophy": "annie",
    "movies": [
      {
        "id": "toy_story_1995",
        "title": "토이 스토리",
        "meta": "존 래시터 감독 · 1995",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/toy_story_1995.jpg"
      }
    ]
  },
  {
    "id": "annie-97",
    "title": "97 애니상",
    "subtitle": "제25회 애니상 · 1997.11",
    "shortTitle": "25회 애니상",
    "date": "1997.11",
    "year": 1997,
    "trophy": "annie",
    "movies": [
      {
        "id": "cats_dont_dance_1997",
        "title": "고양이 댄스",
        "meta": "마크 딘달 감독 · 1997",
        "awards": "장편애니메이션상",
        "poster": "posters/cats_dont_dance_1997.jpg"
      },
      {
        "id": "hercules_1997",
        "title": "헤라클레스",
        "meta": "존 머스커 · 론 클레먼츠 · 1997",
        "awards": "감독상",
        "poster": "posters/hercules_1997.jpg"
      }
    ]
  },
  {
    "id": "annie-98",
    "title": "98 애니상",
    "subtitle": "제26회 애니상 · 1998.11",
    "shortTitle": "26회 애니상",
    "date": "1998.11",
    "year": 1998,
    "trophy": "annie",
    "movies": [
      {
        "id": "mulan_1998",
        "title": "뮬란",
        "meta": "배리 쿡 · Tony Bancroft · 1998",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/mulan_1998.jpg"
      }
    ]
  },
  {
    "id": "annie-99",
    "title": "99 애니상",
    "subtitle": "제27회 애니상 · 1999.11",
    "shortTitle": "27회 애니상",
    "date": "1999.11",
    "year": 1999,
    "trophy": "annie",
    "movies": [
      {
        "id": "the_iron_giant_1999",
        "title": "아이언 자이언트",
        "meta": "브래드 버드 감독 · 1999",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/the_iron_giant_1999.jpg"
      }
    ]
  },
  {
    "id": "annie-00",
    "title": "00 애니상",
    "subtitle": "제28회 애니상 · 2000.11",
    "shortTitle": "28회 애니상",
    "date": "2000.11",
    "year": 2000,
    "trophy": "annie",
    "movies": [
      {
        "id": "toy_story_2_1999",
        "title": "토이 스토리 2",
        "meta": "존 래시터, 리 언크리치, 애쉬 브래넌 감독 · 1999",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/toy_story_2_1999.jpg"
      }
    ]
  },
  {
    "id": "annie-01",
    "title": "01 애니상",
    "subtitle": "제29회 애니상 · 2001.11",
    "shortTitle": "29회 애니상",
    "date": "2001.11",
    "year": 2001,
    "trophy": "annie",
    "movies": [
      {
        "id": "shrek_2001",
        "title": "슈렉",
        "meta": "앤드루 애덤슨 · 비키 젠슨 감독 · 2001",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/shrek_2001.jpg"
      }
    ]
  },
  {
    "id": "annie-03",
    "title": "03 애니상",
    "subtitle": "제30회 애니상 · 2003.02",
    "shortTitle": "30회 애니상",
    "date": "2003.02",
    "year": 2003,
    "trophy": "annie",
    "movies": [
      {
        "id": "spirited_away_2001",
        "title": "센과 치히로의 행방불명",
        "meta": "미야자키 하야오 감독 · 2001",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/spirited_away_2001.jpg"
      }
    ]
  },
  {
    "id": "annie-04",
    "title": "04 애니상",
    "subtitle": "제31회 애니상 · 2004.02",
    "shortTitle": "31회 애니상",
    "date": "2004.02",
    "year": 2004,
    "trophy": "annie",
    "movies": [
      {
        "id": "finding_nemo_2003",
        "title": "니모를 찾아서",
        "meta": "앤드루 스탠턴 · 리 언크리치 감독 · 2003",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/finding_nemo_2003.jpg"
      }
    ]
  },
  {
    "id": "annie-05",
    "title": "05 애니상",
    "subtitle": "제32회 애니상 · 2005.01",
    "shortTitle": "32회 애니상",
    "date": "2005.01",
    "year": 2005,
    "trophy": "annie",
    "movies": [
      {
        "id": "the_incredibles_2004",
        "title": "인크레더블",
        "meta": "브래드 버드 감독 · 2004",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/the_incredibles_2004.jpg"
      }
    ]
  },
  {
    "id": "annie-06",
    "title": "06 애니상",
    "subtitle": "제33회 애니상 · 2006.02",
    "shortTitle": "33회 애니상",
    "date": "2006.02",
    "year": 2006,
    "trophy": "annie",
    "movies": [
      {
        "id": "wallace_gromit_the_curse_of_the_were_rabbit_2005",
        "title": "월리스와 그로밋: 거대 토끼의 저주",
        "meta": "닉 파크 · Steve Box 감독 · 2005",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/wallace_gromit_the_curse_of_the_were_rabbit_2005.jpg"
      }
    ]
  },
  {
    "id": "annie-07",
    "title": "07 애니상",
    "subtitle": "제34회 애니상 · 2007.02",
    "shortTitle": "34회 애니상",
    "date": "2007.02",
    "year": 2007,
    "trophy": "annie",
    "movies": [
      {
        "id": "cars_2006",
        "title": "카",
        "meta": "존 래시터 · 조 랜프트 감독 · 2006",
        "awards": "장편애니메이션상",
        "poster": "posters/cars_2006.jpg"
      },
      {
        "id": "over_the_hedge_2006",
        "title": "헷지",
        "meta": "팀 존슨 · 캐리 커크패트릭 · 2006",
        "awards": "감독상",
        "poster": "posters/over_the_hedge_2006.jpg"
      },
      {
        "id": "flushed_away_2006",
        "title": "플러쉬",
        "meta": "데이비드 바워스 · 샘 펠 · 2006",
        "awards": "각본상",
        "poster": "posters/flushed_away_2006.jpg"
      }
    ]
  },
  {
    "id": "annie-08",
    "title": "08 애니상",
    "subtitle": "제35회 애니상 · 2008.02",
    "shortTitle": "35회 애니상",
    "date": "2008.02",
    "year": 2008,
    "trophy": "annie",
    "movies": [
      {
        "id": "ratatouille_2007",
        "title": "라따뚜이",
        "meta": "브래드 버드 · 얀 핀카바 감독 · 2007",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/ratatouille_2007.jpg"
      }
    ]
  },
  {
    "id": "annie-09",
    "title": "09 애니상",
    "subtitle": "제36회 애니상 · 2009.01",
    "shortTitle": "36회 애니상",
    "date": "2009.01",
    "year": 2009,
    "trophy": "annie",
    "movies": [
      {
        "id": "kung_fu_panda_2008",
        "title": "쿵푸 팬더",
        "meta": "존 스티븐슨 · 마크 오스본 · 2008",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/kung_fu_panda_2008.jpg"
      }
    ]
  },
  {
    "id": "annie-10",
    "title": "10 애니상",
    "subtitle": "제37회 애니상 · 2010.02",
    "shortTitle": "37회 애니상",
    "date": "2010.02",
    "year": 2010,
    "trophy": "annie",
    "movies": [
      {
        "id": "up_2009",
        "title": "업",
        "meta": "피트 닥터 · 밥 피터슨 감독 · 2009",
        "awards": "장편애니메이션상 · 감독상",
        "poster": "posters/up_2009.jpg"
      },
      {
        "id": "fantastic_mr_fox_2009",
        "title": "판타스틱 Mr. 폭스",
        "meta": "웨스 앤더슨 감독 · 2009",
        "awards": "각본상",
        "poster": "posters/fantastic_mr_fox_2009.jpg"
      }
    ]
  },
  {
    "id": "annie-11",
    "title": "11 애니상",
    "subtitle": "제38회 애니상 · 2011.02",
    "shortTitle": "38회 애니상",
    "date": "2011.02",
    "year": 2011,
    "trophy": "annie",
    "movies": [
      {
        "id": "how_to_train_your_dragon_2010",
        "title": "드래곤 길들이기",
        "meta": "딘 드블로와 · 크리스 샌더스 · 2010",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/how_to_train_your_dragon_2010.jpg"
      }
    ]
  },
  {
    "id": "annie-12",
    "title": "12 애니상",
    "subtitle": "제39회 애니상 · 2012.02",
    "shortTitle": "39회 애니상",
    "date": "2012.02",
    "year": 2012,
    "trophy": "annie",
    "movies": [
      {
        "id": "rango_2011",
        "title": "랭고",
        "meta": "고어 버빈스키 감독 · 2011",
        "awards": "장편애니메이션상 · 각본상",
        "poster": "posters/rango_2011.jpg"
      },
      {
        "id": "kung_fu_panda_2_2011",
        "title": "쿵푸 팬더 2",
        "meta": "여인영 감독 · 2011",
        "awards": "감독상",
        "poster": "posters/kung_fu_panda_2_2011.jpg"
      }
    ]
  },
  {
    "id": "annie-13",
    "title": "13 애니상",
    "subtitle": "제40회 애니상 · 2013.02",
    "shortTitle": "40회 애니상",
    "date": "2013.02",
    "year": 2013,
    "trophy": "annie",
    "movies": [
      {
        "id": "wreck_it_ralph_2012",
        "title": "주먹왕 랄프",
        "meta": "리치 무어 감독 · 2012",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/wreck_it_ralph_2012.jpg"
      }
    ]
  },
  {
    "id": "annie-14",
    "title": "14 애니상",
    "subtitle": "제41회 애니상 · 2014.02",
    "shortTitle": "41회 애니상",
    "date": "2014.02",
    "year": 2014,
    "trophy": "annie",
    "movies": [
      {
        "id": "frozen_2013",
        "title": "겨울왕국",
        "meta": "크리스 벅 · 제니퍼 리 감독 · 2013",
        "awards": "장편애니메이션상 · 감독상",
        "poster": "posters/frozen_2013.jpg"
      },
      {
        "id": "the_wind_rises_2013",
        "title": "바람이 분다",
        "meta": "미야자키 하야오 감독 · 2013",
        "awards": "각본상",
        "poster": "posters/the_wind_rises_2013.jpg"
      }
    ]
  },
  {
    "id": "annie-15",
    "title": "15 애니상",
    "subtitle": "제42회 애니상 · 2015.01",
    "shortTitle": "42회 애니상",
    "date": "2015.01",
    "year": 2015,
    "trophy": "annie",
    "movies": [
      {
        "id": "how_to_train_your_dragon_2_2014",
        "title": "드래곤 길들이기 2",
        "meta": "딘 드블로와 감독 · 2014",
        "awards": "장편애니메이션상 · 감독상",
        "poster": "posters/how_to_train_your_dragon_2_2014.jpg"
      },
      {
        "id": "the_lego_movie_2014",
        "title": "레고 무비",
        "meta": "필 로드 · Christopher Miller 감독 · 2014",
        "awards": "각본상",
        "poster": "posters/the_lego_movie_2014.jpg"
      }
    ]
  },
  {
    "id": "annie-16",
    "title": "16 애니상",
    "subtitle": "제43회 애니상 · 2016.02",
    "shortTitle": "43회 애니상",
    "date": "2016.02",
    "year": 2016,
    "trophy": "annie",
    "movies": [
      {
        "id": "inside_out_2015",
        "title": "인사이드 아웃",
        "meta": "피트 닥터 · 로니 델카르멘 감독 · 2015",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/inside_out_2015.jpg"
      },
      {
        "id": "boy_and_the_world_2013",
        "title": "소년, 세상을 만나다",
        "meta": "Alê Abreu 감독 · 2013",
        "awards": "독립장편상",
        "poster": "posters/boy_and_the_world_2013.jpg"
      }
    ]
  },
  {
    "id": "annie-17",
    "title": "17 애니상",
    "subtitle": "제44회 애니상 · 2017.02",
    "shortTitle": "44회 애니상",
    "date": "2017.02",
    "year": 2017,
    "trophy": "annie",
    "movies": [
      {
        "id": "zootopia_2016",
        "title": "주토피아",
        "meta": "바이런 하워드 · 리치 무어 · 재러드 부시 감독 · 2016",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/zootopia_2016.jpg"
      },
      {
        "id": "the_red_turtle_2016",
        "title": "붉은 거북",
        "meta": "미하엘 뒤독 더빗 감독 · 2016",
        "awards": "독립장편상",
        "poster": "posters/the_red_turtle_2016.jpg"
      }
    ]
  },
  {
    "id": "annie-18",
    "title": "18 애니상",
    "subtitle": "제45회 애니상 · 2018.02",
    "shortTitle": "45회 애니상",
    "date": "2018.02",
    "year": 2018,
    "trophy": "annie",
    "movies": [
      {
        "id": "coco_2017",
        "title": "코코",
        "meta": "리 언크리치 · 에이드리언 몰리나 감독 · 2017",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/coco_2017.jpg"
      },
      {
        "id": "the_breadwinner_2017",
        "title": "더 브레드위너",
        "meta": "노라 투메이 감독 · 2017",
        "awards": "독립장편상",
        "poster": "posters/the_breadwinner_2017.jpg"
      }
    ]
  },
  {
    "id": "annie-19",
    "title": "19 애니상",
    "subtitle": "제46회 애니상 · 2019.02",
    "shortTitle": "46회 애니상",
    "date": "2019.02",
    "year": 2019,
    "trophy": "annie",
    "movies": [
      {
        "id": "spider_man_into_the_spider_verse_2018",
        "title": "스파이더맨: 뉴 유니버스",
        "meta": "피터 램지 · 로드니 로스먼 · Bob Persichetti 감독 · 2018",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/spider_man_into_the_spider_verse_2018.jpg"
      },
      {
        "id": "mirai_2018",
        "title": "미래의 미라이",
        "meta": "호소다 마모루 감독 · 2018",
        "awards": "독립장편상",
        "poster": "posters/mirai_2018.jpg"
      }
    ]
  },
  {
    "id": "annie-20",
    "title": "20 애니상",
    "subtitle": "제47회 애니상 · 2020.01",
    "shortTitle": "47회 애니상",
    "date": "2020.01",
    "year": 2020,
    "trophy": "annie",
    "movies": [
      {
        "id": "klaus_2019",
        "title": "클라우스",
        "meta": "Sergio Pablos 감독 · 2019",
        "awards": "장편애니메이션상 · 감독상",
        "poster": "posters/klaus_2019.jpg"
      },
      {
        "id": "i_lost_my_body_2019",
        "title": "내 몸이 사라졌다",
        "meta": "제레미 클라팽 감독 · 2019",
        "awards": "독립장편상 · 각본상",
        "poster": "posters/i_lost_my_body_2019.jpg"
      }
    ]
  },
  {
    "id": "annie-21",
    "title": "21 애니상",
    "subtitle": "제48회 애니상 · 2021.04",
    "shortTitle": "48회 애니상",
    "date": "2021.04",
    "year": 2021,
    "trophy": "annie",
    "movies": [
      {
        "id": "soul_2020",
        "title": "소울",
        "meta": "피트 닥터 감독 · 2020",
        "awards": "장편애니메이션상 · 각본상",
        "poster": "posters/soul_2020.jpg"
      },
      {
        "id": "wolfwalkers_2020",
        "title": "울프워커스",
        "meta": "톰 무어 · Ross Stewart · 2020",
        "awards": "독립장편상 · 감독상",
        "poster": "posters/wolfwalkers_2020.jpg"
      }
    ]
  },
  {
    "id": "annie-22",
    "title": "22 애니상",
    "subtitle": "제49회 애니상 · 2022.03",
    "shortTitle": "49회 애니상",
    "date": "2022.03",
    "year": 2022,
    "trophy": "annie",
    "movies": [
      {
        "id": "the_mitchells_vs_the_machines_2021",
        "title": "미첼 가족과 기계 전쟁",
        "meta": "Mike Rianda · Jeff Rowe · 2021",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/the_mitchells_vs_the_machines_2021.jpg"
      },
      {
        "id": "flee_2021",
        "title": "나의 집은 어디인가",
        "meta": "Jonas Poher Rasmussen 감독 · 2021",
        "awards": "독립장편상",
        "poster": "posters/flee_2021.jpg"
      }
    ]
  },
  {
    "id": "annie-23",
    "title": "23 애니상",
    "subtitle": "제50회 애니상 · 2023.02",
    "shortTitle": "50회 애니상",
    "date": "2023.02",
    "year": 2023,
    "trophy": "annie",
    "movies": [
      {
        "id": "guillermo_del_toro_s_pinocchio_2022",
        "title": "피노키오",
        "meta": "기예르모 델 토로 · 마크 거스태프슨 감독 · 2022",
        "awards": "장편애니메이션상 · 감독상",
        "poster": "posters/guillermo_del_toro_s_pinocchio_2022.jpg"
      },
      {
        "id": "marcel_the_shell_with_shoes_on_2021",
        "title": "마르셀, 신발 신은 조개",
        "meta": "Dean Fleischer Camp 감독 · 2021",
        "awards": "독립장편상 · 각본상",
        "poster": "posters/marcel_the_shell_with_shoes_on_2021.jpg"
      }
    ]
  },
  {
    "id": "annie-24",
    "title": "24 애니상",
    "subtitle": "제51회 애니상 · 2024.02",
    "shortTitle": "51회 애니상",
    "date": "2024.02",
    "year": 2024,
    "trophy": "annie",
    "movies": [
      {
        "id": "spider_man_across_the_spider_verse_2023",
        "title": "스파이더맨: 어크로스 더 스파이더버스",
        "meta": "조아킹 두스산투스 · Kemp Powers · Justin K. Thompson · 2023",
        "awards": "장편애니메이션상 · 감독상",
        "poster": "posters/spider_man_across_the_spider_verse_2023.jpg"
      },
      {
        "id": "robot_dreams_2023",
        "title": "로봇 드림",
        "meta": "Pablo Berger 감독 · 2023",
        "awards": "독립장편상",
        "poster": "posters/robot_dreams_2023.jpg"
      },
      {
        "id": "nimona_2023",
        "title": "니모나",
        "meta": "Nick Bruno · Troy Quane · 2023",
        "awards": "각본상",
        "poster": "posters/nimona_2023.jpg"
      }
    ]
  },
  {
    "id": "annie-25",
    "title": "25 애니상",
    "subtitle": "제52회 애니상 · 2025.02",
    "shortTitle": "52회 애니상",
    "date": "2025.02",
    "year": 2025,
    "trophy": "annie",
    "movies": [
      {
        "id": "the_wild_robot_2024",
        "title": "와일드 로봇",
        "meta": "크리스 샌더스 감독 · 2024",
        "awards": "장편애니메이션상 · 감독상",
        "poster": "posters/the_wild_robot_2024.jpg"
      },
      {
        "id": "flow_2024",
        "title": "플로우",
        "meta": "긴츠 질발로디스 감독 · 2024",
        "awards": "독립장편상 · 각본상",
        "poster": "posters/flow_2024.jpg"
      }
    ]
  },
  {
    "id": "annie-26",
    "title": "26 애니상",
    "subtitle": "제53회 애니상 · 2026.02",
    "shortTitle": "53회 애니상",
    "date": "2026.02",
    "year": 2026,
    "trophy": "annie",
    "movies": [
      {
        "id": "kpop_demon",
        "title": "케이팝 데몬 헌터스",
        "meta": "매기 강 · 크리스 애펠한스 · 2025",
        "awards": "장편애니메이션상 · 감독상 · 각본상",
        "poster": "posters/kpop_demon.jpg"
      },
      {
        "id": "arco_2025",
        "title": "아르코",
        "meta": "위고 비앵브뉘 감독 · 2025",
        "awards": "독립장편상",
        "poster": "posters/arco_2025.jpg"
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

/**
 * 연도 내림차순(같은 연도면 최신 수상일 순)으로 정렬한 영화제 목록.
 * 단, 서울독립영화제(siff)는 각 연도 안에서 항상 맨 마지막에 둔다(나머지 영화제 순서는 그대로).
 */
export function getFestivalsSorted(): Festival[] {
  return [...FESTIVALS].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    const aSiff = a.trophy === "siff";
    const bSiff = b.trophy === "siff";
    if (aSiff !== bSiff) return aSiff ? 1 : -1;
    return b.date.localeCompare(a.date);
  });
}

/** 데이터에 있는 수상 연도 목록 (내림차순) 예: [2026, 2025] */
export function getFestivalYears(): number[] {
  const years = new Set<number>();
  for (const festival of FESTIVALS) years.add(festival.year);
  return Array.from(years).sort((a, b) => b - a);
}
