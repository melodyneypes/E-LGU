import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HashScrollHandler } from "@/components/shared/HashScrollHandler";
import { cn } from "@/lib/utils";

import { Hero } from "@/components/sections/landing/Hero";
import { DiningLodging } from "@/components/sections/landing/DiningLodging";
import { PlacesToVisit } from "@/components/sections/landing/PlacesToVisit";
import { EventsCalendarSection } from "@/components/sections/landing/EventsCalendarSection";
import { AnnouncementsNews } from "@/components/sections/landing/AnnouncementsNews";
import { JobBoard } from "@/components/sections/landing/JobBoard";
import { LGUProjects } from "@/components/sections/landing/LGUProjects";
import { Government } from "@/components/sections/landing/Government";
import { Services } from "@/components/sections/landing/Services";
import { EmergencyReport } from "@/components/sections/landing/EmergencyReport";
import ParishCorner from "../components/sections/landing/ParishCorner";
import { AppDownloadSection } from "@/components/sections/landing/AppDownloadSection";
import { CivicSafetyHub } from "@/components/sections/landing/CivicSafetyHub";
import { OrdinancesSection } from "@/components/sections/landing/OrdinancesSection";
import { MapMonitoringSummary } from "@/components/sections/landing/MapMonitoringSummary";
import { DestinationsMap } from "@/components/sections/landing/DestinationsMap";
import { ShowcaseSection } from "@/components/sections/landing/ShowcaseSection";
import prisma from "@/lib/db/prisma";
import {
    buildBarangayDirectory,
    buildGalleryItems,
    buildProductFestivalShowcase,
    buildWeatherAdvisories,
} from "@/lib/public-showcase";
import { getMultipleSystemSettings } from "@/lib/settings";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { cookies } from "next/headers";
import { getAmbulanceSettings } from "@/app/user/services/rural-health-unit/actions";
import lguConfig from "@/config/lgu.config.json";
import {
    FALLBACK_HERO_SLIDES,
    FALLBACK_DINING,
    FALLBACK_ACCOMMODATION,
    FALLBACK_TOURISM_SPOTS,
    FALLBACK_ANNOUNCEMENTS,
    FALLBACK_NEWS,
    FALLBACK_PROJECTS,
    FALLBACK_EVENTS,
    FALLBACK_LEGISLATIVE_DOCS,
    FALLBACK_JOBS,
    FALLBACK_OFFICIALS,
    FALLBACK_SERVICES,
    FALLBACK_CHURCH_INFO,
    FALLBACK_CHURCH_SCHEDULES,
    FALLBACK_CHURCH_COLLECTIONS,
    FALLBACK_HOTLINES,
    mergeByKey,
} from "@/lib/landing-fallbacks";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home({
    searchParams,
}: {
    searchParams: Promise<{ barangay?: string | string[] }>;
}) {
    const { barangay } = await searchParams;
    const selectedBarangay = typeof barangay === "string" ? barangay : "All";
    const isFiltered = selectedBarangay !== "All";

    // Validate barangay: if a specific barangay is requested, check if it exists in the database
    if (isFiltered) {
        const exists = await prisma.barangayInfo.findUnique({
            where: { name: selectedBarangay },
            select: { id: true }
        }).catch(() => null);
        if (!exists && !lguConfig.geography.sampleBarangays.includes(selectedBarangay)) {
            redirect("/");
        }
    }

    const session = await getServerSession(authOptions);
    const role = (session?.user as { role?: string })?.role;

    const cookieStore = await cookies();
    const activePortal = cookieStore.get("active_portal")?.value;
    const bypassMaintenanceCookieValue = cookieStore.get("bypass_maintenance")?.value;

    // Completely block any Admin/Content Admin from the landing page unless they chose Citizen view
    if (session && role && role !== "USER" && activePortal !== "citizen") {
        const department = (session.user as any)?.department;
        if (department && (department.toUpperCase() === "REGISTRAR" || department.toUpperCase() === "CIVIL_REGISTRY")) {
            redirect("/admin/registrar");
        } else {
            redirect("/admin/dashboard");
        }
    }

    const settings = await getMultipleSystemSettings([
        "maintenance_mode",
        "maintenance_mode_updated_at",
        "section_dining_lodging",
        "section_places_to_visit",
        "section_events",
        "section_announcements",
        "section_lgu_projects",
        "section_jobs",
        "section_government",
        "section_services",
        "section_emergency",
        "section_church",
        "section_map",
        "section_app_download",
    ]);

    // Check Maintenance Mode
    const maintenance = settings.get("maintenance_mode") === "true";
    const maintenanceUpdatedAt = settings.get("maintenance_mode_updated_at") || "0";
    const bypassMaintenance = bypassMaintenanceCookieValue === maintenanceUpdatedAt;

    if (maintenance && !bypassMaintenance) {
      redirect("/maintenance");
    }

    const logoUrl = lguConfig.assets.logo;
    const brandWord1 = lguConfig.identity.brandWord1;
    const brandWord2 = lguConfig.identity.brandWord2;
    const themeColor = lguConfig.theme.primary;
    const facebookUrl = lguConfig.social.facebook;
    const twitterUrl = lguConfig.social.twitter;
    const instagramUrl = lguConfig.social.instagram;
    const contactAddress = lguConfig.contact.address;
    const contactEmail = lguConfig.contact.email;
    const contactPhone = lguConfig.contact.phone;
    const googlePlayUrl = lguConfig.apps.googlePlayUrl;
    const appStoreUrl = lguConfig.apps.appStoreUrl;
    const apkDownloadUrl = lguConfig.apps.apkDownloadUrl;

    // Section visibility settings (default to true if not set)
    const showDiningLodging = settings.get("section_dining_lodging") !== "false";
    const showPlacesToVisit = settings.get("section_places_to_visit") !== "false";
    const showEvents = settings.get("section_events") !== "false";
    const showAnnouncements = settings.get("section_announcements") !== "false";
    const showLGUProjects = settings.get("section_lgu_projects") !== "false";
    const showJobs = settings.get("section_jobs") !== "false";
    const showGovernment = settings.get("section_government") !== "false";
    const showServices = settings.get("section_services") !== "false";
    const showEmergency = settings.get("section_emergency") !== "false";
    const showChurch = settings.get("section_church") !== "false";
    const showMap = settings.get("section_map") !== "false";
    const showAppDownload = settings.get("section_app_download") !== "false";

    const announcementSelect = {
        id: true,
        title: true,
        content: true,
        priority: true,
        category: true,
        isPinned: true,
        isActive: true,
        barangay: true,
        imageUrl: true,
        expiryDate: true,
        eventDate: true,
        eventSchedule: true,
        createdAt: true,
        updatedAt: true,
    };

    const [
        rawSlides,
        rawTourismSpots,
        rawDining,
        rawLodging,
        rawAnnouncements,
        rawHealthAnnouncements,
        rawEvents,
        rawNews,
        rawProjects,
        rawJobs,
        rawOfficials,
        rawHotlines,
        ambulanceRes,
        rawChurchInfo,
        rawChurchSchedules,
        rawLatestCollection,
        barangayList,
        transactionTypes,
        rawLegislativeDocs,
        showcaseBarangays,
        showcaseGalleryNews,
        showcaseGalleryEvents,
        showcaseGalleryProjects,
        showcaseGalleryPlaces,
        showcaseProductEvents,
        showcaseProductListings,
        showcaseWeatherAnnouncements
    ] = await Promise.all([
        prisma.heroSlide.findMany({
            where: {
                isActive: true,
                ...(isFiltered ? { barangay: selectedBarangay } : { OR: [{ barangay: null }, { barangay: "" }] })
            } as any,
            orderBy: { order: 'asc' }
        }).catch(() => []),
        prisma.tourismSpot.findMany({
            where: {
                isPublished: true,
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            take: 5
        }).catch(() => []),
        prisma.dining.findMany({
            where: {
                isPublished: true,
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            include: {
                reviews: {
                    select: {
                        rating: true
                    }
                }
            },
            take: 4
        }).catch(() => []),
        prisma.accommodation.findMany({
            where: {
                isPublished: true,
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            include: {
                reviews: {
                    select: {
                        rating: true
                    }
                }
            },
            take: 4
        }).catch(() => []),
        (prisma as any).announcement.findMany({
            where: {
                isActive: true,
                category: { not: "Health" },
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            select: announcementSelect,
            orderBy: [
                { isPinned: 'desc' },
                { createdAt: 'desc' }
            ],
            take: 10
        }).catch(() => []),
        (prisma as any).announcement.findMany({
            where: {
                isActive: true,
                category: "Health",
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            select: announcementSelect,
            orderBy: [
                { isPinned: 'desc' },
                { createdAt: 'desc' }
            ],
            take: 10
        }).catch(() => []),
        prisma.event.findMany({
            where: {
                isPublished: true,
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            orderBy: { startDate: 'asc' }
        }).catch(() => []),
        prisma.news.findMany({
            where: {
                isPublished: true,
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            orderBy: { publishDate: 'desc' },
            take: 4
        }).catch(() => []),
        prisma.project.findMany({
            where: {
                isPublished: true,
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            orderBy: { createdAt: 'desc' },
            take: 3
        }).catch(() => []),
        (prisma as any).job.findMany({
            where: {
                isActive: true,
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            },
            orderBy: [
                { deadline: 'asc' },
                { createdAt: 'desc' }
            ],
            take: 3
        }).catch(() => []),
        prisma.official.findMany({
            where: {
                isActive: true,
                ...(isFiltered ? { barangay: selectedBarangay, category: { in: ['Barangay Council', 'SK Council', 'Barangay', 'SK'] } } : {})
            } as any,
            orderBy: [
                { order: "asc" },
                { createdAt: "asc" }
            ]
        }).catch(() => []),
        prisma.hotline.findMany({
            where: { isActive: true },
            orderBy: { order: "asc" }
        }).catch(() => []),
        getAmbulanceSettings().catch(() => ({ success: false, fleet: [], hotlines: [] })),
        (prisma as any).churchInfo.findFirst({
            where: {
                ...(isFiltered ? { barangay: selectedBarangay } : { OR: [{ barangay: null }, { barangay: "" }] })
            } as any,
            include: { schedules: true }
        }).catch(() => null),
        (prisma as any).churchSchedule.findMany({
            where: {
                churchInfo: {
                    ...(isFiltered ? { barangay: selectedBarangay } : { OR: [{ barangay: null }, { barangay: "" }] })
                }
            } as any,
            orderBy: [{ day: "asc" }, { time: "asc" }]
        }).catch(() => []),
        (prisma as any).churchCollection.findMany({
            where: {
                churchInfo: {
                    ...(isFiltered ? { barangay: selectedBarangay } : { OR: [{ barangay: null }, { barangay: "" }] })
                }
            } as any,
            orderBy: { date: "desc" },
            take: 4
        }).catch(() => []),
        (prisma as any).barangayInfo.findMany({
            select: { name: true },
            orderBy: { name: 'asc' }
        }).catch(() => []),
        prisma.transactionType.findMany({
            where: {
                isActive: true,
                level: isFiltered ? 2 : 1
            },
            orderBy: { name: "asc" }
        }).catch(() => []),
        ((prisma as any).legislativeDocument ? (prisma as any).legislativeDocument.findMany({
            where: {
                ...(isFiltered ? { barangay: selectedBarangay } : {})
            } as any,
            orderBy: { dateApproved: 'desc' }
        }).catch(() => []) : Promise.resolve([])),
        prisma.barangayInfo.findMany({
            orderBy: { name: "asc" },
            select: { name: true, description: true, coverImageUrl: true, captainName: true },
        }).catch((error: unknown) => {
            console.error("Failed to load homepage barangay showcase:", error);
            return [];
        }),
        prisma.news.findMany({
            where: { isPublished: true },
            orderBy: { publishDate: "desc" },
            take: 30,
            select: { id: true, title: true, category: true, imageUrl: true, images: true, publishDate: true },
        }).catch((error: unknown) => {
            console.error("Failed to load homepage gallery news:", error);
            return [];
        }),
        prisma.event.findMany({
            where: { isPublished: true },
            orderBy: { startDate: "desc" },
            take: 30,
            select: { id: true, title: true, category: true, imageUrl: true, startDate: true },
        }).catch((error: unknown) => {
            console.error("Failed to load homepage gallery events:", error);
            return [];
        }),
        prisma.project.findMany({
            where: { isPublished: true },
            orderBy: { updatedAt: "desc" },
            take: 30,
            select: { id: true, title: true, category: true, imageUrl: true, updatedAt: true },
        }).catch((error: unknown) => {
            console.error("Failed to load homepage gallery projects:", error);
            return [];
        }),
        prisma.tourismSpot.findMany({
            where: { isPublished: true },
            orderBy: { name: "asc" },
            take: 30,
            select: { id: true, name: true, category: true, imageUrl: true, updatedAt: true },
        }).catch((error: unknown) => {
            console.error("Failed to load homepage gallery destinations:", error);
            return [];
        }),
        prisma.event.findMany({
            where: { isPublished: true },
            orderBy: { startDate: "asc" },
            select: { id: true, title: true, category: true, description: true, startDate: true, imageUrl: true },
        }).catch((error: unknown) => {
            console.error("Failed to load homepage product and festival showcase:", error);
            return [];
        }),
        prisma.tourismSpot.findMany({
            where: { isPublished: true },
            orderBy: { name: "asc" },
            select: { id: true, name: true, category: true, description: true, imageUrl: true },
        }).catch((error: unknown) => {
            console.error("Failed to load homepage product showcase:", error);
            return [];
        }),
        prisma.announcement.findMany({
            where: {
                isActive: true,
                approvalStatus: "APPROVED",
                OR: [{ expiryDate: null }, { expiryDate: { gt: new Date() } }],
            },
            orderBy: { createdAt: "desc" },
            take: 40,
            select: { id: true, title: true, content: true, category: true, createdAt: true },
        }).catch((error: unknown) => {
            console.error("Failed to load homepage weather advisories:", error);
            return [];
        })
    ]);

    const publicBarangays = buildBarangayDirectory(showcaseBarangays);
    const _publicGalleryItems = buildGalleryItems({
        news: showcaseGalleryNews,
        events: showcaseGalleryEvents,
        projects: showcaseGalleryProjects,
        places: showcaseGalleryPlaces,
    });
    const publicProductFestivalShowcase = buildProductFestivalShowcase(showcaseProductEvents, showcaseProductListings);
    const publicWeatherAdvisories = buildWeatherAdvisories(showcaseWeatherAnnouncements);

    const slides = rawSlides.length > 0 ? rawSlides : FALLBACK_HERO_SLIDES;
    const tourismSpots = mergeByKey(rawTourismSpots as any[], FALLBACK_TOURISM_SPOTS, "name", 5) as any[];
    const dining = mergeByKey(rawDining as any[], FALLBACK_DINING, "name", 4) as any[];
    const lodging = mergeByKey(rawLodging as any[], FALLBACK_ACCOMMODATION, "name", 4) as any[];
    const events = mergeByKey(rawEvents as any[], FALLBACK_EVENTS, "title");
    const news = mergeByKey(rawNews as any[], FALLBACK_NEWS, "title", 3) as any[];
    const projects = mergeByKey(rawProjects as any[], FALLBACK_PROJECTS, "title", 3) as any[];
    const jobs = mergeByKey(rawJobs as any[], FALLBACK_JOBS, "title", 3) as any[];
    const officials = (!isFiltered && rawOfficials.length === 0) ? (FALLBACK_OFFICIALS as any[]) : rawOfficials;
    const hotlines = rawHotlines.length > 0 ? rawHotlines : (FALLBACK_HOTLINES as any[]);
    const churchInfo = rawChurchInfo || FALLBACK_CHURCH_INFO;
    const churchSchedules = rawChurchSchedules.length > 0 ? rawChurchSchedules : FALLBACK_CHURCH_SCHEDULES;
    const latestCollection = rawLatestCollection.length > 0 ? rawLatestCollection : FALLBACK_CHURCH_COLLECTIONS;
    const legislativeDocs = mergeByKey(rawLegislativeDocs as any[], FALLBACK_LEGISLATIVE_DOCS, "referenceNumber") as any[];

    const allAnnouncementsRaw = [...rawAnnouncements, ...rawHealthAnnouncements];
    const allIds = allAnnouncementsRaw.map((a: any) => a.id).filter(Boolean);
    let detailMap = new Map<string, any>();
    if (allIds.length > 0) {
        try {
            const rawDetails: any[] = await (prisma as any).$queryRawUnsafe(
                `SELECT id, department, "approvalStatus" FROM "Announcement" WHERE id = ANY($1::text[])`,
                allIds
            );
            detailMap = new Map(rawDetails.map((r: any) => [r.id, r]));
        } catch {
            // fallback
        }
    }

    const enrichAnnouncement = (a: any) => {
        const det = detailMap.get(a.id);
        return {
            ...a,
            department: det?.department || a.department || (a.category === "Business" ? "BPLO" : "GENERAL"),
            approvalStatus: det?.approvalStatus || a.approvalStatus || (a.category === "Business" ? "PENDING_APPROVAL" : "APPROVED"),
        };
    };

    const enrichedAnnouncements = rawAnnouncements.map(enrichAnnouncement);
    const enrichedHealthAnnouncements = rawHealthAnnouncements.map(enrichAnnouncement);

    const isPubliclyApproved = (a: any) => {
        if (a.approvalStatus === "PENDING_APPROVAL" || a.approvalStatus === "REJECTED") return false;
        if ((a.department === "BPLO" || a.category === "Business") && a.approvalStatus !== "APPROVED") return false;
        return true;
    };

    const approvedAnnouncements = enrichedAnnouncements.filter(isPubliclyApproved);
    const announcements = mergeByKey(approvedAnnouncements, FALLBACK_ANNOUNCEMENTS as any[], "title", 3);
    const healthAnnouncements = enrichedHealthAnnouncements.filter(isPubliclyApproved).slice(0, 5);
    const initialFleet = ambulanceRes && ambulanceRes.fleet ? ambulanceRes.fleet : [];
    const initialDispatchHotlines = ambulanceRes && ambulanceRes.hotlines ? ambulanceRes.hotlines : [];
    const barangays = (barangayList && barangayList.length > 0)
        ? barangayList.map((b: any) => b.name)
        : lguConfig.geography.sampleBarangays;

    const services: any[] = [];

    // 1. Cedula Card
    const activeCedula = transactionTypes.find(t => t.code === "CEDULA_IND" || t.category?.toLowerCase() === "cedula");
    if (activeCedula) {
        services.push({
            id: activeCedula.id,
            code: "CEDULA_IND",
            name: activeCedula.name,
            description: activeCedula.description || "Tax certificate for individuals including employees, self-employed...",
            fee: activeCedula.baseFee
        });
    }

    // 2. Business Permit Card
    const activeBiz = transactionTypes.find(t => t.code === "BUSINESS_PERMIT_NEW" || t.category?.toLowerCase() === "business permit");
    if (activeBiz) {
        services.push({
            id: activeBiz.id,
            code: "BUSINESS_PERMIT",
            name: "Business Permit",
            description: activeBiz.description || "Apply for a new business permit or renew an existing one online.",
            fee: activeBiz.baseFee
        });
    }

    // 3. Building Permit Card
    const activeBuild = transactionTypes.find(t => t.code === "BUILDING_PERMIT" || t.category?.toLowerCase() === "building permit");
    if (activeBuild) {
        services.push({
            id: activeBuild.id,
            code: "BUILDING_PERMIT",
            name: activeBuild.name,
            description: activeBuild.description || "Apply for a new building permit online. Manage your construction requirements.",
            fee: activeBuild.baseFee
        });
    }

    // 4. Civil Registry Card
    const activeLcr = transactionTypes.find(t => t.code.startsWith("LCR_") || t.category?.toLowerCase() === "civil registry");
    if (activeLcr) {
        services.push({
            id: activeLcr.id,
            code: "CIVIL_REGISTRY",
            name: "Civil Registry",
            description: "Request certified copies of Birth, Marriage, or Death Certificates.",
            fee: activeLcr.baseFee
        });
    }

    // 5. Occupancy Permit Card
    const activeOcc = transactionTypes.find(t => t.code === "OCCUPANCY_PERMIT" || t.category?.toLowerCase() === "occupancy permit" || t.category?.toLowerCase() === "occupancy");
    if (activeOcc) {
        services.push({
            id: activeOcc.id,
            code: "OCCUPANCY",
            name: "Occupancy Permit",
            description: "Apply for a new occupancy permit online. Manage your building occupancy requirements.",
            fee: activeOcc.baseFee
        });
    }

    // 6. Fencing Permit Card
    const activeFence = transactionTypes.find(t => t.code === "FENCING_PERMIT" || t.category?.toLowerCase() === "fencing permit");
    if (activeFence) {
        services.push({
            id: activeFence.id,
            code: "FENCING_PERMIT",
            name: activeFence.name,
            description: activeFence.description || "Apply for a fencing permit for perimeter walls, fences, and enclosures.",
            fee: activeFence.baseFee
        });
    }

    if (services.length === 0) {
        services.push(...FALLBACK_SERVICES);
    }

    // Sort services alphabetically to match original layout
    services.sort((a, b) => a.name.localeCompare(b.name));

    // Merge and interleave discovery items matching the original 8-card layout
    const diningItems = dining.map((d: any) => ({
        ...d,
        itemType: "kainan" as const,
        cuisineType: d.cuisineType || undefined
    }));
    const lodgingItems = lodging.map((l: any) => ({
        ...l,
        itemType: "tuluyan" as const,
        type: l.type || undefined
    }));
    const discoveryItems = [
        diningItems[0],
        diningItems[1],
        lodgingItems[0],
        diningItems[2],
        lodgingItems[1],
        lodgingItems[2],
        diningItems[3],
        lodgingItems[3],
        ...diningItems.slice(4),
        ...lodgingItems.slice(4),
    ].filter(Boolean);

    const showcaseItems = [
        ...publicProductFestivalShowcase.products,
        ...publicProductFestivalShowcase.festivals,
    ].map((item) => ({
        id: item.id,
        name: item.title,
        description: item.description,
        image: item.imageUrl,
        category: item.category,
        href: item.href,
    }));

    const mapDestinations = (tourismSpots || []).map((spot: any) => ({
        id: spot.id,
        name: spot.name,
        description: spot.description,
        imageUrl: spot.imageUrl,
        barangay: spot.barangay || spot.address || null,
        address: spot.address,
        category: spot.category,
        href: `/user/tourism/${spot.id}`,
    }));

    return (
        <main
            className={cn(
                "min-h-screen bg-white dark:bg-slate-950 font-sans selection:bg-primary/30",
                maintenance && "pt-10 sm:pt-12 md:pt-14"
            )}
            style={{ "--primary-theme": themeColor } as React.CSSProperties}
        >
            <HashScrollHandler />
            <Navbar
                logoUrl={logoUrl}
                brandWord1={brandWord1}
                brandWord2={brandWord2}
                themeColor={themeColor}
                barangays={barangays}
                isMaintenanceActive={maintenance}
            />

            {maintenance && (
                <div className="bg-amber-500 text-slate-950 font-bold text-center px-4 h-10 sm:h-12 md:h-14 z-[110] fixed top-0 left-0 right-0 shadow-lg flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                    <span className="animate-pulse inline-block w-2.5 h-2.5 rounded-full bg-red-600 mr-1" />
                    <strong>Maintenance Mode Active:</strong> Some online transactional features and forms are temporarily disabled.
                </div>
            )}

            <Hero slides={slides} themeColor={themeColor} isMaintenanceActive={maintenance} />

            <CivicSafetyHub themeColor={themeColor} />

            {showAppDownload && (
                <AppDownloadSection
                    themeColor={themeColor}
                    googlePlayUrl={googlePlayUrl}
                    appStoreUrl={appStoreUrl}
                    apkDownloadUrl={apkDownloadUrl}
                    isLoggedIn={!!session}
                />
            )}

            <div className="space-y-4 pb-6 md:pb-0">
                {showDiningLodging && <DiningLodging items={discoveryItems} />}
                {showPlacesToVisit && publicBarangays.length > 0 && (
                    <DestinationsMap
                        barangays={publicBarangays.map((b) => ({
                            name: b.name,
                            description: b.description,
                            coverImageUrl: b.coverImageUrl,
                        }))}
                        destinations={mapDestinations}
                        initialBarangay={isFiltered ? selectedBarangay : undefined}
                    />
                )}
                {showcaseItems.length > 0 && <ShowcaseSection items={showcaseItems} />}
                {showPlacesToVisit && <PlacesToVisit spots={tourismSpots} />}
                {showMap && <MapMonitoringSummary weatherAdvisories={publicWeatherAdvisories} />}
                {showEvents && <EventsCalendarSection events={events} />}
                {showAnnouncements && (
                    <AnnouncementsNews
                        announcements={announcements}
                        healthAnnouncements={healthAnnouncements}
                        news={news}
                        themeColor={themeColor}
                    />
                )}
                <OrdinancesSection documents={legislativeDocs as any[]} themeColor={themeColor} />
                {showLGUProjects && <LGUProjects projects={projects} />}
                {showJobs && <JobBoard jobs={jobs} isMaintenanceActive={maintenance} />}
                {showGovernment && (
                    <Government officials={officials} barangay={selectedBarangay} />
                )}
                {showServices && (
                    <Services services={services} themeColor={themeColor} isMaintenanceActive={maintenance} />
                )}
            </div>

            {showChurch && (
                <ParishCorner
                    info={churchInfo}
                    schedules={churchSchedules}
                    collections={latestCollection}
                />
            )}
            {showEmergency && (
                <EmergencyReport
                    initialHotlines={hotlines}
                    initialFleet={initialFleet}
                    initialDispatchHotlines={initialDispatchHotlines}
                    showMap={showMap}
                    isMaintenanceActive={maintenance}
                    themeColor={themeColor}
                />
            )}

            <Footer
                logoUrl={logoUrl}
                brandWord1={brandWord1}
                brandWord2={brandWord2}
                themeColor={themeColor}
                facebookUrl={facebookUrl}
                twitterUrl={twitterUrl}
                instagramUrl={instagramUrl}
                contactAddress={contactAddress}
                contactEmail={contactEmail}
                contactPhone={contactPhone}
            />
        </main>
    );
}
