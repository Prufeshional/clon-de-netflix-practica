"use client";

import { useRef } from "react";
import type { MediaItem } from "@/data/catalog";

interface FeaturedRowProps {
id?: string;
title?: string;
items: MediaItem[];
onSelect?: (item: MediaItem) => void;
}

export default function FeaturedRow({
id = "destacadas",
title = "Películas destacadas",
items,
onSelect,
}: FeaturedRowProps) {
const trackRef = useRef<HTMLDivElement>(null);

const slide = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const delta =
      direction === "next" ? el.clientWidth * 0.8 : -el.clientWidth * 0.8;
    el.scrollBy({ left: delta, behavior: "smooth" });
};

return (
    <section id={id} className="relative mx-auto max-w-7xl px-6 py-6 sm:px-10">
    <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
        {title}
    </h2>

    <div className="group/row relative">
        {/* Flecha izquierda flotante */}
        <button
        type="button"
        onClick={() => slide("prev")}
        aria-label={`Desplazar ${title} a la izquierda`}
        className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white backdrop-blur-sm transition hover:bg-red-900/90"
        >
        ‹
        </button>

        {/* Pista de pósters verticales grandes */}
        <div
        ref={trackRef}
        className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2"
        >
        {items.map((item) => (
            <button
            key={item.id}
            type="button"
            onClick={() => onSelect?.(item)}
            className="group relative aspect-[2/3] w-60 shrink-0 cursor-pointer overflow-hidden rounded-lg bg-[#0e1629] transition duration-300 hover:scale-[1.02] hover:ring-2 hover:ring-red-600/70 sm:w-72"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={item.backdrop}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            </button>
        ))}
        </div>

        {/* Flecha derecha flotante */}
        <button
        type="button"
        onClick={() => slide("next")}
        aria-label={`Desplazar ${title} a la derecha`}
        className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white backdrop-blur-sm transition hover:bg-red-900/90"
        >
        ›
        </button>
    </div>
    </section>
);
}