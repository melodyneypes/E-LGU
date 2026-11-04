import prisma from "@/lib/db/prisma";
import { notFound } from "next/navigation";
import DetailContent from "./DetailContent";
import { FALLBACK_TOURISM_SPOTS } from "@/lib/landing-fallbacks";

export default async function PlaceDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    
    const dbItem = await prisma.tourismSpot.findUnique({
        where: { id }
    }).catch(() => null);

    const item = dbItem || (FALLBACK_TOURISM_SPOTS.find(s => s.id === id) as any);

    if (!item || !item.isPublished) {
        notFound();
    }

    return <DetailContent item={item} />;
}
