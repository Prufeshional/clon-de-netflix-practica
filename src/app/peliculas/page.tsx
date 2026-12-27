import HeroBillboard from "@/components/HeroBillboard";
import MediaRow from "@/components/MediaRow";
import Navbar from "@/components/Navbar";
import { CATALOG } from "@/data/catalog";
import { getCatalogSections } from "@/lib/tmdb";

export default async function PeliculasPage() {
const { movies, trending } = await getCatalogSections();
const items = movies.length ? movies : CATALOG;
const featured = items[0] ?? trending[0] ?? CATALOG[0];

return (
    <main className="min-h-screen bg-[#070b14] pb-16 text-slate-100">
    <Navbar />
    <HeroBillboard item={featured} />

    <div className="relative z-20 -mt-10 space-y-4">
        <MediaRow id="peliculas" title="Películas populares" items={items} />
    </div>
    </main>
);
}