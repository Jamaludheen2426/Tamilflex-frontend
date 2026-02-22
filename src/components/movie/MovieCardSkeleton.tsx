"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card } from "@/components/ui/card";

export function MovieCardSkeleton() {
    return (
        <Card className="h-full bg-card overflow-hidden border-border flex flex-col">
            <AspectRatio ratio={2 / 3}>
                <Skeleton className="w-full h-full rounded-none" />
            </AspectRatio>
            <div className="p-3 sm:p-4 flex flex-col gap-2 mt-auto absolute bottom-0 w-full bg-gradient-to-t from-background via-background/90 to-transparent pt-12">
                <Skeleton className="h-4 w-3/4 bg-muted-foreground/20" />
                <Skeleton className="h-4 w-1/2 bg-muted-foreground/20" />
                <div className="flex justify-between items-center mt-2">
                    <Skeleton className="h-4 w-10 bg-muted-foreground/20" />
                    <Skeleton className="h-4 w-12 rounded-full bg-muted-foreground/20" />
                </div>
            </div>
        </Card>
    );
}

export function MovieGridSkeleton({ count = 10 }: { count?: number }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {[...Array(count)].map((_, i) => (
                <MovieCardSkeleton key={i} />
            ))}
        </div>
    );
}
