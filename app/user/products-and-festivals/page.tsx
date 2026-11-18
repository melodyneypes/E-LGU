import Link from "next/link";
import { ArrowUpRight, CalendarDays, Store } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { buildProductFestivalShowcase } from "@/lib/public-showcase";

export const dynamic = "force-dynamic";

export default async function ProductsAndFestivalsPage() {
    const [events, listings] = await Promise.all([
        prisma.event.findMany({
            where: { isPublished: true },
            orderBy: { startDate: "asc" },
            select: { id: true, title: true, category: true, description: true, startDate: true, imageUrl: true },
        }).catch((error: unknown) => {
            console.error("Failed to load public showcase events:", error);
            return [];
        }),
        prisma.tourismSpot.findMany({
            where: { isPublished: true },
            orderBy: { name: "asc" },
            select: { id: true, name: true, category: true, description: true, imageUrl: true },
        }).catch((error: unknown) => {
            console.error("Failed to load public showcase listings:", error);
            return [];
        }),
    ]);

    const showcase = buildProductFestivalShowcase(events, listings);
    const { products, festivals, isShowingSamples } = showcase;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <header className="relative overflow-hidden rounded-[2rem] border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-7 sm:p-12">
                <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                        <Store className="w-3.5 h-3.5" />
                        Local Showcase
                    </span>
                    <h1 className="mt-5 text-3xl sm:text-5xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                        Products & <span className="text-primary">Festivals</span>
                    </h1>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                        Discover locally published products, crafts, community traditions, and cultural events.
                        Listings appear here when verified and published by the LGU. The current sample entries are for demonstration only.
                    </p>
                </div>
            </header>
            {isShowingSamples && (
                <p className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-xs font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
                    Some cards marked “Sample entry” are fictional; replace them with LGU-verified details before public launch.
                </p>
            )}

            <ShowcaseSection
                title="Local Products & Crafts"
                description="Verified local goods and crafts shared by community producers."
                icon={<Store className="w-5 h-5" />}
                emptyMessage="No local product or craft listings have been published yet."
                items={products}
            />
            <ShowcaseSection
                title="Festivals & Cultural Events"
                description="Community celebrations and events published by the local government."
                icon={<CalendarDays className="w-5 h-5" />}
                emptyMessage="No festival or cultural event listings have been published yet."
                items={festivals}
            />
            <div className="flex flex-wrap gap-3 border-t border-slate-200 dark:border-white/10 pt-6">
                <Link href="/user/tourism" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-black uppercase tracking-wider text-white hover:opacity-90">
                    Explore destinations <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href="/user/events" className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 px-5 py-3 text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200 hover:border-primary hover:text-primary">
                    All community events <ArrowUpRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}

function ShowcaseSection({
    title,
    description,
    icon,
    emptyMessage,
    items,
}: {
    title: string;
    description: string;
    icon: React.ReactNode;
    emptyMessage: string;
    items: import("@/lib/public-showcase").ProductFestivalItem[];
}) {
    return (
        <section className="space-y-5">
            <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">{icon}</div>
                <div>
                    <h2 className="text-xl sm:text-2xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">{title}</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>
                </div>
            </div>
            {items.length ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                        <Link key={item.id} href={item.href} className="group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 transition-all hover:-translate-y-1 hover:shadow-xl">
                            <div
                                className="h-44 bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900"
                                style={item.imageUrl ? {
                                    backgroundImage: `linear-gradient(180deg, transparent, rgba(2, 6, 23, .65)), url("${item.imageUrl}")`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                } : undefined}
                            />
                            <div className="p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[10px] font-black uppercase tracking-[0.18em] text-primary">{item.category}</span>
                                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-primary" />
                                </div>
                                <h3 className="mt-2 text-lg font-black text-slate-900 dark:text-white">{item.title}</h3>
                                {item.date && <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{item.date}</p>}
                                {item.description && <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 line-clamp-3">{item.description}</p>}
                                {item.isSample && <span className="mt-4 inline-block text-[9px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Sample entry</span>}
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.03] px-6 py-10 text-center">
                    <p className="text-sm text-slate-600 dark:text-slate-400">{emptyMessage}</p>
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">The LGU can add verified entries through its content management pages.</p>
                </div>
            )}
        </section>
    );
}
