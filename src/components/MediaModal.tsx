"use client";

import { useEffect } from "react";
import type { MediaItem } from "@/data/catalog";

interface MediaModalProps {
item: MediaItem;
onClose: () => void;
}

export default function MediaModal({ item, onClose }: MediaModalProps) {
useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
    document.body.style.overflow = "";
    window.removeEventListener("keydown", handleKeyDown);
    };
}, [onClose]);

return (
    <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
    onClick={onClose}
    >
    <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-red-500/25 bg-[#070b14]/70 p-6 text-slate-100 shadow-2xl backdrop-blur-md sm:p-8"
        onClick={(e) => e.stopPropagation()}
    >
        <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar detalle"
        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-red-800 text-lg font-bold text-white transition hover:bg-red-700"
        >
        ✕
        </button>

        <div className="mb-6 flex justify-center sm:justify-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
            src={item.backdrop}
            alt={item.title}
            className="h-72 w-auto rounded-xl object-cover shadow-lg ring-1 ring-white/10 sm:h-96"
        />
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight text-white">
        {item.title}
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
        {item.synopsis}
        </p>

        <div className="mt-6 space-y-2 text-sm text-slate-200">
        <p>
            <span className="font-bold text-white">Valoración:</span>{" "}
            {item.rating}
        </p>
        <p>
            <span className="font-bold text-white">Año de lanzamiento:</span>{" "}
            {item.year}
        </p>
        <p>
            <span className="font-bold text-white">Géneros:</span>{" "}
            {item.genres.join(", ")}
        </p>
        </div>
    </div>
    </div>
);
}