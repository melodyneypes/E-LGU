"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
    Home,
    Gavel,
    FileText,
    Search,
    Filter,
    CheckCircle2,
    Clock,
    Building2,
    ShieldCheck,
    Eye,
    ArrowUpRight,
    Award,
    CalendarDays,
    Landmark,
    Scale,
    Users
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

interface ProcurementItem {
    id: string;
    referenceNo: string;
    philgepsNo: string;
    title: string;
    category: "INFRASTRUCTURE" | "GOODS & SUPPLIES" | "CONSULTING SERVICES";
    mode: "Competitive Bidding" | "Small Value Procurement" | "Shopping" | "Negotiated Procurement";
    abc: string;
    abcNum: number;
    contractAmount?: string;
    winningBidder?: string;
    fundingSource: string;
    status: "OPEN FOR BIDDING" | "UNDER EVALUATION" | "AWARDED" | "COMPLETED";
    publishDate: string;
    preBidDate: string;
    closingDate: string;
    noaDate?: string;
    ntpDate?: string;
    deliveryPeriod: string;
    endUserOffice: string;
    description: string;
    requirements: string[];
}

const BAC_PROCUREMENTS: ProcurementItem[] = [
    {
        id: "bac-2026-01",
        referenceNo: "ITB-2026-10-042",
        philgepsNo: "PHILGEPS-11294820",
        title: "Supply, Delivery, and Installation of Solar-Powered LED Streetlights (Phase II - Barangay Corridors)",
        category: "INFRASTRUCTURE",
        mode: "Competitive Bidding",
        abc: "₱14,500,000.00",
        abcNum: 14500000,
        fundingSource: "20% Local Development Fund (FY 2026)",
        status: "OPEN FOR BIDDING",
        publishDate: "October 25, 2026",
        preBidDate: "November 04, 2026 (10:00 AM at BAC Conference Room)",
        closingDate: "November 18, 2026 (09:30 AM)",
        deliveryPeriod: "120 Calendar Days",
        endUserOffice: "Office of the Municipal Engineer",
        description: "Procurement and installation of 180 units of integrated 150W all-in-one solar LED streetlights with galvanized steel poles and concrete pedestals across designated barangay road networks.",
        requirements: [
            "Valid PCAB License (Category C or D, Size Range Small B)",
            "PhilGEPS Platinum Registration Certificate (Updated)",
            "Statement of Single Largest Completed Contract (SLCC) >= 50% of ABC",
            "NFCC Computation at least equal to ABC",
            "Bid Security (Bid Securing Declaration or 2% Cash/Manager's Check)"
        ]
    },
    {
        id: "bac-2026-02",
        referenceNo: "ITB-2026-10-039",
        philgepsNo: "PHILGEPS-11283914",
        title: "Procurement of Essential Medicines, Medical Supplies & Laboratory Reagents for RHU & Barangay Health Stations",
        category: "GOODS & SUPPLIES",
        mode: "Competitive Bidding",
        abc: "₱4,850,000.00",
        abcNum: 4850000,
        fundingSource: "General Fund - Municipal Health Office (FY 2026)",
        status: "OPEN FOR BIDDING",
        publishDate: "October 22, 2026",
        preBidDate: "November 02, 2026 (02:00 PM at BAC Conference Room)",
        closingDate: "November 16, 2026 (10:00 AM)",
        deliveryPeriod: "30 Calendar Days upon receipt of NTP",
        endUserOffice: "Rural Health Unit (RHU)",
        description: "Supply and delivery of primary care antibiotics, antihypertensives, maintenance medications, maternal care kits, and automated hematology/clinical chemistry reagents with minimum 18-month shelf life.",
        requirements: [
            "Valid FDA License to Operate (LTO) as Drug Distributor/Wholesaler",
            "Certificate of Product Registration (CPR) for all offered pharmaceutical items",
            "PhilGEPS Platinum Registration Certificate",
            "Omnibus Sworn Statement (OSS)"
        ]
    },
    {
        id: "bac-2026-03",
        referenceNo: "ITB-2026-09-034",
        philgepsNo: "PHILGEPS-11190452",
        title: "Concreting of Farm-to-Market Road and Reinforced Concrete Box Culvert Drainage System",
        category: "INFRASTRUCTURE",
        mode: "Competitive Bidding",
        abc: "₱18,200,000.00",
        abcNum: 18200000,
        fundingSource: "20% Local Development Fund (FY 2026)",
        status: "UNDER EVALUATION",
        publishDate: "September 28, 2026",
        preBidDate: "October 07, 2026",
        closingDate: "October 21, 2026",
        deliveryPeriod: "150 Calendar Days",
        endUserOffice: "Office of the Municipal Engineer",
        description: "Portland Cement Concrete Pavement (PCCP) construction (1.45 linear km, 0.23m thick) with stone masonry slope protection and cross-drainage box culverts.",
        requirements: [
            "Valid PCAB License (Small B - Roads, Highways & Pavement)",
            "Organizational Chart & List of Key Technical Personnel (Project Engineer, Materials Engineer)",
            "List of Major Construction Equipment Owned/Leased"
        ]
    },
    {
        id: "bac-2026-04",
        referenceNo: "ITB-2026-08-028",
        philgepsNo: "PHILGEPS-11048219",
        title: "Modernized Multi-Purpose Evacuation & Civic Resilience Center (Phase II Structural & Solar Backup)",
        category: "INFRASTRUCTURE",
        mode: "Competitive Bidding",
        abc: "₱28,500,000.00",
        abcNum: 28500000,
        contractAmount: "₱28,145,800.00",
        winningBidder: "Civic Builders & Development Corp.",
        fundingSource: "General Fund Capital Outlay & LDRRMF",
        status: "AWARDED",
        publishDate: "August 05, 2026",
        preBidDate: "August 14, 2026",
        closingDate: "August 28, 2026",
        noaDate: "September 08, 2026",
        ntpDate: "September 15, 2026",
        deliveryPeriod: "240 Calendar Days",
        endUserOffice: "MDRRMO / Municipal Engineering Office",
        description: "Construction of typhoon-resilient community evacuation facility featuring modular family partitions, medical triage room, potable water storage, and hybrid 30kW solar power backup.",
        requirements: [
            "PCAB License Medium A (General Building)",
            "Performance Security (10% Bank Guarantee or 30% Surety Bond)",
            "Construction Safety and Health Program (CSHP) approved by DOLE"
        ]
    },
    {
        id: "bac-2026-05",
        referenceNo: "ITB-2026-07-021",
        philgepsNo: "PHILGEPS-10984310",
        title: "Municipal Digital Infrastructure, Fiber-Optic Backbone & Kiosk Terminal Deployment",
        category: "GOODS & SUPPLIES",
        mode: "Competitive Bidding",
        abc: "₱15,000,000.00",
        abcNum: 15000000,
        contractAmount: "₱14,780,000.00",
        winningBidder: "National Fiber & Smart LGU Solutions Inc.",
        fundingSource: "General Fund - ICT Modernization Appropriation",
        status: "AWARDED",
        publishDate: "July 10, 2026",
        preBidDate: "July 18, 2026",
        closingDate: "August 03, 2026",
        noaDate: "August 12, 2026",
        ntpDate: "August 19, 2026",
        deliveryPeriod: "90 Calendar Days",
        endUserOffice: "Management Information Systems Office (MISO)",
        description: "Deployment of outdoor fiber-optic network linking Municipal Hall, RHU, MDRRMO, Public Market, and self-service citizen kiosk terminals with 3-year warranty and technical support.",
        requirements: [
            "ISO 9001:2015 Certified ICT Systems Integrator",
            "Manufacturer's Authorization Certificate for Enterprise Network Switches & Servers",
            "PhilGEPS Platinum Registration"
        ]
    },
    {
        id: "bac-2026-06",
        referenceNo: "SVP-2026-06-015",
        philgepsNo: "PHILGEPS-10872104",
        title: "Procurement of Certified High-Yield Palay & Yellow Corn Seeds for Municipal Farmers Subsidy",
        category: "GOODS & SUPPLIES",
        mode: "Competitive Bidding",
        abc: "₱3,600,000.00",
        abcNum: 3600000,
        contractAmount: "₱3,542,000.00",
        winningBidder: "Northern Agro-Seed Producers Cooperative",
        fundingSource: "Economic Services - Municipal Agriculture Office",
        status: "COMPLETED",
        publishDate: "June 02, 2026",
        preBidDate: "June 10, 2026",
        closingDate: "June 24, 2026",
        noaDate: "July 01, 2026",
        ntpDate: "July 06, 2026",
        deliveryPeriod: "21 Calendar Days (100% Delivered & Inspected)",
        endUserOffice: "Municipal Agriculture Office (MAO)",
        description: "Supply and delivery of NSIC-registered certified inbred and hybrid rice seeds and yellow corn seeds distributed to registered RSBSA farmers.",
        requirements: [
            "BPI-NSQCS Seed Germination & Purity Test Certificates",
            "PhilGEPS Platinum Certificate",
            "Certificate of Acceptance & Inspection Report"
        ]
    },
    {
        id: "bac-2026-07",
        referenceNo: "RFP-2026-05-009",
        philgepsNo: "PHILGEPS-10751290",
        title: "Consultancy Services for Comprehensive Land Use Plan (CLUP) & GIS Hazard Mapping Updating",
        category: "CONSULTING SERVICES",
        mode: "Negotiated Procurement",
        abc: "₱2,200,000.00",
        abcNum: 2200000,
        contractAmount: "₱2,150,000.00",
        winningBidder: "GeoSpatial Urban Planners & Environmental Consultants",
        fundingSource: "General Fund - MPDC Appropriation",
        status: "COMPLETED",
        publishDate: "May 04, 2026",
        preBidDate: "May 12, 2026",
        closingDate: "May 26, 2026",
        noaDate: "June 03, 2026",
        ntpDate: "June 10, 2026",
        deliveryPeriod: "120 Calendar Days",
        endUserOffice: "Municipal Planning & Development Coordinator (MPDC)",
        description: "Technical consultancy for GIS spatial mapping, flood/liquefaction susceptibility updating, and 10-year Comprehensive Land Use Plan (CLUP) formulation.",
        requirements: [
            "Licensed Environmental Planner (EnP) Team Leader",
            "GIS & Remote Sensing Specialist Credentials",
            "DHSUD Accreditation Certificate"
        ]
    }
];

const BAC_COMMITTEE = [
    { name: "Engr. Mateo S. Villanueva", role: "BAC Chairperson", office: "Municipal Engineering Office" },
    { name: "Atty. Clara V. De Guzman", role: "BAC Vice-Chairperson", office: "Office of the Municipal Legal Officer" },
    { name: "Ms. Teresa L. Soriano, CPA", role: "Regular BAC Member", office: "Municipal Budget Office" },
    { name: "Mr. Roberto P. Aquino", role: "Regular BAC Member", office: "Municipal Planning & Dev't Office" },
    { name: "Dr. Elena M. Castro", role: "Provisional Member (End-User)", office: "Rural Health Unit" },
    { name: "Mr. Daniel R. Morales", role: "Head, BAC Secretariat", office: "General Services Office (GSO)" },
];

export function BidsAndAwardsView() {
    const [activeTab, setActiveTab] = useState<"ALL" | "OPEN FOR BIDDING" | "AWARDED" | "BAC_INFO">("ALL");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedBid, setSelectedBid] = useState<ProcurementItem | null>(null);

    const themeColor = lguConfig.theme.primary || "#0038a8";

    const filteredProcurements = useMemo(() => {
        return BAC_PROCUREMENTS.filter((item) => {
            if (activeTab === "OPEN FOR BIDDING" && item.status !== "OPEN FOR BIDDING" && item.status !== "UNDER EVALUATION") {
                return false;
            }
            if (activeTab === "AWARDED" && item.status !== "AWARDED" && item.status !== "COMPLETED") {
                return false;
            }
            if (selectedCategory !== "All" && item.category !== selectedCategory) {
                return false;
            }
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                return (
                    item.title.toLowerCase().includes(q) ||
                    item.referenceNo.toLowerCase().includes(q) ||
                    item.philgepsNo.toLowerCase().includes(q) ||
                    item.endUserOffice.toLowerCase().includes(q) ||
                    (item.winningBidder && item.winningBidder.toLowerCase().includes(q))
                );
            }
            return true;
        });
    }, [activeTab, searchQuery, selectedCategory]);

    const stats = useMemo(() => {
        const openCount = BAC_PROCUREMENTS.filter((i) => i.status === "OPEN FOR BIDDING").length;
        const awardedCount = BAC_PROCUREMENTS.filter((i) => i.status === "AWARDED" || i.status === "COMPLETED").length;
        const totalAbc = BAC_PROCUREMENTS.reduce((acc, i) => acc + i.abcNum, 0);
        return { openCount, awardedCount, totalAbc };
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
                            <BreadcrumbLink asChild>
                                <Link
                                    href="/user/transparency"
                                    className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors"
                                >
                                    Transparency
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage
                                className="text-[10px] font-black uppercase tracking-widest italic"
                                style={{ color: themeColor }}
                            >
                                Bids and Awards (BAC)
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            {/* Hero Banner */}
            <div className="relative rounded-3xl md:rounded-[2.5rem] bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white p-6 sm:p-10 md:p-12 overflow-hidden border border-white/10 shadow-2xl">
                <div
                    className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none"
                    style={{ backgroundColor: themeColor }}
                />
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="space-y-4 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[10px] font-black uppercase tracking-[0.2em]">
                            <Gavel className="w-4 h-4 text-amber-400" />
                            RA 9184 • Government Procurement Reform Act
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter leading-none">
                            Bids & Awards{" "}
                            <span className="text-blue-400">Committee (BAC) Portal</span>
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base text-slate-300 font-medium leading-relaxed">
                            Official public procurement registry featuring active Invitations to Bid (ITB), Requests for Quotation (RFQ), Notices of Award (NOA), Notices to Proceed (NTP), and PhilGEPS-posted contracts.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                        <Link
                            href="/user/transparency"
                            className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                        >
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            View Municipal Budget Portal
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <div className="px-4 py-2.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex items-center gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-200">
                                100% PhilGEPS Synchronized
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Key BAC Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Active Bid Opportunities
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                                <Gavel className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                            {stats.openCount} Active ITBs
                        </div>
                        <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                            Open for Competitive Bidding
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Awarded & Completed
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <Award className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                            {stats.awardedCount} Contracts
                        </div>
                        <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            With Issued NOA & NTP
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Total Posted ABC
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                <Landmark className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                            ₱{(stats.totalAbc / 1000000).toFixed(2)}M
                        </div>
                        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            Approved Budget for the Contract
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Procurement Standard
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                                <Scale className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
                            RA 9184
                        </div>
                        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            GPPB & COA Compliant
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Navigation Tabs & Filters */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-2xl w-fit shadow-sm">
                    {[
                        { id: "ALL", label: "All Procurements", icon: FileText },
                        { id: "OPEN FOR BIDDING", label: "Invitations to Bid (Open)", icon: Gavel },
                        { id: "AWARDED", label: "Notices of Award & NTP", icon: Award },
                        { id: "BAC_INFO", label: "BAC Directory & Guidelines", icon: Users },
                    ].map((t) => {
                        const Icon = t.icon;
                        const isActive = activeTab === t.id;
                        return (
                            <button
                                key={t.id}
                                onClick={() => setActiveTab(t.id as any)}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all",
                                    isActive
                                        ? "text-white shadow-md"
                                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5"
                                )}
                                style={isActive ? { backgroundColor: themeColor } : undefined}
                            >
                                <Icon className="w-4 h-4" />
                                {t.label}
                            </button>
                        );
                    })}
                </div>

                {activeTab !== "BAC_INFO" && (
                    <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                        <div className="relative w-full sm:w-[260px]">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search ITB, PhilGEPS, title..."
                                className="pl-10 h-10 rounded-xl bg-white dark:bg-[#0d1117] border-slate-200 dark:border-white/10 text-xs font-bold"
                            />
                        </div>
                        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                            <SelectTrigger className="w-full sm:w-[200px] h-10 rounded-xl bg-white dark:bg-[#0d1117] border-slate-200 dark:border-white/10 text-xs font-bold">
                                <Filter className="w-3.5 h-3.5 mr-2 text-slate-400" />
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl">
                                <SelectItem value="All">All Categories</SelectItem>
                                <SelectItem value="INFRASTRUCTURE">Infrastructure</SelectItem>
                                <SelectItem value="GOODS & SUPPLIES">Goods & Supplies</SelectItem>
                                <SelectItem value="CONSULTING SERVICES">Consulting Services</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                )}
            </div>

            {/* PROCUREMENT LISTINGS */}
            {activeTab !== "BAC_INFO" ? (
                <div className="space-y-4">
                    {filteredProcurements.map((item) => {
                        const isOpen = item.status === "OPEN FOR BIDDING";
                        const isEval = item.status === "UNDER EVALUATION";
                        return (
                            <Card
                                key={item.id}
                                className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-md hover:border-blue-500/40 transition-all overflow-hidden"
                            >
                                <CardContent className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                                    <div className="space-y-3 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span
                                                className={cn(
                                                    "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border",
                                                    isOpen
                                                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                                                        : isEval
                                                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                                                        : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                                                )}
                                            >
                                                {item.status}
                                            </span>
                                            <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                                                {item.referenceNo}
                                            </span>
                                            <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                                                {item.philgepsNo}
                                            </span>
                                            <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/5 text-slate-500">
                                                {item.category}
                                            </span>
                                        </div>

                                        <h3 className="text-base sm:text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-snug">
                                            {item.title}
                                        </h3>

                                        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                            {item.description}
                                        </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                            <div className="flex items-center gap-1.5">
                                                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                                <span>End-User: <strong className="text-slate-800 dark:text-slate-200">{item.endUserOffice}</strong></span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <CalendarDays className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                                <span>Closing / Opening: <strong className="text-slate-800 dark:text-slate-200">{item.closingDate}</strong></span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                                <span>Delivery: <strong className="text-slate-800 dark:text-slate-200">{item.deliveryPeriod}</strong></span>
                                            </div>
                                        </div>

                                        {item.winningBidder && (
                                            <div className="mt-2 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex flex-wrap items-center justify-between gap-2 text-xs">
                                                <div>
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block">
                                                        Awarded Contractor / Supplier
                                                    </span>
                                                    <span className="font-black text-slate-900 dark:text-white">
                                                        {item.winningBidder}
                                                    </span>
                                                </div>
                                                <div className="text-right">
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block">
                                                        Awarded Contract Price
                                                    </span>
                                                    <span className="font-black text-emerald-600 dark:text-emerald-400">
                                                        {item.contractAmount}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-200/60 dark:border-white/10 shrink-0 min-w-[210px]">
                                        <div className="lg:text-right">
                                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                                Approved Budget (ABC)
                                            </span>
                                            <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                                                {item.abc}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400 block">
                                                {item.mode}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => setSelectedBid(item)}
                                            className="px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white flex items-center gap-2 shadow-md hover:opacity-90 transition-all"
                                            style={{ backgroundColor: themeColor }}
                                        >
                                            <Eye className="w-4 h-4" />
                                            View Bid Details
                                        </button>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}

                    {filteredProcurements.length === 0 && (
                        <div className="py-20 text-center bg-white dark:bg-[#0d1117] rounded-3xl border border-slate-200 dark:border-white/10">
                            <Gavel className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                            <p className="text-sm font-black uppercase tracking-wider text-slate-400">
                                No procurement records matched your filter
                            </p>
                        </div>
                    )}
                </div>
            ) : (
                /* BAC DIRECTORY & BIDDING GUIDELINES TAB */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <Card className="lg:col-span-7 bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                        <CardContent className="p-6 sm:p-8 space-y-6">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Municipal Procurement Board
                                </span>
                                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                    Bids and Awards Committee (BAC) Composition
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {BAC_COMMITTEE.map((member) => (
                                    <div
                                        key={member.name}
                                        className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/10 space-y-1"
                                    >
                                        <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                                            {member.role}
                                        </span>
                                        <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                            {member.name}
                                        </h4>
                                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                            {member.office}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-5 bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                        <CardContent className="p-6 sm:p-8 space-y-6">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Prospective Bidders Guide
                                </span>
                                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                    Standard Bidding Process
                                </h2>
                            </div>

                            <div className="space-y-4">
                                {[
                                    {
                                        step: "01",
                                        title: "PhilGEPS & Portal Verification",
                                        desc: "Review active Invitations to Bid (ITB) and secure complete Bidding Documents from the BAC Secretariat."
                                    },
                                    {
                                        step: "02",
                                        title: "Pre-Bid Conference",
                                        desc: "Attend the scheduled Pre-Bid Conference to clarify technical specifications, ABC, and eligibility requirements."
                                    },
                                    {
                                        step: "03",
                                        title: "Submission & Opening of Bids",
                                        desc: "Submit sealed Eligibility, Technical, and Financial envelopes on or before the closing deadline."
                                    },
                                    {
                                        step: "04",
                                        title: "Post-Qualification & Award (NOA/NTP)",
                                        desc: "Lowest Calculated Responsive Bid (LCRB) undergoes validation prior to issuance of Notice of Award and Notice to Proceed."
                                    }
                                ].map((s) => (
                                    <div key={s.step} className="flex items-start gap-3.5">
                                        <div
                                            className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-black shrink-0"
                                            style={{ backgroundColor: themeColor }}
                                        >
                                            {s.step}
                                        </div>
                                        <div>
                                            <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                                {s.title}
                                            </h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed mt-0.5">
                                                {s.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Bid Details Modal */}
            <Dialog open={selectedBid !== null} onOpenChange={(open) => !open && setSelectedBid(null)}>
                <DialogContent className="max-w-2xl bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-3xl p-6 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
                    <DialogHeader className="space-y-2 border-b border-slate-100 dark:border-white/10 pb-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                {selectedBid?.referenceNo}
                            </span>
                            <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                                {selectedBid?.philgepsNo}
                            </span>
                            <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                {selectedBid?.status}
                            </span>
                        </div>
                        <DialogTitle className="text-lg sm:text-xl font-black uppercase italic tracking-tight leading-snug pt-1">
                            {selectedBid?.title}
                        </DialogTitle>
                        <DialogDescription className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            {selectedBid?.category} • {selectedBid?.mode} • Source: {selectedBid?.fundingSource}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedBid && (
                        <div className="space-y-5 pt-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        Approved Budget for the Contract (ABC)
                                    </span>
                                    <span className="text-base font-black text-slate-900 dark:text-white">
                                        {selectedBid.abc}
                                    </span>
                                </div>
                                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        Implementing / End-User Office
                                    </span>
                                    <span className="text-sm font-black text-slate-900 dark:text-white">
                                        {selectedBid.endUserOffice}
                                    </span>
                                </div>
                                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        Pre-Bid Conference
                                    </span>
                                    <span className="font-bold text-slate-800 dark:text-slate-200">
                                        {selectedBid.preBidDate}
                                    </span>
                                </div>
                                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        Bid Submission & Opening Deadline
                                    </span>
                                    <span className="font-bold text-slate-800 dark:text-slate-200">
                                        {selectedBid.closingDate}
                                    </span>
                                </div>
                            </div>

                            {selectedBid.winningBidder && (
                                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block">
                                        Notice of Award (NOA) & Notice to Proceed (NTP) Details
                                    </span>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                        <div>
                                            <span className="text-slate-500 dark:text-slate-400 font-bold">Winning Bidder: </span>
                                            <strong className="text-slate-900 dark:text-white">{selectedBid.winningBidder}</strong>
                                        </div>
                                        <div>
                                            <span className="text-slate-500 dark:text-slate-400 font-bold">Contract Amount: </span>
                                            <strong className="text-emerald-600 dark:text-emerald-400">{selectedBid.contractAmount}</strong>
                                        </div>
                                        <div>
                                            <span className="text-slate-500 dark:text-slate-400 font-bold">NOA Issued: </span>
                                            <strong className="text-slate-900 dark:text-white">{selectedBid.noaDate}</strong>
                                        </div>
                                        <div>
                                            <span className="text-slate-500 dark:text-slate-400 font-bold">NTP Issued: </span>
                                            <strong className="text-slate-900 dark:text-white">{selectedBid.ntpDate}</strong>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
                                    Scope of Work / Technical Summary
                                </span>
                                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                                    {selectedBid.description}
                                </p>
                            </div>

                            <div className="space-y-2">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">
                                    Key Eligibility & Documentary Requirements
                                </span>
                                <ul className="space-y-1.5">
                                    {selectedBid.requirements.map((req) => (
                                        <li key={req} className="flex items-start gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                            <span>{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/10">
                                <span className="text-[11px] font-bold text-slate-400">
                                    Published: {selectedBid.publishDate}
                                </span>
                                <button
                                    onClick={() => setSelectedBid(null)}
                                    className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-900 dark:bg-white text-white dark:text-slate-900"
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
