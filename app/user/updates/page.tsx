import prisma from "@/lib/db/prisma";
import { UserUpdatesView } from "./UserUpdatesView";
import { FALLBACK_NEWS, FALLBACK_ANNOUNCEMENTS, mergeByKey } from "@/lib/landing-fallbacks";

export const dynamic = "force-dynamic";

export default async function UserUpdatesPage() {
    const [rawNews, rawAnnouncements] = await Promise.all([
        prisma.news.findMany({
            where: { isPublished: true } as any,
            orderBy: { publishDate: "desc" },
        }).catch(() => []),
        (prisma as any).announcement.findMany({
            where: { isActive: true } as any,
            orderBy: [
                { isPinned: "desc" },
                { createdAt: "desc" },
            ],
        }).catch(() => []),
    ]);

    const news = mergeByKey(rawNews as any[], FALLBACK_NEWS, "title");
    const announcements = mergeByKey(rawAnnouncements as any[], FALLBACK_ANNOUNCEMENTS as any[], "title");

    return (
        <UserUpdatesView
            initialNews={news as any}
            initialAnnouncements={announcements as any}
        />
    );
}
