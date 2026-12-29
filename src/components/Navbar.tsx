"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavbarProps {
avatarSrc?: string;
profileName?: string;
onSearchChange?: (query: string) => void;
}

const NAV_LINKS = [
{ label: "Inicio", href: "/" },
{ label: "Series", href: "/series" },
{ label: "Películas", href: "/peliculas" },
{ label: "Tendencias", href: "/tendencias" },
];

const NOTIFICATIONS = [
{
    id: "n1",
    title: "Nuevo estreno disponible",
    detail: "Crónica de Medianoche ya está en el catálogo.",
    time: "Hace 15 min",
    unread: true,
},
{
    id: "n2",
    title: "Tendencia en tu región",
    detail: "Órbita Rota subió al Top 3 esta semana.",
    time: "Hoy",
    unread: false,
},
];

export default function Navbar({
avatarSrc = "/para-practica.jpg",
profileName = "Mario",
onSearchChange,
}: NavbarProps) {
const pathname = usePathname();
const [scrolled, setScrolled] = useState(false);
const [searchOpen, setSearchOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState("");
const [notificationsOpen, setNotificationsOpen] = useState(false);
const [profileOpen, setProfileOpen] = useState(false);
const [avatarError, setAvatarError] = useState(false);

const searchInputRef = useRef<HTMLInputElement>(null);
const navRef = useRef<HTMLDivElement>(null);

useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
}, []);

useEffect(() => {
    if (searchOpen) {
    searchInputRef.current?.focus();
    }
}, [searchOpen]);

useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
    if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
        setProfileOpen(false);
    }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
}, []);

const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    onSearchChange?.(value);
};

const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

return (
    <header
    ref={navRef}
    className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
        ? "border-b border-red-950/70 bg-[#070b14]/92 backdrop-blur-md"
        : "bg-gradient-to-b from-[#070b14]/95 via-[#0e1629]/55 to-transparent"
    }`}
    >
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10">
        {/* Izquierda: Logo + navegación */}
        <div className="flex items-center gap-8">
        <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 text-lg font-extrabold tracking-tight text-white"
        >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-red-900 text-xs font-black text-red-100 ring-1 ring-red-500/40">
            PN
            </span>
            <span>
            pagina<span className="text-red-400">-netfli</span>
            </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
            {NAV_LINKS.map((link) => {
            const isActive =
                link.href === "/"
                ? pathname === "/"
                : link.href !== "/#tendencias" && pathname === link.href;

            return (
                <Link
                key={link.label}
                href={link.href}
                className={`transition ${
                    isActive
                    ? "font-semibold text-red-300 hover:text-red-200"
                    : "hover:text-white"
                }`}
                >
                {link.label}
                </Link>
            );
            })}
        </nav>
        </div>

        {/* Derecha: Lupa, campana y perfil con menú */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Lupa / Buscador expandible */}
        <div className="flex items-center">
            {searchOpen ? (
            <div className="flex items-center gap-2 rounded-full border border-red-500/40 bg-[#0e1629]/95 px-3 py-1.5">
                <svg
                className="h-4 w-4 shrink-0 text-red-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.35-4.35" strokeLinecap="round" />
                </svg>
                <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Títulos, géneros..."
                className="w-32 bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none sm:w-44"
                />
                <button
                type="button"
                onClick={() => {
                    setSearchOpen(false);
                    handleSearchInput("");
                }}
                aria-label="Cerrar búsqueda"
                className="text-xs text-slate-400 transition hover:text-white"
                >
                ✕
                </button>
            </div>
            ) : (
            <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Buscar títulos"
                className="flex h-9 w-9 items-center justify-center rounded-full text-slate-200 transition hover:bg-[#0e1629] hover:text-red-300"
            >
                <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.35-4.35" strokeLinecap="round" />
                </svg>
            </button>
            )}
        </div>

          {/* Campana de notificaciones */}
        <div className="relative">
            <button
            type="button"
            onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setProfileOpen(false);
            }}
            aria-label="Notificaciones"
            aria-expanded={notificationsOpen}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-slate-200 transition hover:bg-[#0e1629] hover:text-red-300"
            >
            <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
            >
                <path
                d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5"
                strokeLinecap="round"
                strokeLinejoin="round"
                />
                <path
                d="M9 17a3 3 0 0 0 6 0"
                strokeLinecap="round"
                strokeLinejoin="round"
                />
            </svg>
            {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-red-500 ring-2 ring-[#070b14]" />
            )}
            </button>

            {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-xl border border-red-900/70 bg-[#0e1629]/98 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-red-200">
                    Notificaciones
                </span>
                <span className="rounded bg-red-950 px-1.5 py-0.5 text-[10px] font-semibold text-red-300">
                    {unreadCount} nueva
                </span>
                </div>
                <ul className="divide-y divide-slate-800/80">
                {NOTIFICATIONS.map((item) => (
                    <li
                    key={item.id}
                    className="px-4 py-3 text-left transition hover:bg-white/[0.03]"
                    >
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-white">
                        {item.title}
                        </p>
                        {item.unread && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                        )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-300">
                        {item.detail}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                        {item.time}
                    </p>
                    </li>
                ))}
                </ul>
            </div>
            )}
        </div>

          {/* Perfil: foto + flecha hacia abajo */}
        <div className="relative">
            <button
            type="button"
            onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotificationsOpen(false);
            }}
            aria-label="Menú de perfil"
            aria-expanded={profileOpen}
            className="group flex items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-1.5 transition hover:bg-[#0e1629]"
            >
            {!avatarError ? (
                <Image
                src={avatarSrc}
                alt={`Foto de perfil de ${profileName}`}
                width={32}
                height={32}
                onError={() => setAvatarError(true)}
                className="h-8 w-8 rounded-md border border-red-500/40 object-cover object-top"
                />
            ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-md border border-red-500/40 bg-red-950/80 text-xs font-bold text-red-200">
                {profileName.slice(0, 2).toUpperCase()}
                </span>
            )}
            <svg
                className={`h-4 w-4 text-slate-300 transition-transform duration-200 group-hover:text-red-300 ${
                profileOpen ? "rotate-180 text-red-300" : ""
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
            >
                <path
                d="m6 9 6 6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
                />
            </svg>
            </button>

            {profileOpen && (
            <div className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-red-900/70 bg-[#0e1629]/98 py-1.5 shadow-2xl backdrop-blur-md">
                <div className="border-b border-slate-800 px-4 py-2">
                <p className="text-xs font-bold text-white">{profileName}</p>
                <p className="text-[11px] text-slate-400">
                    Administrar perfiles
                </p>
                </div>
                <a
                href="#mi-lista"
                onClick={() => setProfileOpen(false)}
                className="block px-4 py-2 text-xs text-slate-200 transition hover:bg-red-950/50 hover:text-red-200"
                >
                Mi lista
                </a>
                <a
                href="#cuenta"
                onClick={() => setProfileOpen(false)}
                className="block px-4 py-2 text-xs text-slate-200 transition hover:bg-red-950/50 hover:text-red-200"
                >
                Cuenta y plan
                </a>
                <a
                href="#ayuda"
                onClick={() => setProfileOpen(false)}
                className="block px-4 py-2 text-xs text-slate-200 transition hover:bg-red-950/50 hover:text-red-200"
                >
                Centro de ayuda
                </a>
                <div className="my-1 border-t border-slate-800" />
                <button
                type="button"
                onClick={() => setProfileOpen(false)}
                className="w-full px-4 py-2 text-left text-xs font-semibold text-red-300 transition hover:bg-red-950/60 hover:text-red-200"
                >
                Cerrar sesión
                </button>
            </div>
            )}
        </div>
        </div>
    </div>
    </header>
);
}