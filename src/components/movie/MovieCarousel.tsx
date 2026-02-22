"use client";

import { useRef, useEffect } from "react";
import { Movie } from "@/types/movie";
import { MovieCard } from "./MovieCard";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export function MovieCarousel({ movies, title }: { movies: Movie[], title?: string }) {
    const plugin = useRef(
        Autoplay({ delay: 4000, stopOnInteraction: true })
    );

    return (
        <div className="w-full relative px-2 sm:px-0">
            {title && (
                <div className="flex items-center justify-between mb-8 sm:mb-10 pl-2 sm:pl-4 border-l-4 border-primary">
                    <h2 className="text-3xl sm:text-4xl font-black tracking-tighter text-foreground drop-shadow-md">
                        {title}
                    </h2>
                </div>
            )}

            <Carousel
                plugins={[plugin.current]}
                className="w-full"
                opts={{
                    align: "start",
                    loop: true,
                    containScroll: "trimSnaps"
                }}
                onMouseEnter={plugin.current.stop}
                onMouseLeave={plugin.current.reset}
            >
                <CarouselContent className="-ml-4 sm:-ml-6 py-4">
                    {movies.map((movie) => (
                        <CarouselItem key={movie.id} className="pl-4 sm:pl-6 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 min-w-[200px]">
                            <div className="h-full px-1">
                                <MovieCard movie={movie} />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <div className="hidden sm:block">
                    <CarouselPrevious className="absolute -left-12 top-1/2 bg-background/50 border-white/10 hover:bg-primary/20 hover:text-primary backdrop-blur-md" />
                    <CarouselNext className="absolute -right-12 top-1/2 bg-background/50 border-white/10 hover:bg-primary/20 hover:text-primary backdrop-blur-md" />
                </div>
            </Carousel>
        </div>
    );
}
