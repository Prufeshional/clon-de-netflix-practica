"use client";

import { useState } from "react";
import HeroBillboard from "@/components/HeroBillboard";
import MediaModal from "@/components/MediaModal";
import MediaRow from "@/components/MediaRow";
import Navbar from "@/components/Navbar";
import type { MediaItem } from "@/data/catalog";
import Footer from "./Footer";

interface ExtraRow {
id: string;
title: string;
items: MediaItem[];
}

interface SectionClientProps {
id: string;
title: string;
featured: MediaItem;
items: MediaItem[];
extraRows?: ExtraRow[];
}

export default function SectionClient({
id,
title,
featured,
items,
extraRows = [],
}: SectionClientProps) {
const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

return (
    <main className="min-h-screen bg-[#070b14] text-slate-100">
    <Navbar />
    <HeroBillboard item={featured} />

    <div className="relative z-20 -mt-10 space-y-4">
        <MediaRow
        id={id}
        title={title}
        items={items}
        onSelect={setSelectedItem}
        />

        {extraRows.map((row) => (
        <MediaRow
            key={row.id}
            id={row.id}
            title={row.title}
            items={row.items}
            onSelect={setSelectedItem}
        />
        ))}
    </div>

    {selectedItem && (
        <MediaModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        />
    )}
    <Footer />
    </main>
);
}