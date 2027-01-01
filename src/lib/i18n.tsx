"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/**
 * AWARDSEEN 1단계 UI 언어 토글 (KOR / ENG) — 가벼운 클라이언트 전용 i18n.
 *
 * - 외부 패키지 없이 React Context + localStorage(`awardseen_lang`) 만 쓴다.
 * - SSR 과 첫 클라이언트 렌더는 항상 한국어(`ko`)로 그려 하이드레이션 불일치가 없고,
 *   마운트 뒤 useEffect 에서 localStorage 값을 읽어 영어로 전환한다.
 * - 기존 한국어 URL·메타데이터·JSON-LD·데이터(festivals.ts 등)는 전혀 건드리지 않는다.
 * - 번역 사전(EN)은 "한국어 원문(자리표시자 {name} 포함)" → "영어 문장" 매핑이다.
 *   `t("총 {n}편", { n: 12 })` 처럼 쓰면 ko 에서는 "총 12편", en 에서는 "12 films" 가 된다.
 */

export type Lang = "ko" | "en";

export const LANG_STORAGE_KEY = "awardseen_lang";

/* ============================================================
   영화제·시상식 30개 시리즈 — 공식 영문명 · 짧은 이름 · 한 줄 소개
   (festival-series.ts 의 한국어 name/shortLabel/description 을 바꾸지 않고
    화면에서만 slug 로 영문을 골라 쓴다)
   ============================================================ */
export const SERIES_EN: Record<
  string,
  { name: string; shortLabel: string; description: string }
> = {
  bluedragon: {
    name: "Blue Dragon Film Awards",
    shortLabel: "Blue Dragon",
    description:
      "Korea's leading popular film awards, honoring the year's Korean cinema.",
  },
  buil: {
    name: "Buil Film Awards",
    shortLabel: "Buil",
    description: "Korean film awards founded in 1958 and held in Busan.",
  },
  venice: {
    name: "Venice Film Festival",
    shortLabel: "Venice",
    description:
      "The world's oldest international film festival — top prize: the Golden Lion.",
  },
  cannes: {
    name: "Cannes Film Festival",
    shortLabel: "Cannes",
    description:
      "The world's most prestigious film festival, held in Cannes, France — top prize: the Palme d'Or.",
  },
  baeksang: {
    name: "Baeksang Arts Awards",
    shortLabel: "Baeksang",
    description:
      "Korea's comprehensive arts awards spanning television, film and theatre.",
  },
  oscar: {
    name: "Academy Awards",
    shortLabel: "Oscars",
    description:
      "Presented by the Academy of Motion Picture Arts and Sciences — the world's most prestigious film prize.",
  },
  berlin: {
    name: "Berlin International Film Festival",
    shortLabel: "Berlin",
    description:
      "One of Europe's three major festivals, held in Berlin — top prize: the Golden Bear.",
  },
  globes: {
    name: "Golden Globe Awards",
    shortLabel: "Globes",
    description:
      "Film and TV awards from the Hollywood Foreign Press Association — a bellwether for the Oscars.",
  },
  bafta: {
    name: "BAFTA Film Awards",
    shortLabel: "BAFTA",
    description:
      "Film awards presented by the British Academy of Film and Television Arts.",
  },
  daejong: {
    name: "Grand Bell Awards",
    shortLabel: "Grand Bell",
    description:
      "One of Korea's flagship film awards, honoring Korean cinema since 1962.",
  },
  biff: {
    name: "Busan International Film Festival",
    shortLabel: "Busan",
    description:
      "Asia's largest international film festival, held every autumn in Busan.",
  },
  sundance: {
    name: "Sundance Film Festival",
    shortLabel: "Sundance",
    description:
      "America's biggest independent film festival, held in Utah — a launchpad for new directors.",
  },
  tiff: {
    name: "Toronto International Film Festival",
    shortLabel: "Toronto",
    description:
      "The world's largest audience-driven international film festival, held in Toronto, Canada.",
  },
  tokyo: {
    name: "Tokyo International Film Festival",
    shortLabel: "Tokyo",
    description:
      "Asia's major international film festival, held in Tokyo — top prize: the Tokyo Grand Prix.",
  },
  jiff: {
    name: "Jeonju International Film Festival",
    shortLabel: "Jeonju",
    description:
      "Jeonju's international film festival championing independent and alternative cinema.",
  },
  bifan: {
    name: "Bucheon International Fantastic Film Festival",
    shortLabel: "BiFan",
    description:
      "An international festival in Bucheon focused on fantastic, horror and sci-fi films.",
  },
  siff: {
    name: "Seoul Independent Film Festival",
    shortLabel: "SIFF",
    description:
      "Korea's leading independent film festival, discovering new Korean indie films and directors.",
  },
  locarno: {
    name: "Locarno Film Festival",
    shortLabel: "Locarno",
    description:
      "An international film festival held in Locarno, Switzerland — top prize: the Golden Leopard.",
  },
  kafcc: {
    name: "Korean Association of Film Critics Awards",
    shortLabel: "KAFCC",
    description:
      "Film criticism awards given by the Korean Association of Film Critics, known as the Youngpyeong Awards.",
  },
  nyfcc: {
    name: "New York Film Critics Circle Awards",
    shortLabel: "NYFCC",
    description:
      "Critics' awards honoring the year's best in film, chosen by the New York Film Critics Circle.",
  },
  lafca: {
    name: "Los Angeles Film Critics Association Awards",
    shortLabel: "LAFCA",
    description:
      "Year-end critics' awards from the Los Angeles Film Critics Association.",
  },
  alfs: {
    name: "London Film Critics' Circle Awards",
    shortLabel: "London",
    description:
      "Awards from the London Film Critics' Circle for the year's best films.",
  },
  nsfc: {
    name: "National Society of Film Critics Awards",
    shortLabel: "NSFC",
    description:
      "The most prestigious critics' award in the U.S., chosen by film critics nationwide.",
  },
  nbr: {
    name: "National Board of Review Awards",
    shortLabel: "NBR",
    description:
      "Awarded by the oldest film criticism body in the U.S., founded in 1909.",
  },
  annecy: {
    name: "Annecy International Animation Film Festival",
    shortLabel: "Annecy",
    description:
      "The world's most prestigious animation film festival, held in Annecy, France — top prize: the Cristal for a Feature Film.",
  },
  biaf: {
    name: "Bucheon International Animation Festival",
    shortLabel: "BIAF",
    description:
      "An international animation film festival in Bucheon, Gyeonggi — an Academy-accredited festival.",
  },
  annie: {
    name: "Annie Awards",
    shortLabel: "Annie",
    description:
      "Animation awards presented by ASIFA-Hollywood, known as the Annie Awards.",
  },
  goldenhorse: {
    name: "Golden Horse Awards",
    shortLabel: "Golden Horse",
    description:
      "The Chinese-language film world's most prestigious awards, held in Taiwan.",
  },
  jpacademy: {
    name: "Japan Academy Film Prize",
    shortLabel: "Japan Acad.",
    description:
      "Japan's leading film awards from the Japan Academy — Picture, Director, Lead Actor & Actress and more.",
  },
  cesar: {
    name: "César Awards",
    shortLabel: "César",
    description:
      "France's leading film awards from the Académie des Arts et Techniques du Cinéma — Picture, Director, Acting and more.",
  },
};

export function seriesName(slug: string, koName: string, lang: Lang): string {
  if (lang === "ko") return koName;
  return SERIES_EN[slug]?.name ?? koName;
}

export function seriesShort(slug: string, koLabel: string, lang: Lang): string {
  if (lang === "ko") return koLabel;
  return SERIES_EN[slug]?.shortLabel ?? koLabel;
}

export function seriesDescription(
  slug: string,
  koDescription: string,
  lang: Lang
): string {
  if (lang === "ko") return koDescription;
  return SERIES_EN[slug]?.description ?? koDescription;
}

/* ============================================================
   회차 표기(예: "47회 청룡영화제", "제47회 청룡영화상 · 2026.11")의
   영화제 이름만 영문 공식명으로 바꾼다. 데이터는 그대로 두고 화면에서만 변환.
   ============================================================ */
const FESTIVAL_NAME_ENTRIES: [string, string][] = (
  [
    ["베니스 국제영화제", "Venice Film Festival"],
  ["베네치아 국제영화제", "Venice Film Festival"],
  ["베를린 국제영화제", "Berlin International Film Festival"],
  ["베를리날레", "Berlin International Film Festival"],
  ["로카르노 국제영화제", "Locarno Film Festival"],
  ["부천국제판타스틱영화제", "Bucheon International Fantastic Film Festival"],
  ["부천국제애니메이션페스티벌", "Bucheon International Animation Festival"],
  ["안시 국제애니메이션영화제", "Annecy International Animation Film Festival"],
  ["한국영화평론가협회상", "Korean Association of Film Critics Awards"],
  ["뉴욕 영화 비평가 협회상", "New York Film Critics Circle Awards"],
  ["LA 영화 비평가 협회상", "Los Angeles Film Critics Association Awards"],
  ["런던 영화 비평가 협회상", "London Film Critics' Circle Awards"],
  ["전미 비평가 협회상", "National Society of Film Critics Awards"],
  ["전미 비평가 위원회상", "National Board of Review Awards"],
  ["영국 아카데미 시상식(BAFTA)", "BAFTA Film Awards"],
  ["백상예술대상 영화부문", "Baeksang Arts Awards (Film)"],
  ["한국청소년단편영화제", "Korea Youth Short Film Festival"],
  ["한국독립단편영화제", "Korea Independent Short Film Festival"],
  ["금관단편영화제", "Golden Crown Short Film Festival"],
  ["금관상영화제", "Golden Crown Film Festival"],
  ["부산국제영화제", "Busan International Film Festival"],
  ["토론토국제영화제", "Toronto International Film Festival"],
  ["도쿄국제영화제", "Tokyo International Film Festival"],
  ["전주국제영화제", "Jeonju International Film Festival"],
  ["서울독립영화제", "Seoul Independent Film Festival"],
  ["선댄스영화제", "Sundance Film Festival"],
  ["대종상영화제", "Grand Bell Awards"],
  ["칸 국제영화제", "Cannes Film Festival"],
  ["칸 영화제", "Cannes Film Festival"],
  ["청룡영화제", "Blue Dragon Film Awards"],
  ["청룡영화상", "Blue Dragon Film Awards"],
  ["부일영화상", "Buil Film Awards"],
  ["백상예술대상", "Baeksang Arts Awards"],
  ["아카데미 시상식", "Academy Awards"],
  ["골든글로브", "Golden Globe Awards"],
  ["영국 BAFTA", "BAFTA Film Awards"],
  ["금마장 시상식", "Golden Horse Awards"],
  ["금마장", "Golden Horse Awards"],
  ["일본아카데미상", "Japan Academy Film Prize"],
  ["세자르상", "César Awards"],
  ["애니상", "Annie Awards"],
    ["오스카", "Academy Awards"],
  ] as [string, string][]
).sort((a, b) => b[0].length - a[0].length);

/** 홈 영화제 카드용 짧은 영문명 — 카드 폭이 좁아 긴 공식명 대신 짧게 보여 준다 */
const FESTIVAL_SHORT_NAME_ENTRIES = (
  [
    ["부천국제판타스틱영화제", "BiFan"],
    ["부천국제애니메이션페스티벌", "BIAF"],
    ["안시 국제애니메이션영화제", "Annecy"],
    ["로카르노 국제영화제", "Locarno"],
    ["베니스 국제영화제", "Venice"],
    ["베를린 국제영화제", "Berlin"],
    ["부산국제영화제", "Busan"],
    ["토론토국제영화제", "Toronto"],
    ["도쿄국제영화제", "Tokyo"],
    ["전주국제영화제", "Jeonju"],
    ["서울독립영화제", "SIFF"],
    ["선댄스영화제", "Sundance"],
    ["대종상영화제", "Grand Bell"],
    ["청룡영화제", "Blue Dragon"],
    ["부일영화상", "Buil"],
    ["백상예술대상", "Baeksang"],
    ["아카데미 시상식", "Oscars"],
    ["골든글로브", "Globes"],
    ["칸 영화제", "Cannes"],
    ["한국영화평론가협회상", "KAFCC"],
    ["뉴욕 영화 비평가 협회상", "NYFCC"],
    ["LA 영화 비평가 협회상", "LAFCA"],
    ["런던 영화 비평가 협회상", "London"],
    ["전미 비평가 협회상", "NSFC"],
    ["전미 비평가 위원회상", "NBR"],
    ["금관상영화제", "Golden Crown"],
    ["금관단편영화제", "Crown Shorts"],
    ["한국청소년단편영화제", "Youth Shorts"],
    ["한국독립단편영화제", "Indie Shorts"],
    ["금마장", "Golden Horse"],
    ["일본아카데미상", "Japan Acad."],
    ["세자르상", "César"],
    ["애니상", "Annie"],
  ] as [string, string][]
).sort((a, b) => b[0].length - a[0].length);

/** 홈 영화제 카드 제목용 — "47회 청룡영화제" → "47th Blue Dragon" (짧은 영문명) */
export function localizeFestivalCardTitle(text: string, lang: Lang): string {
  if (lang === "ko" || !text) return text;
  let out = text;
  for (const [ko, en] of FESTIVAL_SHORT_NAME_ENTRIES) {
    if (out.includes(ko)) out = out.split(ko).join(en);
  }
  out = out.replace(/제\s*(\d+)\s*회/g, (_, n: string) => ordinal(Number(n)));
  out = out.replace(/(\d+)\s*회/g, (_, n: string) => ordinal(Number(n)));
  return out;
}

export function ordinal(n: number): string {
  const rem100 = n % 100;
  if (rem100 >= 11 && rem100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

/** 영화제 회차 제목·부제에 들어 있는 한국어 영화제 이름과 "제N회"/"N회"를 영문으로 바꾼다. */
export function localizeFestivalText(text: string, lang: Lang): string {
  if (lang === "ko" || !text) return text;
  let out = text;
  for (const [ko, en] of FESTIVAL_NAME_ENTRIES) {
    if (out.includes(ko)) out = out.split(ko).join(en);
  }
  // "제47회" → "47th" 를 먼저, 그다음 남은 "47회" → "47th"
  out = out.replace(/제\s*(\d+)\s*회/g, (_, n: string) => ordinal(Number(n)));
  out = out.replace(/(\d+)\s*회/g, (_, n: string) => ordinal(Number(n)));
  return out;
}

/* ============================================================
   영문 번역 사전 — 키: 한국어 원문(자리표시자 {name} 포함), 값: 영어
   ============================================================ */
const EN: Record<string, string> = {
  /* ---- 공통 · 상단바 · 푸터 ---- */
  "주요 메뉴": "Main menu",
  "관리자 회원 현황": "Admin · Member stats",
  "AWARDSEEN 홈으로": "AWARDSEEN home",
  "사이트 안내": "Site links",
  "소개": "About",
  "개인정보처리방침": "Privacy Policy",
  "문의 · master@awardseen.com": "Contact · master@awardseen.com",
  "홈": "Home",
  "본 영화": "Watched",
  "내 기록": "My Log",
  "보고싶은 영화": "Watchlist",
  "저널": "Journal",
  "영화제 해설": "About this festival",
  "관리": "Admin",
  "전체": "All",
  "안 본 영화": "Unwatched",
  "접기": "Collapse",
  "닫기": "Close",
  "저장": "Save",
  "삭제": "Delete",
  "뒤로가기": "Back",
  "뒤로 가기": "Back",
  "맨 위로 이동": "Back to top",
  "나만의 영화기록, 나만의 평가": "Your films. Your ratings.",
  "영화 검색": "Search films",
  "개": "",
  "회원": "Member",

  /* ---- 검색 모달 ---- */
  "수상작 검색": "Search award winners",
  "영화 제목, 감독, 영화제, 수상명 검색":
    "Search by title, director, festival, or award",
  "검색어 지우기": "Clear search",
  "검색 닫기": "Close search",
  "‘{q}’ 검색 결과 · {n}편 / {m}개 수상": "‘{q}’ · {n} films / {m} awards",
  "‘{q}’에 맞는 수상작이 없어요.": "No award winners found for ‘{q}’.",
  "영화 제목·감독·영화제·수상명으로 다시 검색해 보세요.":
    "Try a film title, director, festival, or award name.",
  "보고 싶은 수상작을 찾아보세요. 영화 제목·감독·영화제·수상명으로 검색할 수 있어요.":
    "Find an award winner to watch. Search by film title, director, festival, or award.",
  "로그인하면 검색 결과에서 바로 ‘본 영화’ 체크와 별점을 남길 수 있어요.":
    "Sign in to mark films as watched and rate them right from the results.",
  "영화제 보기 →": "View festival →",
  "{title} 상세 보기": "{title} details",
  "수상작": "Award winner",

  /* ---- 로그인 ---- */
  "로그인": "Login",
  "AWARDSEEN의 별점과 감상평은 다른 사람에게 공개되지 않습니다.":
    "Your ratings and notes on AWARDSEEN are never shown to anyone else.",
  "평균 평점도, 다른 사람의 평가도 없습니다.":
    "No average scores. No one else's ratings.",
  "이 기록은 오롯이 내 영화 취향의 역사입니다.":
    "This record is a history of your own film taste.",
  "타인의 평가에 휘둘리지 않는, 나만의 영화 기록.":
    "Your own film record — untouched by anyone else's ratings.",
  "Google 로그인": "Sign in with Google",
  "카카오 로그인": "Sign in with Kakao",
  "카카오 로그인 창으로 이동하는 중...":
    "Opening the Kakao sign-in window...",
  "Google 로그인 창으로 이동하는 중...":
    "Opening the Google sign-in window...",
  "로그인 창을 열지 못했어요. Supabase Authentication에서 {provider} 로그인이 켜져 있는지 확인해 주세요. ({msg})":
    "Couldn't open the sign-in window. Check that {provider} sign-in is enabled in Supabase Authentication. ({msg})",
  "자세한 순서는 ": "See ",
  "에 정리해 뒀어요.": " for detailed steps.",

  /* ---- 홈 · 히어로 ---- */
  "방금 누른 ": "Saved ",
  "를 내 기록에 저장했어요!": " to your log!",
  "내 기록 보기 →": "View my log →",
  "로그인은 됐지만 방금 누른 영화를 저장하지 못했어요. Supabase SQL Editor에서":
    "You're signed in, but the film you just tapped couldn't be saved. In the Supabase SQL Editor, run",
  "을 실행했는지 확인한 뒤 영화제 화면에서 다시 체크해 주세요.":
    "and then try checking it again from a festival page.",
  "로그인이 취소됐어요. 다시 시도해 주세요.":
    "Sign-in was cancelled. Please try again.",
  "아직 Supabase 환경변수가 설정되지 않았어요. 설정 방법은 README.md를 확인해 주세요.":
    "Supabase environment variables aren't set yet. See README.md for setup.",
  "로그인에 실패했어요. 잠시 후 다시 시도해 주세요.":
    "Sign-in failed. Please try again in a moment.",
  "영화제별 수상작 보기": "Browse winners by festival",
  "{name}, {total}편 중 {done}편 봄": "{name} · {done} of {total} watched",
  "{name}, 수상작 총 {total}편": "{name} · {total} award-winning films",
  "총 {n}편": "{n} films",
  "총 {n}": "Total {n}",
  "{title} {date}, 수상작 총 {total}편":
    "{title} {date} · {total} award-winning films",
  "{title} {date}, {total}편 중 {done}편 봄":
    "{title} {date} · {done} of {total} watched",
  "{year} 수상작": "{year} Winners",
  "수상작중 내가 본 영화는 ?": "Which winners have you seen?",
  "연도 선택": "Select year",
  "더 보기 (+{n}년)": "Show more (+{n} years)",
  "남은 {n}년": "{n} years left",
  "{n}년 더 보기, 남은 {m}년": "Show {n} more years, {m} remaining",
  "{name} 님으로 로그인됨": "Signed in as {name}",
  "오늘의 수상작": "Today's award winner",
  "{label}, {title} — {awards}. 영화 상세 보기":
    "{label}, {title} — {awards}. View film details",
  "{title} 본 영화 체크": "Mark {title} as watched",
  "{title} 본 영화 체크 해제": "Mark {title} as unwatched",
  "지나간 수상작과 다음에 보여 줄 수상작 미리보기":
    "Previously shown and upcoming award winners",
  "{title} — 누르면 이 작품으로 바로 전환":
    "{title} — click to bring to center",
  "{title} 포스터 — 영화 상세 보기": "{title} poster — view film details",
  "지나간 포스터 {n}번째: {title} ({label}) — 누르면 이 작품으로 전환":
    "Previous poster {n}: {title} ({label}) — click to switch",
  "곧 열릴 포스터 {n}번째: {title} ({label}) — 누르면 이 작품으로 전환":
    "Upcoming poster {n}: {title} ({label}) — click to switch",
  "{title} 포스터": "{title} poster",
  "{name} 님": "{name}",
  "{name} 님의 수상작 관람달성률 {done} / {total}편, {pct}%. 내 기록 보기":
    "{name}'s award-winner completion: {done} / {total} films, {pct}%. View my log",

  /* ---- 연도별 회차 상세 · 링 그리드 ---- */
  "연도별 영화제 회차 상세": "Festival editions by year",
  "{n}개 회차 · {m}개 연도": "{n} editions · {m} years",
  "{n}편": "{n} films",
  "전체 보기 ({n}개 연도)": "Show all ({n} years)",
  "{name} {pct}% · {done} / {total}편": "{name} {pct}% · {done} / {total} films",
  " · 완주": " · Complete",
  "나머지 {n}개 더 보기": "Show {n} more",

  /* ---- 영화제 · 시리즈 상세 ---- */
  "영화제 목록으로": "Back to festivals",
  "영화 필터": "Filter films",
  "전체 작품 보기": "Show all films",
  "본 영화 중 체크한 작품만 보기": "Show only watched films",
  "안 본 영화 중 체크하지 않은 작품만 보기": "Show only unwatched films",
  "아직 본 영화로 체크한 작품이 없어요.": "No watched films yet.",
  "이 영화제 수상작을 모두 봤어요!": "You've watched every winner from this festival!",
  "이 연도 수상작을 모두 봤어요!": "You've watched every winner from this year!",
  "이 연도의 수상작이 없어요.": "No winners for this year.",
  "이 {role} 수상작을 모두 봤어요!":
    "You've watched every award-winning film by this {role}!",
  "이 {role} 수상작을 모두 봤어요":
    "You've watched every award-winning film by this {role}",
  "전체 연도": "All years",
  "주요 수상작 : {date}": "Major Winners : {date}",
  "{year} 주요 수상작": "{year} Major Winners",
  "{a}~{b}": "{a}–{b}",
  "{n}개 회차": "{n} editions",
  "{year}년": "{year}",

  /* ---- 영화 상세 ---- */
  "총 {f}개 영화제 수상": "Won at {f} festivals",
  ", 수상 {m}개 부문": " · {m} awards",
  ", 영화제 {e}개 회차": " · {e} festival editions",
  "수상 요약": "Award summary",
  "공식 예고편 보기": "Watch official trailer",
  "내 한줄평": "My note",
  "감독 및 주연 배우": "Director & cast",
  "감독": "Director",
  "배우": "Actor",
  "{name} 감독 — 감독 페이지 보기": "{name} — view director page",
  "{name} 배우 — 출연 수상작 보기": "{name} — view award-winning films",
  "{name} 프로필": "{name} profile",
  "{name} 프로필 사진 없음": "{name} — no profile photo",
  "수상 내역": "Awards",
  "영화제 {f}곳 · {e}개 회차 · 수상 {m}개 부문":
    "{f} festivals · {e} editions · {m} awards",
  "총 {e}회 시상": "{e} ceremonies",
  "{title} {date} — {awards}. 영화제 수상작 보기":
    "{title} {date} — {awards}. View festival winners",
  "같은 감독의 다른 수상작": "More from the same director",
  "{names} 감독": "Directed by {names}",
  "{year} · 영화제 {n}곳 수상": "{year} · won at {n} festivals",
  "영화제 {n}곳 수상": "won at {n} festivals",
  "인물 정보·이미지: Wikidata / Wikimedia Commons":
    "Person info & images: Wikidata / Wikimedia Commons",

  /* ---- 감독 · 배우 상세 ---- */
  "{name} 배우": "{name} · Actor",
  "{name} 감독": "{name} · Director",
  "출연 수상작 {n}편": "{n} award-winning films",
  "봄 {n}편": "{n} watched",
  "관람달성률 {pct}%": "Completion {pct}%",
  "{a}~{b}년 출연 수상작": "{a}–{b} award-winning films",
  "{watched} / {total}편 봄": "{watched} / {total} watched",
  "연도 미상": "Year unknown",
  "연도 미상 수상작": "Year unknown winners",

  /* ---- 컨트롤 (별점 · 한줄평 · 찜 · 체크 해제 · 예고편) ---- */
  "{title} 내 별점 {n}점. 별점 선택": "{title} · my rating {n}. Choose a rating",
  "{title} 별점 선택": "{title} · choose a rating",
  "{title} 한줄평 수정": "{title} · edit one-line note",
  "{title} 한줄평 작성": "{title} · add one-line note",
  "한줄평 남기기": "Add a one-line note",
  "{title} 한줄평": "{title} · one-line note",
  "한줄평": "One-line note",
  "남겨 둔 한줄평을 고치거나 지울 수 있어요.": "You can edit or delete your note.",
  "이 영화를 한 줄로 남겨 보세요.": "Sum this film up in one line.",
  "한 줄 평을 입력하세요 (최대 120자)":
    "Write a one-line take (up to 120 characters)",
  "{title} 한줄평 입력": "{title} · one-line note input",
  "{title} 찜 해제": "{title} · remove from watchlist",
  "{title} 찜하기": "{title} · add to watchlist",
  "찜 해제": "Remove",
  "찜하기": "Watchlist",
  "나중에 볼 영화로 찜하기": "Save to watchlist",
  "클릭하면 본 영화에서 해제": "Click to mark as unwatched",
  "해제 중…": "Removing…",
  "Supabase 연결이 없어요.": "Supabase isn't connected.",
  "로그인이 풀렸어요. 다시 로그인해 주세요.":
    "Your session expired. Please sign in again.",
  "체크 해제에 실패했어요. 다시 시도해 주세요.":
    "Couldn't uncheck. Please try again.",
  "{title} 공식 예고편": "{title} official trailer",
  "공식 예고편": "Official Trailer",
  "예고편 닫기": "Close trailer",
  "예고편": "Trailer",
  "{title} 공식 예고편 보기": "Watch {title} official trailer",
  "소리 켜기": "Unmute",
  "소리 끄기": "Mute",

  /* ---- 내 기록 대시보드 (MeDashboard) ---- */
  "별점 분포": "Rating distribution",
  "평균 ★ {avg} · {n}편": "Avg ★ {avg} · {n} films",
  "아직 별점을 매긴 영화가 없어요": "No rated films yet",
  "별점 분포. {items}.": "Rating distribution. {items}.",
  "별 {s}점 {n}편": "{s} stars: {n} films",
  "★{s} · {n}편": "★{s} · {n} films",
  "/ {n}편": "/ {n} films",
  "수상작 관람달성률 · {pct}%": "Award-winner completion · {pct}%",
  "{name} 님의 수상작 관람달성률 · {pct}%":
    "{name}'s award-winner completion · {pct}%",
  "전체 수상작 관람달성률": "Overall award-winner completion",
  "100% 완주 회차": "100% completed editions",
  "전체 {n}개 회차 중": "of {n} editions",
  "연도별 본 영화": "Watched by year",
  "{a}–{b} · 총 {n}편": "{a}–{b} · {n} films",
  "아직 기록이 없어요": "No records yet",
  "본 영화를 체크하면 연도별 그래프가 그려져요.":
    "Check films you've watched to see your year-by-year chart.",
  "연도별 본 영화 막대 그래프. {a}년부터 {b}년까지, 가장 많은 해는 {peak}.":
    "Watched-by-year chart. From {a} to {b}; peak year: {peak}.",
  "{y}년 {n}편": "{y}: {n} films",
  "{y}년 · {n}편": "{y} · {n} films",
  "가장 많은 해": "Peak year",
  "본 영화가 있는 해": "Years with watched films",
  "{n}개 연도": "{n} years",
  "많이 본 감독": "Most-watched directors",
  "기록 없음": "No records",
  "감독 정보가 있는 본 영화가 아직 없어요.":
    "No watched films with director info yet.",
  "{name} 감독 · {n}편": "{name} · {n} films",
  "상위 본 영화제": "Top festivals",
  "영화제 수상작을 체크하면 순위가 나타나요.":
    "Check festival winners to see your ranking.",
  "{name} · {done} / {total}편 ({pct}%)":
    "{name} · {done} / {total} films ({pct}%)",

  /* ---- 내 기록 목록 · 보고싶은 영화 ---- */
  "별점 있음": "Rated",
  "한줄평 있음": "With notes",
  "최신 개봉순": "Newest release",
  "별점 높은순": "Highest rated",
  "제목순": "Title A–Z",
  "내가 본 영화 필터": "Filter watched films",
  "정렬 방식": "Sort by",
  "아직 별점을 매긴 영화가 없어요. 별 아이콘을 눌러 별점을 남겨 보세요.":
    "No rated films yet. Tap the star icon to rate one.",
  "아직 한줄평을 남긴 영화가 없어요. 연필 아이콘을 눌러 한 줄 평을 적어 보세요.":
    "No notes yet. Tap the pencil icon to write one.",
  "아직 본 영화가 없어요. 영화제에서 본 영화를 체크해 보세요.":
    "No watched films yet. Check films from a festival page.",
  "{y}년 개봉": "Released {y}",
  "개봉 연도 정보 없음": "Release year unknown",
  "더 보기 (+{n}편)": "Show more (+{n})",
  "전체 보기 ({n}편)": "Show all ({n})",
  "아직 찜한 영화가 없어요. 영화 카드 아래 책갈피 아이콘을 눌러 나중에 볼 영화를 모아 보세요.":
    "No watchlisted films yet. Tap the bookmark icon on a film card to save films for later.",
  "찜하기 저장소가 아직 준비되지 않았어요.": "The watchlist store isn't set up yet.",
  "Supabase SQL Editor에서": "In the Supabase SQL Editor, run",
  "을 실행한 뒤 다시 열어 주세요.": "and reload this page.",
  "아직 보고싶은 영화가 없어요.": "Your watchlist is empty.",
  "영화 카드 아래 책갈피 아이콘을 눌러 나중에 볼 영화를 모아 보세요.":
    "Tap the bookmark icon on a film card to save films for later.",
  "보고싶은 영화 중 아직 본 영화로 체크한 작품이 없어요.":
    "None of your watchlisted films are marked as watched yet.",
  "보고싶은 영화를 모두 봤어요!": "You've watched every film on your watchlist!",

  /* ---- 내 기록 페이지 (/me) ---- */
  "별점 작성률": "Rating completion",
  "한줄평 작성률": "Note completion",
  "본 영화 {w}편 중 {r}편": "of {w} watched films · {r}",
  "별점 매긴 영화 {r}편": "{r} rated",
  "한줄평 {r}편": "{r} notes",
  "본 영화의 {pct}%": "{pct}% of watched",
  "작성 {r}편 · 미작성 {m}편": "{r} written · {m} not yet",
  "별점 기록 TOP 10": "Top 10 rated",
  "별점 매긴 영화 {r}편 · 높은 별점순": "{r} rated · highest first",
  "한줄평 목록": "One-line notes",
  "한줄평 {r}편 · 최신 개봉순": "{r} notes · newest release first",
  "영화제 계속 보기 →": "Back to festival →",

  /* ---- 본 영화 페이지 (/watched) ---- */
  "영화제별 관람달성률": "Completion by festival",
  "{n}개 영화제 · {m}편 기준": "{n} festivals · based on {m} watched films",

  /* ---- 토스트 ---- */
  "Supabase가 연결되지 않아 기록을 저장할 수 없어요.":
    "Supabase isn't connected, so your record couldn't be saved.",
  "로그인이 만료됐어요. 다시 로그인해 주세요.":
    "Your session expired. Please sign in again.",
  "저장에 실패했어요. 잠시 후 다시 시도해 주세요.":
    "Couldn't save. Please try again in a moment.",
  "별점이 이 기기에 저장됐어요.": "Rating saved on this device.",
  "별점 저장에 실패했어요. 잠시 후 다시 시도해 주세요.":
    "Couldn't save your rating. Please try again in a moment.",
  "한줄평이 이 기기에 저장됐어요.": "Note saved on this device.",
  "한줄평 저장에 실패했어요. 잠시 후 다시 시도해 주세요.":
    "Couldn't save your note. Please try again in a moment.",
  "Supabase가 연결되지 않아 찜하기를 저장할 수 없어요.":
    "Supabase isn't connected, so the watchlist couldn't be saved.",
  "찜하기를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.":
    "Couldn't save to your watchlist. Please try again in a moment.",
  "찜하기 저장에 실패했어요. 잠시 후 다시 시도해 주세요.":
    "Couldn't save to your watchlist. Please try again in a moment.",
};

/** 언어별 문자열 변환 — ko 면 한국어 원문(+자리표시자 치환), en 이면 사전의 영어. */
export function tf(
  lang: Lang,
  ko: string,
  vars?: Record<string, string | number>
): string {
  let template = ko;
  if (lang === "en" && Object.prototype.hasOwnProperty.call(EN, ko)) {
    template = EN[ko];
  }
  if (!vars) return template;
  const out = template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match
  );
  if (lang === "en") {
    // "1 films" 처럼 단수인데 복수형이 붙는 경우만 바로잡는다
    return out.replace(
      /\b1 (films|awards|editions|years|notes|ceremonies|festivals)\b/g,
      (_, word: string) => `1 ${word.replace(/s$/, "")}`
    );
  }
  return out;
}

/** 토스트처럼 이미 만들어진 한국어 문자열 하나를 현재 언어로 바꾼다. */
export function tr(lang: Lang, text: string): string {
  return tf(lang, text);
}

type LanguageContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "ko",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  // SSR·첫 클라이언트 렌더는 항상 "ko" — 마운트 뒤에만 저장값을 읽는다 (하이드레이션 불일치 0)
  const [lang, setLangState] = useState<Lang>("ko");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      stored = null;
    }
    // 1) 저장된 명시적 선택(토글)이 있으면 그것을 따른다
    if (stored === "ko" || stored === "en") {
      setLangState(stored);
      return;
    }
    // 2) 저장값이 없을 때만 브라우저 언어로 자동 전환 — 단, 크롤러·봇은 제외
    const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
    if (
      /bot|crawl|spider|slurp|googlebot|bingbot|yandex|baidu|duckduckbot|mediapartners-google|adsbot-google/i.test(
        ua
      )
    ) {
      return;
    }
    const primary =
      (navigator.languages && navigator.languages[0]) ||
      navigator.language ||
      "";
    if (primary && !primary.toLowerCase().startsWith("ko")) {
      // localStorage 에는 쓰지 않는다 — 저장값은 사용자가 직접 토글한 선택만 담는다
      setLangState("en");
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "en" ? "en" : "ko";
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // localStorage 를 못 쓰는 환경(프라이빗 모드 등)이면 이번 화면에서만 바뀐다.
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  return useContext(LanguageContext);
}

/** 컴포넌트 안에서 `const t = useT(); t("총 {n}편", { n: 3 })` 처럼 쓴다. */
export function useT(): (
  ko: string,
  vars?: Record<string, string | number>
) => string {
  const { lang } = useLang();
  return useCallback(
    (ko: string, vars?: Record<string, string | number>) => tf(lang, ko, vars),
    [lang]
  );
}

/** 번역 사전 키 목록 (검증 스크립트용) */
export const EN_DICTIONARY = EN;
