import { NextResponse } from "next/server";
import type { MediaItem } from "@/data/catalog";

interface TmdbSearchResult {
id: number;
media_type?: "movie" | "tv" | "person";
title?: string;
name?: string;
overview?: string;
release_date?: string;
first_air_date?: string;
backdrop_path?: string | null;
poster_path?: string | null;
vote_average?: number;
}

const TMDB_BASE = "https://api.themoviedb.org/3";
const BACKDROP_BASE = "https://image.tmdb.org/t/p/w780";

export async function GET(request: Request) {
const { searchParams } = new URL(request.url);
const query = searchParams.get("q")?.trim();

if (!query || query.length < 2) {
    return NextResponse.json({ results: [] });
}

const token = process.env.TMDB_READ_TOKEN;
if (!token) {
    return NextResponse.json(
    { results: [], error: "Falta TMDB_READ_TOKEN en .env.local" },
    { status: 500 }
    );
}

try {
    const url = `${TMDB_BASE}/search/multi?query=${encodeURIComponent(
    query
    )}&language=es-ES&include_adult=false&page=1`;

    const res = await fetch(url, {
    headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
    },
    cache: "no-store",
    });

    if (!res.ok) {
    return NextResponse.json({ results: [] }, { status: res.status });
    }

    const data = (await res.json()) as { results?: TmdbSearchResult[] };

    const results: MediaItem[] = (data.results ?? [])
    .filter((item) => item.media_type === "movie" || item.media_type === "tv")
    .slice(0, 12)
    .map((raw) => {
        const kind = raw.media_type === "tv" ? "tv" : "movie";
        const dateStr = raw.release_date ?? raw.first_air_date ?? "";
        const year = dateStr ? Number(dateStr.slice(0, 4)) : 2026;
        const imgPath = raw.backdrop_path ?? raw.poster_path;

        return {
        id: `tmdb-search-${kind}-${raw.id}`,
        title: raw.title ?? raw.name ?? "Sin título",
        year,
        rating: (raw.vote_average ?? 0) >= 7.5 ? "Top" : "PG-13",
        duration: kind === "tv" ? "Serie" : "Película",
        genres: [kind === "tv" ? "Serie" : "Cine"],
        backdrop: imgPath
            ? `${BACKDROP_BASE}${imgPath}`
            : "/images/hero-fallback.jpg",
        synopsis: raw.overview || "Sinopsis no disponible.",
        featured: false,
        };
    });

    return NextResponse.json({ results });
} catch {
    return NextResponse.json({ results: [] }, { status: 500 });
}
}