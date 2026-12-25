// pagina-netfli/src/data/catalog.ts
export interface MediaItem {
id: string;
title: string;
year: number;
rating: string;
duration: string;
genres: string[];
backdrop: string;
synopsis: string;
featured?: boolean;
}

export const CATALOG: MediaItem[] = [
{
    id: "origen-01",
    title: "Crónica de Medianoche",
    year: 2026,
    rating: "TV-14",
    duration: "2h 08m",
    genres: ["Suspenso", "Misterio"],
    backdrop: "/images/hero-1.jpg",
    synopsis:
    "Una investigación nocturna destapa un archivo que nadie quería abrir.",
    featured: true,
},
{
    id: "origen-02",
    title: "Órbita Rota",
    year: 2025,
    rating: "PG-13",
    duration: "1h 54m",
    genres: ["Ciencia ficción", "Acción"],
    backdrop: "/images/row-2.jpg",
    synopsis:
    "Dos ingenieros deben reconectar un relevo orbital antes de perder contacto.",
},
];