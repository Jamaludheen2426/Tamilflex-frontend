import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // allow all external poster image URLs (forum scrapes vary widely)
  },
};

export default nextConfig;
