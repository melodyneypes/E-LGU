import prisma from "@/lib/db/prisma";
import { FALLBACK_PROJECTS, mergeByKey } from "@/lib/landing-fallbacks";
import { TransparencyView } from "./TransparencyView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function TransparencyPage() {
    let dbProjects: any[] = [];

    try {
        dbProjects = await prisma.project.findMany({
            where: { isPublished: true },
            orderBy: { createdAt: "desc" }
        });
    } catch {
        // Fallback gracefully if DB query fails
    }
    const projects = mergeByKey(dbProjects, FALLBACK_PROJECTS, "title");

    return <TransparencyView initialProjects={projects as any[]} />;
}

