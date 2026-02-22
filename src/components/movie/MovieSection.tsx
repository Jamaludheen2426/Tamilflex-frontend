"use client";

import { useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { imgUrl } from "@/lib/utils";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { Movie } from "@/types/movie";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MovieSectionProps {
    title: string;
    movies: Movie[];
    viewAllLink?: string;
    icon?: string;
}

const PLACEHOLDER = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWUyOTNiIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=";

export default function MovieSection({ title, movies, viewAllLink, icon }: MovieSectionProps) {
    if (!movies || movies.length === 0) return null;

    const swiperRef = useRef<SwiperType | null>(null);

    return (
        <div className="mb-12">
            <div className="flex justify-between items-center mb-4 px-1">
                <div className="flex items-center gap-2">
                    {icon && <span className="text-xl">{icon}</span>}
                    <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">{title}</h2>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-yellow-500/20 border border-white/10 hover:border-yellow-400/40 text-white hover:text-yellow-400 transition-all"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-yellow-500/20 border border-white/10 hover:border-yellow-400/40 text-white hover:text-yellow-400 transition-all"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                    {viewAllLink && (
                        <Link href={viewAllLink} className="text-yellow-400 hover:text-yellow-300 transition-colors text-sm flex items-center gap-1 font-semibold ml-2">
                            View All <ChevronRight className="h-4 w-4" />
                        </Link>
                    )}
                </div>
            </div>

            <Swiper
                onSwiper={(swiper) => { swiperRef.current = swiper; }}
                modules={[Autoplay]}
                loop={movies.length > 6}
                autoplay={{ delay: 2500, disableOnInteraction: false, pauseOnMouseEnter: true }}
                slidesPerView={3}
                spaceBetween={10}
                breakpoints={{
                    640:  { slidesPerView: 4, spaceBetween: 12 },
                    768:  { slidesPerView: 5, spaceBetween: 14 },
                    1024: { slidesPerView: 6, spaceBetween: 16 },
                    1280: { slidesPerView: 7, spaceBetween: 16 },
                }}
            >
                {movies.map((movie, index) => (
                    <SwiperSlide key={movie.id || index} className="group">
                        <Link href={`/movies/${movie.id}`}>
                            <div className="relative overflow-hidden rounded-lg aspect-[2/3] bg-gray-800 cursor-pointer">
                                <img
                                    src={imgUrl(movie.poster_url) || PLACEHOLDER}
                                    alt={movie.title}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
                                    loading="lazy"
                                />
                                {movie.source_format && (
                                    <div className="absolute top-1 left-1 bg-yellow-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded leading-tight max-w-[90%] truncate">
                                        {movie.source_format.replace("TRUE ", "")}
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2">
                                    <h3 className="text-white font-semibold text-xs sm:text-sm mb-0.5 line-clamp-2">{movie.title}</h3>
                                    <p className="text-gray-300 text-[10px] sm:text-xs mb-1">{movie.year}</p>
                                    <div className="flex space-x-1.5">
                                        <span className="bg-yellow-500 text-black text-[10px] font-bold py-1 px-1.5 rounded flex-1 text-center">Details</span>
                                        <span className="bg-gray-700 text-white text-[10px] font-bold py-1 px-1.5 rounded flex-1 text-center">Watch</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
