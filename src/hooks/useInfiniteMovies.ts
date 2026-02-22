import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchInfiniteMovies } from '@/lib/api/movies';
import { movieKeys } from '@/lib/api/queryKeys';
import { MovieFilters, MovieListResponse } from '@/types/movie';

export function useInfiniteMovies(filters?: MovieFilters) {
    return useInfiniteQuery<MovieListResponse, Error>({
        queryKey: movieKeys.list(filters || {}),
        queryFn: ({ pageParam }) =>
            fetchInfiniteMovies({
                ...filters,
                cursor: pageParam as number | undefined,
            }),
        initialPageParam: undefined,
        // API returns next_cursor = null when no more pages
        getNextPageParam: (lastPage) => lastPage.next_cursor ?? undefined,
    });
}
