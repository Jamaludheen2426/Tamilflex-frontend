import { apiClient } from './axios';
import { Movie, MovieFilters, MovieListResponse, Genre, Language } from '@/types/movie';

export async function fetchMovies(filters?: MovieFilters): Promise<MovieListResponse> {
    const params = new URLSearchParams();
    if (filters?.search)                    params.append('search',   filters.search);
    if (filters?.genre && filters.genre !== 'All') params.append('genre', filters.genre);
    if (filters?.language)                  params.append('language', filters.language);
    if (filters?.quality)                   params.append('quality',  filters.quality);
    if (filters?.year)                      params.append('year',     filters.year.toString());
    if (filters?.format)                    params.append('format',   filters.format);
    if (filters?.cursor)                    params.append('cursor',   filters.cursor.toString());
    if (filters?.page)                      params.append('page',     filters.page.toString());
    if (filters?.limit)                     params.append('limit',    filters.limit.toString());

    const data = await apiClient.get<MovieListResponse>('/movies', { params });
    return data as any;
}

export async function fetchInfiniteMovies(
    filters?: MovieFilters & { cursor?: number }
): Promise<MovieListResponse> {
    return fetchMovies({ ...filters, limit: filters?.limit ?? 24 });
}

export async function fetchMovieById(id: number | string): Promise<Movie> {
    const data = await apiClient.get<Movie>(`/movies/${id}`);
    return data as any;
}

export async function fetchGenres(): Promise<Genre[]> {
    const data = await apiClient.get<Genre[]>('/genres');
    return data as any;
}

export async function fetchLanguages(): Promise<Language[]> {
    const data = await apiClient.get<Language[]>('/languages');
    return data as any;
}

export async function scrapeMoviesAPI() {
    const data = await apiClient.post('/scrape');
    return data;
}
