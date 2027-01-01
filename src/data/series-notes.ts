/**
 * `/award/[series]` 30개 시리즈 고유 해설.
 *
 * - 이 파일은 `SeriesDetail`(클라이언트) 번들에 포함되지 않고, 서버 페이지
 *   `src/app/award/[series]/page.tsx` 에서만 읽어 props 로 내려보낸다.
 *   (홈 `/` 번들 크기에 영향 없음)
 * - 숫자·연도·수상작·회차는 모두 `src/data/festivals.ts` 실측값을 그대로 쓴다.
 *   데이터를 갱신하면 이 파일의 숫자도 함께 맞춰 준다.
 * - `en` 은 상단 KOR/ENG 토글을 ENG 로 바꿨을 때 보여 주는 1~2문장 요약이다.
 */
export type SeriesNote = {
  /** 한국어 해설 (3~5문장) */
  ko: string;
  /** ENG 모드용 짧은 요약 (1~2문장) */
  en: string;
};

export const SERIES_NOTES: Record<string, SeriesNote> = {
  bluedragon: {
    ko: "1990년 제11회부터 2026년 제47회까지 37개 회차, 수상작 198편이 실려 있다. 최우수작품상·감독상·각본상·남우주연상·여우주연상·남우조연상·여우조연상 일곱 부문이 37개 회차 모두에 기록되고, 신인감독상(17회)·신인남녀상·촬영조명상·편집상·음악상 등이 더해진다. 2026년 제47회에서는 「호프」가 최우수작품상을, 「가능한 사랑」이 남우주연상(설경구)·여우주연상(전도연)·여우조연상·각본상을 가져갔다. 2025년 「어쩔수가없다」의 6관왕, 2024년 「서울의 봄」과 「파묘」의 수상처럼 한 해 한국영화의 흐름이 한 회차에 압축되어 보인다. 각 연도 섹션에서 최우수작품상부터 훑으면 그 해 청룡의 선택이 한눈에 들어온다.",
    en: "Korea's leading popular film awards, with 37 editions (1990–2026) and 198 films on AWARDSEEN. Best Picture, Director, Screenplay, Actor, Actress and both Supporting awards are recorded for every edition, and the 2026 edition honored Hope and Possible Love.",
  },
  buil: {
    ko: "1958년 제정되어 부산에서 열리는 한국영화 시상식으로, awardseen에는 2008년 제17회부터 2026년 제35회까지 19개 회차·103편이 실려 있다. 최우수작품상·최우수감독상·각본상·남우주연상·여우주연상·남우조연상·여우조연상 일곱 부문이 19개 회차 모두에 기록되고, 신인 연기상·촬영상·음악상 등이 일부 회차에 더해진다. 2026년에는 「세계의 주인」이 최우수작품상과 여우주연상(서수빈)을, 「호프」가 최우수감독상과 남우조연상·촬영상 등 5관왕을 기록했다. 2025년 최우수작품상은 「장손」, 2024년은 「리볼버」로, 매년 부산에서 열린 시상식의 최고상 수상작을 연도별로 따라갈 수 있다.",
    en: "Korean film awards founded in 1958 and held in Busan; AWARDSEEN covers 19 editions from 2008 to 2026 (103 films). Best Picture, Director, Screenplay, Actor, Actress and both Supporting awards are recorded for all 19 editions, with 2026's top prize going to The World's Owner and five wins for Hope.",
  },
  biff: {
    ko: "1996년 제1회부터 2026년 제31회까지 31개 회차·125편이 수록되어 있다. 신인 감독의 장편을 발굴하는 뉴 커런츠상이 52회로 가장 많이 기록됐고, NETPAC상(30)·FIPRESCI상(28)·김지석상(15)이 뒤를 잇는다. 2026년에는 「Midday Meal」이 대상을, 「Birds in the Dark」가 뉴 커런츠상을 받았다. 뉴 커런츠상 수상작만 따라 봐도 매년 부산이 주목한 신인 감독을 빠짐없이 만날 수 있다.",
    en: "Asia's largest international film festival, held every autumn in Busan. AWARDSEEN covers 31 editions (1996–2026, 125 films), led by 52 New Currents awards for emerging directors; Midday Meal took the 2026 top prize.",
  },
  venice: {
    ko: "세계에서 가장 오래된 국제영화제로, 최고상은 황금사자상이다. awardseen에는 1990년 제47회부터 2026년 제83회까지 37개 회차·209편이 실려 있다. 황금사자상(39)·심사위원대상(39)·볼피컵 여우주연상(38)·볼피컵 남우주연상(37)이 가장 많이 기록된 부문이고 감독상(31)·각본상(31)·심사위원특별상(14)이 뒤를 잇는다. 2026년에는 「우먼 언노운」이 황금사자상과 볼피컵 여우주연상을, 「가능한 사랑」이 심사위원대상과 국제비평가협회상을 받았고, 「와일드 호스 나인」의 존 말코비치가 볼피컵 남우주연상을 받았다. 같은 해 한국영화 「가능한 사랑」은 베니스 이후 청룡·영평상·뉴욕·LA 비평가상까지 가져가며 2026년 최고의 화두로 남았다.",
    en: "The world's oldest international film festival — top prize: the Golden Lion. AWARDSEEN holds 37 editions (1990–2026, 209 films) with the Golden Lion, Grand Jury Prize, Volpi Cups for Actor and Actress, Best Director and Screenplay; in 2026 Woman Unknown won the Golden Lion and the Korean film Possible Love took the Grand Jury Prize.",
  },
  cannes: {
    ko: "프랑스 칸에서 열리는 세계 최고 권위의 국제영화제로, 최고상은 황금종려상이다. awardseen에는 2020년을 뺀 1990~2026년 36개 회차·249편이 실려 있다. 황금종려상(38)·그랑프리(41)·감독상(40)·심사위원상(49)·남우주연상(37)·여우주연상(38)·각본상(33)을 모두 기록한다. 2026년에는 「피오르드」가 황금종려상을, 「미노타우로스」가 그랑프리를 받았고 감독상은 「파더랜드」와 「라 볼라 네그라」가 공동 수상했다. 한국영화로는 「기생충」(2019 황금종려상), 「헤어질 결심」(2022 감독상), 「올드보이」(2004 그랑프리), 「취화선」(2002 감독상)이 기록돼 있다.",
    en: "The world's most prestigious film festival, held in Cannes — top prize: the Palme d'Or. AWARDSEEN has 36 editions (1990–2026, excluding 2020) and 249 films, covering the Palme d'Or, Grand Prix, Director, Jury Prize, Actor, Actress and Screenplay awards, from Parasite's 2019 Palme d'Or to Decision to Leave's 2022 Best Director award.",
  },
  baeksang: {
    ko: "한 해 방송·영화·연극을 아우르는 국내 종합 예술 시상식으로, awardseen에는 영화부문만 1990년 제26회부터 2026년 제62회까지 37개 회차·171편이 수록되어 있다. 영화 대상(34회)과 작품상·감독상·남녀 최우수 연기상이 중심이며 조연·신인·각본·예술상이 함께 기록된다. 2026년에는 「왕과 사는 남자」가 영화 대상(유해진)·남자신인상·임팩트 어워드를, 「어쩔수가없다」가 작품상과 남자조연상(이성민)을 받았다. TV 부문을 제외한 영화부문 수상작만 모아 보여 주므로, 백상의 영화 취향만 따로 따라가기 편하다.",
    en: "Korea's comprehensive arts awards spanning television, film and theatre; AWARDSEEN keeps the film section only — 37 editions (1990–2026, 171 films). In 2026 the film Grand Prize went to Yoo Hae-jin for The Man Who Lives with the King.",
  },
  oscar: {
    ko: "미국 영화예술과학아카데미가 주최하는 세계 최고 권위의 영화상으로, 1990년 제62회부터 2026년 제98회까지 37개 회차·246편이 실려 있다. 작품상·감독상·남우주연상·여우주연상·남우조연상·여우조연상·각본상·각색상·국제장편영화상이 37개 회차 모두에 기록되고, 장편애니메이션상(2002년~, 25회)과 주제가상 등이 함께 기록된다. 2026년 제98회에서는 「원 배틀 애프터 어나더」가 작품상·감독상 등 6관왕에 올랐고, 「햄넷」의 제시 버클리가 여우주연상을, 「케이팝 데몬 헌터스」가 장편애니메이션상과 주제가상을 받았다. 다음 회차인 제99회 아카데미는 2027년 3월 14일(현지) 열린다.",
    en: "The Academy Awards, the world's most prestigious film prize. AWARDSEEN covers 37 editions (1990–2026, 246 films) with Picture, Director, the four acting races, Screenplay, Adapted Screenplay and International Feature in every edition, plus Animated Feature (since 2002); One Battle After Another swept six Oscars in 2026, and the 99th Oscars take place on March 14, 2027.",
  },
  bafta: {
    ko: "영국 영화·텔레비전 예술아카데미가 주최하는 시상식으로, awardseen에는 1990년 제43회부터 2026년 제79회까지 37개 회차·217편이 수록되어 있다. 작품상·감독상·남녀주연상·남녀조연상·각본상(각색 포함)·장편애니메이션상을 기록하며, 2026년에는 「원 배틀 애프터 어나더」가 작품상·감독상·남우조연상·각본상을 받았다. 2025년 「콘클라베」, 2024년 「오펜하이머」처럼 아카데미와 겹치는 작품이 많아 미국 시상식 전초전으로 읽기 좋다. 제80회 시상식은 2027년 2월 21일 런던에서 열린다.",
    en: "Film awards presented by the British Academy of Film and Television Arts — 37 editions (1990–2026, 217 films). In 2026 One Battle After Another took Best Film, Director, Supporting Actor and Screenplay; the 80th BAFTAs are on February 21, 2027.",
  },
  berlin: {
    ko: "독일 베를린에서 열리는 유럽 3대 국제영화제로 최고상은 황금곰상이다. awardseen에는 1990년 제40회부터 2026년 제76회까지 37개 회차·203편이 실려 있다. 황금곰상(40)·감독상(40, 2025년부터는 은곰상 감독상)·심사위원대상(39)이 가장 많이 기록된 부문이고, 은곰상 남우주연상(31)·여우주연상(31), 2021년부터 성별 구분 없이 주는 은곰상 주연상(6)·조연상(6), 각본상(19)·심사위원상(6)이 뒤를 잇는다. 2026년에는 「옐로우 레터스」가 황금곰상, 「에브리바디 딕스 빌 에반스」가 은곰상 감독상, 「로즈」가 은곰상 주연상(산드라 휠러)을 받았다. 제77회 베를리날레는 2027년 2월 10~21일 열리며, 공식 시상식은 2월 19일이다.",
    en: "One of Europe's three major festivals, held in Berlin — top prize: the Golden Bear. AWARDSEEN covers 37 editions (1990–2026, 203 films) with the Golden Bear, Silver Bear Grand Jury Prize, Director, acting and screenplay awards plus the Jury Prize (the acting Bears became gender-neutral in 2021); Yellow Letters won the 2026 Golden Bear and the 77th Berlinale runs February 10–21, 2027.",
  },
  globes: {
    ko: "외국인 기자단이 뽑는 미국 영화·드라마 시상식으로 아카데미의 전초전이라 불린다. awardseen에는 영화 부문만 1990년 제47회부터 2026년 제83회까지 37개 회차·226편이 실려 있다. 드라마 작품상과 뮤지컬·코미디 작품상을 따로 시상하고 감독상·남녀 주연상·조연상·장편애니메이션상·주제가상 등을 기록한다. 2026년 제83회에서는 「햄넷」이 드라마 작품상과 여우주연상(제시 버클리)을, 「원 배틀 애프터 어나더」가 뮤지컬·코미디 작품상과 감독상·각본상 등 4관왕을 차지했다. 제84회 골든글로브는 2027년 1월 10일(현지) 열린다.",
    en: "Film and TV awards from the Hollywood Foreign Press Association, a bellwether for the Oscars. AWARDSEEN holds 37 editions (1990–2026, 226 films); Hamnet and One Battle After Another led 2026, and the 84th Globes are on January 10, 2027.",
  },
  daejong: {
    ko: "1962년 시작된 한국영화 시상식으로, awardseen에는 1990년 제28회부터 2023년 제59회까지 31개 회차·167편이 실려 있다. 작품상·감독상·남우주연상·여우주연상·조연상·신인감독상·각본상을 중심으로 기록하며, 2023년 제59회는 「콘크리트 유토피아」가 작품상과 남우주연상(이병헌)·여우조연상(김선영)을 받았다. 1998·2019·2021년은 수록된 회차가 없고 2024~2026년은 개최되지 않았으며, 제60회 대종상영화제는 2027년 3월 12일 4년 만에 돌아온다. 국내 시상식 가운데 가장 긴 역사를 가진 만큼 청룡·백상과 다른, 옛 대종상의 선택을 연도별로 비교해 보기 좋다.",
    en: "One of Korea's flagship film awards, honoring Korean cinema since 1962. AWARDSEEN holds 31 editions (1990–2023, 167 films); the 59th ended with Concrete Utopia, and the 60th returns on March 12, 2027 after a four-year gap.",
  },
  sundance: {
    ko: "미국에서 열리는 독립영화의 최대 축제로 신인 감독의 등용문이라 불린다. awardseen에는 1990년 제6회부터 2026년 제42회까지 37개 회차·118편이 실려 있다. U.S. 드라마틱 그랑프리상(40)·관객상(40)과 감독상(29), 월드 시네마 드라마틱 그랑프리상(22)을 기록한다. 2026년에는 「조세핀」이 U.S. 드라마틱 그랑프리상과 관객상을 함께 받았고 「Shame and Money」가 월드 시네마 드라마틱 그랑프리상을 받았다. 2027년 제43회 선댄스영화제는 새 개최지인 콜로라도 볼더에서 1월 21~31일 열린다.",
    en: "America's biggest independent film festival, held in Utah until 2026 — a launchpad for new directors. AWARDSEEN covers 37 editions (1990–2026, 118 films); the 2027 edition moves to Boulder, Colorado on January 21–31.",
  },
  tiff: {
    ko: "캐나다 토론토에서 열리는 세계 최대 규모의 관객 중심 국제영화제다. awardseen에는 1990년 제15회부터 2026년 제51회까지 37개 회차·91편이 실려 있고, 수상 내역은 모두 관객상과 2·3위(일부 연도 4·5위)다. 심사위원상 없이 관객 투표로만 순위를 매기기 때문에 '관객이 고른 그 해의 영화'를 보는 지표가 된다. 2026년에는 「블랙 볼」이 관객상, 「아이 플레이 록키」가 2위, 「나는, 휴먼」이 3위에 올랐다. 수록작 가운데 「노마드랜드」(2020)와 「슬럼독 밀리어네어」(2008)는 토론토 관객상과 아카데미 작품상을 함께 받았다.",
    en: "The world's largest audience-driven international film festival, held in Toronto. AWARDSEEN lists 37 editions (1990–2026, 91 films), all decided by audience vote — Black Ball took the 2026 People's Choice Award.",
  },
  tokyo: {
    ko: "일본 도쿄에서 열리는 아시아 대표 국제영화제로 최고상은 도쿄 그랑프리다. awardseen에는 2020년을 뺀 1991년 제4회~2026년 제39회 35개 회차·145편이 실려 있다. 도쿄 그랑프리(35)·감독상(37)·여우주연상(38)·남우주연상(34), 심사위원특별상(37)이 기록된다. 2026년에는 「Sister Brother Manhole Cover」가 도쿄 그랑프리를 받았고, 1992년에는 「하얀 전쟁」이 도쿄 그랑프리와 감독상을 함께 받았다. 최고상과 감독상·연기상이 매년 고르게 기록되어, 아시아 신작을 발견하는 입구로 보기 좋다.",
    en: "Asia's major international film festival, held in Tokyo — top prize: the Tokyo Grand Prix. AWARDSEEN covers 35 editions (1991–2026, 145 films); Sister Brother Manhole Cover won the 2026 Grand Prix.",
  },
  jiff: {
    ko: "독립영화와 대안영화의 가치를 조명하는 전주의 국제영화제로, 2000년 제1회부터 2026년 제27회까지 27개 회차·97편이 실려 있다. 국제경쟁 대상(28)·한국경쟁 대상(22)·국제경쟁 심사위원특별상(19)·관객상(16)·국제경쟁 작품상(14)이 주요 기록이다. 2026년에는 「The Night Is Fading Away」가 국제경쟁 대상을, 「크로노바이저」가 국제경쟁 작품상을, 「The Summer That Slipped Away」가 한국경쟁 대상을 받았다. 국제경쟁과 한국경쟁의 대상을 나란히 따라가며 그 해 전주가 발견한 감독들을 만날 수 있다.",
    en: "Jeonju's international festival spotlighting independent and alternative cinema. AWARDSEEN covers all 27 editions (2000–2026, 97 films), with International and Korean Competition grand prizes at its core.",
  },
  bifan: {
    ko: "부천에서 열리는 판타스틱·공포·SF 영화 중심의 국제영화제로, 1997년 제1회부터 2026년 제30회까지 30개 회차·111편이 수록되어 있다. 부천 초이스 작품상(30)·심사위원 특별상(26)·관객상(25)·감독상(25)과 한국 영화 경쟁 부문인 코리안 판타스틱 작품상(11)·감독상(6)이 기록된다. 2026년에는 「레위기」가 부천 초이스 작품상과 관객상을 함께 받았고, 「노크」가 코리안 판타스틱 작품상을 받았다. 장르영화를 좋아한다면 부천 초이스 수상작과 코리안 판타스틱 수상작을 짝지어 따라가는 것이 좋다.",
    en: "Bucheon's festival for fantastic, horror and sci-fi cinema. AWARDSEEN covers 30 editions (1997–2026, 111 films), pairing the Bucheon Choice awards with the Korean Fantastic competition; Leviticus won Bucheon Choice in 2026.",
  },
  siff: {
    ko: "한국 독립영화의 신작과 신인 감독을 발굴하는 국내 대표 독립영화제다. awardseen에는 1990년 제16회 금관상영화제 시절부터 2026년 제52회까지 37개 회차·127편이 실려 있다. 대상(29)·최우수작품상(25)·관객상(32)·심사위원상(18)이 주요 기록이다. 2026년에는 「공고」가 대상을, 「지금 얘기해도 돼요?」가 최우수작품상을, 「회생」이 관객상을 받았다. 매년 12월 한국 독립영화의 한 해를 정리하는 자리로, 대상 수상작 몇 편만 따라가도 한국 독립영화의 올해를 가늠할 수 있다.",
    en: "Korea's leading festival for independent film, discovering new Korean directors. AWARDSEEN covers 37 editions (1990–2026, 127 films); Gonggo won the 2026 Grand Prize.",
  },
  locarno: {
    ko: "스위스 로카르노에서 열리는 국제영화제로 최고상은 황금표범상이다. awardseen에는 2020년을 뺀 1990년 제43회~2026년 제79회 36개 회차·195편이 실려 있다. 황금표범상(36)·심사위원특별상(34)·은표범상(27)·감독상(20)과 함께 연기상을 기록한다. 2026년에는 「You Don't Belong Here」가 황금표범상을 받았고, 「눈 둘 데가 없네」가 감독상과 연기상(김민희)을 가져갔다. 한국영화로는 「지금은맞고그때는틀리다」(2015 황금표범상), 「우리 선희」(2013 감독상), 「강변호텔」(2018 남우주연상) 등이 기록돼 있다.",
    en: "Switzerland's Locarno Film Festival — top prize: the Golden Leopard. AWARDSEEN holds 36 editions (1990–2026, 195 films); You Don't Belong Here won in 2026, while Right Now, Wrong Then took the Golden Leopard in 2015.",
  },
  kafcc: {
    ko: "한국영화평론가협회가 수여하는 영화 비평상으로 통칭 영평상이라 불린다. awardseen에는 1990년 제10회부터 2026년 제46회까지 37개 회차·129편이 실려 있다. 최우수작품상·감독상·남우주연상·여우주연상·각본상 다섯 부문만 담아 간결하다. 2026년에는 「가능한 사랑」이 최우수작품상과 여우주연상(전도연)을, 「호프」가 감독상과 남우주연상(조인성)을 받았다. 대중 시상식과 다른 평론가들의 선택을 연도별로 비교해 보면 그 해 한국영화를 읽는 또 하나의 시선이 생긴다.",
    en: "The Korean Association of Film Critics Awards (Yeongpyeong), with 37 editions (1990–2026, 129 films) across five categories. In 2026 Possible Love took Best Film and Best Actress.",
  },
  nyfcc: {
    ko: "뉴욕 영화 비평가 협회가 한 해 최고의 영화를 선정하는 비평가상이다. awardseen에는 1990년 제56회부터 2026년 제92회까지 37개 회차·157편이 실려 있다. 작품상·감독상·남우주연상·여우주연상·외국어영화상 다섯 부문을 기록한다. 2026년에는 「유 캔 씨 에브리씽」이 작품상, 「페이퍼 타이거」가 감독상, 「가능한 사랑」의 전도연이 여우주연상을 받았다. 매년 12월 초 발표되어 오스카 시즌의 시작을 알리는 시상식으로, 아카데미 작품상과 같은 작품을 고른 해는 36번 중 7번뿐일 만큼 대중상과 결이 다르다.",
    en: "New York Film Critics Circle awards, announced every December. AWARDSEEN holds 37 editions (1990–2026, 157 films); in 2026 You Can See Everything won Best Picture and Jeon Do-yeon of Possible Love won Best Actress.",
  },
  lafca: {
    ko: "로스앤젤레스 영화 비평가 협회가 선정하는 연말 비평가상이다. awardseen에는 1990년 제16회부터 2026년 제52회까지 37개 회차·160편이 실려 있다. 작품상·감독상·외국어영화상과 연기 부문(2022년 이후 성중립 '주연상')을 기록한다. 2026년에는 「가능한 사랑」이 작품상과 주연상(전도연)을, 「갑자기 병세가 악화되다」가 감독상을 받았다. 같은 해 뉴욕 비평가상과 나란히 놓고 보면 두 도시 비평계의 공통점과 차이를 한눈에 읽을 수 있다.",
    en: "Los Angeles Film Critics Association awards. AWARDSEEN covers 37 editions (1990–2026, 160 films); in 2026 the Korean film Possible Love won Best Picture and Best Lead Performance (Jeon Do-yeon).",
  },
  alfs: {
    ko: "런던 영화 비평가 협회가 한 해 최고의 영화에 수여하는 상이다. awardseen에는 1990년 제11회부터 2025년 제46회까지 36개 회차·147편이 실려 있으며, 제46회는 2026년 2월에 발표됐다. 작품상·감독상·남우주연상·여우주연상·외국어영화상 다섯 부문을 기록한다. 2025년(제46회)에는 「원 배틀 애프터 어나더」가 작품상과 감독상을, 「마티 슈프림」의 티모시 샬라메가 남우주연상을, 「햄넷」의 제시 버클리가 여우주연상을 받았다. 제47회 시상식은 2027년 2월 7일 런던에서 열릴 예정이다.",
    en: "The London Film Critics' Circle awards, with 36 editions (1990–2025, 147 films) on AWARDSEEN. One Battle After Another won Film and Director of the Year for 2025; the 47th ceremony is on February 7, 2027.",
  },
  nsfc: {
    ko: "미국 전역의 영화 비평가들이 선정하는 최고 권위의 비평가상으로 꼽힌다. awardseen에는 1990년 제25회부터 2025년 제60회까지 36개 회차·145편이 실려 있고, 제60회는 2026년 1월에 발표됐다. 작품상·감독상·남우주연상·여우주연상·외국어영화상이 주요 기록이며 외국어영화상은 수상작이 없는 해도 있다. 2025년(제60회)에는 「원 배틀 애프터 어나더」가 작품상과 감독상을, 「Blue Moon」의 이선 호크가 남우주연상을 받았다. 제61회는 2027년 1월 첫 주(현지 1월 2일) 발표될 예정이다.",
    en: "The National Society of Film Critics, among the most respected US critics' prizes. AWARDSEEN holds 36 editions (1990–2025, 145 films); One Battle After Another led the 60th awards, and the 61st are due in early January 2027.",
  },
  nbr: {
    ko: "1909년 설립된 미국 최초의 영화 비평 단체가 주는 상이다. awardseen에는 1990년 제62회부터 2026년 제98회까지 37개 회차·155편이 실려 있다. 작품상·감독상·남우주연상·여우주연상·외국어영화상 다섯 부문을 기록하고, 매년 12월 초 발표해 오스카 시즌 초반의 지표로 자주 인용된다. 2026년(제98회)에는 「프로젝트 헤일메리」가 작품상과 감독상을, 「와일드 호스 나인」의 존 말코비치가 남우주연상을, 「로즈」의 잔드라 휠러가 여우주연상을 받았다.",
    en: "The National Board of Review, founded in 1909 as the first US film critics' group. AWARDSEEN covers 37 editions (1990–2026, 155 films); Project Hail Mary led 2026 with Best Film and Best Director.",
  },
  annecy: {
    ko: "프랑스 안시에서 열리는 세계 최고 권위의 애니메이션 영화제로 최고상은 크리스탈 장편상이다. awardseen에는 1991년 제18회부터 2026년 제50회까지 32개 회차·62편이 실려 있다. 크리스탈 장편상(33)·관객상(14)·심사위원상(12)·심사위원 특별언급(11)을 기록한다. 2026년 제50회에서는 「The Violinist」가 크리스탈 장편상을, 「Iron Boy」가 심사위원상과 관객상을 받았다. 장편애니메이션상을 겹쳐 받는 사례가 많아(2024년 「달팽이의 회고록」, 2025년 「아르코」) 오스카 애니메이션 부문을 일찍 가늠하고 싶다면 안시 크리스탈 장편상부터 확인하면 좋다.",
    en: "The world's most prestigious animation festival, held in Annecy — top prize: the Cristal for a Feature Film. AWARDSEEN holds 32 editions (1991–2026, 62 films); The Violinist won the 2026 Cristal.",
  },
  biaf: {
    ko: "경기도 부천에서 열리는 국제 애니메이션 영화제로 아카데미 공인 영화제다. awardseen에는 장편 경쟁이 본격화된 2015년 제17회부터 2026년 제28회까지 12개 회차·49편이 실려 있다. 대상(12)·심사위원상(12)·우수상(17)·관객상(11)이 기록된다. 2026년 제28회에서는 「탱글스」가 대상을, 「암흑의 핵심」이 심사위원상을, 「최종악장 울려라! 유포니엄」이 관객상을 받았다. 안시·애니상과 나란히 보면 한국과 아시아 애니메이션이 세계 무대에서 어디까지 왔는지 읽을 수 있다.",
    en: "Bucheon's international animation festival, an Academy-qualifying event. AWARDSEEN covers 12 editions since the feature competition began in 2015 (49 films); Tangles won the 2026 Grand Prize.",
  },
  annie: {
    ko: "미국 애니메이션 협회(ASIFA-Hollywood)가 주최하는 애니메이션 시상식으로 통칭 애니 어워드라 불린다. awardseen에는 1992년 제20회부터 2026년 제53회까지 34개 회차·53편이 실려 있다. 장편애니메이션상(34)·감독상(30)·각본상(29)·독립장편상(11)이 기록된다. 2026년 제53회에서는 「케이팝 데몬 헌터스」가 장편애니메이션상·감독상·각본상을 휩쓸었고, 「아르코」가 독립장편상을 받았다. 2026년에는 오스카·골든글로브 장편애니메이션상까지 같은 작품이 가져가며 애니메이션 부문의 흐름을 그대로 보여 줬다.",
    en: "The Annie Awards, presented by ASIFA-Hollywood. AWARDSEEN covers 34 editions (1992–2026, 53 films); KPop Demon Hunters swept Feature, Director and Screenplay in 2026.",
  },
  goldenhorse: {
    ko: "대만에서 열리는 중화권 최고 권위의 영화상이다. awardseen에는 1990년 제27회부터 2026년 제63회까지 37개 회차·201편이 실려 있다. 최우수작품상·감독상·남우주연상·여우주연상·남우조연상·여우조연상·원작각본상·각색상을 기록한다(각색상은 34개 회차). 2026년 제63회에서는 「We Are Born Good」이 최우수작품상과 원작각본상을, 「Double Happiness」가 감독상·남우주연상(류관팅)을, 「Afterpiece」가 여우주연상(윈라이람)을 받았다. 2024년 「An Unfinished Film」, 2025년 「A Foggy Tale」처럼 최우수작품상 수상작을 따라가면 중화권 화제작의 흐름을 빠르게 훑을 수 있다.",
    en: "Taiwan's Golden Horse Awards, the Chinese-language world's top honors. AWARDSEEN holds 37 editions (1990–2026, 201 films) across Best Feature, Director, the four acting awards, Original Screenplay and Adapted Screenplay; We Are Born Good won Best Feature at the 63rd awards in 2026.",
  },
  jpacademy: {
    ko: "일본 영화 아카데미가 수여하는 일본 대표 영화상이다. awardseen에는 1990년 제13회부터 2026년 제49회까지 37개 회차·108편이 실려 있다. 최우수작품상·최우수감독상·최우수남우주연상·최우수여우주연상과 최우수애니메이션작품상(2007년~)을 기록한다. 2026년 제49회에서는 「국보」가 최우수작품상·최우수감독상·최우수남우주연상(요시자와 료) 3관왕에 올랐고, 「극장판 귀멸의 칼날: 무한성편」이 최우수애니메이션작품상을 받았다. 제50회 시상식은 2027년 3월 12일 도쿄 국제포럼에서 열린다.",
    en: "The Japan Academy Prize, Japan's national film awards. AWARDSEEN covers 37 editions (1990–2026, 108 films); Kokuhō swept Picture, Director and Actor in 2026, and the 50th ceremony is on March 12, 2027.",
  },
  cesar: {
    ko: "프랑스 영화예술아카데미가 수여하는 프랑스 대표 영화상이다. awardseen에는 1990년 제15회부터 2026년 제51회까지 37개 회차·159편이 실려 있다. 작품상·감독상·남우주연상·여우주연상·외국어영화상과 애니메이션상(2011년~)을 기록한다. 2026년 제51회에서는 「The Ties That Bind Us」가 작품상, 「누벨 바그」가 감독상, 「원 배틀 애프터 어나더」가 외국어영화상을 받았다. 프랑스 영화를 보지 않아도 외국어영화상 수상작만 따라가면 그 해 프랑스가 주목한 세계 영화를 만날 수 있다.",
    en: "France's César Awards, presented by the Académie des Arts et Techniques du Cinéma. AWARDSEEN holds 37 editions (1990–2026, 159 films); The Ties That Bind Us won Best Film in 2026, and One Battle After Another took Best Foreign Film.",
  },
};

export function getSeriesNote(slug: string): SeriesNote | undefined {
  return SERIES_NOTES[slug];
}
