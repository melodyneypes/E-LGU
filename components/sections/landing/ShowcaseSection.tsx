"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Tag, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import lguConfig from "@/config/lgu.config.json";

export interface ShowcaseItemData {
    id: string;
    name: string;
    description: string | null;
    image: string | null;
    category: string;
    href?: string;
    createdAt?: string | Date;
}

interface ShowcaseSectionProps {
    items: ShowcaseItemData[];
}

export function ShowcaseSection({ items }: ShowcaseSectionProps) {
    const [isMobile, setIsMobile] = React.useState(() =>
        typeof window !== "undefined" ? window.innerWidth < 768 : false
    );

    React.useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    if (!items || items.length === 0) return null;

    const displayItems = items.slice(0, 4);
    const lguName = lguConfig.identity.name;

    return (
        <section id="showcase" className="pt-8 md:pt-12 pb-8 md:pb-12 px-6 max-w-7xl mx-auto">
            {/* Header matching DiningLodging structure */}
            <div className="sticky md:static top-16 sm:top-20 md:top-auto z-40 md:z-auto pb-4 pt-6 -mx-6 px-6 md:mx-0 md:px-0 bg-white dark:bg-slate-950 md:bg-transparent md:dark:bg-transparent backdrop-blur-none flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 border-b border-slate-200/50 dark:border-white/5 md:border-none shadow-sm md:shadow-none mb-6 md:mb-0">
                <div className="space-y-2 md:space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-0.5 bg-primary" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                            Pride of {lguName}
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter">
                        Products &amp; Festivals
                    </h2>
                    <p className="text-xs md:text-base text-slate-500 font-medium italic max-w-xl line-clamp-2 md:line-clamp-none">
                        Explore our proudly homegrown treasures, native crafts, and vibrant cultural festivals that showcase the true heart of {lguName}.
                    </p>
                </div>

                <div className="flex items-center gap-2 md:gap-3">
                    <Link href="/user/products-and-festivals" className="flex-1 md:flex-none">
                        <Button className="w-full md:w-auto px-5 md:px-8 py-3 md:py-4 h-auto bg-primary hover:opacity-90 text-white rounded-[2rem] font-black uppercase tracking-widest text-[8px] md:text-[10px] transition-all shadow-xl shadow-primary/25 active:scale-95 cursor-pointer">
                            View All Showcase
                        </Button>
                    </Link>
                </div>
            </div>

            {isMobile ? (
                <div className="grid grid-cols-2 gap-3 mt-6">
                    {displayItems.map((item) => (
                        <ShowcaseCard key={item.id} item={item} lguName={lguName} />
                    ))}
                </div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 md:gap-8 md:mt-10 lg:mt-12"
                >
                    {displayItems.map((item) => (
                        <ShowcaseCard key={item.id} item={item} lguName={lguName} />
                    ))}
                </motion.div>
            )}
        </section>
    );
}

function ShowcaseCard({ item, lguName }: { item: ShowcaseItemData; lguName: string }) {
    const [isImageLoading, setIsImageLoading] = React.useState(true);

    const isFestival =
        item.category.toLowerCase().includes("festival") ||
        item.category.toLowerCase().includes("fiesta");
    const detailHref = item.href || "/user/products-and-festivals";

    return (
        <Link href={detailHref}>
            <div className="group relative flex flex-col space-y-2 md:space-y-4 cursor-pointer">
                <div className="relative aspect-[4/3] rounded-2xl md:rounded-[2rem] overflow-hidden shadow-sm md:shadow-xl ring-1 ring-slate-200 dark:ring-white/5 transition-transform duration-500 group-hover:scale-[1.02] group-hover:ring-primary/40 bg-slate-100 dark:bg-slate-900">
                    {item.image ? (
                        <>
                            <div
                                className={`absolute inset-0 z-10 flex items-center justify-center bg-slate-100 dark:bg-slate-800 transition-opacity duration-700 ${
                                    isImageLoading ? "opacity-100" : "opacity-0 pointer-events-none"
                                }`}
                            >
                                <Loader2 className="w-6 h-6 text-slate-400 animate-spin" />
                            </div>
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="(max-width: 768px) 50vw, 300px"
                                loading="lazy"
                                onLoad={() => setIsImageLoading(false)}
                                className={`object-cover transition-all duration-700 group-hover:scale-110 ${
                                    isImageLoading ? "opacity-0 scale-105 blur-sm" : "opacity-100 scale-100 blur-0"
                                }`}
                            />
                        </>
                    ) : (
                        <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center text-slate-300 dark:text-slate-600 gap-1">
                            <Sparkles className="w-8 h-8 md:w-12 md:h-12" />
                            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400">
                                Showcase
                            </span>
                        </div>
                    )}

                    <div className="absolute top-2 left-2 md:top-4 md:left-4 z-20 flex flex-col items-start gap-1 md:gap-2">
                        <span
                            className={`inline-flex items-center gap-1 md:gap-1.5 px-2 py-0.5 md:px-3 md:py-1 ${
                                isFestival ? "bg-amber-500 text-white" : "bg-primary text-white"
                            } rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest shadow-lg`}
                        >
                            <Tag className="w-2.5 h-2.5 md:w-3 md:h-3" />
                            {item.category}
                        </span>
                    </div>
                </div>

                <div className="space-y-1 md:space-y-2 px-1">
                    <h3 className="text-sm md:text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight truncate group-hover:text-primary transition-colors">
                        {item.name}
                    </h3>
                    <div className="flex items-center gap-1 text-slate-400">
                        <Sparkles className="w-2.5 h-2.5 md:w-3 md:h-3 min-w-[10px] md:min-w-[12px] text-amber-500" />
                        <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-primary">
                            {item.category}
                        </span>
                    </div>
                    <p className="text-[10px] md:text-xs text-slate-500 line-clamp-2 leading-relaxed font-medium italic pt-0.5 md:pt-1">
                        {item.description || `Proud heritage creation of ${lguName}.`}
                    </p>
                </div>
            </div>
        </Link>
    );
}
