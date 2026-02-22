"use client";

import React from "react";
import Link from "next/link";
import { Movie } from "@/types/movie";

interface Props {
    movies: Movie[];
}

const PLACEHOLDER = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWUyOTNiIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=";

export default function HomeMoviesList({ movies }: Props) {
    if (!movies || movies.length === 0) return null;

    return (
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
            {movies.map((movie, index) => (
                <Link
                    key={movie.id || index}
                    href={`/movies/${movie.id}`}
                    className="group overflow-hidden text-left rounded-lg transition-all duration-300 hover:scale-105"
                >
                    <div className="relative overflow-hidden rounded-lg shadow-lg bg-gray-800/40 backdrop-blur-sm border border-gray-700/50">
                        <div className="relative aspect-[2/3] overflow-hidden">
                            <img
                                src={movie.poster_url || PLACEHOLDER}
                                alt={movie.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
                                loading="lazy"
                            />

                            {/* Hover info overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {movie.tmdb_rating && (
                                        <div className="flex items-center mb-1.5">
                                            <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            <span className="ml-1 text-xs text-white font-bold">{movie.tmdb_rating.toFixed(1)}</span>
                                        </div>
                                    )}
                                    <p className="text-xs text-gray-300">{movie.year}</p>
                                    {movie.languages?.[0] && (
                                        <p className="text-[10px] text-gray-400 mt-0.5">{movie.languages[0]}</p>
                                    )}
                                </div>
                            </div>

                            {/* Format badge */}
                            {movie.source_format && (
                                <div className="absolute top-2 right-2 bg-yellow-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded max-w-[80%] truncate">
                                    {movie.source_format.replace("TRUE ", "")}
                                </div>
                            )}
                        </div>

                        <div className="p-2 sm:p-3">
                            <h3 className="font-semibold text-xs sm:text-sm text-white line-clamp-1 group-hover:text-yellow-400 transition-colors duration-300">
                                {movie.title}
                            </h3>
                            <div className="flex items-center text-[10px] sm:text-xs text-gray-400 mt-0.5 gap-1.5">
                                <span>{movie.year}</span>
                                {movie.languages?.[0] && (
                                    <>
                                        <span>•</span>
                                        <span className="truncate">{movie.languages[0]}</span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}
