import HeroBillboard from "@/components/HeroBillboard";
import MediaRow from "@/components/MediaRow";
import Navbar from "@/components/Navbar";
import { CATALOG } from "@/data/catalog";
import { getCatalogSections } from "@/lib/tmdb";

export default async function TendenciasPage() {
const { trending, movies, tv } = await getCatalogSections();
const items = trending.length ? trending : CATALOG;
const featured =
    items.find((item) => item.featured) ?? items[0] ?? CATALOG[0];

return (
    <main className="min-h-screen bg-[#070b14] pb-16 text-slate-100">
    <Navbar />
    <HeroBillboard item={featured} />

    <div className="relative z-20 -mt-10 space-y-6">
        <MediaRow id="tendencias" title="Tendencias de la semana" items={items} />
        {movies.length > 0 && (
        <MediaRow id="peliculas" title="Películas populares" items={movies} />
        )}
        {tv.length > 0 && (
        <MediaRow id="series" title="Series populares" items={tv} />
        )}
    </div>
    </main>
);
}