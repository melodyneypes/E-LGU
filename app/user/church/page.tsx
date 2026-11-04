import prisma from "@/lib/db/prisma";
import { UserChurchView } from "./UserChurchView";
import lguConfig from "@/config/lgu.config.json";

export default async function UserChurchPage(props: { searchParams: Promise<{ barangay?: string }> }) {
    const params = await props.searchParams;
    const barangay = params.barangay;
    const isFiltered = barangay && barangay !== "All";
    
    // Determine the active church context
    const whereClause = isFiltered ? { barangay } : { OR: [{ barangay: null }, { barangay: "" }] };
    
    const dbChurchInfo = await (prisma as any).churchInfo.findFirst({
        where: whereClause,
        include: { schedules: true }
    }).catch(() => null);

    const churchInfo = dbChurchInfo || {
        id: "generic-parish",
        name: "Municipal Parish Church",
        priestName: "Rev. Fr. Parish Administrator",
        address: "Poblacion, Municipal Center",
        contactNumber: "(075) 000-0000",
        email: "parish@portal.gov.ph",
        themeColor: lguConfig.theme.primary,
        description: "Official parish information, mass schedules, and community stewardship announcements.",
    };

    // Fetch available sectors for the switcher (only those that actually have records)
    const availableSectors = await (prisma as any).churchInfo.findMany({
        where: { 
            NOT: [
                { barangay: null },
                { barangay: "" }
            ]
        },
        select: { barangay: true },
        orderBy: { barangay: "asc" }
    }).catch(() => []);

    const [schedules, collections] = dbChurchInfo
        ? await Promise.all([
            (prisma as any).churchSchedule.findMany({
                where: { churchInfoId: churchInfo.id },
                orderBy: [{ day: "asc" }, { time: "asc" }]
            }).catch(() => []),
            (prisma as any).churchCollection.findMany({
                where: { churchInfoId: churchInfo.id },
                orderBy: { date: "desc" }
            }).catch(() => [])
        ])
        : [
            [
                { id: "s1", day: "Sunday", time: "6:00 AM", language: "Local Dialect", type: "Morning Mass", prio: 1, description: "First Sunday Community Mass" },
                { id: "s2", day: "Sunday", time: "8:00 AM", language: "English", type: "Family Mass", prio: 1, description: "General Parish Assembly" },
                { id: "s3", day: "Sunday", time: "5:00 PM", language: "English / Tagalog", type: "Youth & Evening Mass", prio: 1, description: "Evening Liturgical Celebration" },
                { id: "s4", day: "Wednesday", time: "5:30 PM", language: "English", type: "Novena & Mass", prio: 0, description: "Perpetual Help Novena" },
                { id: "s5", day: "Saturday", time: "6:00 AM", language: "Tagalog", type: "Morning Devotion", prio: 0, description: "Weekday Morning Mass" },
            ],
            []
        ];

    return (
        <UserChurchView 
            info={churchInfo} 
            schedules={schedules} 
            collections={collections} 
            availableBarangays={availableSectors.map((s: any) => s.barangay)}
            currentBarangay={barangay}
        />
    );
}
