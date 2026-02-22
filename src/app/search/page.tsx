"use client";

import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { SearchBar } from "@/components/search/SearchBar";
import { SearchFilters } from "@/components/search/SearchFilters";
import { MovieCard } from "@/components/movie/MovieCard";
import { MovieGridSkeleton } from "@/components/movie/MovieCardSkeleton";
import { fetchMovies } from "@/lib/api/movies";
import { MovieFilters as FilterType } from "@/types/movie";
import { Film } from "lucide-react";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";

const PER_PAGE = 24;

export default function SearchPage() {
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const [filters, setFilters] = useState<FilterType>({
        genre: undefined,
        year: undefined,
        language: undefined,
    });

    useEffect(() => {
        const p = new URLSearchParams(window.location.search);
        const s = p.get("search");
        if (s) setQuery(s);
        const g = p.get("genre");
        if (g) setFilters(f => ({ ...f, genre: g }));
        const y = p.get("year");
        if (y) setFilters(f => ({ ...f, year: Number(y) }));
    }, []);

    const handleSearch = useCallback((q: string) => { setQuery(q); setPage(1); }, []);
    const handleFilterChange = useCallback((f: FilterType) => { setFilters(f); setPage(1); }, []);

    const { data, isLoading, isError } = useQuery({
        queryKey: ["movies-paged", { ...filters, search: query, page }],
        queryFn: () => fetchMovies({ ...filters, search: query || undefined, page, limit: PER_PAGE }),
        placeholderData: (prev) => prev,
    });

    const movies = data?.movies ?? [];
    const totalPages = data?.total_pages ?? 1;
    const total = data?.total ?? 0;

    const goToPage = (p: number) => {
        setPage(p);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const pageNumbers = (): (number | "...")[] => {
        if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
        const delta = 2;
        const left = Math.max(2, page - delta);
        const right = Math.min(totalPages - 1, page + delta);
        const result: (number | "...")[] = [1];
        if (left > 2) result.push("...");
        for (let i = left; i <= right; i++) result.push(i);
        if (right < totalPages - 1) result.push("...");
        result.push(totalPages);
        return result;
    };

    return (
        <div className="min-h-screen bg-[#060100] pt-20 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

                <div className="text-center pt-6 pb-2">
                    <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                        Search <span className="text-yellow-400">Movies</span>
                    </h1>
                    <p className="text-gray-500 text-sm">Search by title, filter by genre, year or language</p>
                </div>

                <div className="space-y-4">
                    <SearchBar onSearch={handleSearch} initialQuery={query} />
                    <SearchFilters
                        filters={filters}
                        onChange={handleFilterChange}
                        onClear={() => {
                            setQuery("");
                            setFilters({ genre: undefined, year: undefined, language: undefined });
                            setPage(1);
                        }}
                    />
                </div>

                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    {(query || filters.genre || filters.year || filters.language) ? (
                        <span className="text-gray-400 text-sm">
                            <strong className="text-white">{total}</strong> results
                            {query && <span> for &ldquo;<span className="text-yellow-400">{query}</span>&rdquo;</span>}
                        </span>
                    ) : (
                        <span className="text-gray-500 text-sm border-l-2 border-yellow-400 pl-3">
                            All Movies &mdash; <strong className="text-white">{total}</strong> total
                        </span>
                    )}
                    {totalPages > 1 && (
                        <span className="text-gray-600 text-xs">Page {page} of {totalPages}</span>
                    )}
                </div>

                {isLoading && <MovieGridSkeleton count={24} />}

                {isError && (
                    <div className="text-center py-20">
                        <p className="text-red-400 font-bold">Failed to load movies. Make sure backend is running.</p>
                    </div>
                )}

                {!isLoading && !isError && movies.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-32 text-center">
                        <Film className="w-14 h-14 text-gray-700 mb-5" />
                        <h3 className="text-xl font-black text-white mb-2">No movies found</h3>
                        <p className="text-gray-500 max-w-sm text-sm">Try a different search term or remove some filters.</p>
                    </div>
                )}

                {movies.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                        {movies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                )}

                {totalPages > 1 && (
                    <Pagination className="mt-8 pb-4">
                        <PaginationContent className="flex-wrap gap-1">
                            <PaginationItem>
                                <PaginationPrevious
                                    size="default"
                                    onClick={() => page > 1 && goToPage(page - 1)}
                                    className={page <= 1 ? "pointer-events-none opacity-30" : "cursor-pointer"}
                                />
                            </PaginationItem>

                            {pageNumbers().map((num, idx) => (
                                <PaginationItem key={idx}>
                                    {num === "..." ? (
                                        <PaginationEllipsis />
                                    ) : (
                                        <PaginationLink
                                            size="default"
                                            isActive={num === page}
                                            onClick={() => goToPage(num as number)}
                                            className="cursor-pointer"
                                        >
                                            {num}
                                        </PaginationLink>
                                    )}
                                </PaginationItem>
                            ))}

                            <PaginationItem>
                                <PaginationNext
                                    size="default"
                                    onClick={() => page < totalPages && goToPage(page + 1)}
                                    className={page >= totalPages ? "pointer-events-none opacity-30" : "cursor-pointer"}
                                />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                )}

            </div>
        </div>
    );
}
