import prisma from "@/lib/db/prisma";
import { UserProjectsView } from "./UserProjectsView";
import { FALLBACK_PROJECTS, mergeByKey } from "@/lib/landing-fallbacks";

export default async function UserProjectsPage({
    searchParams,
}: {
    searchParams: Promise<{ barangay?: string }>;
}) {
    const { barangay } = await searchParams;
    const isFiltered = barangay && barangay !== "All";

    const rawProjects = await prisma.project.findMany({
        where: {
            isPublished: true,
            ...(isFiltered ? { barangay } : {})
        } as any,
        orderBy: { createdAt: "desc" }
    }).catch(() => []);

    const projects = isFiltered
        ? rawProjects
        : mergeByKey(rawProjects as any[], FALLBACK_PROJECTS, "title");

    return <UserProjectsView initialProjects={projects} />;
}
