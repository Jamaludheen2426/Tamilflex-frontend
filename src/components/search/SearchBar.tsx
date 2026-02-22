"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";

import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export function SearchBar({ initialQuery = "", onSearch }: { initialQuery?: string, onSearch: (val: string) => void }) {
    const [open, setOpen] = React.useState(false);
    const [value, setValue] = React.useState(initialQuery);
    const router = useRouter();

    const handleSelect = (currentValue: string) => {
        setValue(currentValue);
        setOpen(false);
        onSearch(currentValue);
    };

    const handleClear = () => {
        setValue("");
        onSearch("");
    };

    // Typical recent searches for demo
    const recentSearches = ["Leo", "Vikram", "Ponniyin Selvan", "Action", "Jailer"];

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <div className="relative w-full max-w-4xl mx-auto flex items-center gap-2">
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full justify-between h-14 bg-card/60 backdrop-blur-md border-border hover:bg-muted text-left px-5 rounded-2xl shadow-lg hover:border-primary/50 transition-all font-medium text-lg text-muted-foreground"
                    >
                        {value ? <span className="text-foreground">{value}</span> : "Search movies, genres, actors..."}
                        <Search className="ml-2 h-5 w-5 shrink-0 opacity-50" />
                    </Button>
                </PopoverTrigger>

                {value && (
                    <Button variant="ghost" size="icon" onClick={handleClear} className="absolute right-12 h-10 w-10 text-muted-foreground hover:text-white rounded-full">
                        <X className="h-4 w-4" />
                    </Button>
                )}
            </div>

            <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 bg-popover/95 backdrop-blur-xl border border-border shadow-2xl rounded-xl mt-2 overflow-hidden z-50">
                <Command>
                    <CommandInput
                        placeholder="Type to search..."
                        autoFocus
                        value={value}
                        onValueChange={(val) => {
                            setValue(val);
                            if (val.length > 2) onSearch(val);
                        }}
                        className="h-12 border-b border-border/50 text-base focus:ring-0"
                    />
                    <CommandList className="max-h-[300px] overflow-y-auto">
                        <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
                            No results found. Press Enter to search.
                        </CommandEmpty>
                        {!value && (
                            <CommandGroup heading="Recent Searches" className="text-muted-foreground [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold">
                                {recentSearches.map((search) => (
                                    <CommandItem
                                        key={search}
                                        value={search}
                                        onSelect={handleSelect}
                                        className="cursor-pointer px-4 py-3"
                                    >
                                        <Search className="mr-3 h-4 w-4 opacity-50 text-primary" />
                                        <span>{search}</span>
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        )}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
