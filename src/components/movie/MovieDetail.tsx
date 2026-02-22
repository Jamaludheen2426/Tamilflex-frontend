"use client";

import { useMovie } from "@/hooks/useMovies";
import { Star, Monitor, Globe, Download, ArrowLeft, Share2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { imgUrl } from "@/lib/utils";

function formatRuntime(minutes?: number): string {
    if (!minutes) return "";
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

const PLACEHOLDER = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWUyOTNiIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=";

export function MovieDetail({ id }: { id: string }) {
    const { data: movie, isLoading, isError } = useMovie(id);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#0f0101] flex items-center justify-center">
                <div className="text-white text-lg animate-pulse uppercase tracking-[0.3em] font-black italic" style={{ fontFamily: "Georgia,serif" }}>
                    Dimming the lights...
                </div>
            </div>
        );
    }

    if (isError || !movie) {
        return (
            <div className="min-h-screen bg-[#0f0101] flex items-center justify-center">
                <div className="text-center p-8 border border-red-900/40 rounded-xl bg-red-900/10 max-w-md">
                    <p className="text-red-400 text-lg font-bold mb-2">Movie Not Found</p>
                    <p className="text-gray-400 text-sm mb-4">This movie could not be loaded.</p>
                    <Link href="/" className="text-yellow-400 hover:text-yellow-300 text-sm font-bold uppercase tracking-widest">Back to Home</Link>
                </div>
            </div>
        );
    }

    const handleShare = () => {
        navigator.clipboard?.writeText(window.location.href);
        toast.info("Link copied to clipboard!");
    };

    const backdrop = movie.backdrop_url || movie.poster_url || "";

    return (
        <div className="min-h-screen bg-[#0f0101] text-white">

            {/* Backdrop hero */}
            <div className="relative w-full" style={{ height: "65vh", minHeight: "380px" }}>
                {backdrop && (
                    <>
                        <img src={imgUrl(backdrop)} alt={movie.title}
                            className="absolute inset-0 w-full h-full object-cover object-top"
                            style={{ filter: "blur(2px) brightness(0.28)", transform: "scale(1.04)" }}
                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                        />
                        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(15,1,1,0.2) 0%, rgba(15,1,1,0.55) 55%, #0f0101 100%)" }} />
                        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(15,1,1,0.95) 0%, transparent 55%)" }} />
                    </>
                )}
                <div className="absolute top-20 left-4 md:left-8 z-20">
                    <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-yellow-400 transition-colors font-bold text-sm uppercase tracking-widest">
                        <ArrowLeft className="w-4 h-4" /><span className="hidden sm:inline">Back</span>
                    </Link>
                </div>
                <div className="absolute bottom-0 left-0 right-0 z-10 px-4 md:px-8 pb-5" style={{ background: "linear-gradient(to top, #0f0101 55%, transparent)" }}>
                    <div className="max-w-6xl mx-auto flex items-end gap-3 flex-wrap">
                        {movie.year && <span className="text-yellow-300 font-bold text-sm">{movie.year}</span>}
                        {movie.source_format && <span className="border border-yellow-700 text-yellow-400 text-[10px] font-black px-2 py-0.5 uppercase tracking-widest">{movie.source_format}</span>}
                        {movie.languages?.map(l => <span key={l} className="border border-gray-600 text-gray-400 text-[10px] font-black px-2 py-0.5 uppercase tracking-widest">{l}</span>)}
                        {movie.runtime && <span className="text-gray-400 text-sm">{formatRuntime(movie.runtime)}</span>}
                    </div>
                </div>
            </div>

            {/* Main content — poster LEFT, info RIGHT */}
            <div className="max-w-6xl mx-auto px-4 md:px-8 pb-24 relative z-10 mt-6">
                <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">

                    {/* ── Poster ── fixed width, never stretches */}
                    <div className="flex-shrink-0 mx-auto md:mx-0" style={{ width: "200px" }}>
                        <div className="relative aspect-[2/3] overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.9)] hover:border-yellow-400/30 transition-colors duration-500">
                            <img
                                src={imgUrl(movie.poster_url) || PLACEHOLDER}
                                alt={movie.title}
                                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                                onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <div className="absolute top-3 left-3 px-2 py-1 bg-black/80 backdrop-blur-xl border border-yellow-400/20 rounded-full flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                                <span className="text-[8px] font-black text-yellow-400 uppercase tracking-[0.2em]">Premiere</span>
                            </div>
                        </div>
                    </div>

                    {/* ── Info ── takes remaining space */}
                    <div className="flex-1 min-w-0 space-y-5 pt-0 md:pt-4">

                        {/* Genre tags */}
                        {movie.genres && movie.genres.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {movie.genres.map((g, i) => (
                                    <span key={i} className="text-yellow-400 text-[10px] font-black uppercase tracking-[0.2em] bg-yellow-400/5 px-3 py-1 border border-yellow-400/15">
                                        {g}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Title */}
                        <div>
                            <h1 className="text-white font-black uppercase leading-none break-words"
                                style={{ fontFamily: "Georgia,'Times New Roman',serif", fontSize: "clamp(1.6rem,3.5vw,3.5rem)", letterSpacing: "-0.01em" }}>
                                {movie.title}
                            </h1>
                            {movie.year && <div className="text-yellow-400/50 text-base font-medium tracking-[0.2em] mt-1">{movie.year}</div>}
                        </div>

                        {/* Stats row */}
                        <div className="flex flex-row flex-wrap items-center gap-x-6 gap-y-3 py-4 border-y border-white/5">
                            {movie.tmdb_rating && (
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                        <span className="text-xl font-black text-white italic">{movie.tmdb_rating.toFixed(1)}</span>
                                        <span className="text-white/30 text-[9px] font-black uppercase tracking-widest">/ 10</span>
                                    </div>
                                    <div className="w-24 h-0.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500" style={{ width: `${movie.tmdb_rating * 10}%` }} />
                                    </div>
                                </div>
                            )}

                            {movie.source_format && (
                                <div className="flex flex-col gap-0.5">
                                    <div className="flex items-center gap-1 text-white/40 text-[9px] font-black uppercase tracking-[0.2em]">
                                        <Monitor className="w-3 h-3 text-yellow-400" />Format
                                    </div>
                                    <div className="text-white font-black text-sm uppercase italic">{movie.source_format}</div>
                                </div>
                            )}

                            {movie.languages && movie.languages.length > 0 && (
                                <div className="flex flex-col gap-0.5">
                                    <div className="flex items-center gap-1 text-white/40 text-[9px] font-black uppercase tracking-[0.2em]">
                                        <Globe className="w-3 h-3 text-yellow-400" />Audio
                                    </div>
                                    <div className="text-white font-black text-sm uppercase italic">{movie.languages.join(", ")}</div>
                                </div>
                            )}

                            {movie.runtime && (
                                <div className="flex flex-col gap-0.5">
                                    <div className="text-white/40 text-[9px] font-black uppercase tracking-[0.2em]">Runtime</div>
                                    <div className="text-white font-black text-sm uppercase italic">{formatRuntime(movie.runtime)}</div>
                                </div>
                            )}
                        </div>

                        {/* Synopsis */}
                        {movie.synopsis && (
                            <div className="space-y-2 max-w-2xl">
                                <div className="flex items-center gap-3">
                                    <span className="text-yellow-400 font-black uppercase tracking-[0.4em] text-[10px]">Synopsis</span>
                                    <div className="h-px flex-1 bg-gradient-to-r from-yellow-400/40 to-transparent" />
                                </div>
                                <p className="text-gray-300 text-sm leading-relaxed">{movie.synopsis}</p>
                            </div>
                        )}

                        {/* Director / Cast */}
                        {(movie.director || movie.actors) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {movie.director && (
                                    <div>
                                        <p className="text-[9px] font-black uppercase tracking-[0.25em] text-white/30 mb-1">Director</p>
                                        <p className="text-white font-semibold text-sm">{movie.director}</p>
                                    </div>
                                )}
                                {movie.actors && (
                                    <div>
                                        <p className="text-[9px] font-black uppercase tracking-[0.25em] text-white/30 mb-1">Cast</p>
                                        <p className="text-gray-300 text-sm line-clamp-2">{movie.actors}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-3 pt-1">
                            {movie.downloads && movie.downloads.length > 0 && (
                                <a href={movie.downloads[0].magnet_url ?? "#"} target="_blank" rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-black px-6 py-2.5 uppercase tracking-widest text-sm transition-all active:scale-95">
                                    <Download className="w-4 h-4" />Download Best
                                </a>
                            )}
                            <button onClick={handleShare}
                                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-yellow-400/30 text-white font-bold px-5 py-2.5 uppercase tracking-widest text-sm transition-all">
                                <Share2 className="w-4 h-4" />Share
                            </button>
                        </div>
                    </div>
                </div>

                {/* Download table */}
                {movie.downloads && movie.downloads.length > 0 && (
                    <div className="mt-14">
                        <div className="flex items-center gap-4 mb-4">
                            <Download className="w-4 h-4 text-yellow-400" />
                            <span className="text-yellow-400 font-black uppercase tracking-[0.3em] text-sm">All Download Links</span>
                            <div className="h-px flex-1 bg-gradient-to-r from-yellow-400/40 to-transparent" />
                        </div>
                        <div className="space-y-2">
                            {movie.downloads.map((dl) => (
                                <a key={dl.id} href={dl.magnet_url ?? "#"} target="_blank" rel="noopener noreferrer"
                                    className="flex items-center justify-between p-4 bg-white/[0.02] hover:bg-yellow-400/5 border border-white/5 hover:border-yellow-400/20 transition-all group">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center flex-shrink-0">
                                            <Download className="w-4 h-4 text-yellow-400" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <span className="font-black text-white text-sm uppercase">{dl.quality ?? "Unknown"}</span>
                                                {dl.codec && <span className="text-[10px] border border-white/20 text-gray-400 px-1.5 py-0.5 font-mono">{dl.codec}</span>}
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-500">
                                                {dl.audio_languages && <span>{dl.audio_languages}</span>}
                                                {dl.audio_format && <span>• {dl.audio_format}</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right ml-4 flex-shrink-0">
                                        <p className="font-black text-yellow-400 text-sm">{dl.file_size ?? ""}</p>
                                        <p className="text-[10px] text-gray-500 group-hover:text-yellow-400 transition-colors uppercase tracking-widest mt-0.5">{dl.source_type ?? "magnet"} ↗</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
