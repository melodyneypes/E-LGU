import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { getMultipleSystemSettings } from "@/lib/settings";
import UserLayoutClientWrapper from "./UserLayoutClientWrapper";
import * as React from "react";
import prisma from "@/lib/db/prisma";
import { headers, cookies } from "next/headers";

export const dynamic = "force-dynamic";

export default async function UserLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const headersList = await headers();
    const pathname = headersList.get("x-pathname") || "";
    const requestTarget = headersList.get("x-request-target") || pathname || "/";

    const isPublicPath =
        pathname.startsWith("/user/dining") ||
        pathname.startsWith("/user/accommodation") ||
        pathname.startsWith("/user/tourism") ||
        pathname.startsWith("/user/news") ||
        pathname.startsWith("/user/announcements") ||
        pathname.startsWith("/user/events") ||
        pathname.startsWith("/user/projects") ||
        pathname.startsWith("/user/officials") ||
        pathname.startsWith("/user/hotlines") ||
        pathname.startsWith("/user/church") ||
        pathname.startsWith("/user/disasters") ||
        pathname.startsWith("/user/ordinances") ||
        pathname.startsWith("/user/updates") ||
        pathname.startsWith("/user/citizens-charter") ||
        pathname.startsWith("/user/transparency") ||
        pathname.startsWith("/user/bids-and-awards") ||
        pathname.startsWith("/user/foi") ||
        pathname.startsWith("/user/jobs") ||
        pathname.startsWith("/user/gallery") ||
        pathname.startsWith("/user/products-and-festivals") ||
        pathname.startsWith("/user/weather-watch");

    const session = await getServerSession(authOptions);

    if (!isPublicPath) {
        if (!session || !session.user) {
            redirect(`/auth/login?callbackUrl=${encodeURIComponent(requestTarget)}`);
        }

        // Force REAL-TIME Database Check for Spam/Deactivation Protocol
        const dbUser = await (prisma.user.findUnique({
            where: { id: (session.user as any).id },
            select: { isEmailVerified: true, rejectionCount: true, role: true } as any
        }) as any);

        // If account is marked as inactive or spam threshold reached, trigger immediate logout/redirect
        if (dbUser?.role === "USER" && (!dbUser.isEmailVerified || dbUser.rejectionCount >= 3)) {
            redirect("/auth/login?error=Your account has been deactivated due to multiple rejected requests. Please visit the Municipal Treasury Office for restoration.");
        }
    }

    const settings = await getMultipleSystemSettings([
        "site_logo",
        "brand_word_1",
        "brand_word_2",
        "theme_color",
        "maintenance_mode",
        "maintenance_mode_updated_at"
    ]);

    const cookieStore = await cookies();
    const bypassMaintenanceCookieValue = cookieStore.get("bypass_maintenance")?.value;

    const isMaintenance = settings.get("maintenance_mode") === "true";
    const maintenanceUpdatedAt = settings.get("maintenance_mode_updated_at") || "0";
    const bypassMaintenance = bypassMaintenanceCookieValue === maintenanceUpdatedAt;

    if (isMaintenance && !bypassMaintenance) {
        redirect("/maintenance");
    }

    return (
        <UserLayoutClientWrapper
            logoUrl={settings.get("site_logo") || ""}
            brandWord1={settings.get("brand_word_1") || "E"}
            brandWord2={settings.get("brand_word_2") || ""}
            themeColor={settings.get("theme_color") || "#0038a8"}
        >
            {children}
        </UserLayoutClientWrapper>
    );
}
