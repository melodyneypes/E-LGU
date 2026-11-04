import prisma from "@/lib/db/prisma";
import UserDiningView, { type Dining } from "./UserDiningView";
import lguConfig from "@/config/lgu.config.json";
import { FALLBACK_DINING, mergeByKey } from "@/lib/landing-fallbacks";

export default async function UserDiningPage({
    searchParams,
}: {
    searchParams: Promise<{ barangay?: string }>;
}) {
    const { barangay } = await searchParams;
    const isFiltered = barangay && barangay !== "All";

    const [rawDining, barangays] = await Promise.all([
        prisma.dining.findMany({
            where: { 
                isPublished: true,
                ...(isFiltered ? { barangay } : {})
            } as any,
            orderBy: { createdAt: "desc" }
        }).catch(() => []),
        prisma.barangayInfo.findMany({
            select: { name: true },
            orderBy: { name: "asc" }
        }).catch(() => []),
    ]);

    const diningData = isFiltered
        ? rawDining
        : mergeByKey(rawDining as any[], FALLBACK_DINING, "name");

    const activeBarangays = barangays.length > 0
        ? barangays.map(b => b.name)
        : lguConfig.geography.sampleBarangays;

    return <UserDiningView 
        initialDining={diningData as Dining[]} 
        activeBarangays={activeBarangays}
    />;
}
