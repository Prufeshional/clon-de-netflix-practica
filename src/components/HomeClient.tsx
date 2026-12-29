"use client";

import { useEffect, useState } from "react";
import FeaturedRow from "@/components/FeaturedRow";
import HeroBillboard from "@/components/HeroBillboard";
import MediaModal from "@/components/MediaModal";
import MediaRow from "@/components/MediaRow";
import Navbar from "@/components/Navbar";
import type { MediaItem } from "@/data/catalog";
import Footer from "@/components/Footer";

interface HomeClientProps {
featured: MediaItem;
trendingItems: MediaItem[];
movieItems: MediaItem[];
tvItems: MediaItem[];
}

export default function HomeClient({
featured,
trendingItems,
movieItems,
tvItems,
}: HomeClientProps) {
const [searchQuery, setSearchQuery] = useState("");
const [searchResults, setSearchResults] = useState<MediaItem[]>([]);
const [isSearching, setIsSearching] = useState(false);
const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

const trimmed = searchQuery.trim();
const showResults = trimmed.length >= 2;

useEffect(() => {
    if (!showResults) {
    return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
    setIsSearching(true);
    try {
        const res = await fetch(
        `/api/search?q=${encodeURIComponent(trimmed)}`,
        { signal: controller.signal }
        );
        const data = (await res.json()) as { results?: MediaItem[] };
        setSearchResults(data.results ?? []);
    } catch (err) {
        if ((err as Error).name !== "AbortError") {
        setSearchResults([]);
        }
    } finally {
        setIsSearching(false);
    }
    }, 300);

    return () => {
    clearTimeout(timer);
    controller.abort();
    setIsSearching(false);
    };
}, [trimmed, showResults]);

const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim().length < 2) {
    setSearchResults([]);
    setIsSearching(false);
    }
};

return (
    <main className="min-h-screen bg-[#070b14] text-slate-100">
    <Navbar onSearchChange={handleSearchChange} />

    {showResults ? (
        <div className="pt-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
            <p className="text-sm text-slate-400">
            {isSearching
                ? `Buscando "${trimmed}"...`
                : `Resultados para "${trimmed}" (${searchResults.length})`}
            </p>
        </div>
        {searchResults.length > 0 ? (
            <MediaRow
            id="resultados-busqueda"
            title="Resultados"
            items={searchResults}
            onSelect={setSelectedItem}
            />
        ) : (
            !isSearching && (
            <p className="mx-auto mt-6 max-w-7xl px-6 text-sm text-slate-400 sm:px-10">
                No se encontraron películas ni series con ese término.
            </p>
            )
        )}
        </div>
    ) : (
        <>
        <HeroBillboard item={featured} />
        <div className="relative z-20 -mt-10 space-y-4">
            <FeaturedRow
            id="destacadas"
            title="Películas destacadas"
            items={movieItems}
            onSelect={setSelectedItem}
            autoPlay
            paused={Boolean(selectedItem)}
            />
            <MediaRow
            id="tendencias"
            title="Tendencias"
            items={trendingItems}
            onSelect={setSelectedItem}
            />
            <MediaRow
            id="peliculas"
            title="Películas"
            items={movieItems}
            onSelect={setSelectedItem}
            />
            <MediaRow
            id="series"
            title="Series"
            items={tvItems}
            onSelect={setSelectedItem}
            />
        </div>
        </>
    )}

    {selectedItem && (
        <MediaModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        />
    )}
    <Footer />
    </main>
    
);
}