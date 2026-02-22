"use client";

import { Star, StarHalf } from "lucide-react";

export function RatingStars({ rating, showCount = false, count = 142 }: { rating: number, showCount?: boolean, count?: number }) {
    const roundedRating = Math.round(rating * 2) / 2;
    const fullStars = Math.floor(roundedRating);
    const halfStar = roundedRating % 1 !== 0;
    const emptyStars = Math.max(0, 5 - fullStars - (halfStar ? 1 : 0));

    return (
        <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
                {[...Array(fullStars)].map((_, i) => (
                    <Star key={`full-${i}`} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
                {halfStar && (
                    <StarHalf className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                )}
                {[...Array(emptyStars)].map((_, i) => (
                    <Star key={`empty-${i}`} className="w-4 h-4 text-muted border-none" />
                ))}
            </div>
            {showCount && (
                <span className="text-sm font-medium text-muted-foreground ml-1">
                    {rating.toFixed(1)} / 10 <span className="text-xs">({count} votes)</span>
                </span>
            )}
        </div>
    );
}
