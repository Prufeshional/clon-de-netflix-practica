import HeroBillboard from "@/components/HeroBillboard";
import MediaRow from "@/components/MediaRow";
import Navbar from "@/components/Navbar";
import { CATALOG } from "@/data/catalog";

export default function HomePage() {
  const featured = CATALOG.find((item) => item.featured) ?? CATALOG[0];

  return (
    <main className="min-h-screen bg-[#090d16] pb-16 text-slate-100">
      <Navbar />
      <HeroBillboard item={featured} />

      <div className="-mt-10 relative z-20 space-y-4">
        <MediaRow id="tendencias" title="Tendencias de la semana" items={CATALOG} />
        <MediaRow id="catalogo" title="Selección pizarra y ámbar" items={[...CATALOG].reverse()} />
      </div>
    </main>
  );
}