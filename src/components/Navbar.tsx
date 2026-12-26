"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
}, []);

return (
    <header
    className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
        ? "border-red-950/60 bg-[#070b14]/90 backdrop-blur-md"
        : "bg-gradient-to-b from-[#070b14]/90 via-[#0e1629]/55 to-transparent"
    }`}
    >
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10">
        <div className="flex items-center gap-8">
        <a href="#" className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-red-900 text-xs font-black text-red-100 ring-1 ring-red-500/40">
            PN
            </span>
            <span>
            pagina<span className="text-red-400">-netfli</span>
            </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
            <a href="#" className="text-amber-300 transition hover:text-red-200">
            Inicio
            </a>
            <a href="#tendencias" className="transition hover:text-white">
            Tendencias
            </a>
            <a href="#catalogo" className="transition hover:text-white">
            Catálogo
            </a>
            <a href="#mi-lista" className="transition hover:text-white">
            Mi lista
            </a>
        </nav>
        </div>

        <div className="flex items-center gap-3">
        <div className="hidden items-center rounded-full border border-red-950/70 bg-[#0e1629]/85 px-3.5 py-1.5 text-xs text-slate-400 sm:flex">
            Buscar títulos...
        </div>
        <div
            className="flex h-8 w-8 items-center justify-center rounded-full border border-red-500/40 bg-red-950/70 text-xs font-bold text-red-200"
            title="Perfil"
        >
            MS
        </div>
        </div>
    </div>
    </header>
);
}