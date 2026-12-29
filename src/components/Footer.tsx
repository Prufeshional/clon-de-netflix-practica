"use client";

import Link from "next/link";

export default function Footer() {
const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
};

return (
    <footer className="mt-12 border-t border-slate-800/90 bg-[#05080f] text-slate-400">
    <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm space-y-2.5">
            <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded bg-red-600 text-xs font-extrabold tracking-tight text-white">
                PN
            </span>
            <span className="text-base font-bold tracking-tight text-white">
                pagina-netfli
            </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
            Catálogo interactivo de películas, series y tendencias con fichas
            detalladas y exploración rápida.
            </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3">
            <div className="space-y-2.5">
            <h3 className="font-semibold uppercase tracking-wider text-slate-200">
                Explorar
            </h3>
            <ul className="space-y-2">
                <li>
                <a href="#destacadas" className="transition hover:text-white">
                    Destacadas
                </a>
                </li>
                <li>
                <a href="#tendencias" className="transition hover:text-white">
                    Tendencias
                </a>
                </li>
                <li>
                <a href="#peliculas" className="transition hover:text-white">
                    Películas
                </a>
                </li>
                <li>
                <a href="#series" className="transition hover:text-white">
                    Series
                </a>
                </li>
            </ul>
            </div>

            <div className="space-y-2.5">
            <h3 className="font-semibold uppercase tracking-wider text-slate-200">
                Secciones
            </h3>
            <ul className="space-y-2">
                <li>
                <Link href="/" className="transition hover:text-white">
                    Inicio
                </Link>
                </li>
                <li>
                <Link href="/series" className="transition hover:text-white">
                    Series
                </Link>
                </li>
                <li>
                <Link href="/peliculas" className="transition hover:text-white">
                    Películas
                </Link>
                </li>
                <li>
                <Link href="/tendencias" className="transition hover:text-white">
                    Tendencias
                </Link>
                </li>
            </ul>
            </div>

            <div className="col-span-2 flex items-start sm:col-span-1 sm:justify-end">
            <button
                type="button"
                onClick={scrollToTop}
                className="rounded-lg border border-slate-800 bg-[#0e1629] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-red-500/60 hover:text-white"
            >
                ↑ Subir
            </button>
            </div>
        </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-800/70 pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 pagina-netfli. Proyecto demostrativo de catálogo.</p>
        <p>
            Sinopsis, pósteres y metadatos mostrados con fines informativos.
        </p>
        </div>
    </div>
    </footer>
);
}