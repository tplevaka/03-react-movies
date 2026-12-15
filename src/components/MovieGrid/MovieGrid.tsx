import s from "./MovieGrid.module.css";
import type { KeyboardEvent } from "react";
import type { Movie } from "../../types/movie";
interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}
export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={s.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <div
            className={s.card}
            role="button"
            tabIndex={0}
            onClick={() => onSelect(movie)}
            onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(movie);
              }
            }}
          >
            {movie.poster_path ? (
              <img
                src={"https://image.tmdb.org/t/p/w500" + movie.poster_path}
                alt={movie.title}
                loading="lazy"
              />
            ) : (
              <span>Poster unavailable</span>
            )}
            <h2 className={s.title}>{movie.title}</h2>
          </div>
        </li>
      ))}
    </ul>
  );
}
