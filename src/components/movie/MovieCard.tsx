"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Movie } from "@/types/movie";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { imgUrl } from "@/lib/utils";

export function MovieCard({ movie }: { movie: Movie }) {
    const router = useRouter();
    const runtime = movie.runtime ? `${movie.runtime} Min` : null;
    const info = [movie.year, runtime].filter(Boolean).join(" • ");

    return (
        <motion.div
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="group"
        >
            <Link href={`/movies/${movie.id}`} className="block">
                <div className="relative overflow-hidden rounded-xl bg-gray-900 shadow-lg">
                    <AspectRatio ratio={2 / 2.8}>

                        {/* Poster image */}
                        {movie.poster_url ? (
                            <img
                                src={imgUrl(movie.poster_url)}
                                alt={movie.title}
                                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                loading="lazy"
                                onError={(e) => {
                                    const t = e.target as HTMLImageElement;
                                    t.style.display = "none";
                                    (t.nextElementSibling as HTMLElement | null)?.style.removeProperty("display");
                                }}
                            />
                        ) : null}

                        {/* No image fallback */}
                        <div
                            className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-gray-500"
                            style={{ display: movie.poster_url ? "none" : undefined }}
                        >
                            <span className="text-3xl mb-1">🎬</span>
                            <span className="text-xs">No Image</span>
                        </div>

                        {/* Rating pill — top right */}
                        {movie.tmdb_rating && (
                            <div className="absolute top-2 right-2 z-20 flex items-center gap-0.5 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 rounded-full">
                                <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
                                <span className="text-[10px] font-bold text-yellow-400">{movie.tmdb_rating.toFixed(1)}</span>
                            </div>
                        )}

                        {/* Bottom gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 from-[5%] via-black/50 via-[40%] to-transparent to-[70%]" />

                        {/* Bottom content */}
                        <div className="absolute bottom-0 left-0 right-0 p-2.5 flex flex-col gap-2 z-10">
                            <div>
                                <h3 className="font-bold text-xs sm:text-sm text-white leading-tight line-clamp-2 drop-shadow">
                                    {movie.title}
                                </h3>
                                {info && (
                                    <p className="text-[10px] text-gray-400 mt-0.5">{info}</p>
                                )}
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-1.5">
                                <button
                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); router.push(`/movies/${movie.id}`); }}
                                    className="flex-1 text-[10px] sm:text-xs font-bold py-1.5 rounded-lg bg-yellow-500 text-black hover:bg-yellow-400 transition-colors"
                                >
                                    Details
                                </button>
                                <button
                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); router.push(`/movies/${movie.id}`); }}
                                    className="flex-1 text-[10px] sm:text-xs font-bold py-1.5 rounded-lg bg-gray-700/90 text-white hover:bg-gray-600 transition-colors"
                                >
                                    Watch
                                </button>
                            </div>
                        </div>

                    </AspectRatio>
                </div>
            </Link>
        </motion.div>
    );
}
