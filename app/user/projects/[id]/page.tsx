import prisma from "@/lib/db/prisma";
import { notFound } from "next/navigation";
import { ProjectDetailView } from "./ProjectDetailView";
import { FALLBACK_PROJECTS } from "@/lib/landing-fallbacks";

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    
    const dbProject = await prisma.project.findUnique({
        where: { id },
    }).catch(() => null);

    const project = dbProject || (FALLBACK_PROJECTS.find(p => p.id === id) as any);

    if (!project) {
        notFound();
    }

    return <ProjectDetailView project={project} />;
}
