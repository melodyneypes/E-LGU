import prisma from "@/lib/db/prisma";
import { UserCitizensCharterView } from "./UserCitizensCharterView";
import { FALLBACK_CITIZEN_CHARTERS, mergeByKey } from "@/lib/landing-fallbacks";
import lguConfig from "@/config/lgu.config.json";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Page() {
    let dbCharters: any[] = [];
    let logoSetting: { value: string } | null = null;

    try {
        [dbCharters, logoSetting] = await Promise.all([
            prisma.citizenCharter.findMany({
                where: { isActive: true },
                orderBy: { officeName: "asc" }
            }),
            prisma.systemSetting.findUnique({
                where: { key: "site_logo" }
            })
        ]);
    } catch {
        // Fallback gracefully if DB query fails
    }

    const charters = mergeByKey(dbCharters, FALLBACK_CITIZEN_CHARTERS, "officeName");
    const logoUrl = logoSetting?.value || lguConfig.assets.logo || "";

    return <UserCitizensCharterView initialCharters={charters as any} logoUrl={logoUrl} />;
}
