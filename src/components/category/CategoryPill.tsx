"use client";

import Link from "next/link";
import { ToggleGroupItem } from "@/components/ui/toggle-group";

export function CategoryPill({ category, isActive = false }: { category: string, isActive?: boolean }) {
    return (
        <ToggleGroupItem
            value={category}
            aria-label={`Toggle ${category}`}
            asChild
            className={`
        px-6 py-6 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 transform active:scale-95 shadow-md
        ${isActive
                    ? "bg-gradient-btn text-white shadow-[0_0_15px_rgba(255,68,68,0.4)] hover:bg-gradient-btn"
                    : "bg-card text-muted-foreground hover:bg-muted border border-border hover:border-white/10"
                }
      `}
        >
            <Link href={`/category/${category}`}>
                {category}
            </Link>
        </ToggleGroupItem>
    );
}
