import prisma from "@/lib/db/prisma";
import { UserJobsView } from "./UserJobsView";
import lguConfig from "@/config/lgu.config.json";
import { FALLBACK_JOBS, mergeByKey } from "@/lib/landing-fallbacks";

export default async function UserJobsPage({
    searchParams,
}: {
    searchParams: Promise<{ barangay?: string }>;
}) {
    const { barangay } = await searchParams;
    const isFiltered = barangay && barangay !== "All";

    const [rawJobs, activeBarangays] = await Promise.all([
        (prisma as any).job.findMany({
            where: { 
                isActive: true,
                ...(isFiltered ? { barangay } : {})
            } as any,
            orderBy: { createdAt: "desc" }
        }).catch(() => []),
        prisma.barangayInfo.findMany({
            orderBy: { name: "asc" },
            select: { name: true }
        }).catch(() => []),
    ]);

    const jobs = isFiltered
        ? rawJobs
        : mergeByKey(rawJobs as any[], FALLBACK_JOBS, "title");

    return (
        <UserJobsView 
            initialJobs={jobs as any} 
            activeBarangays={activeBarangays.length > 0 ? activeBarangays.map(b => b.name) : lguConfig.geography.sampleBarangays}
        />
    );
}
