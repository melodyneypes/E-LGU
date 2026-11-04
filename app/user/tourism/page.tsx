import prisma from "@/lib/db/prisma";
import { UserTourismView } from "./UserTourismView";
import lguConfig from "@/config/lgu.config.json";
import { FALLBACK_TOURISM_SPOTS, mergeByKey } from "@/lib/landing-fallbacks";

export default async function UserTourismPage({
    searchParams,
}: {
    searchParams: Promise<{ barangay?: string }>;
}) {
    const { barangay } = await searchParams;
    const isFiltered = barangay && barangay !== "All";

    const [rawTourismSpots, activeBarangays] = await Promise.all([
        prisma.tourismSpot.findMany({
            where: { 
                isPublished: true,
                ...(isFiltered ? { barangay } : {})
            } as any,
            orderBy: { name: "asc" }
        }).catch(() => []),
        prisma.barangayInfo.findMany({
            orderBy: { name: "asc" },
            select: { name: true }
        }).catch(() => []),
    ]);

    const tourismSpots = isFiltered
        ? rawTourismSpots
        : mergeByKey(rawTourismSpots as any[], FALLBACK_TOURISM_SPOTS, "name");

    return (
        <UserTourismView 
            initialTourism={tourismSpots as any} 
            activeBarangays={activeBarangays.length > 0 ? activeBarangays.map(b => b.name) : lguConfig.geography.sampleBarangays}
        />
    );
}
