import prisma from "@/lib/db/prisma";
import { UserNewsView, type News } from "./UserNewsView";
import lguConfig from "@/config/lgu.config.json";
import { FALLBACK_NEWS, mergeByKey } from "@/lib/landing-fallbacks";

export default async function UserNewsPage({
    searchParams,
}: {
    searchParams: Promise<{ barangay?: string }>;
}) {
    const { barangay } = await searchParams;
    const isFiltered = barangay && barangay !== "All";

    const [rawNews, activeBarangays] = await Promise.all([
        prisma.news.findMany({
            where: { 
                isPublished: true,
                ...(isFiltered ? { barangay } : {})
            } as any,
            orderBy: { publishDate: "desc" }
        }).catch(() => []),
        prisma.barangayInfo.findMany({
            orderBy: { name: "asc" },
            select: { name: true }
        }).catch(() => []),
    ]);

    const news = isFiltered
        ? rawNews
        : mergeByKey(rawNews as any[], FALLBACK_NEWS, "title");

    return (
        <UserNewsView 
            initialNews={news as News[]} 
            activeBarangays={activeBarangays.length > 0 ? activeBarangays.map(b => b.name) : lguConfig.geography.sampleBarangays}
        />
    );
}
