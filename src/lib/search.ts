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
  return normalizeQuery(
    `${festival.shortTitle} ${festival.title} ${festival.subtitle} ${festival.date}`
  );
}

/**
 * 영화 제목·감독(meta)·수상 내역, 그리고 영화제 이름/연도로 수상작을 찾는다.
 * 영화제별 항목(수상 내역 포함)을 하나씩 대조하므로, 같은 영화라도
 * 한 영화제에서만 받은 수상명(예: "황금종려상")으로도 그 영화제가 결과에 잡힌다.
 */
export function searchMovies(rawQuery: string): SearchResult[] {
  const query = normalizeQuery(rawQuery);
  if (!query) return [];

  const festivals = getFestivalsSorted();

  const results: SearchResult[] = [];
  const byMovieId = new Map<string, SearchResult>();

  for (const festival of festivals) {
    const festivalMatched = festivalHaystack(festival).includes(query);
    for (const festivalMovie of festival.movies) {
      const movieMatched = movieHaystack(festivalMovie).includes(query);
      if (!festivalMatched && !movieMatched) continue;

      let result = byMovieId.get(festivalMovie.id);
      if (!result) {
        result = { movie: festivalMovie, hits: [] };
        byMovieId.set(festivalMovie.id, result);
        results.push(result);
      }
      result.hits.push({ festival, movie: festivalMovie });
    }
  }

  return results;
}
