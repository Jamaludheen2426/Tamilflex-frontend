"use client";

import { useInfiniteMovies } from "@/hooks/useInfiniteMovies";
import { MovieCard } from "@/components/movie/MovieCard";
import { MovieGridSkeleton } from "@/components/movie/MovieCardSkeleton";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Film } from "lucide-react";

export default function CategoryPage({ params }: { params: { slug: string } }) {
    const categoryStr = decodeURIComponent(params.slug);

    const {
        data,
        isLoading,
        isError,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage
    } = useInfiniteMovies({ genre: categoryStr });

    const allMovies = data?.pages.flatMap(page => page.movies) || [];

    return (
        <div className="min-h-screen bg-[#060100] pb-24">

            {/* Category banner */}
            <div className="relative w-full overflow-hidden" style={{ height: "40vh", minHeight: "280px" }}>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(6,1,0,0.4) 0%, #060100 100%)" }} />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-16">
                    <div className="inline-flex items-center gap-2 mb-4 bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 rounded-full px-5 py-2 text-xs font-bold tracking-widest uppercase">
                        Explore Genre
                    </div>
                    <h1 className="text-4xl sm:text-6xl font-black text-white mb-3 tracking-tighter uppercase" style={{ fontFamily: "Georgia,serif" }}>
                        {categoryStr} <span className="text-yellow-400">Movies</span>
                    </h1>
                    <p className="text-gray-400 text-base max-w-xl">
                        Browse the finest collection of {categoryStr.toLowerCase()} movies
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">

                <div className="flex items-center mb-6 pb-4 border-b border-white/10">
                    <h2 className="text-lg font-bold text-white border-l-4 border-yellow-400 pl-4">
                        {isLoading ? "Loading..." : `${allMovies.length} Movies Available`}
                    </h2>
                </div>

                {isError && (
                    <Alert variant="destructive" className="bg-red-900/10 border-red-900/30 text-red-400 mb-8">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>Failed to load category movies.</AlertDescription>
                    </Alert>
                )}

                {isLoading ? (
                    <MovieGridSkeleton count={15} />
                ) : allMovies.length === 0 && !isError ? (
                    <div className="flex flex-col items-center justify-center py-32 text-center">
                        <Film className="w-16 h-16 text-gray-600 mb-6" />
                        <h3 className="text-2xl font-black text-white mb-2">No Movies Found</h3>
                        <p className="text-gray-500 max-w-sm">There are no {categoryStr} movies in the database yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {allMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                )}

                {hasNextPage && (
                    <div className="flex justify-center mt-12 mb-8">
                        <Button
                            size="lg"
                            onClick={() => fetchNextPage()}
                            disabled={isFetchingNextPage}
                            className="bg-yellow-500 hover:bg-yellow-400 text-black font-black px-10 py-3 uppercase tracking-widest text-sm transition-all active:scale-95 rounded-none"
                        >
                            {isFetchingNextPage ? "Loading..." : "Load More Movies"}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
