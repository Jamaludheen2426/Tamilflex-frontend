import { useQuery } from '@tanstack/react-query';
import { fetchMovies, fetchMovieById } from '@/lib/api/movies';
import { movieKeys } from '@/lib/api/queryKeys';
import { MovieFilters } from '@/types/movie';

export function useMovies(filters?: MovieFilters) {
    return useQuery({
        queryKey: movieKeys.list(filters || {}),
        queryFn: () => fetchMovies(filters),
        staleTime: 5 * 60 * 1000,
    });
}

export function useMovie(id: number | string) {
    return useQuery({
        queryKey: movieKeys.detail(id),
        queryFn: () => fetchMovieById(id),
        enabled: !!id,
        staleTime: 10 * 60 * 1000,
    });
}
