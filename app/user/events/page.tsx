import prisma from "@/lib/db/prisma";
import { UserEventsView } from "./UserEventsView";
import lguConfig from "@/config/lgu.config.json";
import { FALLBACK_EVENTS, mergeByKey } from "@/lib/landing-fallbacks";

export default async function UserEventsPage({
    searchParams,
}: {
    searchParams: Promise<{ barangay?: string }>;
}) {
    const { barangay } = await searchParams;
    const isFiltered = barangay && barangay !== "All";

    const [rawEvents, activeBarangays] = await Promise.all([
        prisma.event.findMany({
            where: { 
                isPublished: true,
                ...(isFiltered ? { barangay } : {})
            } as any,
            orderBy: { startDate: "asc" }
        }).catch(() => []),
        prisma.barangayInfo.findMany({
            orderBy: { name: "asc" },
            select: { name: true }
        }).catch(() => []),
    ]);

    const events = isFiltered
        ? rawEvents
        : mergeByKey(rawEvents as any[], FALLBACK_EVENTS, "title");

    return (
        <UserEventsView 
            initialEvents={events as any} 
            activeBarangays={activeBarangays.length > 0 ? activeBarangays.map(b => b.name) : lguConfig.geography.sampleBarangays}
        />
    );
}
