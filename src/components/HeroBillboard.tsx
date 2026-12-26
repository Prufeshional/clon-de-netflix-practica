"use client";

import type { MediaItem } from "@/data/catalog";

interface HeroBillboardProps {
item: MediaItem;
onOpenDetails?: (item: MediaItem) => void;
}

export default function HeroBillboard({
item,
onOpenDetails,
}: HeroBillboardProps) {
return (
    <section className="relative flex min-h-[70vh] w-full items-end overflow-hidden bg-[#070b14]">
    <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${item.backdrop})` }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#0e1629]/70 to-transparent" />

    <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-28 sm:px-12">
        <span className="inline-block rounded-full border border-red-500/40 bg-red-950/70 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-red-200">
        Estreno destacado
        </span>

        <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
        {item.title}
        </h1>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
        {item.synopsis}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
            type="button"
            className="rounded-lg border border-red-500/30 bg-red-800 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
        >
            ▶ Reproducir
        </button>

        <button
            type="button"
            onClick={() => onOpenDetails?.(item)}
            className="rounded-lg border border-slate-700 bg-[#0e1629]/90 px-6 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-red-500/50 hover:bg-[#0e1629]"
        >
            Más información
        </button>
        </div>
    </div>
    </section>
);
}