"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useMovies } from "@/hooks/useMovies";
import { fetchMovies } from "@/lib/api/movies";
import TheaterHero from "@/components/movie/TheaterHero";
import MovieSection from "@/components/movie/MovieSection";
import { MovieCard } from "@/components/movie/MovieCard";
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

const PER_PAGE = 20;

export default function HomeClient() {
    const [page, setPage] = useState(1);

    // Hero + carousels
    const { data, isLoading, isError } = useMovies({ limit: 50 });
    const movies = data?.movies ?? [];

    const latestMovies = [...movies]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 20);

    const webDlMovies  = movies.filter(m => /web/i.test(m.source_format ?? "")).slice(0, 20);
    const blurayMovies = movies.filter(m => /blu|1080/i.test(m.source_format ?? "")).slice(0, 20);
    const tamilOnly    = movies.filter(m => m.languages?.length === 1 && m.languages[0] === "Tamil").slice(0, 20);

    // All Films — page-based
    const { data: allData, isLoading: allLoading } = useQuery({
        queryKey: ["all-films", page],
        queryFn: () => fetchMovies({ page, limit: PER_PAGE }),
        placeholderData: (prev) => prev,
    });

    const allMovies  = allData?.movies ?? [];
    const totalPages = allData?.total_pages ?? 1;
    const total      = allData?.total ?? 0;

    const goToPage = (p: number) => {
        setPage(p);
        document.getElementById("all-films")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const pageNumbers = (): (number | "...")[] => {
        if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
        const delta = 2;
        const left  = Math.max(2, page - delta);
        const right = Math.min(totalPages - 1, page + delta);
        const result: (number | "...")[] = [1];
        if (left > 2) result.push("...");
        for (let i = left; i <= right; i++) result.push(i);
        if (right < totalPages - 1) result.push("...");
        result.push(totalPages);
        return result;
    };

    if (isError) {
        return (
            <div className="min-h-screen bg-[#060100] flex items-center justify-center">
                <div className="text-center p-8 border border-red-900/40 rounded-xl bg-red-900/10 max-w-md">
                    <p className="text-red-400 text-lg font-bold mb-2">Connection Failed</p>
                    <p className="text-gray-400 text-sm">Could not reach the backend API on port 8000. Make sure the server is running.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-b from-[#060100] to-gray-950 text-white min-h-screen">

            <TheaterHero movies={latestMovies} isLoading={isLoading} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                {isLoading && (
                    <div className="space-y-10 mt-4">
                        {[1, 2, 3].map(i => (
                            <div key={i}>
                                <div className="h-6 w-40 bg-gray-800 rounded animate-pulse mb-4" />
                                <div className="flex gap-3">
                                    {[1,2,3,4,5,6].map(j => (
                                        <div key={j} className="flex-1 aspect-[2/2.8] bg-gray-800 rounded-lg animate-pulse" />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!isLoading && (
                    <>
                        {latestMovies.length > 0 && (
                            <MovieSection title="Latest Releases" movies={latestMovies} viewAllLink="/search" icon="🆕" />
                        )}
                        {webDlMovies.length > 0 && (
                            <MovieSection title="WEB-DL & OTT" movies={webDlMovies} viewAllLink="/search" icon="📺" />
                        )}
                        {blurayMovies.length > 0 && (
                            <MovieSection title="Blu-Ray & HD" movies={blurayMovies} viewAllLink="/search" icon="💿" />
                        )}
                        {tamilOnly.length > 0 && (
                            <MovieSection title="Tamil Originals" movies={tamilOnly} viewAllLink="/search" icon="🎭" />
                        )}
                    </>
                )}
            </div>

            {/* All Films — paginated */}
            <div id="all-films" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 mt-4 border-t border-white/5">
                <div className="flex items-center justify-center gap-3 mb-2">
                    <Film className="h-6 w-6 text-yellow-400" />
                    <h2 className="text-2xl md:text-3xl font-bold text-white">All Films</h2>
                </div>
                <p className="text-gray-500 text-center text-sm mb-2">
                    Browse our full collection of Tamil movies and dubbed releases
                </p>
                {total > 0 && (
                    <p className="text-center text-gray-600 text-xs mb-8">
                        {total} movies &mdash; Page {page} of {totalPages}
                    </p>
                )}

                {allLoading && (
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                        {Array.from({ length: PER_PAGE }).map((_, i) => (
                            <div key={i} className="aspect-[2/2.8] bg-gray-800 rounded-lg animate-pulse" />
                        ))}
                    </div>
                )}

                {!allLoading && allMovies.length > 0 && (
                    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                        {allMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                )}

                {totalPages > 1 && (
                    <Pagination className="mt-10">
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
