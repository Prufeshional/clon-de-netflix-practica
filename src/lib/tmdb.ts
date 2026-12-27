import type { MediaItem } from "@/data/catalog";

interface TmdbResult {
id: number;
title?: string;
name?: string;
overview: string;
release_date?: string;
first_air_date?: string;
backdrop_path: string | null;
poster_path: string | null;
vote_average: number;
media_type?: "movie" | "tv";
}

const TMDB_BASE = "https://api.themoviedb.org/3";
const BACKDROP_BASE = "https://image.tmdb.org/t/p/w1280";
const CARD_BASE = "https://image.tmdb.org/t/p/w780";

function toMediaItem(
raw: TmdbResult,
fallbackType: "movie" | "tv",
index: number
): MediaItem {
const kind = raw.media_type === "tv" || raw.media_type === "movie" ? raw.media_type : fallbackType;
const title = raw.title ?? raw.name ?? "Sin título";
const dateStr = raw.release_date ?? raw.first_air_date ?? "";
const year = dateStr ? Number(dateStr.slice(0, 4)) : 2026;
const imgPath = raw.backdrop_path ?? raw.poster_path;

return {
    id: `tmdb-${kind}-${raw.id}`,
    title,
    year,
    rating: raw.vote_average >= 7.5 ? "Top" : "PG-13",
    duration: kind === "tv" ? "Serie" : "Película",
    genres: [kind === "tv" ? "Serie" : "Cine"],
    backdrop: imgPath ? `${BACKDROP_BASE}${imgPath}` : "/images/hero-fallback.jpg",
    synopsis: raw.overview || "Sinopsis no disponible por ahora.",
    featured: index === 0,
};
}

async function tmdbFetch(path: string): Promise<TmdbResult[]> {
const token = process.env.TMDB_READ_TOKEN;
if (!token) return [];

try {
    const res = await fetch(`${TMDB_BASE}${path}`, {
    headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
    },
    next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { results?: TmdbResult[] };
    return data.results ?? [];
} catch {
    return [];
}
}

export async function getCatalogSections() {
const [trendingRaw, moviesRaw, tvRaw] = await Promise.all([
    tmdbFetch("/trending/all/week?language=es-ES"),
    tmdbFetch("/movie/popular?language=es-ES&page=1"),
    tmdbFetch("/tv/popular?language=es-ES&page=1"),
]);

const trending = trendingRaw.map((item, i) => toMediaItem(item, "movie", i));
const movies = moviesRaw.map((item, i) => toMediaItem(item, "movie", i));
const tv = tvRaw.map((item, i) => toMediaItem(item, "tv", i));

return { trending, movies, tv };
}