export interface Download {
    id:              number;
    quality:         string | null;
    codec:           string | null;
    audio_format:    string | null;
    audio_languages: string | null;
    file_size:       string | null;
    magnet_url:      string | null;
    source_type:     string | null;
}

export interface Movie {
    id:             number;
    title:          string;
    year?:          number;
    synopsis?:      string;
    director?:      string;
    actors?:        string;
    poster_url?:    string;
    backdrop_url?:  string;
    tmdb_rating?:   number;
    tmdb_id?:       number;
    source_format?: string;
    runtime?:       number;
    created_at:     string;
    genres:         string[];
    languages:      string[];
    downloads?:     Download[];   // only in detail view (/movies/:id)
}

export interface MovieFilters {
    search?:   string;
    genre?:    string;
    language?: string;
    quality?:  string;
    year?:     number;
    format?:   string;
    cursor?:   number;
    page?:     number;
    limit?:    number;
}

export interface MovieListResponse {
    movies:       Movie[];
    next_cursor:  number | null;
    count:        number;
    total?:       number;       // page mode only
    total_pages?: number;       // page mode only
}

export interface Genre {
    id:   number;
    name: string;
}

export interface Language {
    id:        number;
    name:      string;
    forum_id?: number;
}
