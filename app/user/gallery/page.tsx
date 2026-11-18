import { Images } from "lucide-react";
import prisma from "@/lib/db/prisma";
import { buildGalleryItems } from "@/lib/public-showcase";
import { GalleryClientView } from "./GalleryClientView";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
    const [news, events, projects, places] = await Promise.all([
        prisma.news.findMany({
            where: { isPublished: true },
            orderBy: { publishDate: "desc" },
            take: 30,
            select: { id: true, title: true, category: true, imageUrl: true, images: true, publishDate: true },
        }).catch((error: unknown) => {
            console.error("Failed to load gallery news:", error);
            return [];
        }),
        prisma.event.findMany({
            where: { isPublished: true },
            orderBy: { startDate: "desc" },
            take: 30,
            select: { id: true, title: true, category: true, imageUrl: true, startDate: true },
        }).catch((error: unknown) => {
            console.error("Failed to load gallery events:", error);
            return [];
        }),
        prisma.project.findMany({
            where: { isPublished: true },
            orderBy: { updatedAt: "desc" },
            take: 30,
            select: { id: true, title: true, category: true, imageUrl: true, updatedAt: true },
        }).catch((error: unknown) => {
            console.error("Failed to load gallery projects:", error);
            return [];
        }),
        prisma.tourismSpot.findMany({
            where: { isPublished: true },
            orderBy: { name: "asc" },
            take: 30,
            select: { id: true, name: true, category: true, imageUrl: true, updatedAt: true },
        }).catch((error: unknown) => {
            console.error("Failed to load gallery destinations:", error);
            return [];
        }),
    ]);

    const items = buildGalleryItems({ news, events, projects, places });
    const hasPublishedItems = items.some((item) => !item.isSample);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <header className="relative overflow-hidden rounded-[2rem] border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-7 sm:p-12">
                <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
                <div className="relative max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                        <Images className="w-3.5 h-3.5" />
                        Community Gallery
                    </span>
                    <h1 className="mt-5 text-3xl sm:text-5xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                        Moments from <span className="text-primary">Our Community</span>
                    </h1>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                        Browse photos from published LGU news, community events, public projects, and destinations.
                        Demonstration images are clearly marked until official local photos are added.
                    </p>
                </div>
            </header>
            {!hasPublishedItems && (
                <p className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-xs font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
                    Sample gallery content — replace these images and captions with LGU-approved materials before public launch.
                </p>
            )}
            <GalleryClientView items={items} />
        </div>
    );
}
