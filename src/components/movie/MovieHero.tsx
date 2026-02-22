"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Play, Plus, Info } from "lucide-react";
import { Movie } from "@/types/movie";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "@/components/common/RatingStars";
import { imgUrl } from "@/lib/utils";

export function MovieHero({ movie }: { movie: Movie | null }) {
    if (!movie) return (
        <div className="w-full h-[70vh] bg-background animate-pulse flex flex-col justify-end pb-24 px-8">
            <div className="h-8 bg-muted w-1/4 mb-4 rounded"></div>
            <div className="h-16 bg-muted w-2/3 mb-4 rounded"></div>
        </div>
    );

    return (
        <div className="relative w-full h-[80vh] md:h-[85vh] bg-background overflow-hidden border-b border-border">
            {/* Background with parallax blur effect */}
            <motion.div
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: "linear" }}
                className="absolute inset-0"
            >
                <img
                    src={imgUrl(movie.poster_url) || "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80"}
                    alt={movie.title}
                    className="w-full h-full object-cover object-top opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
            </motion.div>

            <div className="absolute bottom-0 inset-x-0 pb-16 sm:pb-24 z-10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col max-w-3xl pt-20"
                    >
                        {/* Badges */}
                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <Badge className="bg-primary text-primary-foreground font-black uppercase tracking-wider px-3 py-1 shadow-[0_0_15px_rgba(255,68,68,0.4)]">
                                {movie.genres?.[0] ?? "Featured"}
                            </Badge>
                            <Badge variant="outline" className="border-border bg-black/50 backdrop-blur-md px-3 py-1 font-bold text-muted-foreground">
                                {movie.year || new Date().getFullYear()}
                            </Badge>
                            <Badge variant="outline" className="border-accent/40 bg-accent/10 text-accent px-3 py-1 font-bold uppercase tracking-widest">
                                4K HDR
                            </Badge>
                            <Badge variant="outline" className="border-yellow-500/40 bg-yellow-500/10 px-3 py-1 flex items-center gap-1.5 backdrop-blur-md">
                                <RatingStars rating={movie.tmdb_rating || 0} />
                                <span className="font-bold text-yellow-500">{movie.tmdb_rating ? movie.tmdb_rating.toFixed(1) : "NR"}</span>
                            </Badge>
                        </div>

                        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-foreground mb-6 tracking-tighter drop-shadow-2xl leading-[1]">
                            <span className="gradient-text">{movie.title.split(' ')[0]} </span>
                            {movie.title.split(' ').slice(1).join(' ')}
                        </h1>

                        <p className="text-muted-foreground text-base sm:text-lg md:text-xl font-medium leading-relaxed mb-10 max-w-2xl line-clamp-3 md:line-clamp-4">
                            {movie.synopsis || "Experience the cinematic brilliance of this featured masterpiece. Dive into a world of action, drama, and pure entertainment designed to thrill and keep you on the edge of your seat."}
                        </p>

                        <div className="flex flex-wrap items-center gap-4">
                            <Button size="lg" className="gradient-btn h-14 px-8 text-lg font-bold rounded-xl shadow-[0_0_20px_rgba(255,68,68,0.3)] hover:scale-105 transition-transform" asChild>
                                <Link href={`/movies/${movie.id}`}>
                                    <Play className="w-6 h-6 mr-2 fill-current" />
                                    Watch Now
                                </Link>
                            </Button>

                            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold rounded-xl bg-black/40 backdrop-blur-md border-white/10 hover:bg-white/10 hover:text-white transition-all disabled:opacity-50" asChild>
                                <Link href={`/movies/${movie.id}`}>
                                    <Info className="w-6 h-6 mr-2 text-muted-foreground" />
                                    Details
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
