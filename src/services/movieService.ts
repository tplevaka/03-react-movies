import axios from "axios";
import type { Movie, MovieResponse } from "../types/movie";
export async function fetchMovies(
  query: string,
  signal?: AbortSignal,
): Promise<Movie[]> {
  const token = import.meta.env.VITE_TMDB_TOKEN;
  if (!token) throw new Error("TMDB token missing");
  const { data } = await axios.get<MovieResponse>(
    "https://api.themoviedb.org/3/search/movie",
    {
      params: { query },
      signal,
      headers: { Authorization: "Bearer " + token },
    },
  );
  return data.results;
}
