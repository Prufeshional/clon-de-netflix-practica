import SectionClient from "@/components/SectionClient";
import { CATALOG } from "@/data/catalog";
import { getCatalogSections } from "@/lib/tmdb";

export default async function TendenciasPage() {
const { trending, movies, tv } = await getCatalogSections();
const items = trending.length ? trending : CATALOG;
const featured =
    items.find((item) => item.featured) ?? items[0] ?? CATALOG[0];

const extraRows = [
    ...(movies.length > 0
    ? [{ id: "peliculas", title: "Películas populares", items: movies }]
    : []),
    ...(tv.length > 0
    ? [{ id: "series", title: "Series populares", items: tv }]
    : []),
];

return (
    <SectionClient
    id="tendencias"
    title="Tendencias de la semana"
    featured={featured}
    items={items}
    extraRows={extraRows}
    />
);
}