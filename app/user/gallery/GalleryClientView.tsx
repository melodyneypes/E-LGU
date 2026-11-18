"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X, Images } from "lucide-react";
import type { GalleryItem } from "@/lib/public-showcase";

export function GalleryClientView({ items }: { items: GalleryItem[] }) {
    const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

    useEffect(() => {
        if (!selectedItem) return;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") setSelectedItem(null);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [selectedItem]);

    return (
        <>
            {items.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                        <article key={item.id} className="group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70">
                            <button
                                type="button"
                                onClick={() => setSelectedItem(item)}
                                className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-200 dark:bg-slate-800"
                                aria-label={`View photo: ${item.title}`}
                            >
                                <Image
                                    src={item.imageUrl}
                                    alt={item.title}
                                    fill
                                    unoptimized
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </button>
                            <div className="p-5">
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-primary">{item.category}</span>
                                <h2 className="mt-2 text-base font-black text-slate-900 dark:text-white line-clamp-2">{item.title}</h2>
                                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{item.date}</p>
                                {item.isSample && <span className="mt-2 inline-block text-[9px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Sample gallery item</span>}
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.03] px-6 py-14 text-center">
                    <Images className="mx-auto w-10 h-10 text-slate-400" />
                    <h2 className="mt-4 text-lg font-black uppercase tracking-wide text-slate-900 dark:text-white">No gallery items yet</h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                        Official photos will appear here after they are added to published LGU news, events, projects, or destinations.
                    </p>
                </div>
            )}

            {selectedItem && (
                <div
                    className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/95 p-4 sm:p-8"
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedItem.title}
                    onClick={() => setSelectedItem(null)}
                >
                    <button
                        type="button"
                        aria-label="Close photo"
                        onClick={() => setSelectedItem(null)}
                        className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                    >
                        <X className="w-5 h-5" />
                    </button>
                    <div className="relative h-[70vh] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
                        <Image
                            src={selectedItem.imageUrl}
                            alt={selectedItem.title}
                            fill
                            unoptimized
                            sizes="100vw"
                            className="object-contain"
                        />
                        <a
                            href={selectedItem.href}
                            className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-slate-900 hover:bg-white"
                        >
                            View {selectedItem.category}
                        </a>
                    </div>
                </div>
            )}
        </>
    );
}
