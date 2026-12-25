import type { MediaItem } from "@/data/catalog";

interface HeroBillboardProps {
item: MediaItem;
onOpenDetails?: (item: MediaItem) => void;
}

export default function HeroBillboard({
item,
onOpenDetails,
}: HeroBillboardProps) {
return (
    <section className="relative flex min-h-[70vh] w-full items-end overflow-hidden bg-slate-950">
    <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${item.backdrop})` }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/55 to-transparent" />

    <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-28 sm:px-12">
        <span className="inline-block rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
        Estreno destacado
        </span>
        <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
        {item.title}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
        {item.synopsis}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
            type="button"
            className="rounded-lg bg-amber-400 px-6 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
        >
            ▶ Reproducir
        </button>
        <button
            type="button"
            onClick={() => onOpenDetails?.(item)}
            className="rounded-lg border border-white/15 bg-slate-900/85 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-amber-400/50 hover:bg-slate-800"
        >
            Más información
        </button>
        </div>
    </div>
    </section>
);
}