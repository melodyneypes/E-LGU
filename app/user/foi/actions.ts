"use server";

import prisma from "@/lib/db/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export interface FoiRequestItem {
    id: string;
    trackingNumber: string;
    userId?: string | null;
    requesterName: string;
    requesterEmail: string;
    requesterContact: string;
    requesterType: "CITIZEN" | "RESEARCHER" | "STUDENT" | "MEDIA" | "NGO_BUSINESS";
    organization?: string;
    validIdType: string;
    documentTitle: string;
    category: string;
    purpose: string;
    coveragePeriod: string;
    preferredFormat: "PDF_DIGITAL" | "CSV_EXCEL" | "CERTIFIED_COPY";
    status: "PENDING" | "PROCESSING" | "APPROVED_RELEASED" | "EXEMPTED_DENIED";
    createdAt: string;
    dueDate: string;
    resolvedAt?: string | null;
    assignedOffice: string;
    adminRemarks?: string | null;
    releasedFileUrl?: string | null;
    releasedFileName?: string | null;
    exemptionReason?: string | null;
}
const FOI_STORAGE_KEY = "foi_requests_registry_v1";

function addWorkingDays(startDate: Date, workingDays: number): Date {
    const result = new Date(startDate);
    let added = 0;
    while (added < workingDays) {
        result.setDate(result.getDate() + 1);
        const dayOfWeek = result.getDay();
        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
            added++;
        }
    }
    return result;
}

const DEFAULT_FOI_REQUESTS: FoiRequestItem[] = [
    {
        id: "foi-sample-1",
        trackingNumber: "FOI-2026-84920",
        userId: null,
        requesterName: "Maria Clara S. Santos",
        requesterEmail: "mc.santos@research-institute.edu.ph",
        requesterContact: "0917-555-0192",
        requesterType: "RESEARCHER",
        organization: "State University Institute of Public Governance",
        validIdType: "University Faculty ID / National ID",
        documentTitle: "FY 2025-2026 Breakdown of 20% Local Development Fund Utilization by Barangay",
        category: "Budget & Financial Records",
        purpose: "Academic research study on local infrastructure prioritization and rural road network impacts.",
        coveragePeriod: "FY 2025 - Q3 2026",
        preferredFormat: "PDF_DIGITAL",
        status: "APPROVED_RELEASED",
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        dueDate: addWorkingDays(new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), 15).toISOString(),
        resolvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        assignedOffice: "Municipal Budget Office / MPDC",
        adminRemarks: "Verified and approved under EO No. 2 (s. 2016) Freedom of Information. Certified digital copy of the 20% DF Utilization Report has been attached for download.",
        releasedFileUrl: "/charters/municipal-treasury-office.pdf",
        releasedFileName: "FY2025-2026_20Percent_Development_Fund_Utilization.pdf",
        exemptionReason: null
    },
    {
        id: "foi-sample-2",
        trackingNumber: "FOI-2026-73104",
        userId: null,
        requesterName: "Engr. Paolo R. Dela Vega",
        requesterEmail: "p.delavega@civicwatch.org",
        requesterContact: "0918-442-8810",
        requesterType: "NGO_BUSINESS",
        organization: "Citizens Infrastructure Transparency Watch",
        validIdType: "PRC License ID",
        documentTitle: "Program of Works (POW) & Bid Evaluation Summary for Solar Streetlighting Phase I",
        category: "Procurement, Bids & Contracts (BAC)",
        purpose: "Civil society monitoring and third-party public infrastructure audit.",
        coveragePeriod: "FY 2025",
        preferredFormat: "PDF_DIGITAL",
        status: "PROCESSING",
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        dueDate: addWorkingDays(new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), 15).toISOString(),
        resolvedAt: null,
        assignedOffice: "Bids and Awards Committee (BAC) / Engineering",
        adminRemarks: "Request endorsed to the Municipal Engineering Office and BAC Secretariat for compilation of redacted contract attachments.",
        releasedFileUrl: null,
        releasedFileName: null,
        exemptionReason: null
    },
    {
        id: "foi-sample-3",
        trackingNumber: "FOI-2026-61982",
        userId: null,
        requesterName: "Joshua M. Bautista",
        requesterEmail: "jbautista.student@college.edu.ph",
        requesterContact: "0995-310-4491",
        requesterType: "STUDENT",
        organization: "BS Environmental Science Thesis Group",
        validIdType: "Student ID",
        documentTitle: "Individual Medical Records & Patient Names of Dengue Cases per Household",
        category: "Health & Demographics (RHU)",
        purpose: "Undergraduate thesis mapping of vector-borne diseases.",
        coveragePeriod: "January - October 2026",
        preferredFormat: "CSV_EXCEL",
        status: "EXEMPTED_DENIED",
        createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
        dueDate: addWorkingDays(new Date(Date.now() - 12 * 24 * 60 * 60 * 1000), 15).toISOString(),
        resolvedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        assignedOffice: "Rural Health Unit (RHU) / Data Privacy Officer",
        adminRemarks: "While anonymized aggregate barangay case counts can be requested, individual patient names and household medical records are strictly protected personal sensitive information.",
        releasedFileUrl: null,
        releasedFileName: null,
        exemptionReason: "Data Privacy Act of 2012 (RA 10173) — Confidential Personal & Sensitive Medical Information"
    }
];

async function readFoiRegistry(): Promise<FoiRequestItem[]> {
    try {
        const setting = await prisma.systemSetting.findUnique({
            where: { key: FOI_STORAGE_KEY }
        });
        if (!setting || !setting.value) {
            return DEFAULT_FOI_REQUESTS;
        }
        const parsed = JSON.parse(setting.value);
        if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
        }
        return DEFAULT_FOI_REQUESTS;
    } catch {
        return DEFAULT_FOI_REQUESTS;
    }
}

async function writeFoiRegistry(items: FoiRequestItem[]): Promise<void> {
    const payload = JSON.stringify(items);
    await prisma.systemSetting.upsert({
        where: { key: FOI_STORAGE_KEY },
        update: {
            value: payload,
            description: "FOI Request Form & 15-Working-Day Tracking Registry"
        },
        create: {
            key: FOI_STORAGE_KEY,
            value: payload,
            description: "FOI Request Form & 15-Working-Day Tracking Registry"
        }
    });
}

export async function getPublicFoiRequests() {
    return { success: true, requests: DEFAULT_FOI_REQUESTS };
}

async function hasFoiAdminAccess() {
    const session = await getServerSession(authOptions);
    const user = session?.user as {
        role?: string;
        department?: string;
        accessiblePages?: string[];
    } | undefined;

    return (
        (user?.role === "ADMIN" && (!user.department || user.department.toUpperCase() === "LGU")) ||
        (user?.role === "CONTENT_ADMIN" && user.accessiblePages?.includes("/admin/foi") === true)
    );
}

export async function getAdminFoiRequests() {
    if (!(await hasFoiAdminAccess())) {
        return { success: false, requests: [] as FoiRequestItem[], error: "Forbidden" };
    }

    return { success: true, requests: await readFoiRegistry() };
}

export async function submitFoiRequest(input: {
    requesterName: string;
    requesterEmail: string;
    requesterContact: string;
    requesterType: FoiRequestItem["requesterType"];
    organization?: string;
    validIdType: string;
    documentTitle: string;
    category: string;
    purpose: string;
    coveragePeriod: string;
    preferredFormat: FoiRequestItem["preferredFormat"];
}) {
    try {
        const session = await getServerSession(authOptions);
        const userId = (session?.user as any)?.id || null;

        const now = new Date();
        const dueDate = addWorkingDays(now, 15);
        const randomDigits = Math.floor(10000 + Math.random() * 90000);
        const trackingNumber = `FOI-${now.getFullYear()}-${randomDigits}`;

        const officeMap: Record<string, string> = {
            "Budget & Financial Records": "Municipal Budget & Accounting Office",
            "Procurement, Bids & Contracts (BAC)": "Bids and Awards Committee (BAC) Secretariat",
            "Ordinances, Resolutions & Executive Orders": "Office of the Sangguniang Bayan Secretary",
            "Infrastructure & Engineering Plans": "Office of the Municipal Engineer / MPDC",
            "Land Use, Zoning & Environmental Data": "MPDC / MENRO Office",
            "Health & Demographics (Aggregate Data)": "Rural Health Unit (RHU) / Civil Registry"
        };

        const newItem: FoiRequestItem = {
            id: `foi-${Date.now()}`,
            trackingNumber,
            userId,
            requesterName: input.requesterName.trim(),
            requesterEmail: input.requesterEmail.trim(),
            requesterContact: input.requesterContact.trim(),
            requesterType: input.requesterType,
            organization: input.organization?.trim() || "Individual Citizen",
            validIdType: input.validIdType,
            documentTitle: input.documentTitle.trim(),
            category: input.category,
            purpose: input.purpose.trim(),
            coveragePeriod: input.coveragePeriod.trim() || "Current Fiscal Year",
            preferredFormat: input.preferredFormat,
            status: "PENDING",
            createdAt: now.toISOString(),
            dueDate: dueDate.toISOString(),
            resolvedAt: null,
            assignedOffice: officeMap[input.category] || "Municipal Information & Records Office",
            adminRemarks: "Your eFOI request has been logged into the Municipal Records Queue. The 15-working-day statutory processing timer has started.",
            releasedFileUrl: null,
            releasedFileName: null,
            exemptionReason: null
        };

        const current = await readFoiRegistry();
        const updated = [newItem, ...current];
        await writeFoiRegistry(updated);

        revalidatePath("/user/foi");
        revalidatePath("/admin/foi");

        return { success: true, request: newItem };
    } catch (error: any) {
        console.error("submitFoiRequest error:", error);
        return { success: false, error: error.message || "Failed to submit FOI request" };
    }
}

export async function updateFoiRequestAdmin(input: {
    id: string;
    status: FoiRequestItem["status"];
    assignedOffice: string;
    adminRemarks: string;
    releasedFileUrl?: string | null;
    releasedFileName?: string | null;
    exemptionReason?: string | null;
}) {
    try {
        if (!(await hasFoiAdminAccess())) {
            return { success: false, error: "Forbidden" };
        }

        const current = await readFoiRegistry();
        const idx = current.findIndex((r) => r.id === input.id);
        if (idx === -1) {
            return { success: false, error: "FOI Request not found" };
        }

        const isResolved = input.status === "APPROVED_RELEASED" || input.status === "EXEMPTED_DENIED";

        current[idx] = {
            ...current[idx],
            status: input.status,
            assignedOffice: input.assignedOffice.trim() || current[idx].assignedOffice,
            adminRemarks: input.adminRemarks.trim(),
            releasedFileUrl: input.status === "APPROVED_RELEASED" ? (input.releasedFileUrl || null) : null,
            releasedFileName: input.status === "APPROVED_RELEASED" ? (input.releasedFileName || "Requested_Public_Record.pdf") : null,
            exemptionReason: input.status === "EXEMPTED_DENIED" ? (input.exemptionReason || "Executive Order No. 2 Statutory Exemption") : null,
            resolvedAt: isResolved ? new Date().toISOString() : null
        };

        await writeFoiRegistry(current);

        revalidatePath("/user/foi");
        revalidatePath("/admin/foi");

        return { success: true, request: current[idx] };
    } catch (error: any) {
        console.error("updateFoiRequestAdmin error:", error);
        return { success: false, error: error.message || "Failed to update FOI request" };
    }
}

