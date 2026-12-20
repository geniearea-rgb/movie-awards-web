"use client";

import type { Festival, Movie } from "@/data/festivals";
import type { RatingMap } from "@/lib/ratings";
import { useRatings } from "@/lib/use-ratings";
import DirectorNames from "./DirectorNames";
import Poster from "./Poster";
import RatingControl from "./RatingControl";
import UncheckButton from "./UncheckButton";

type Item = { movie: Movie; festivals: Festival[] };

/**
 * /me "내가 본 영화" 목록.
 * 영화 카드마다 별점 배지(인라인)와 체크 해제 버튼을 함께 보여 준다.
 */
export default function MeMovieList({
  items,
  initialRatings,
}: {
  items: Item[];
  initialRatings: RatingMap;
}) {
  const { ratings, pendingIds, setRating, toast } = useRatings(
    initialRatings,
    true
  );

  return (
    <>
      <div className="me-movie-list">
        {items.map(({ movie, festivals }) => (
          <div key={movie.id} className="movie-card watched">
            <div className="me-poster">
              <Poster movie={movie} festival={festivals[0]} />
            </div>
            <div className="movie-body">
              <div>
                <h3 className="movie-title">{movie.title}</h3>
                <p className="movie-meta">
                  <DirectorNames meta={movie.meta} showYear />
                </p>
                <p className="me-fest-tags">
                  {festivals.map((f) => (
                    <span key={f.id} className="me-fest-tag">
                      {f.shortTitle}
                    </span>
                  ))}
                </p>
              </div>
              <div className="movie-actions">
                <RatingControl
                  variant="inline"
                  movieId={movie.id}
                  movieTitle={movie.title}
                  rating={ratings[movie.id]}
                  onRate={setRating}
                  busy={pendingIds.has(movie.id)}
                />
                <UncheckButton movieId={movie.id} movieTitle={movie.title} />
              </div>
            </div>
          </div>
        ))}
      </div>
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
