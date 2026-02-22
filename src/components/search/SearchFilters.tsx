"use client";

import { CATEGORIES } from "@/constants/categories";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal, X } from "lucide-react";
import { MovieFilters } from "@/types/movie";

interface SearchFiltersProps {
    filters: MovieFilters;
    onChange: (filters: MovieFilters) => void;
    onClear: () => void;
}

export function SearchFilters({ filters, onChange, onClear }: SearchFiltersProps) {
    const updateFilter = (key: keyof MovieFilters, value: any) => {
        onChange({ ...filters, [key]: value !== "All" ? value : undefined });
    };

    const hasFilters = !!filters.genre || !!filters.year || !!filters.language;

    return (
        <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full">
            <div className="flex flex-wrap items-center gap-3 p-4 bg-card/40 backdrop-blur-md border border-border rounded-2xl shadow-lg">
                <div className="flex items-center gap-2 text-muted-foreground mr-2">
                    <SlidersHorizontal size={18} />
                    <span className="font-semibold text-sm uppercase tracking-wider">Filters</span>
                </div>

                <Select value={filters.genre || "All"} onValueChange={(v) => updateFilter("genre", v)}>
                    <SelectTrigger className="w-[160px] h-10 bg-background/50 border-border focus:ring-primary rounded-xl font-medium">
                        <SelectValue placeholder="Genre" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-xl shadow-2xl z-[60]">
                        {CATEGORIES.map((cat) => (
                            <SelectItem key={cat} value={cat} className="cursor-pointer">
                                {cat === "All" ? "All Genres" : cat}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={String(filters.year ?? "All")} onValueChange={(v) => updateFilter("year", v === "All" ? undefined : Number(v))}>
                    <SelectTrigger className="w-[140px] h-10 bg-background/50 border-border focus:ring-primary rounded-xl font-medium">
                        <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-xl shadow-2xl z-[60]">
                        <SelectItem value="All">All Years</SelectItem>
                        <SelectItem value="2026">2026</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2022">2022</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={filters.language || "All"} onValueChange={(v) => updateFilter("language", v)}>
                    <SelectTrigger className="w-[140px] h-10 bg-background/50 border-border focus:ring-primary rounded-xl font-medium">
                        <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border rounded-xl shadow-2xl z-[60]">
                        <SelectItem value="All">All Languages</SelectItem>
                        <SelectItem value="Tamil">Tamil</SelectItem>
                        <SelectItem value="Telugu">Telugu</SelectItem>
                        <SelectItem value="Hindi">Hindi</SelectItem>
                        <SelectItem value="Malayalam">Malayalam</SelectItem>
                    </SelectContent>
                </Select>

                {hasFilters && (
                    <Button variant="ghost" onClick={onClear} className="ml-auto text-sm text-muted-foreground hover:text-white rounded-xl">
                        Clear All
                    </Button>
                )}
            </div>

            {/* Active Filter Badges */}
            {hasFilters && (
                <div className="flex flex-wrap gap-2 px-2">
                    {filters.genre && filters.genre !== "All" && (
                        <Badge variant="secondary" className="px-3 py-1 bg-secondary hover:bg-secondary/80 flex items-center gap-1 font-medium border border-border">
                            Genre: {filters.genre}
                            <X className="w-3 h-3 ml-1 cursor-pointer opacity-70 hover:opacity-100" onClick={() => updateFilter("genre", undefined)} />
                        </Badge>
                    )}
                    {filters.year && (
                        <Badge variant="secondary" className="px-3 py-1 bg-secondary hover:bg-secondary/80 flex items-center gap-1 font-medium border border-border">
                            Year: {filters.year}
                            <X className="w-3 h-3 ml-1 cursor-pointer opacity-70 hover:opacity-100" onClick={() => updateFilter("year", undefined)} />
                        </Badge>
                    )}
                    {filters.language && filters.language !== "All" && (
                        <Badge variant="secondary" className="px-3 py-1 bg-secondary hover:bg-secondary/80 flex items-center gap-1 font-medium border border-border">
                            Language: {filters.language}
                            <X className="w-3 h-3 ml-1 cursor-pointer opacity-70 hover:opacity-100" onClick={() => updateFilter("language", undefined)} />
                        </Badge>
                    )}
                </div>
            )}
        </div>
    );
}
