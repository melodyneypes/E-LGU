import prisma from "@/lib/db/prisma";
import { JobDetailView } from "@/app/user/jobs/[id]/JobDetailView";
import { notFound } from "next/navigation";
import { FALLBACK_JOBS } from "@/lib/landing-fallbacks";

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    
    if (!id) {
        notFound();
    }

    const dbJob = await prisma.job.findUnique({
        where: { id: id },
    }).catch(() => null);

    const job = dbJob || (FALLBACK_JOBS.find(j => j.id === id) as any);

    if (!job || !job.isActive) {
        notFound();
    }

    return <JobDetailView job={job} />;
}
