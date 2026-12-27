import HomeClient from "@/components/HomeClient";
import { CATALOG } from "@/data/catalog";
import { getCatalogSections } from "@/lib/tmdb";

export default async function HomePage() {
  const { trending, movies, tv } = await getCatalogSections();

  const trendingItems = trending.length ? trending : CATALOG;
  const movieItems = movies.length ? movies : CATALOG;
  const tvItems = tv.length ? tv : [...CATALOG].reverse();
  const featured =
    trendingItems.find((item) => item.featured) ?? trendingItems[0];

  return (
    <HomeClient
      featured={featured}
      trendingItems={trendingItems}
      movieItems={movieItems}
      tvItems={tvItems}
    />
  );
}