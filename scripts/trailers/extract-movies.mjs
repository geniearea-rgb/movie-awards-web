// AWARDSEEN 예고편 매칭 파이프라인 1단계 — 고유 영화 목록 추출
// src/data/festivals.ts 의 영화제별 수상작을 영화 ID 기준으로 합쳐 .trailers-work/movies.json 으로 저장한다.
// 실행: node scripts/trailers/extract-movies.mjs  (Node 22.18+ / 26: TS 파일 직접 import)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const WORK = process.env.WORK_DIR || path.join(ROOT, '.trailers-work');
fs.mkdirSync(WORK, { recursive: true });

const mod = await import(pathToFileURL(path.join(ROOT, 'src/data/festivals.ts')).href);
const F = mod.FESTIVALS;
const map = new Map();
for (const f of F) {
  for (const mv of f.movies) {
    let e = map.get(mv.id);
    if (!e) { e = { id: mv.id, title: mv.title, meta: mv.meta, awards: mv.awards, poster: mv.poster, festivals: [], festivalYears: [] }; map.set(mv.id, e); }
    e.festivals.push(f.shortTitle);
    e.festivalYears.push(f.year);
  }
}
const movies = [...map.values()].map((m) => {
  const ym = (m.meta.match(/\b(19|20)\d{2}\b/) || [])[0];
  const year = ym ? Number(ym) : Math.max(...m.festivalYears);
  const directors = m.meta.replace(/\s*\b(19|20)\d{2}\b\s*$/, '').replace(/\s*감독\s*$/, '').trim();
  return { ...m, year, directors };
});
movies.sort((a, b) => b.year - a.year || b.festivals.length - a.festivals.length || a.title.localeCompare(b.title, 'ko'));
fs.writeFileSync(path.join(WORK, 'movies.json'), JSON.stringify(movies, null, 1));
console.log(`wrote ${path.join(WORK, 'movies.json')} — ${movies.length}편`);
