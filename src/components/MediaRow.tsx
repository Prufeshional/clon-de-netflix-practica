"use client";

import { useRef } from "react";
import type { MediaItem } from "@/data/catalog";

interface MediaRowProps {
id?: string;
title: string;
items: MediaItem[];
onSelect?: (item: MediaItem) => void;
}

export default function MediaRow({ id, title, items, onSelect }: MediaRowProps) {
const trackRef = useRef<HTMLDivElement>(null);

const slide = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const delta =
      direction === "next" ? el.clientWidth * 0.75 : -el.clientWidth * 0.75;
    el.scrollBy({ left: delta, behavior: "smooth" });
};

return (
    <section id={id} className="relative mx-auto max-w-7xl px-6 py-6 sm:px-10">
    <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
        {title}
        </h2>
        <div className="flex items-center gap-2">
        <button
            type="button"
            onClick={() => slide("prev")}
            aria-label={`Desplazar ${title} a la izquierda`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800/90 bg-[#0e1629]/90 text-sm text-slate-200 transition hover:border-red-500/50 hover:text-red-200"
        >
            ‹
        </button>
        <button
            type="button"
            onClick={() => slide("next")}
            aria-label={`Desplazar ${title} a la derecha`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-800/90 bg-[#0e1629]/90 text-sm text-slate-200 transition hover:border-red-500/50 hover:text-red-200"
        >
            ›
        </button>
        </div>
    </div>

    <div
        ref={trackRef}
        className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2"
    >
        {items.map((item) => (
        <button
            key={item.id}
            type="button"
            onClick={() => onSelect?.(item)}
            className="group relative aspect-video w-64 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-slate-800/90 bg-[#0e1629] text-left transition duration-300 hover:-translate-y-1 hover:border-red-600/60 sm:w-72"
        >
            <div
            className="absolute inset-0 bg-cover bg-center opacity-65 transition duration-500 group-hover:scale-105 group-hover:opacity-80"
            style={{ backgroundImage: `url(${item.backdrop})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#0e1629]/45 to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-end p-4">
            <div className="mb-1.5 flex items-center gap-2 text-[11px] font-medium text-red-200">
                <span className="rounded bg-red-950/80 px-1.5 py-0.5 ring-1 ring-red-500/35">
                {item.rating}
                </span>
                <span className="text-slate-300">{item.year}</span>
                <span className="text-slate-400">• {item.duration}</span>
            </div>
            <h3 className="line-clamp-1 text-sm font-bold text-white group-hover:text-red-200">
                {item.title}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-slate-300">
                {item.genres.join(" · ")}
            </p>
            </div>
        </button>
        ))}
    </div>
    </section>
);
}