// AWARDSEEN 예고편 매칭 파이프라인 3단계 — .trailers-work/results.jsonl → src/data/trailers.ts
// 실행: node scripts/trailers/write-trailers-ts.mjs
// excluded-ids.json(있으면)에 있는 영화는 매칭에서 제외한다(수동 검수로 잘못된 매칭을 걸러 낸 목록).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const WORK = process.env.WORK_DIR || path.join(ROOT, '.trailers-work');
const OUT_TS = path.join(ROOT, 'src/data/trailers.ts');
const results = fs.readFileSync(path.join(WORK, 'results.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const exPath = fs.existsSync(path.join(WORK, 'excluded-ids.json')) ? path.join(WORK, 'excluded-ids.json') : path.join(ROOT, 'scripts/trailers/excluded-ids.json');
const excluded = fs.existsSync(exPath) ? new Set(JSON.parse(fs.readFileSync(exPath, 'utf8'))) : new Set();
const matched = results.filter((r) => r.status === 'matched' && !excluded.has(r.id)).sort((a, b) => a.id.localeCompare(b.id));

const lines = [];
lines.push('// 공식 YouTube 예고편 매칭 데이터 (영화 ID → YouTube videoId)');
lines.push('// - scripts/trailers/match-trailers.mjs 파이프라인으로 YouTube 검색 → 제목/연도/공식 채널·공식 표기 검증 →');
lines.push('//   YouTube oEmbed 200(임베드 허용) 응답을 통과한 항목만 수록했습니다.');
lines.push('// - 영상 파일은 저장하지 않고 youtube-nocookie 임베드로만 재생합니다 (서버 트래픽·용량 0).');
lines.push('// - 공식 예고편이 확인되지 않은 영화는 키가 없어 버튼이 표시되지 않습니다.');
lines.push(`// - 총 ${matched.length}편 매칭 (전체 1,837편 중 2000~2026년 수상작 검증분)`);
lines.push('');
lines.push('export const TRAILERS: Record<string, string> = {');
for (const r of matched) lines.push(`  "${r.id}": "${r.videoId}",`);
lines.push('};');
lines.push('');
lines.push('export function getTrailerId(movieId: string): string | undefined {');
lines.push('  return Object.prototype.hasOwnProperty.call(TRAILERS, movieId) ? TRAILERS[movieId] : undefined;');
lines.push('}');
fs.writeFileSync(OUT_TS, lines.join('\n') + '\n');
console.log(`wrote ${OUT_TS} — ${matched.length}편`);

const csvPath = path.join(WORK, 'trailers-audit.csv');
const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const rows = [['movieId','title','year','videoId','videoTitle','channel','published','length','reason','url']];
for (const r of [...matched].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, 'ko'))) {
  rows.push([r.id, r.title, r.year, r.videoId, r.videoTitle, r.channel, r.published, r.length, r.reason, `https://www.youtube.com/watch?v=${r.videoId}`]);
}
fs.writeFileSync(csvPath, '\uFEFF' + rows.map((row) => row.map(esc).join(',')).join('\n') + '\n');
console.log(`wrote ${csvPath}`);
