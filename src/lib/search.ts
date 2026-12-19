import {
  getFestivalsSorted,
  type Festival,
  type Movie,
} from "@/data/festivals";

export type SearchHit = {
  festival: Festival;
  movie: Movie;
};

export type SearchResult = {
  movie: Movie;
  /** 이 영화가 걸린(검색어와 맞는) 영화제들 — 최신 수상일 순 */
  hits: SearchHit[];
};

/** 검색어 정규화: 소문자 + 모든 공백 제거 ("왕과 사는 남자" ↔ "왕과사는남자") */
export function normalizeQuery(value: string): string {
  return value.toLowerCase().replace(/\s+/g, "");
}

function movieHaystack(movie: Movie): string {
  return normalizeQuery(`${movie.title} ${movie.meta} ${movie.awards}`);
}

function festivalHaystack(festival: Festival): string {
  return normalizeQuery(`${festival.shortTitle} ${festival.subtitle} ${festival.date}`);
}

/**
 * 영화 제목·감독(meta)·수상 내역, 그리고 영화제 이름/연도로 수상작을 찾는다.
 * 영화 자체가 검색어와 맞으면 그 영화가 오른 모든 영화제를,
 * 영화제 이름만 맞으면 해당 영화제만 결과에 담는다.
 */
export function searchMovies(rawQuery: string): SearchResult[] {
  const query = normalizeQuery(rawQuery);
  if (!query) return [];

  const festivals = getFestivalsSorted();

  // 영화 id 순서(최신 영화제에 먼저 나온 순)로 묶기
  const movieOrder: Movie[] = [];
  const seen = new Set<string>();
  for (const festival of festivals) {
    for (const movie of festival.movies) {
      if (seen.has(movie.id)) continue;
      seen.add(movie.id);
      movieOrder.push(movie);
    }
  }

  const results: SearchResult[] = [];
  for (const movie of movieOrder) {
    const movieMatched = movieHaystack(movie).includes(query);
    const hits: SearchHit[] = [];

    for (const festival of festivals) {
      const festivalMovie = festival.movies.find((m) => m.id === movie.id);
      if (!festivalMovie) continue;
      if (movieMatched || festivalHaystack(festival).includes(query)) {
        hits.push({ festival, movie: festivalMovie });
      }
    }

    if (hits.length > 0) results.push({ movie, hits });
  }

  return results;
}
