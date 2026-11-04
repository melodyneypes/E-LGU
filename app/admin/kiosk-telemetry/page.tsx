import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { KioskTelemetryClient } from "./KioskTelemetryClient";

export const dynamic = "force-dynamic";

export const metadata = {
    title: "Kiosk Fleet Telemetry | E-LGU Super Admin",
    description: "Real-time monitoring dashboard for all 18 Smart Municipal Kiosks — 3 Municipal Hall units and 15 Barangay units.",
};

export default async function KioskTelemetryPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
        redirect("/auth/login");
    }

    const role = (session.user as any)?.role ?? "";

    // Only ADMIN (Super Admin) can access this module
    if (role !== "ADMIN") {
        redirect("/admin/dashboard");
    }

    return <KioskTelemetryClient />;
}
