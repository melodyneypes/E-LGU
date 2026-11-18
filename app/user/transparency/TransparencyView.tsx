"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
    Home,
    ShieldCheck,
    Landmark,
    TrendingUp,
    PieChart,
    FileText,
    Search,
    Building2,
    CheckCircle2,
    ArrowUpRight,
    Filter,
    Eye,
    Award,
    Scale,
    HeartPulse,
    Sprout,
    MapPin
} from "lucide-react";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import lguConfig from "@/config/lgu.config.json";

interface ProjectItem {
    id: string;
    title: string;
    description: string;
    category: string;
    status: string;
    location: string;
    budget?: string | null;
    contractor?: string | null;
    startDate?: string | Date | null;
    endDate?: string | Date | null;
    progress: number;
    barangay?: string | null;
}

interface FiscalYearData {
    year: string;
    totalBudget: string;
    totalBudgetNum: number;
    totalAllocated: string;
    totalObligated: string;
    utilizationRate: number;
    revenueTarget: string;
    revenueCollected: string;
    collectionEfficiency: number;
    coaAuditRating: string;
    sectors: {
        name: string;
        code: string;
        amount: string;
        share: number;
        utilized: number;
        color: string;
        bgLight: string;
        icon: any;
        description: string;
        programs: string[];
    }[];
    revenueSources: {
        source: string;
        amount: string;
        percentage: number;
        trend: string;
    }[];
    quarterlyUtilization: {
        quarter: string;
        allocated: string;
        disbursed: string;
        rate: number;
    }[];
}

const FISCAL_DATA: Record<string, FiscalYearData> = {
    "2026": {
        year: "FY 2026",
        totalBudget: "₱248,500,000.00",
        totalBudgetNum: 248500000,
        totalAllocated: "₱248,500,000.00",
        totalObligated: "₱194,824,000.00",
        utilizationRate: 78.4,
        revenueTarget: "₱255,000,000.00",
        revenueCollected: "₱218,450,000.00",
        collectionEfficiency: 85.7,
        coaAuditRating: "Unqualified / Unmodified Opinion (Highest Rating)",
        sectors: [
            {
                name: "General Public Services",
                code: "GPS-1000",
                amount: "₱84,490,000.00",
                share: 34,
                utilized: 82,
                color: "bg-blue-600",
                bgLight: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                icon: Landmark,
                description: "Executive governance, legislative operations, treasury, civil registry, peace & order (PNP/POSO), and digital E-LGU administration.",
                programs: ["Smart Municipality E-Governance", "Peace & Order & Public Safety", "Frontline Citizen Services"]
            },
            {
                name: "Social Services & Health",
                code: "SSH-3000",
                amount: "₱72,065,000.00",
                share: 29,
                utilized: 79,
                color: "bg-emerald-500",
                bgLight: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                icon: HeartPulse,
                description: "Rural Health Unit (RHU) operations, free medicines, mobile clinic caravans, senior citizen & PWD welfare, and educational scholarships.",
                programs: ["RHU Medical & Birthing Supply", "MSWDO Social Pension & AICS", "Municipal Youth Scholarship"]
            },
            {
                name: "Economic & Infrastructure (20% DF)",
                code: "EID-8000",
                amount: "₱64,610,000.00",
                share: 26,
                utilized: 74,
                color: "bg-amber-500",
                bgLight: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                icon: Building2,
                description: "20% Local Development Fund, road concreting, solar street lighting, public market modernization, and agricultural support.",
                programs: ["Farm-to-Market Road Concreting", "Solar Streetlight Network", "Irrigation & High-Value Crop Aid"]
            },
            {
                name: "DRRM & Environmental Management",
                code: "DRR-9000",
                amount: "₱27,335,000.00",
                share: 11,
                utilized: 76,
                color: "bg-purple-500",
                bgLight: "text-purple-600 bg-purple-500/10 border-purple-500/20",
                icon: Sprout,
                description: "5% Calamity / MDRRM Fund, emergency rescue fleet readiness, flood mitigation, and solid waste management (MRF).",
                programs: ["Quick Response Fund (30% QRF)", "Disaster Mitigation & Evacuation", "Ecological Solid Waste Management"]
            }
        ],
        revenueSources: [
            { source: "National Tax Allotment (NTA / IRA)", amount: "₱186,375,000.00", percentage: 75, trend: "+6.4% vs FY 2025" },
            { source: "Business Taxes, Permits & Licenses (BPLO)", amount: "₱29,820,000.00", percentage: 12, trend: "+14.2% via Online Portal" },
            { source: "Real Property Tax (RPT / Amilyar)", amount: "₱17,395,000.00", percentage: 7, trend: "+8.1% Collection Growth" },
            { source: "Public Market, Slaughterhouse & User Fees", amount: "₱14,910,000.00", percentage: 6, trend: "+9.5% Digital Ticketing" }
        ],
        quarterlyUtilization: [
            { quarter: "Q1 (Jan - Mar)", allocated: "₱62,125,000.00", disbursed: "₱58,400,000.00", rate: 94.0 },
            { quarter: "Q2 (Apr - Jun)", allocated: "₱62,125,000.00", disbursed: "₱59,850,000.00", rate: 96.3 },
            { quarter: "Q3 (Jul - Sep)", allocated: "₱62,125,000.00", disbursed: "₱54,120,000.00", rate: 87.1 },
            { quarter: "Q4 (Oct - Dec)", allocated: "₱62,125,000.00", disbursed: "₱22,454,000.00", rate: 36.1 }
        ]
    },
    "2025": {
        year: "FY 2025",
        totalBudget: "₱232,000,000.00",
        totalBudgetNum: 232000000,
        totalAllocated: "₱232,000,000.00",
        totalObligated: "₱221,328,000.00",
        utilizationRate: 95.4,
        revenueTarget: "₱230,000,000.00",
        revenueCollected: "₱236,800,000.00",
        collectionEfficiency: 102.9,
        coaAuditRating: "Unqualified / Unmodified Opinion (Highest Rating)",
        sectors: [
            {
                name: "General Public Services",
                code: "GPS-1000",
                amount: "₱81,200,000.00",
                share: 35,
                utilized: 97,
                color: "bg-blue-600",
                bgLight: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                icon: Landmark,
                description: "Executive & legislative services, municipal administrative operations, and automated treasury setup.",
                programs: ["BOSS Automation Rollout", "Barangay Tanod Support", "Civil Registry Digitization"]
            },
            {
                name: "Social Services & Health",
                code: "SSH-3000",
                amount: "₱64,960,000.00",
                share: 28,
                utilized: 96,
                color: "bg-emerald-500",
                bgLight: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                icon: HeartPulse,
                description: "Primary health care, maternal and child nutrition, and social welfare assistance.",
                programs: ["Barangay Health Station Rehab", "Senior Citizen Social Pension", "Supplemental Feeding Program"]
            },
            {
                name: "Economic & Infrastructure (20% DF)",
                code: "EID-8000",
                amount: "₱60,320,000.00",
                share: 26,
                utilized: 94,
                color: "bg-amber-500",
                bgLight: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                icon: Building2,
                description: "Municipal road rehabilitation, drainage canal upgrades, and farmer fertilizer/seedling subsidies.",
                programs: ["Solar Street Lighting Phase 1", "Public Market Drainage System", "Rice & Corn Seed Subsidy"]
            },
            {
                name: "DRRM & Environmental Management",
                code: "DRR-9000",
                amount: "₱25,520,000.00",
                share: 11,
                utilized: 92,
                color: "bg-purple-500",
                bgLight: "text-purple-600 bg-purple-500/10 border-purple-500/20",
                icon: Sprout,
                description: "Disaster response equipment procurement, rescue vehicle maintenance, and clean-up drives.",
                programs: ["MDRRMO Rescue Equipment", "Early Warning Siren Network", "Municipal Nursery & Tree Planting"]
            }
        ],
        revenueSources: [
            { source: "National Tax Allotment (NTA / IRA)", amount: "₱176,320,000.00", percentage: 76, trend: "+5.1% vs FY 2024" },
            { source: "Business Taxes, Permits & Licenses (BPLO)", amount: "₱25,520,000.00", percentage: 11, trend: "+10.8% Annual Growth" },
            { source: "Real Property Tax (RPT / Amilyar)", amount: "₱16,240,000.00", percentage: 7, trend: "+6.2% Collection Growth" },
            { source: "Public Market, Slaughterhouse & User Fees", amount: "₱13,920,000.00", percentage: 6, trend: "+7.4% Market Operations" }
        ],
        quarterlyUtilization: [
            { quarter: "Q1 (Jan - Mar)", allocated: "₱58,000,000.00", disbursed: "₱55,100,000.00", rate: 95.0 },
            { quarter: "Q2 (Apr - Jun)", allocated: "₱58,000,000.00", disbursed: "₱56,260,000.00", rate: 97.0 },
            { quarter: "Q3 (Jul - Sep)", allocated: "₱58,000,000.00", disbursed: "₱54,520,000.00", rate: 94.0 },
            { quarter: "Q4 (Oct - Dec)", allocated: "₱58,000,000.00", disbursed: "₱55,448,000.00", rate: 95.6 }
        ]
    }
};

const FDP_DOCUMENTS = [
    {
        id: "fdp-1",
        code: "FDP-FORM-2A",
        title: "Annual Budget Report (General Appropriation Ordinance)",
        category: "Annual Budget",
        period: "FY 2026",
        datePosted: "January 15, 2026",
        status: "Published & Compliant",
        office: "Municipal Budget Office",
        summary: "Comprehensive breakdown of the approved ₱248.5M General Fund and Special Education Fund (SEF) appropriations by office, object of expenditure, and sector."
    },
    {
        id: "fdp-2",
        code: "FDP-FORM-2B",
        title: "Statement of Receipts and Expenditures (SRE)",
        category: "Financial Statement",
        period: "Q3 2026",
        datePosted: "October 10, 2026",
        status: "Published & Compliant",
        office: "Municipal Treasury Office",
        summary: "Detailed report of actual local tax collections, regulatory fees, economic enterprise receipts, National Tax Allotment (NTA), and operating expenditures."
    },
    {
        id: "fdp-3",
        code: "FDP-FORM-4",
        title: "20% Component of the NTA (Local Development Fund) Utilization",
        category: "Utilization Report",
        period: "Q3 2026",
        datePosted: "October 12, 2026",
        status: "Published & Compliant",
        office: "MPDC / Engineering Office",
        summary: "Project-by-project accounting of infrastructure, road concreting, solar street lighting, and socio-economic development capital outlays."
    },
    {
        id: "fdp-4",
        code: "FDP-FORM-5",
        title: "Local Disaster Risk Reduction & Management Fund (LDRRMF) Utilization",
        category: "DRRM Fund",
        period: "Q3 2026",
        datePosted: "October 08, 2026",
        status: "Published & Compliant",
        office: "MDRRMO / Accounting Office",
        summary: "Accounting of the 70% Mitigation & Preparedness Fund and 30% Quick Response Fund (QRF), including rescue equipment and relief stockpiling."
    },
    {
        id: "fdp-5",
        code: "FDP-BAC-01",
        title: "Quarterly Summary of Procurement & Bid Results (BAC Report)",
        category: "Procurement & Bids",
        period: "Q3 2026",
        datePosted: "October 14, 2026",
        status: "Published & Compliant",
        office: "Bids and Awards Committee (BAC)",
        summary: "Public registry of competitive biddings, Notice of Awards (NOA), Notice to Proceed (NTP), contract amounts, and winning contractors under RA 9184."
    },
    {
        id: "fdp-6",
        code: "FDP-SEF-01",
        title: "Special Education Fund (SEF) Income and Expenditure Report",
        category: "Education Fund",
        period: "Q3 2026",
        datePosted: "October 09, 2026",
        status: "Published & Compliant",
        office: "Local School Board / MTO",
        summary: "Allocation and disbursement of the 1% additional Real Property Tax levy dedicated to public school repair, sports development, and instructional materials."
    },
    {
        id: "fdp-7",
        code: "FDP-GAD-01",
        title: "Gender and Development (GAD) Plan & Accomplishment Report",
        category: "GAD Fund",
        period: "FY 2026",
        datePosted: "September 28, 2026",
        status: "Published & Compliant",
        office: "MSWDO / GAD Focal Point",
        summary: "5% mandatory budget allocation supporting maternal health, women's livelihood enterprises, solo parent assistance, and child protection programs."
    },
    {
        id: "fdp-8",
        code: "COA-AAR-25",
        title: "Commission on Audit (COA) Annual Audit Report & Financial Highlights",
        category: "Audit Report",
        period: "FY 2025",
        datePosted: "May 20, 2026",
        status: "Unqualified Opinion",
        office: "Office of the Municipal Accountant",
        summary: "Independent audit findings, balance sheet, cash flows, and compliance verification issued by the Commission on Audit."
    }
];

function parseBudgetToNumber(budgetStr?: string | null): number {
    if (!budgetStr) return 0;
    const cleaned = budgetStr.replace(/[^0-9.]/g, "");
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
}

export function TransparencyView({ initialProjects = [] }: { initialProjects: ProjectItem[] }) {
    const [selectedYear, setSelectedYear] = useState<"2026" | "2025">("2026");
    const [activeTab, setActiveTab] = useState<"OVERVIEW" | "PROJECTS" | "DISCLOSURE">("OVERVIEW");
    const [projectSearch, setProjectSearch] = useState("");
    const [projectStatus, setProjectStatus] = useState("All");
    const [docSearch, setDocSearch] = useState("");
    const [docCategory, setDocCategory] = useState("All");
    const [selectedDoc, setSelectedDoc] = useState<(typeof FDP_DOCUMENTS)[0] | null>(null);

    const themeColor = lguConfig.theme.primary || "#0038a8";
    const fiscal = FISCAL_DATA[selectedYear];

    const filteredProjects = useMemo(() => {
        return initialProjects.filter((proj) => {
            const matchesSearch =
                proj.title?.toLowerCase().includes(projectSearch.toLowerCase()) ||
                proj.location?.toLowerCase().includes(projectSearch.toLowerCase()) ||
                proj.contractor?.toLowerCase().includes(projectSearch.toLowerCase()) ||
                proj.category?.toLowerCase().includes(projectSearch.toLowerCase());
            const matchesStatus =
                projectStatus === "All" ||
                proj.status?.toUpperCase() === projectStatus.toUpperCase();
            return matchesSearch && matchesStatus;
        });
    }, [initialProjects, projectSearch, projectStatus]);

    const totalProjectBudget = useMemo(() => {
        return filteredProjects.reduce((sum, p) => sum + parseBudgetToNumber(p.budget), 0);
    }, [filteredProjects]);

    const filteredDocs = useMemo(() => {
        return FDP_DOCUMENTS.filter((doc) => {
            const matchesSearch =
                doc.title.toLowerCase().includes(docSearch.toLowerCase()) ||
                doc.code.toLowerCase().includes(docSearch.toLowerCase()) ||
                doc.office.toLowerCase().includes(docSearch.toLowerCase()) ||
                doc.summary.toLowerCase().includes(docSearch.toLowerCase());
            const matchesCat = docCategory === "All" || doc.category === docCategory;
            return matchesSearch && matchesCat;
        });
    }, [docSearch, docCategory]);

    const docCategories = useMemo(() => {
        const cats = Array.from(new Set(FDP_DOCUMENTS.map((d) => d.category)));
        return ["All", ...cats];
    }, []);

    return (
        <div className="space-y-8 md:space-y-12 pb-20">
            {/* Breadcrumb */}
            <div className="pt-2 md:pt-0">
                <Breadcrumb>
                    <BreadcrumbList className="bg-white/80 dark:bg-white/5 backdrop-blur-md px-4 md:px-6 py-2 md:py-2.5 rounded-xl md:rounded-2xl border border-slate-200 dark:border-white/10 w-fit shadow-sm">
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link
                                    href="/"
                                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors"
                                >
                                    <Home className="w-3.5 h-3.5 mb-0.5" />
                                    Home
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage
                                className="text-[10px] font-black uppercase tracking-widest italic"
                                style={{ color: themeColor }}
                            >
                                Transparency & Municipal Budget
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            {/* Hero Banner */}
            <div className="relative rounded-3xl md:rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 text-white p-6 sm:p-10 md:p-12 overflow-hidden border border-white/10 shadow-2xl">
                <div
                    className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none"
                    style={{ backgroundColor: themeColor }}
                />
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="space-y-4 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-black uppercase tracking-[0.2em]">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            DILG Full Disclosure Policy Compliant
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter leading-none">
                            Transparency Seal &{" "}
                            <span className="text-blue-400">Public Budget Portal</span>
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base text-slate-300 font-medium leading-relaxed">
                            Open-governance dashboard tracking municipal appropriations, sector allocations, local revenue collections, infrastructure contract budgets, and official COA & DILG financial disclosures.
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link
                                href="/user/foi"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black uppercase tracking-wider shadow-lg transition-all"
                            >
                                <FileText className="w-4 h-4" />
                                File eFOI Request & 15-Day Tracker
                            </Link>
                            <Link
                                href="/user/bids-and-awards"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-black uppercase tracking-wider transition-all"
                            >
                                <Scale className="w-4 h-4 text-amber-400" />
                                Bids & Awards (BAC)
                            </Link>
                        </div>
                    </div>

                    {/* Fiscal Year Switcher & Seal Badge */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4 shrink-0">
                        <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-2 flex items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 pl-2">
                                Fiscal Year:
                            </span>
                            {(["2026", "2025"] as const).map((yr) => (
                                <button
                                    key={yr}
                                    onClick={() => setSelectedYear(yr)}
                                    className={cn(
                                        "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all",
                                        selectedYear === yr
                                            ? "bg-white text-slate-900 shadow-md"
                                            : "text-slate-300 hover:text-white hover:bg-white/5"
                                    )}
                                >
                                    FY {yr}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-3 bg-emerald-950/60 border border-emerald-500/30 px-4 py-3 rounded-2xl">
                            <Award className="w-6 h-6 text-emerald-400 shrink-0" />
                            <div className="text-left">
                                <p className="text-[9px] font-black uppercase tracking-widest text-emerald-300">
                                    COA Audit Opinion
                                </p>
                                <p className="text-xs font-extrabold text-white">
                                    {fiscal.coaAuditRating}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Top Executive Financial Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Approved Annual Budget
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                <Landmark className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                            {fiscal.totalBudget}
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-white/5">
                            <span>General + SEF Fund</span>
                            <span className="text-emerald-600 dark:text-emerald-400 font-black">
                                {fiscal.year}
                            </span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Obligated & Disbursed
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <PieChart className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                            {fiscal.totalObligated}
                        </div>
                        <div className="space-y-1.5 pt-1">
                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider">
                                <span className="text-slate-400">Utilization Rate</span>
                                <span className="text-emerald-600 dark:text-emerald-400">
                                    {fiscal.utilizationRate}%
                                </span>
                            </div>
                            <div className="w-full h-2 bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                                    style={{ width: `${Math.min(fiscal.utilizationRate, 100)}%` }}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Revenue Collected
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                                <TrendingUp className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                            {fiscal.revenueCollected}
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-white/5">
                            <span>Target: {fiscal.revenueTarget}</span>
                            <span className="text-amber-600 dark:text-amber-400 font-black">
                                {fiscal.collectionEfficiency}%
                            </span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Tracked Public Projects
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                                <Building2 className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                            {initialProjects.length} Initiatives
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-white/5">
                            <span>100% Publicly Audited</span>
                            <Link
                                href="/user/projects"
                                className="text-blue-600 dark:text-blue-400 font-black hover:underline flex items-center gap-0.5"
                            >
                                View All <ArrowUpRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Section Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-2xl w-fit shadow-sm">
                {[
                    { id: "OVERVIEW", label: "Budget Allocation & Revenue", icon: PieChart },
                    { id: "PROJECTS", label: "Infrastructure & Project Budgets", icon: Building2 },
                    { id: "DISCLOSURE", label: "Full Disclosure Documents (FDP)", icon: FileText },
                ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={cn(
                                "flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all",
                                isActive
                                    ? "text-white shadow-md"
                                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                            )}
                            style={isActive ? { backgroundColor: themeColor } : undefined}
                        >
                            <Icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* TAB 1: BUDGET ALLOCATION & REVENUE OVERVIEW */}
            {activeTab === "OVERVIEW" && (
                <div className="space-y-8">
                    {/* Visual Stacked Bar of Budget Distribution */}
                    <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg overflow-hidden">
                        <CardContent className="p-6 sm:p-8 space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Where Your Taxes Go • {fiscal.year}
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                        Sectoral Budget Allocation Breakdown
                                    </h2>
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 w-fit">
                                    Total: {fiscal.totalBudget}
                                </span>
                            </div>

                            {/* Stacked Progress Bar */}
                            <div className="space-y-3">
                                <div className="w-full h-5 rounded-2xl overflow-hidden flex gap-1 bg-slate-100 dark:bg-white/5 p-1">
                                    {fiscal.sectors.map((sec) => (
                                        <div
                                            key={sec.code}
                                            style={{ width: `${sec.share}%` }}
                                            className={cn("h-full first:rounded-l-xl last:rounded-r-xl transition-all duration-700", sec.color)}
                                            title={`${sec.name}: ${sec.share}% (${sec.amount})`}
                                        />
                                    ))}
                                </div>
                                <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
                                    {fiscal.sectors.map((sec) => (
                                        <div key={sec.code} className="flex items-center gap-2">
                                            <span className={cn("w-3 h-3 rounded-sm", sec.color)} />
                                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                                {sec.name} ({sec.share}%)
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Sector Cards Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                {fiscal.sectors.map((sec) => {
                                    const Icon = sec.icon;
                                    return (
                                        <div
                                            key={sec.code}
                                            className="p-6 rounded-2xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 flex flex-col justify-between space-y-5"
                                        >
                                            <div className="space-y-3">
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex items-center gap-3">
                                                        <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center border shrink-0", sec.bgLight)}>
                                                            <Icon className="w-5 h-5" />
                                                        </div>
                                                        <div>
                                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                                Code: {sec.code} • {sec.share}% Share
                                                            </span>
                                                            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                                                {sec.name}
                                                            </h3>
                                                        </div>
                                                    </div>
                                                    <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white shrink-0">
                                                        {sec.amount}
                                                    </span>
                                                </div>

                                                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                                    {sec.description}
                                                </p>

                                                <div className="flex flex-wrap gap-1.5 pt-1">
                                                    {sec.programs.map((prog) => (
                                                        <span
                                                            key={prog}
                                                            className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300"
                                                        >
                                                            {prog}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-1.5 pt-3 border-t border-slate-200/60 dark:border-white/5">
                                                <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider">
                                                    <span className="text-slate-400">Sector Fund Utilization</span>
                                                    <span className="text-slate-900 dark:text-white">{sec.utilized}% Utilized</span>
                                                </div>
                                                <div className="w-full h-2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className={cn("h-full rounded-full transition-all duration-700", sec.color)}
                                                        style={{ width: `${sec.utilized}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Revenue Sources & Quarterly Disbursement */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Revenue Sources */}
                        <Card className="lg:col-span-7 bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                            <CardContent className="p-6 sm:p-8 space-y-6">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Municipal Treasury Inflows • {fiscal.year}
                                    </span>
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                        Sources of Municipal Income & Revenue
                                    </h3>
                                </div>

                                <div className="space-y-4">
                                    {fiscal.revenueSources.map((rev) => (
                                        <div
                                            key={rev.source}
                                            className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/10 space-y-2.5"
                                        >
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                                <div>
                                                    <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                                        {rev.source}
                                                    </h4>
                                                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                                        {rev.trend}
                                                    </span>
                                                </div>
                                                <div className="sm:text-right">
                                                    <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                                                        {rev.amount}
                                                    </span>
                                                    <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                        {rev.percentage}% of Total Income
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="w-full h-2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full rounded-full transition-all duration-700"
                                                    style={{ width: `${rev.percentage}%`, backgroundColor: themeColor }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quarterly Utilization Table */}
                        <Card className="lg:col-span-5 bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                            <CardContent className="p-6 sm:p-8 space-y-6">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Allotment Release & Cash Flow
                                    </span>
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                        Quarterly Disbursement Schedule
                                    </h3>
                                </div>

                                <div className="space-y-3">
                                    {fiscal.quarterlyUtilization.map((q) => (
                                        <div
                                            key={q.quarter}
                                            className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/10 flex items-center justify-between gap-4"
                                        >
                                            <div className="space-y-1">
                                                <span className="text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white block">
                                                    {q.quarter}
                                                </span>
                                                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                                                    Allotted: {q.allocated}
                                                </span>
                                                <span className="text-[11px] font-extrabold text-emerald-600 dark:text-emerald-400 block">
                                                    Disbursed: {q.disbursed}
                                                </span>
                                            </div>
                                            <div className="text-right shrink-0">
                                                <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                                    {q.rate}%
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}

            {/* TAB 2: INFRASTRUCTURE & PROJECT BUDGETS */}
            {activeTab === "PROJECTS" && (
                <div className="space-y-6">
                    <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                        <CardContent className="p-6 sm:p-8 space-y-6">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Capital Outlay & Contract Registry
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                        Municipal Project Budgets & Contractors
                                    </h2>
                                    {totalProjectBudget > 0 && (
                                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">
                                            Combined Contract Budget of Displayed Projects:{" "}
                                            <span className="text-emerald-600 dark:text-emerald-400 font-black">
                                                ₱{totalProjectBudget.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                                            </span>
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                                    <div className="relative w-full sm:w-[260px]">
                                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <Input
                                            value={projectSearch}
                                            onChange={(e) => setProjectSearch(e.target.value)}
                                            placeholder="Search project, contractor..."
                                            className="pl-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-xs font-bold"
                                        />
                                    </div>
                                    <Select value={projectStatus} onValueChange={setProjectStatus}>
                                        <SelectTrigger className="w-full sm:w-[160px] h-10 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-xs font-bold">
                                            <Filter className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                            <SelectValue placeholder="Status" />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="All">All Status</SelectItem>
                                            <SelectItem value="PLANNED">Planned</SelectItem>
                                            <SelectItem value="ONGOING">Ongoing</SelectItem>
                                            <SelectItem value="COMPLETED">Completed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {filteredProjects.map((proj) => (
                                    <div
                                        key={proj.id}
                                        className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 hover:border-blue-500/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                                    >
                                        <div className="space-y-2 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span
                                                    className={cn(
                                                        "px-2.5 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest border",
                                                        proj.status?.toUpperCase() === "COMPLETED"
                                                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                                                            : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                                                    )}
                                                >
                                                    {proj.status || "ONGOING"}
                                                </span>
                                                <span className="px-2.5 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                                                    {proj.category || "INFRASTRUCTURE"}
                                                </span>
                                                <span className="flex items-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                                                    <MapPin className="w-3 h-3" /> {proj.location}
                                                </span>
                                            </div>

                                            <Link
                                                href={`/user/projects/${proj.id}`}
                                                className="text-base sm:text-lg font-black text-slate-900 dark:text-white uppercase italic tracking-tight hover:text-blue-600 dark:hover:text-blue-400 transition-colors block"
                                            >
                                                {proj.title}
                                            </Link>

                                            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium line-clamp-2">
                                                {proj.description}
                                            </p>

                                            <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                                <span>
                                                    Contractor:{" "}
                                                    <strong className="text-slate-800 dark:text-slate-200">
                                                        {proj.contractor || "Municipal Engineering Office (By Administration)"}
                                                    </strong>
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-200/60 dark:border-white/10 shrink-0 min-w-[200px]">
                                            <div className="lg:text-right">
                                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                                    Approved Contract Budget
                                                </span>
                                                <span className="text-lg sm:text-xl font-black text-emerald-600 dark:text-emerald-400">
                                                    {proj.budget || "₱5,000,000.00"}
                                                </span>
                                            </div>

                                            <div className="w-32 lg:w-full space-y-1">
                                                <div className="flex items-center justify-between text-[10px] font-black uppercase">
                                                    <span className="text-slate-400">Completion</span>
                                                    <span className="text-slate-900 dark:text-white">{proj.progress}%</span>
                                                </div>
                                                <div className="w-full h-2 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-emerald-500 rounded-full"
                                                        style={{ width: `${proj.progress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {filteredProjects.length === 0 && (
                                    <div className="py-16 text-center text-slate-400 font-bold text-sm">
                                        No projects matched your search filter.
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* TAB 3: FULL DISCLOSURE POLICY (FDP) DOCUMENTS */}
            {activeTab === "DISCLOSURE" && (
                <div className="space-y-6">
                    <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                        <CardContent className="p-6 sm:p-8 space-y-6">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        DILG Memorandum Circular No. 2019-149
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                        Full Disclosure Policy (FDP) Public Registry
                                    </h2>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                                    <div className="relative w-full sm:w-[260px]">
                                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <Input
                                            value={docSearch}
                                            onChange={(e) => setDocSearch(e.target.value)}
                                            placeholder="Search FDP reports..."
                                            className="pl-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-xs font-bold"
                                        />
                                    </div>
                                    <Select value={docCategory} onValueChange={setDocCategory}>
                                        <SelectTrigger className="w-full sm:w-[190px] h-10 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-xs font-bold">
                                            <Filter className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                            <SelectValue placeholder="Category" />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            {docCategories.map((cat) => (
                                                <SelectItem key={cat} value={cat}>
                                                    {cat}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredDocs.map((doc) => (
                                    <div
                                        key={doc.id}
                                        className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 flex flex-col justify-between space-y-4 hover:border-blue-500/40 transition-all"
                                    >
                                        <div className="space-y-2.5">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                                                    {doc.code} • {doc.period}
                                                </span>
                                                <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                    {doc.status}
                                                </span>
                                            </div>

                                            <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white uppercase tracking-tight leading-snug">
                                                {doc.title}
                                            </h3>

                                            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                                {doc.summary}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between pt-3 border-t border-slate-200/60 dark:border-white/10">
                                            <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                                                <span className="block text-slate-800 dark:text-slate-200 font-extrabold">
                                                    {doc.office}
                                                </span>
                                                <span>Posted: {doc.datePosted}</span>
                                            </div>

                                            <button
                                                onClick={() => setSelectedDoc(doc)}
                                                className="px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider text-white flex items-center gap-1.5 shadow-sm hover:opacity-90 transition-opacity"
                                                style={{ backgroundColor: themeColor }}
                                            >
                                                <Eye className="w-3.5 h-3.5" />
                                                Inspect Summary
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Quick Links to Related Governance Portals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link
                    href="/user/bids-and-awards"
                    className="p-6 rounded-3xl bg-white dark:bg-[#0d1117] border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 transition-all flex items-center justify-between group shadow-sm"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                            <Award className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                Bids & Awards (BAC)
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                Public procurement, ITBs & NOAs
                            </p>
                        </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>

                <Link
                    href="/user/ordinances"
                    className="p-6 rounded-3xl bg-white dark:bg-[#0d1117] border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 transition-all flex items-center justify-between group shadow-sm"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                            <Scale className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                Appropriation Ordinances
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                Sangguniang Bayan legislative records
                            </p>
                        </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>

                <Link
                    href="/user/projects"
                    className="p-6 rounded-3xl bg-white dark:bg-[#0d1117] border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 transition-all flex items-center justify-between group shadow-sm"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                LGU Infrastructure Tracker
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                Real-time progress of public works
                            </p>
                        </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>

                <Link
                    href="/user/citizens-charter"
                    className="p-6 rounded-3xl bg-white dark:bg-[#0d1117] border border-slate-200/80 dark:border-white/10 hover:border-blue-500/40 transition-all flex items-center justify-between group shadow-sm"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                            <FileText className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                Citizen&apos;s Charter (ARTA)
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                Official service fees & processing times
                            </p>
                        </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
            </div>

            {/* FDP Document Summary Modal */}
            <Dialog open={selectedDoc !== null} onOpenChange={(open) => !open && setSelectedDoc(null)}>
                <DialogContent className="max-w-xl bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-3xl p-6 text-slate-900 dark:text-white">
                    <DialogHeader className="space-y-2">
                        <DialogTitle className="text-lg font-black uppercase italic tracking-tight">
                            {selectedDoc?.title}
                        </DialogTitle>
                        <DialogDescription className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            {selectedDoc?.code} • {selectedDoc?.category} ({selectedDoc?.period})
                        </DialogDescription>
                    </DialogHeader>

                    {selectedDoc && (
                        <div className="space-y-4 pt-2">
                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 space-y-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
                                    Executive Disclosure Summary
                                </span>
                                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                                    {selectedDoc.summary}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 text-xs">
                                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        Issuing Office
                                    </span>
                                    <span className="font-extrabold text-slate-900 dark:text-white">
                                        {selectedDoc.office}
                                    </span>
                                </div>
                                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        Compliance Status
                                    </span>
                                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                                        {selectedDoc.status}
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-white/10">
                                <span className="text-[11px] font-bold text-slate-400">
                                    Date Published: {selectedDoc.datePosted}
                                </span>
                                <button
                                    onClick={() => setSelectedDoc(null)}
                                    className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
