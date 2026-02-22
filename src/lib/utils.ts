import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Returns the image URL directly.
 * image.tmdb.org is accessible in India — no proxy needed.
 * Forum image hosts (extraimage.xyz etc.) are dead — DB must be updated with TMDB URLs.
 */
export function imgUrl(url: string | null | undefined): string {
  if (!url) return "";
  return url;
}
