import { NextRequest, NextResponse } from "next/server";

// Server-side image proxy — bypasses ISP blocks on image.tmdb.org
// Browser requests: /api/img?url=https://image.tmdb.org/...
// Server fetches from TMDB and streams back to browser

const ALLOWED_HOSTS = [
  "image.tmdb.org",
  "img.youtube.com",
  "i.extraimage.xyz",
  "i2.extraimage.xyz",
  "i3.extraimage.xyz",
  "i4.extraimage.xyz",
  "imageride.net",
  "img.imageride.net",
];

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const url = searchParams.get("url");

  if (!url) {
    return new NextResponse("Missing url param", { status: 400 });
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return new NextResponse("Invalid url", { status: 400 });
  }

  // Security: only proxy from known image hosts
  if (!ALLOWED_HOSTS.some((h) => parsed.hostname === h || parsed.hostname.endsWith("." + h))) {
    return new NextResponse("Host not allowed", { status: 403 });
  }

  try {
    const upstream = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; TamilFlix/1.0)" },
      next: { revalidate: 86400 }, // cache 24h on server
    });

    if (!upstream.ok) {
      return new NextResponse("Upstream error", { status: upstream.status });
    }

    const contentType = upstream.headers.get("content-type") ?? "image/jpeg";
    const buffer = await upstream.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, immutable",
      },
    });
  } catch {
    return new NextResponse("Fetch failed", { status: 502 });
  }
}
