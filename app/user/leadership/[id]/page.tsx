import prisma from "@/lib/db/prisma";
import { OfficialDetailView } from "./OfficialDetailView";
import { notFound } from "next/navigation";
import { getSystemSetting } from "@/lib/settings";
import { FALLBACK_OFFICIALS } from "@/lib/landing-fallbacks";

export default async function OfficialDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    
    if (!id) {
        notFound();
    }

    const [dbOfficial, themeColor] = await Promise.all([
        prisma.official.findUnique({
            where: { id: id },
        }).catch(() => null),
        getSystemSetting("theme_color", "#2563eb")
    ]);

    const official = dbOfficial || (FALLBACK_OFFICIALS.find(o => o.id === id) as any);

    if (!official || !official.isActive) {
        notFound();
    }

    return <OfficialDetailView official={official} themeColor={themeColor} />;
}
