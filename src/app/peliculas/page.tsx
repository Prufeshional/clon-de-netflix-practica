import SectionClient from "@/components/SectionClient";
import { CATALOG } from "@/data/catalog";
import { getCatalogSections } from "@/lib/tmdb";

export default async function SeriesPage() {
const { tv, trending } = await getCatalogSections();
const items = tv.length ? tv : [...CATALOG].reverse();
const featured = items[0] ?? trending[0] ?? CATALOG[0];

return (
    <SectionClient
    id="peliculas"
    title="Películas populares"
    featured={featured}
    items={items}
    />
);
}
