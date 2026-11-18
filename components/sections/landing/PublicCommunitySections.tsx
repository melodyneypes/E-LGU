import Link from "next/link";
import {
    ArrowUpRight,
    Images,
    MapPin,
    Store,
} from "lucide-react";
import type {
    BarangayDirectoryItem,
    GalleryItem,
    ProductFestivalShowcase,
} from "@/lib/public-showcase";

interface PublicCommunitySectionsProps {
    barangays: BarangayDirectoryItem[];
    galleryItems: GalleryItem[];
    showcases: ProductFestivalShowcase;
}

export function PublicCommunitySections({
    barangays,
    galleryItems,
    showcases,
}: PublicCommunitySectionsProps) {
    return (
        <div className="space-y-8 md:space-y-12">
            <section className="max-w-7xl mx-auto px-6">
                <SectionHeading
                    icon={<MapPin className="w-4 h-4" />}
                    eyebrow="Local Communities"
                    title="Explore by Barangay"
                    href="/about/barangays"
                    action="View All Barangays"
                />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {barangays.slice(0, 4).map((barangay) => (
                        <Link
                            key={barangay.name}
                            href={`/about/barangays/${encodeURIComponent(barangay.name)}`}
                            className="group relative min-h-44 overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-200 dark:bg-slate-900 p-5 flex flex-col justify-end"
                            style={barangay.coverImageUrl ? {
                                backgroundImage: `linear-gradient(180deg, rgba(2, 6, 23, .05), rgba(2, 6, 23, .8)), url("${barangay.coverImageUrl}")`,
                                backgroundPosition: "center",
                                backgroundSize: "cover",
                            } : undefined}
                        >
                            {!barangay.coverImageUrl && (
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-slate-100 to-slate-300 dark:via-slate-800 dark:to-slate-950" />
                            )}
                            <div className="relative">
                                <span className="text-[9px] font-black uppercase tracking-[0.18em] text-primary group-hover:text-sky-500">
                                    {barangay.isSample ? "Sample Barangay" : "Barangay Profile"}
                                </span>
                                <h3 className="mt-1 text-lg font-black uppercase italic tracking-tight text-slate-900 dark:text-white group-hover:text-primary">
                                    {barangay.name}
                                </h3>
                                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{barangay.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6">
                <SectionHeading
                    icon={<Store className="w-4 h-4" />}
                    eyebrow="Local Showcase"
                    title="Products & Festivals"
                    href="/user/products-and-festivals"
                    action="View All Showcases"
                />
                <div className="grid gap-6 lg:grid-cols-2">
                    <ShowcasePreview
                        title="Local Products & Crafts"
                        items={showcases.products.slice(0, 2)}
                    />
                    <ShowcasePreview
                        title="Festivals & Cultural Events"
                        items={showcases.festivals.slice(0, 2)}
                    />
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6">
                <SectionHeading
                    icon={<Images className="w-4 h-4" />}
                    eyebrow="Community Gallery"
                    title="Moments from Our Community"
                    href="/user/gallery"
                    action="Open Full Gallery"
                />
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
                    {galleryItems.slice(0, 4).map((item) => (
                        <Link
                            key={item.id}
                            href={item.href}
                            className="group relative aspect-[4/3] overflow-hidden rounded-2xl md:rounded-3xl bg-slate-200 dark:bg-slate-800"
                            style={{
                                backgroundImage: `linear-gradient(180deg, transparent 35%, rgba(2, 6, 23, .8)), url("${item.imageUrl}")`,
                                backgroundPosition: "center",
                                backgroundSize: "cover",
                            }}
                        >
                            <div className="absolute inset-0 bg-slate-950/10 transition-colors group-hover:bg-slate-950/25" />
                            <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-wider text-white/80">
                                    {item.isSample ? "Sample gallery item" : item.category}
                                </span>
                                <h3 className="mt-1 text-xs md:text-sm font-black text-white line-clamp-2">{item.title}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

function SectionHeading({
    icon,
    eyebrow,
    title,
    href,
    action,
}: {
    icon: React.ReactNode;
    eyebrow: string;
    title: string;
    href: string;
    action: string;
}) {
    return (
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-primary">
                    {icon}
                    {eyebrow}
                </div>
                <h2 className="mt-2 text-2xl md:text-4xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                    {title}
                </h2>
            </div>
            <Link href={href} className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-primary hover:underline">
                {action} <ArrowUpRight className="w-4 h-4" />
            </Link>
        </div>
    );
}

function ShowcasePreview({
    title,
    items,
}: {
    title: string;
    items: ProductFestivalShowcase["products"];
}) {
    return (
        <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-4 md:p-5">
            <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">{title}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
                {items.map((item) => (
                    <Link
                        key={item.id}
                        href={item.href}
                        className="group overflow-hidden rounded-2xl border border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/[0.03]"
                    >
                        <div
                            className="h-28 bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900"
                            style={item.imageUrl ? {
                                backgroundImage: `linear-gradient(180deg, transparent, rgba(2, 6, 23, .35)), url("${item.imageUrl}")`,
                                backgroundPosition: "center",
                                backgroundSize: "cover",
                            } : undefined}
                        />
                        <div className="p-3">
                            <span className="text-[8px] font-black uppercase tracking-wider text-primary">{item.category}</span>
                            <h4 className="mt-1 text-sm font-black text-slate-900 dark:text-white line-clamp-1">{item.title}</h4>
                            {item.date && <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">{item.date}</p>}
                            {item.isSample && <span className="mt-2 inline-block text-[8px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Sample entry</span>}
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
