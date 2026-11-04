import prisma from "@/lib/db/prisma";
import { UserAccommodationView } from "./UserAccommodationView";
import lguConfig from "@/config/lgu.config.json";
import { FALLBACK_ACCOMMODATION, mergeByKey } from "@/lib/landing-fallbacks";

export default async function UserAccommodationPage({
    searchParams,
}: {
    searchParams: Promise<{ barangay?: string }>;
}) {
    const { barangay } = await searchParams;
    const isFiltered = barangay && barangay !== "All";

    const [rawAccommodations, activeBarangays] = await Promise.all([
        prisma.accommodation.findMany({
            where: { 
                isPublished: true,
                ...(isFiltered ? { barangay } : {})
            } as any,
            orderBy: { createdAt: "desc" },
        }).catch(() => []),
        prisma.barangayInfo.findMany({
            orderBy: { name: "asc" },
            select: { name: true }
        }).catch(() => []),
    ]);

    const accommodations = isFiltered
        ? rawAccommodations
        : mergeByKey(rawAccommodations as any[], FALLBACK_ACCOMMODATION, "name");

    return (
        <UserAccommodationView 
            initialAccommodations={accommodations as any} 
            activeBarangays={activeBarangays.length > 0 ? activeBarangays.map(b => b.name) : lguConfig.geography.sampleBarangays}
        />
    );
}
