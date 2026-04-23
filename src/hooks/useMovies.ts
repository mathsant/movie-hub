import { useQuery } from "@tanstack/react-query";
import { movieService } from "../services/movieService";

export function usePopularMovies(page = 1) {
  return useQuery({
    queryKey: ["movies", "popular", page],
    queryFn: () => movieService.getPopular(page),
  });
}

export function useTrendingMovies() {
  return useQuery({
    queryKey: ["movies", "trending"],
    queryFn: () => movieService.getTrending(),
  });
}

export function useMovieDetails(id: number) {
  return useQuery({
    queryKey: ["movies", "details", id],
    queryFn: () => movieService.getDetails(id),
    enabled: !!id,
  });
}

export function useMovieCredits(id: number) {
  return useQuery({
    queryKey: ["movies", "credits", id],
    queryFn: () => movieService.getCredits(id),
    enabled: !!id,
  });
}

export function useSearchMovies(query: string) {
  return useQuery({
    queryKey: ["movies", "search", query],
    queryFn: () => movieService.search(query),
    enabled: query.length > 2,
  });
}
