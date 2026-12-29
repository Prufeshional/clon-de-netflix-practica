"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MediaItem } from "@/data/catalog";

interface FeaturedRowProps {
id?: string;
title?: string;
items: MediaItem[];
onSelect?: (item: MediaItem) => void;
autoPlay?: boolean;
autoPlayMs?: number;
paused?: boolean;
}

export default function FeaturedRow({
id = "destacadas",
title = "Películas destacadas",
items,
onSelect,
autoPlay = false,
autoPlayMs = 4200,
paused = false,
}: FeaturedRowProps) {
const trackRef = useRef<HTMLDivElement>(null);
const [isHovered, setIsHovered] = useState(false);
const [isTabHidden, setIsTabHidden] = useState(false);
const itemCount = items.length;

const slide = useCallback((direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;

    const step = el.clientWidth * 0.8;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (direction === "next") {
    if (el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
        el.scrollBy({ left: step, behavior: "smooth" });
    }
    } else if (el.scrollLeft <= 8) {
    el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
    el.scrollBy({ left: -step, behavior: "smooth" });
    }
}, []);

useEffect(() => {
    const handleVisibility = () => {
    setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
}, []);

useEffect(() => {
    if (!autoPlay || paused || isHovered || isTabHidden || itemCount <= 1) {
    return;
    }

    const timer = window.setInterval(() => {
    slide("next");
    }, autoPlayMs);

    return () => window.clearInterval(timer);
}, [autoPlay, paused, isHovered, isTabHidden, itemCount, autoPlayMs, slide]);

return (
    <section
    id={id}
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
    onFocusCapture={() => setIsHovered(true)}
    onBlurCapture={() => setIsHovered(false)}
    className="relative mx-auto max-w-7xl px-6 py-6 sm:px-10"
    >
    <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
        {title}
    </h2>

    <div className="group/row relative">
        <button
        type="button"
        onClick={() => slide("prev")}
        aria-label={`Desplazar ${title} a la izquierda`}
        className="absolute left-2 top-[40%] z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white backdrop-blur-sm transition hover:bg-red-900/90"
        >
        ‹
        </button>

        <div
        ref={trackRef}
        className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2"
        >
        {items.map((item) => (
            <button
            key={item.id}
            type="button"
            onClick={() => onSelect?.(item)}
            className="group flex w-60 shrink-0 cursor-pointer flex-col text-left sm:w-72"
            >
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-[#0e1629] transition duration-300 group-hover:scale-[1.02] group-hover:ring-2 group-hover:ring-red-600/70">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                src={item.backdrop}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
            </div>

            <div className="mt-2.5 px-0.5">
                <h3 className="line-clamp-1 text-sm font-bold text-white transition group-hover:text-red-300 sm:text-base">
                {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                {item.synopsis}
                </p>
            </div>
            </button>
        ))}
        </div>

        <button
        type="button"
        onClick={() => slide("next")}
        aria-label={`Desplazar ${title} a la derecha`}
        className="absolute right-2 top-[40%] z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white backdrop-blur-sm transition hover:bg-red-900/90"
        >
        ›
        </button>
    </div>
    </section>
);
}