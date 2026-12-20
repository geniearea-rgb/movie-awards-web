import fs from 'node:fs';

// AWARDSEEN 예고편 매칭 파이프라인 2단계 — YouTube 검색 → 검증 → oEmbed 확인
// 실행 예)
//   FROM_YEAR=2020 TO_YEAR=2026 CONCURRENCY=4 node scripts/trailers/match-trailers.mjs
//   STATUS=no_match,no_embed node scripts/trailers/match-trailers.mjs   # 실패분 재시도
//   IDS="parasite_2019,possible_love" node scripts/trailers/match-trailers.mjs
// 결과: .trailers-work/results.jsonl (영화 ID 별 최신 결과). 매칭 기준은 scripts/trailers/README.md 참고.
import path from 'node:path';
const DIR = process.env.WORK_DIR || path.resolve(process.cwd(), '.trailers-work');
fs.mkdirSync(DIR, { recursive: true });
const MOVIES = JSON.parse(fs.readFileSync(`${DIR}/movies.json`, 'utf8'));
const OUT_FILE = `${DIR}/results.jsonl`;
const NOW_YEAR = 2026;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const INNERTUBE_KEY = 'AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8';
const INNERTUBE_VER = '2.20261217.11.00';

const OFFICIAL_CHANNELS = [
  'cj enm', '씨제이', 'new', 'newmovie', '잇츠뉴', 'itsnew', '쇼박스', 'showbox', '롯데엔터테인먼트', '롯데컬처웍스', '롯데시네마',
  '메가박스', '워너브러더스', '소니픽처스', '유니버설픽쳐스', '유니버설픽처스', '파라마운트', '월트디즈니', '디즈니', '마블', '픽사',
  '넷플릭스', 'netflix', '왓챠', '티빙', '쿠팡플레이', '웨이브', '스튜디오보난자', '인디스토리', '영화사진진', '판씨네마',
  '트윈플러스파트너스', '찬란', 'challanfilm', '그린나래', 'greennarae', '에이스메이커', 'acemaker', '제이앤씨미디어', 'sidus', '싸이더스',
  '바른손이앤에이', 'thecoupdistribution', '마인드마크', '안다미로', '이놀미디어', '해피송', '20thcenturystudioskorea', '이십세기스튜디오',
  '마노엔터테인먼트', '블루라벨픽쳐스', '필름다빈', '트리플픽쳐스', '명필름', '필름메이크어스', '스튜디오디에이치엘', '디즈니플러스', '바이포엠',
  'disneykorea', '디즈니코리아', 'disneyplus', '플러스엠', 'plusm', 'atninefilm', '엣나인필름', 'koreafilm', '코리아필름', 'apple대한민국', '월트디즈니코리아', '소니픽처스코리아', '워너브러더스코리아', '유니버설픽쳐스코리아', '파라마운트코리아', '마블스튜디오', '쇼박스코리아', '씨제이이엔엠', 'jtbcmovie', 'jtbc스튜디오',
  'warnerbros', 'sonypictures', 'universalpictures', 'paramountpictures', 'waltdisney', 'disney', 'pixar', 'marvel',
  'lucasfilm', '20thcentury', 'searchlight', 'focusfeatures', 'a24', 'neon', 'lionsgate', 'stxfilms', 'miramax',
  'studiocanal', 'pathé', 'pathe', 'wildbunch', 'mubi', 'kinolorber', 'janusfilms', 'criterion', 'arrowfilms',
  'magnoliapictures', 'ifcfilms', 'wellgousa', 'toho', 'shochiku', 'gaga', 'bittersend', 'toei', 'oscilloscope',
  'strandreleasing', 'musicboxfilms', 'cohenmedia', 'appletv', 'appleoriginal', 'amazonmgm', 'mgm', 'metro-goldwyn-mayer',
  'dreamworks', 'illumination', 'bluesky', 'laika', 'gkids', 'crunchyroll', 'funimation', 'sentai', 'eone', 'entertainmentone',
  'constantin', 'studioghibli', 'trinity', 'cineverse', 'dekanalog', 'filmmovement', 'picturehouse', 'darkstar', 'sonyclassics',
  'hbo', 'hbomax', 'primevideo', 'amazonprime', 'hulu', 'peacock', 'showtime', '20thcenturystudios', 'curzon', 'momentumpictures',
  'utopia', 'cinemaguild', 'filmrise', 'neonrated', 'theforgedistribution',
  '부산국제영화제', 'biff', 'busaninternationalfilmfestival', '전주국제영화제', 'jeonjuiif', 'jeonjuff', '베를린국제영화제', 'berlinale',
  '도쿄국제영화제', 'tokyointernationalfilmfestival', '東京国際映画祭', '칸영화제', 'festivaldecannes', '베니스국제영화제', 'labiennale',
  '선댄스', 'sundance', 'torontointernationalfilmfestival', 'tiff', 'iiff', 'rotterdam', 'locarno', 'sansebastian', 'karlovyvary',
  'moma', 'filmatlincolncenter', 'dmz국제다큐멘터리영화제', '서울독립영화제', '부천국제판타스틱영화제', 'bifan', 'ski?ff'.replace('?',''),
];
const GENERIC_CHANNEL = new Set(['new', 'hbo', 'a24', 'neon', 'mgm', 'disney', 'tiff', 'mubi', 'eone', 'gaga', 'toei', 'trinity']);
// 디즈니 코리아 등은 별도 키로 처리하되 Disney 본사 채널(정확히 'disney'·'disney korea')도 공식으로 인정
const DISNEY_OK = (c) => c === 'disney' || c === 'disneykorea' || c === '디즈니코리아' || c === 'waltdisney' || /disneypictures|disneystudios|disneyanimation|pixar/.test(c);
const normChan = (s) => (s || '').toLowerCase().normalize('NFC').replace(/[\s\p{P}\p{S}]+/gu, '');
const OFFICIAL_NORM = OFFICIAL_CHANNELS.map((k) => normChan(k));
const FESTIVAL_RE = /(영화제|film\s*festival|filmfestival|\bbiff\b|\btiff\b|jeonju|jiff|berlinale|tokyo\s*international|東京国際映画祭|sundance|rotterdam|locarno|san\s*sebasti|karlovy|dmz|서울독립|부천|bifan|\biiff\b|moma|lincoln\s*center|film\s*by\s*the\s*sea|japan\s*foundation|nipon\s*connection|niff|tallinn|gijón|gijon|sitges|málaga|malaga|havana|cairo|busan)/i;
function isOfficialChannel(ch) {
  const raw = ch || '';
  const c = normChan(raw);
  if (!c) return false;
  for (let i = 0; i < OFFICIAL_CHANNELS.length; i++) {
    if (!c.includes(OFFICIAL_NORM[i])) continue;
    if (GENERIC_CHANNEL.has(OFFICIAL_CHANNELS[i])) {
      if (c === OFFICIAL_NORM[i] || (/official|공식|movie|pictures|studios|films|entertainment|엔터테인먼트|영화사|스튜디오|픽쳐스|필름/.test(c) && c !== OFFICIAL_NORM[i])) return true;
      if (OFFICIAL_CHANNELS[i] === 'disney' && DISNEY_OK(c)) return true;
      continue;
    }
    return true;
  }
  if (FESTIVAL_RE.test(raw)) return true;
  return false;
}
function isFestivalChannel(ch) { return FESTIVAL_RE.test(ch || ''); }
const BAD_CHANNEL_RE = /(reaction|리액션|리뷰|review|패러디|parody|번역|자막|subtitle|엉아|무비콕|이돌이|컬처앤스타|브랜드뉴|무비킹|영화예고편|southern\s*all|TrailersAddictor|Mchubo|Trailer\s*Feed|Information\s*About\s*Actor|Reaction\s*of\s*K|We\s*Love\s*the\s*Drama|Movie\s*Trailers\s*Source|사과씨네집|푸돌이|Sky\s*TV|스카이\s*시네마|Peyton\s*Carson|Ghost\s*Universe|EonTalk|Far\s*East\s*Films|TRAILERS?|Trailer\s*Zone|Movie\s*Fun|Film\s*Threat|짜집기|한드예고|아저씨네)/i;

const norm = (s) => (s || '').toLowerCase().normalize('NFC').replace(/[\s\p{P}\p{S}]+/gu, '').replace(/[^\p{L}\p{N}]/gu, '');
function cleanTitle(t) { return (t || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim(); }
function titleVariants(t) {
  const out = new Set(); const add = (x) => { x = (x || '').trim(); if (x) out.add(x); };
  add(t); const c = cleanTitle(t); add(c);
  add(t.replace(/^(더|디)\s+/, '')); add(c.replace(/^(더|디)\s+/, ''));
  add(t.replace(/^(The|A|An)\s+/i, '')); add(c.replace(/^(The|A|An)\s+/i, ''));
  return [...out];
}
const JAMO_L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const JAMO_V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const JAMO_T = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
function toJamo(s) {
  let out = '';
  for (const ch of s.normalize('NFC')) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) { const n = code - 0xac00; out += JAMO_L[Math.floor(n / 588)] + JAMO_V[Math.floor((n % 588) / 28)] + JAMO_T[n % 28]; }
    else out += ch;
  }
  return out;
}
function levenshtein(a, b) {
  if (a === b) return 0; if (!a.length) return b.length; if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
function jamoSim(a, b) {
  const ja = toJamo(norm(a)), jb = toJamo(norm(b));
  if (!ja || !jb) return 0;
  if (Math.abs(ja.length - jb.length) > 4) return 0;
  return 1 - levenshtein(ja, jb) / Math.max(ja.length, jb.length);
}
function tokenizeWithPos(raw) {
  const arr = []; const re = /[\p{L}\p{N}]+/gu; let m;
  while ((m = re.exec(raw))) arr.push({ text: m[0], start: m.index, end: m.index + m[0].length });
  return arr;
}

const DECOR_TOKENS = new Set(['영화','개봉','대개봉','단독','최초','공개','메인','예고편','티저','공식','인터내셔널','글로벌','해외','국내','런칭','절찬','상영중','스페셜','기념','재개봉','리마스터링','한글자막','자막','한글','1차','2차','3차','4차','5차','ver','full','movie','film','official','trailer','teaser','hd','4k','uhd','eng','sub','그리고','오직','단','최강','초','번','차','월','일','년','개','주']);
function inBracketOrQuote(raw, start, end) {
  const pairs = [['[',']'],['(',')'],['{','}'],['《','》'],['「','」'],['『','』'],["'","'"],['"','"'],['“','”'],['‘','’'],['【','】']];
  for (const [o, c] of pairs) {
    const before = raw.lastIndexOf(o, start - 1);
    if (before === -1) continue;
    const between = raw.slice(before + 1, start);
    if (o !== c && between.includes(o)) continue;
    if (o === c && between.includes(c)) continue;
    if (raw.slice(before + 1, start).includes('\n')) continue;
    const after = raw.indexOf(c, end);
    if (after !== -1) return true;
  }
  return false;
}
function bracketInnerOk(raw, vtoks, i, j, nTokens, fuzzy) {
  const start = vtoks[i].start, end = vtoks[j].end;
  const pairs = [['[',']'],['(',')'],['{','}'],['《','》'],['「','」'],['『','』'],["'","'"],['"','"'],['“','”'],['‘','’'],['【','】']];
  for (const [o, c] of pairs) {
    const before = raw.lastIndexOf(o, start - 1);
    if (before === -1) continue;
    const between = raw.slice(before + 1, start);
    if (o !== c && between.includes(o)) continue;
    if (o === c && between.includes(c)) continue;
    if (between.includes('\n')) continue;
    const after = raw.indexOf(c, end);
    if (after === -1) continue;
    // 이 괄호 안에서 매칭이 성립
    const inner = raw.slice(before + 1, after);
    const innerToks = tokenizeWithPos(inner);
    // 매칭 창이 괄호 내용의 시작이면 OK (예: [유마 카운티의 끝에서: 주유소 살인사건])
    const innerBefore = raw.slice(before + 1, start).trim();
    const atStart = innerBefore.replace(/[\s\-–—:·,.!?~'"“”‘’]/g, '') === '';
    if (atStart) return true;
    if (innerToks.length <= nTokens + 1) return true;
    // 감독·배우 이름 나열 뒤에 제목이 오는 경우: "낸 골딘, 모든 아름다움과 유혈사태"
    const beforeToks = tokenizeWithPos(innerBefore);
    if (beforeToks.length <= 3 && /[,·&\/]\s*$/.test(innerBefore)) return true;
    return false;
  }
  return false;
}
function positionOk(raw, vtoks, i, j, nTokens, fuzzy) {
  const start = vtoks[i].start, end = vtoks[j].end;
  if (bracketInnerOk(raw, vtoks, i, j, nTokens, fuzzy)) return true;
  if (raw[start - 1] === '#') return true;
  const pipeIdx = [raw.lastIndexOf('|', start - 1), raw.lastIndexOf('｜', start - 1), raw.lastIndexOf('／', start - 1)];
  const segStartChar = Math.max(...pipeIdx) + 1;
  const nextPipes = [raw.indexOf('|', end), raw.indexOf('｜', end), raw.indexOf('／', end)].filter((x) => x >= 0);
  const segEndChar = nextPipes.length ? Math.min(...nextPipes) : raw.length;
  const beforeToks = tokenizeWithPos(raw.slice(segStartChar, start)).map((t) => t.text.toLowerCase());
  const startOk = beforeToks.every((t) => /^\d+$/.test(t) || DECOR_TOKENS.has(t) || /^\d+(월|일|년)$/.test(t));
  const afterRaw = raw.slice(end, segEndChar);
  let afterTrim = afterRaw.replace(/^[\s\-–—:·,.!?~'"”’)\]]+/, '');
  const KW = /^(예고편|티저|trailer|teaser|official|공식|메인|런칭|인터내셔널|글로벌|해외|1차|2차|3차|4차|한글|eng|full|sub|자막|공개|preview|메이킹|스페셜|기념)/i;
  const parenStripped = /^\([^)]*\)/.test(afterTrim) ? afterTrim.replace(/^\([^)]*\)/, '').replace(/^[\s\-–—:·,.!?~]+/, '') : '';
  const afterKeyword = KW.test(afterTrim) || (parenStripped !== '' && KW.test(parenStripped));
  const cleanedAfter = afterTrim.replace(/^(\(?(19|20)\d{2}\)?|4k|hd|uhd|eng|sub|한글|자막|[\s\-–—:·,.!?~])+/gi, '');
  const afterOk = afterKeyword || cleanedAfter.trim() === '' || KW.test(cleanedAfter);
  return startOk && afterOk;
}

/** 후보 제목에서 영화 제목 매칭(정확 → 자모 유사도) + 제목 위치(대괄호·맨앞·예고편 키워드 직전) 확인 후 첫 유효 일치 반환 */
function matchTitle(vt, mt, festivalChannel) {
  const raw = (vt || '').normalize('NFC');
  const vtoks = tokenizeWithPos(raw);
  const variants = titleVariants(mt);
  // 1) 정확 일치 (토큰 창)
  for (const variant of variants) {
    const vnorm = norm(variant);
    const nTokens = variant.split(/\s+/).filter(Boolean).length;
    for (let size = Math.max(1, nTokens - 1); size <= nTokens + 1; size++) {
      for (let i = 0; i + size <= vtoks.length; i++) {
        const win = vtoks.slice(i, i + size);
        if (norm(win.map((t) => t.text).join('')) !== vnorm) continue;
        const nextTok = vtoks[i + size];
        if (nextTok && /^[2-9]$/.test(nextTok.text)) continue; // 속편 가드
        if (festivalChannel || positionOk(raw, vtoks, i, i + size - 1, nTokens, false)) return { ok: true, exact: true, variant, raw, vtoks, i, j: i + size - 1 };
      }
    }
  }
  // 2) 자모 유사도 (철자 변형: 에밀리아 페레스↔페레즈, 올 앤↔올 앳, 햄닛↔햄넷)
  for (const variant of variants) {
    const vnorm = norm(variant);
    if (vnorm.length < 2) continue;
    const threshold = vnorm.length <= 2 ? 0.8 : 0.88;
    const nTokens = variant.split(/\s+/).filter(Boolean).length;
    for (let size = Math.max(1, nTokens - 1); size <= nTokens + 1; size++) {
      for (let i = 0; i + size <= vtoks.length; i++) {
        const win = vtoks.slice(i, i + size);
        const joined = win.map((t) => t.text).join(' ');
        if (Math.abs(norm(joined).length - vnorm.length) > 2) continue;
        const sim = jamoSim(joined, variant);
        if (sim < threshold) continue;
        const nextTok = vtoks[i + size];
        if (nextTok && /^[2-9]$/.test(nextTok.text)) continue;
        if (!(festivalChannel || positionOk(raw, vtoks, i, i + size - 1, nTokens, true))) continue;
        return { ok: true, exact: false, variant, sim, raw, vtoks, i, j: i + size - 1 };
      }
    }
  }
  return { ok: false };
}

const TRAILER_RE = /(예고편|티저|trailer|teaser|预告|予告)/i;
const OFFICIAL_RE = /(공식|official)/i;
const BAD_RE = /(리뷰|결말|해석|해설|몰아보기|요약|총정리|명장면|명대사|비하인드|메이킹|\bmaking\b|behind|reaction|반응|패러디|parody|fan\s*made|팬메이드|\bost\b|뮤직비디오|music video|\bcover\b|커버|가사|lyrics|shorts|#shorts|순위|랭킹|ranking|\btop\s*\d|리액션|씬\s*모음|클립|\bclip\b|다시보기|무비톡|스포일러|spoiler|ending|explained|인터뷰|interview|시사회|무대인사|제작발표회|기자간담회|\bpress\b|이동진|언택트톡|트리뷰트|무비킹|브랜드뉴|광고없는|prototype|gameplay|launch\s*trailer|playthrough|early\s*access|게임|스팀|steam|데모\s*버전|itch\.io|공식\s*예고편?\s*아님|아닙니다|not\s*official|official\s*아님)/i;
const VARIANT_RE = /(흑백판|확장판|감독판|리마스터|무삭제|더빙|dubbed|감독\s*컷|director'?s?\s*cut)/i;
function parseDuration(t) { if (!t) return 0; const p = t.split(':').map(Number); if (p.some(Number.isNaN)) return 0; return p.reduce((a, n) => a * 60 + n, 0); }
function parsePubYear(t) {
  const m = (t || '').match(/(\d+)\s*(년|개월|주|일|시간|분|초)/);
  if (!m) return null;
  const n = Number(m[1]), unit = m[2];
  let years = 0; if (unit === '년') years = n; else if (unit === '개월') years = n / 12; else if (unit === '주') years = n / 52;
  return NOW_YEAR - Math.round(years);
}

function evaluate(movie, cand, rank) {
  const t = cand.title || '';
  if (VARIANT_RE.test(t) && !VARIANT_RE.test(movie.title)) return null;
  if (!TRAILER_RE.test(t)) return null;
  if (BAD_RE.test(t)) return null;
  const dur = parseDuration(cand.length);
  if (dur > 0 && (dur < 12 || dur > 480)) return null;
  const channelOfficial = isOfficialChannel(cand.channel);
  const officialMark = OFFICIAL_RE.test(t);
  if (!channelOfficial && !officialMark) return null;
  if (BAD_CHANNEL_RE.test(cand.channel || '') && !channelOfficial) return null;
  const tm = matchTitle(t, movie.title, isFestivalChannel(cand.channel));
  if (!tm.ok) return null;

  const nmt = norm(tm.variant);
  const nvt = norm(t);
  const titleYears = (t.match(/(19|20)\d{2}/g) || []).map(Number);
  const snippetYears = ((cand.snippet || '').match(/(19|20)\d{2}/g) || []).map(Number);
  const pubYear = parsePubYear(cand.published);
  let yearOk = false, yearExact = false;
  if (titleYears.length > 0) { yearOk = titleYears.some((y) => Math.abs(y - movie.year) <= 1); yearExact = titleYears.some((y) => y === movie.year); }
  else if (snippetYears.length > 0) { yearOk = snippetYears.some((y) => Math.abs(y - movie.year) <= 1) || (pubYear !== null && pubYear >= movie.year - 2 && pubYear <= movie.year + 3); yearExact = snippetYears.some((y) => y === movie.year); }
  else if (pubYear !== null) { yearOk = pubYear >= movie.year - 2 && pubYear <= movie.year + 3; }
  const oldFilmException = !yearOk && channelOfficial && officialMark && nmt.length >= 3 && movie.year <= 2012 && titleYears.length === 0 && snippetYears.length === 0 && pubYear !== null && pubYear >= movie.year - 2 && pubYear <= movie.year + 6;
  if (!yearOk && !oldFilmException) return null;

  let score = 0;
  if (channelOfficial) score += 5;
  if (officialMark) score += 2;
  if (/(예고편|trailer)/i.test(t)) score += 1;
  if (/(티저|teaser)/i.test(t) && !/(예고편|trailer)/i.test(t)) score -= 0.5;
  if (yearExact) score += 2; else if (yearOk) score += 1;
  if (nvt.startsWith(nmt)) score += 1;
  score += tm.exact ? 2 : Math.max(0, (tm.sim - 0.88) * 20);
  score -= Math.min(rank, 15) * 0.05;
  const reasons = [channelOfficial ? '공식채널' : '제목공식', tm.exact ? '제목일치' : `제목유사(${tm.sim.toFixed(2)})`, yearExact ? '연도일치' : yearOk ? '연도근접' : '구작공식', `순위${rank + 1}`];
  return { cand, score, reasons: reasons.join('·') };
}

function walkVideos(node, out) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) { for (const v of node) walkVideos(v, out); return; }
  if (node.videoRenderer) {
    const v = node.videoRenderer;
    out.push({
      videoId: v.videoId,
      title: (v.title?.runs || []).map((r) => r.text).join('') || v.title?.simpleText || '',
      channel: (v.ownerText?.runs || []).map((r) => r.text).join('') || '',
      published: v.publishedTimeText?.simpleText || '',
      length: v.lengthText?.simpleText || '',
      snippet: (v.detailedMetadataSnippets?.[0]?.snippetText?.runs || []).map((r) => r.text).join(' '),
    });
  }
  for (const k of Object.keys(node)) { if (k === 'videoRenderer') continue; walkVideos(node[k], out); }
}
async function fetchSearch(query) {
  const res = await fetch(`https://www.youtube.com/youtubei/v1/search?key=${INNERTUBE_KEY}&prettyPrint=false`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9,en;q=0.8' },
    body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: INNERTUBE_VER, hl: 'ko', gl: 'KR' } }, query }),
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json(); const vids = []; walkVideos(data, vids); return vids;
}
async function checkOembed(videoId) {
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
    if (res.status !== 200) return { ok: false, status: res.status };
    const j = await res.json();
    return { ok: true, status: 200, title: j.title, author: j.author_name };
  } catch (e) { return { ok: false, status: 0, error: String(e) }; }
}

const fromYear = Number(process.env.FROM_YEAR || 2020);
const toYear = Number(process.env.TO_YEAR || 2026);
const CONCURRENCY = Number(process.env.CONCURRENCY || 4);
const LIMIT = Number(process.env.LIMIT || 100000);
const ONLY_IDS = process.env.IDS ? process.env.IDS.split(',') : null;
const EXCLUDED = new Set((fs.existsSync(`${DIR}/excluded-ids.json`) ? JSON.parse(fs.readFileSync(`${DIR}/excluded-ids.json`, 'utf8')) : []));
const done = new Map();
if (fs.existsSync(OUT_FILE)) {
  for (const line of fs.readFileSync(OUT_FILE, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    try { const o = JSON.parse(line); done.set(o.id, o); } catch {}
  }
}
const statusSet = new Set((process.env.STATUS || '').split(',').filter(Boolean));
const todo = (ONLY_IDS ? MOVIES.filter((m) => ONLY_IDS.includes(m.id)) : MOVIES.filter((m) => m.year >= fromYear && m.year <= toYear && (!done.has(m.id) || statusSet.has(done.get(m.id).status) || ['fetch_error', 'error'].includes(done.get(m.id).status)))).slice(0, LIMIT);
console.log(`todo ${todo.length} (years ${fromYear}-${toYear}), existing ${done.size}`);
let okCount = 0, failCount = 0, idx = 0;
const out = fs.createWriteStream(OUT_FILE, { flags: 'a' });

async function processMovie(movie) {
  const clean = cleanTitle(movie.title);
  const queries = [`${movie.title} ${movie.year} 공식 예고편`];
  if (clean !== movie.title) queries.push(`${clean} ${movie.year} 공식 예고편`);
  queries.push(`${clean} 공식 예고편`);
  let anyEval = null, fetchOk = false, lastErr = '';
  for (const q of queries) {
    let vids = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      try { vids = await fetchSearch(q); fetchOk = true; break; }
      catch (e) { lastErr = String(e); await new Promise((r) => setTimeout(r, 800 * (attempt + 1))); }
    }
    if (!vids) continue;
    const evaled = [];
    vids.slice(0, 20).forEach((c, i) => { if (EXCLUDED.has(movie.id) || EXCLUDED.has(`${movie.id}:${c.videoId}`)) return; const ev = evaluate(movie, c, i); if (ev) evaled.push(ev); });
    evaled.sort((a, b) => b.score - a.score);
    for (const ev of evaled.slice(0, 4)) {
      const oe = await checkOembed(ev.cand.videoId);
      if (oe.ok) {
        return {
          id: movie.id, title: movie.title, year: movie.year, directors: movie.directors, status: 'matched',
          videoId: ev.cand.videoId, videoTitle: ev.cand.title, channel: ev.cand.channel, published: ev.cand.published,
          length: ev.cand.length, score: Number(ev.score.toFixed(2)), reason: ev.reasons, oembedTitle: oe.title, oembedAuthor: oe.author,
          altCount: evaled.length, query: q,
        };
      }
    }
    if (evaled.length > 0) { anyEval = evaled; break; }
  }
  if (!fetchOk) return { id: movie.id, title: movie.title, year: movie.year, status: 'fetch_error', error: lastErr };
  if (anyEval) return { id: movie.id, title: movie.title, year: movie.year, status: 'no_embed', candidates: anyEval.slice(0, 3).map((e) => ({ videoId: e.cand.videoId, title: e.cand.title, channel: e.cand.channel, score: e.score })) };
  return { id: movie.id, title: movie.title, year: movie.year, status: 'no_match' };
}
async function worker() {
  while (true) {
    const my = idx++; if (my >= todo.length) return;
    const movie = todo[my];
    let r;
    try { r = await processMovie(movie); } catch (e) { r = { id: movie.id, title: movie.title, year: movie.year, status: 'error', error: String(e) }; }
    if (r.status === 'matched') okCount++; else failCount++;
    out.write(JSON.stringify(r) + '\n');
    if ((okCount + failCount) % 25 === 0) console.log(`progress ${okCount + failCount}/${todo.length} matched=${okCount}`);
    await new Promise((r) => setTimeout(r, 100));
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
out.end();
// merge (뒤에 쓴 줄이 우선). fetch_error/error 는 기존 성공 기록이 있으면 유지
const merged = new Map();
for (const line of fs.readFileSync(OUT_FILE, 'utf8').split('\n')) {
  if (!line.trim()) continue;
  try {
    const o = JSON.parse(line);
    if ((o.status === 'fetch_error' || o.status === 'error') && merged.has(o.id) && merged.get(o.id).status !== o.status) continue;
    merged.set(o.id, o);
  } catch {}
}
fs.writeFileSync(`${DIR}/results.jsonl`, [...merged.values()].map((o) => JSON.stringify(o)).join('\n') + '\n');
console.log(`DONE processed=${okCount + failCount} matched=${okCount} failed=${failCount} total=${merged.size}`);
