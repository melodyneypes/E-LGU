"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { format } from "date-fns";
import {
    Home,
    FileSearch,
    Send,
    Clock,
    CheckCircle2,
    AlertTriangle,
    Download,
    Search,
    ShieldCheck,
    FileText,
    User,
    Building2,
    Calendar,
    Timer,
    Eye,
    Copy,
    Check,
    ArrowUpRight,
    Scale,
    Lock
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
import { Textarea } from "@/components/ui/textarea";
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
import { toast } from "sonner";
import lguConfig from "@/config/lgu.config.json";
import { FoiRequestItem, submitFoiRequest } from "./actions";

function getWorkingDaysRemaining(createdAtIso: string, dueDateIso: string, status: FoiRequestItem["status"]) {
    if (status === "APPROVED_RELEASED" || status === "EXEMPTED_DENIED") {
        return { remaining: 0, elapsed: 15, progressPct: 100, isClosed: true, isOverdue: false };
    }
    const now = new Date();
    const due = new Date(dueDateIso);
    if (now >= due) {
        return { remaining: 0, elapsed: 15, progressPct: 100, isClosed: false, isOverdue: true };
    }
    let remaining = 0;
    const cursor = new Date(now);
    while (cursor < due) {
        cursor.setDate(cursor.getDate() + 1);
        const day = cursor.getDay();
        if (day !== 0 && day !== 6) {
            remaining++;
        }
    }
    const clampedRemaining = Math.min(15, Math.max(1, remaining));
    const elapsed = 15 - clampedRemaining;
    const progressPct = Math.round((elapsed / 15) * 100);

    return { remaining: clampedRemaining, elapsed, progressPct, isClosed: false, isOverdue: false };
}

export function FoiPortalView({ initialRequests = [] }: { initialRequests: FoiRequestItem[] }) {
    const [requests, setRequests] = useState<FoiRequestItem[]>(initialRequests);
    const [activeTab, setActiveTab] = useState<"TRACKER" | "REQUEST_FORM" | "EXEMPTIONS">("TRACKER");
    const [trackingQuery, setTrackingQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [selectedRequest, setSelectedRequest] = useState<FoiRequestItem | null>(null);
    const [copiedCode, setCopiedCode] = useState<string | null>(null);
    const [newlyCreatedTicket, setNewlyCreatedTicket] = useState<FoiRequestItem | null>(null);

    // Form states
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [requesterName, setRequesterName] = useState("");
    const [requesterEmail, setRequesterEmail] = useState("");
    const [requesterContact, setRequesterContact] = useState("");
    const [requesterType, setRequesterType] = useState<FoiRequestItem["requesterType"]>("CITIZEN");
    const [organization, setOrganization] = useState("");
    const [validIdType, setValidIdType] = useState("PhilSys National ID");
    const [documentTitle, setDocumentTitle] = useState("");
    const [category, setCategory] = useState("Budget & Financial Records");
    const [coveragePeriod, setCoveragePeriod] = useState("FY 2026");
    const [preferredFormat, setPreferredFormat] = useState<FoiRequestItem["preferredFormat"]>("PDF_DIGITAL");
    const [purpose, setPurpose] = useState("");

    const themeColor = lguConfig.theme.primary || "#0038a8";

    const filteredRequests = useMemo(() => {
        return requests.filter((req) => {
            if (statusFilter !== "ALL" && req.status !== statusFilter) {
                return false;
            }
            if (trackingQuery.trim()) {
                const q = trackingQuery.toLowerCase();
                return (
                    req.trackingNumber.toLowerCase().includes(q) ||
                    req.documentTitle.toLowerCase().includes(q) ||
                    req.category.toLowerCase().includes(q) ||
                    req.requesterName.toLowerCase().includes(q) ||
                    req.assignedOffice.toLowerCase().includes(q)
                );
            }
            return true;
        });
    }, [requests, trackingQuery, statusFilter]);

    const stats = useMemo(() => {
        const total = requests.length;
        const active = requests.filter((r) => r.status === "PENDING" || r.status === "PROCESSING").length;
        const released = requests.filter((r) => r.status === "APPROVED_RELEASED").length;
        const exempted = requests.filter((r) => r.status === "EXEMPTED_DENIED").length;
        return { total, active, released, exempted };
    }, [requests]);

    const handleCopyTracking = (code: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        toast.success(`Tracking number ${code} copied!`);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const handleSubmitFoi = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!requesterName.trim() || !requesterEmail.trim() || !documentTitle.trim() || !purpose.trim()) {
            toast.error("Please fill in all required fields.");
            return;
        }

        setIsSubmitting(true);
        try {
            const res = await submitFoiRequest({
                requesterName,
                requesterEmail,
                requesterContact,
                requesterType,
                organization,
                validIdType,
                documentTitle,
                category,
                purpose,
                coveragePeriod,
                preferredFormat
            });

            if (res.success && res.request) {
                setRequests((prev) => [res.request!, ...prev]);
                setNewlyCreatedTicket(res.request);
                toast.success(`FOI Request submitted! Tracking No: ${res.request.trackingNumber}`);
                // Reset form
                setDocumentTitle("");
                setPurpose("");
                setActiveTab("TRACKER");
            } else {
                toast.error(res.error || "Failed to submit FOI request.");
            }
        } catch {
            toast.error("An unexpected error occurred.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const getStatusBadge = (status: FoiRequestItem["status"]) => {
        switch (status) {
            case "PENDING":
                return {
                    label: "Pending Review",
                    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
                    icon: Clock
                };
            case "PROCESSING":
                return {
                    label: "Processing Record",
                    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
                    icon: Timer
                };
            case "APPROVED_RELEASED":
                return {
                    label: "Data Released",
                    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
                    icon: CheckCircle2
                };
            case "EXEMPTED_DENIED":
                return {
                    label: "Tagged Exempted",
                    className: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
                    icon: Lock
                };
        }
    };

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
                                eFOI Request & 15-Day Tracker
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
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-[10px] font-black uppercase tracking-[0.2em]">
                            <ShieldCheck className="w-4 h-4 text-blue-400" />
                            EO No. 2 (s. 2016) • Freedom of Information & RA 11032 ARTA
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter leading-none">
                            Freedom of Information{" "}
                            <span className="text-blue-400">(eFOI) Request Portal</span>
                        </h1>
                        <p className="text-xs sm:text-sm md:text-base text-slate-300 font-medium leading-relaxed">
                            Standard citizen and researcher mechanism to request official municipal records, financial datasets, ordinances, and procurement documents online—with a real-time{" "}
                            <strong className="text-white">15-working-day statutory SLA tracking timer</strong>.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                        <button
                            onClick={() => setActiveTab("REQUEST_FORM")}
                            className="px-6 py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider text-white flex items-center justify-center gap-2 shadow-xl hover:opacity-95 transition-all cursor-pointer"
                            style={{ backgroundColor: themeColor }}
                        >
                            <Send className="w-4 h-4" />
                            File New FOI Request
                        </button>
                        <Link
                            href="/admin/foi"
                            className="px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-black uppercase tracking-wider text-slate-200 flex items-center justify-center gap-2 transition-all"
                        >
                            <Scale className="w-3.5 h-3.5 text-amber-400" />
                            FOI Records Officer Desk
                            <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-5 sm:p-6 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Statutory SLA Timer
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                                <Timer className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                            15 Working Days
                        </div>
                        <p className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                            Mandated Response Window
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-5 sm:p-6 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Active In-Queue
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                                <Clock className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                            {stats.active} Requests
                        </div>
                        <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                            Under 15-Day Countdown
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-5 sm:p-6 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Disclosed & Released
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                            {stats.released} Records
                        </div>
                        <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                            Available for Public Download
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-5 sm:p-6 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Tagged Exemptions
                            </span>
                            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                                <Lock className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                            {stats.exempted} Tagged
                        </div>
                        <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            RA 10173 / EO No. 2 Exceptions
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-2xl w-fit shadow-sm">
                {[
                    { id: "TRACKER", label: "Public FOI Tracker & 15-Day Timer", icon: FileSearch },
                    { id: "REQUEST_FORM", label: "Submit FOI Request Form", icon: Send },
                    { id: "EXEMPTIONS", label: "FOI Manual & Statutory Exemptions", icon: Lock },
                ].map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={cn(
                                "flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer",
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

            {/* TAB 1: FOI TRACKING HUB & 15-WORKING-DAY TIMER */}
            {activeTab === "TRACKER" && (
                <div className="space-y-6">
                    <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                        <CardContent className="p-6 sm:p-8 space-y-6">
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Real-Time eFOI Registry & Countdown
                                    </span>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                        Track Requested Public Data & Records
                                    </h2>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                                    <div className="relative w-full sm:w-[300px]">
                                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <Input
                                            value={trackingQuery}
                                            onChange={(e) => setTrackingQuery(e.target.value)}
                                            placeholder="Enter Tracking No. (e.g. FOI-2026-84920)..."
                                            className="pl-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-xs font-bold"
                                        />
                                    </div>
                                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                                        <SelectTrigger className="w-full sm:w-[190px] h-10 rounded-xl bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-xs font-bold">
                                            <SelectValue placeholder="Filter Status" />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            <SelectItem value="ALL">All Statuses</SelectItem>
                                            <SelectItem value="PENDING">Pending Review</SelectItem>
                                            <SelectItem value="PROCESSING">Processing (In-Progress)</SelectItem>
                                            <SelectItem value="APPROVED_RELEASED">Approved & Released</SelectItem>
                                            <SelectItem value="EXEMPTED_DENIED">Tagged Exemption</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {filteredRequests.map((item) => {
                                    const badge = getStatusBadge(item.status);
                                    const BadgeIcon = badge.icon;
                                    const timer = getWorkingDaysRemaining(item.createdAt, item.dueDate, item.status);

                                    return (
                                        <div
                                            key={item.id}
                                            className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 hover:border-blue-500/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                                        >
                                            <div className="space-y-3 flex-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span
                                                        className={cn(
                                                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border",
                                                            badge.className
                                                        )}
                                                    >
                                                        <BadgeIcon className="w-3.5 h-3.5" />
                                                        {badge.label}
                                                    </span>

                                                    <button
                                                        onClick={() => handleCopyTracking(item.trackingNumber)}
                                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-slate-200/80 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-300 dark:hover:bg-white/20 transition-colors"
                                                        title="Click to copy tracking number"
                                                    >
                                                        <span>{item.trackingNumber}</span>
                                                        {copiedCode === item.trackingNumber ? (
                                                            <Check className="w-3 h-3 text-emerald-500" />
                                                        ) : (
                                                            <Copy className="w-3 h-3 text-slate-400" />
                                                        )}
                                                    </button>

                                                    <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                                        {item.category}
                                                    </span>

                                                    <span className="px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/5 text-slate-500">
                                                        {item.requesterType}
                                                    </span>
                                                </div>

                                                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                                    {item.documentTitle}
                                                </h3>

                                                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium line-clamp-2">
                                                    <strong className="text-slate-700 dark:text-slate-300">Purpose:</strong> {item.purpose}
                                                </p>

                                                <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold text-slate-500 dark:text-slate-400 pt-1">
                                                    <span className="flex items-center gap-1">
                                                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                                                        Office: <strong className="text-slate-800 dark:text-slate-200">{item.assignedOffice}</strong>
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                                        Filed: <strong className="text-slate-800 dark:text-slate-200">{format(new Date(item.createdAt), "MMM dd, yyyy")}</strong>
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                                                        15-Day SLA Due: <strong className="text-slate-800 dark:text-slate-200">{format(new Date(item.dueDate), "MMM dd, yyyy")}</strong>
                                                    </span>
                                                </div>

                                                {/* Admin Response / Released Document / Exemption Tag Banner */}
                                                {item.status === "APPROVED_RELEASED" && item.releasedFileUrl && (
                                                    <div className="mt-2 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                                        <div className="space-y-0.5">
                                                            <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 block">
                                                                Official Record Uploaded & Disclosed
                                                            </span>
                                                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                                                {item.releasedFileName || "Requested_Public_Record.pdf"}
                                                            </p>
                                                        </div>
                                                        <a
                                                            href={item.releasedFileUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 shrink-0 shadow-sm"
                                                        >
                                                            <Download className="w-3.5 h-3.5" />
                                                            Download Record
                                                        </a>
                                                    </div>
                                                )}

                                                {item.status === "EXEMPTED_DENIED" && item.exemptionReason && (
                                                    <div className="mt-2 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                                                        <span className="text-[9px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-400 flex items-center gap-1">
                                                            <Lock className="w-3 h-3" /> Statutory FOI Exemption Tagged
                                                        </span>
                                                        <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                                                            {item.exemptionReason}
                                                        </p>
                                                        {item.adminRemarks && (
                                                            <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                                                                {item.adminRemarks}
                                                            </p>
                                                        )}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Right Column: 15-Working-Day SLA Countdown Widget */}
                                            <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-200/60 dark:border-white/10 shrink-0 min-w-[220px]">
                                                <div className="w-full space-y-2 bg-white dark:bg-slate-900/90 p-4 rounded-2xl border border-slate-200/70 dark:border-white/10">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                                                            15-Day SLA Timer
                                                        </span>
                                                        <Timer className="w-4 h-4 text-blue-500" />
                                                    </div>

                                                    {timer.isClosed ? (
                                                        <div>
                                                            <span className="text-sm font-black text-emerald-600 dark:text-emerald-400 uppercase block">
                                                                Timer Completed
                                                            </span>
                                                            <span className="text-[10px] font-bold text-slate-400">
                                                                Resolved within 15-day SLA
                                                            </span>
                                                        </div>
                                                    ) : timer.isOverdue ? (
                                                        <div>
                                                            <span className="text-sm font-black text-rose-600 uppercase block">
                                                                SLA Due Today
                                                            </span>
                                                            <span className="text-[10px] font-bold text-rose-400">
                                                                Escalated for Priority Release
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <div>
                                                            <div className="flex items-baseline gap-1.5">
                                                                <span className="text-2xl font-black text-slate-900 dark:text-white">
                                                                    {timer.remaining}
                                                                </span>
                                                                <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                                                    Working Days Left
                                                                </span>
                                                            </div>
                                                            <span className="text-[10px] font-bold text-slate-400 block">
                                                                Day {timer.elapsed} of 15 Working Days
                                                            </span>
                                                        </div>
                                                    )}

                                                    <div className="w-full h-2 bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden">
                                                        <div
                                                            className={cn(
                                                                "h-full rounded-full transition-all",
                                                                timer.isClosed
                                                                    ? "bg-emerald-500"
                                                                    : timer.remaining <= 3
                                                                    ? "bg-rose-500"
                                                                    : "bg-blue-600"
                                                            )}
                                                            style={{ width: `${Math.max(10, timer.progressPct)}%` }}
                                                        />
                                                    </div>
                                                </div>

                                                <button
                                                    onClick={() => setSelectedRequest(item)}
                                                    className="w-full px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
                                                >
                                                    <Eye className="w-3.5 h-3.5" />
                                                    Inspect Ticket Details
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}

                                {filteredRequests.length === 0 && (
                                    <div className="py-16 text-center text-slate-400 font-bold text-sm">
                                        No FOI requests matched your tracking number or search query.
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* TAB 2: SUBMIT FOI REQUEST FORM */}
            {activeTab === "REQUEST_FORM" && (
                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg max-w-4xl mx-auto">
                    <CardContent className="p-6 sm:p-10 space-y-8">
                        <div className="border-b border-slate-100 dark:border-white/10 pb-6 space-y-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                                Electronic Freedom of Information (eFOI) Application
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                Request Public LGU Data or Official Records
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                                Upon submission, your request will be assigned an official FOI Tracking Number and a mandatory{" "}
                                <strong>15-working-day processing timer</strong> under Executive Order No. 2 and RA 11032.
                            </p>
                        </div>

                        <form onSubmit={handleSubmitFoi} className="space-y-6">
                            {/* Section 1: Requester Information */}
                            <div className="space-y-4">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <User className="w-4 h-4 text-blue-500" />
                                    1. Citizen / Researcher Profile
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            Full Name *
                                        </label>
                                        <Input
                                            required
                                            value={requesterName}
                                            onChange={(e) => setRequesterName(e.target.value)}
                                            placeholder="e.g. Juan M. Dela Cruz"
                                            className="h-11 rounded-xl"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            Email Address (For Digital Release) *
                                        </label>
                                        <Input
                                            required
                                            type="email"
                                            value={requesterEmail}
                                            onChange={(e) => setRequesterEmail(e.target.value)}
                                            placeholder="you@example.com"
                                            className="h-11 rounded-xl"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            Contact / Mobile Number *
                                        </label>
                                        <Input
                                            required
                                            value={requesterContact}
                                            onChange={(e) => setRequesterContact(e.target.value)}
                                            placeholder="0917-XXX-XXXX"
                                            className="h-11 rounded-xl"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            Requester Classification *
                                        </label>
                                        <Select value={requesterType} onValueChange={(v) => setRequesterType(v as any)}>
                                            <SelectTrigger className="h-11 rounded-xl font-semibold">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="CITIZEN">Individual Citizen / Resident</SelectItem>
                                                <SelectItem value="RESEARCHER">Academic / Policy Researcher</SelectItem>
                                                <SelectItem value="STUDENT">Student / Thesis Group</SelectItem>
                                                <SelectItem value="MEDIA">Journalist / Media Organization</SelectItem>
                                                <SelectItem value="NGO_BUSINESS">Civil Society / NGO / Private Sector</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            School / Institution / Organization (Optional)
                                        </label>
                                        <Input
                                            value={organization}
                                            onChange={(e) => setOrganization(e.target.value)}
                                            placeholder="e.g. University / Civic Organization"
                                            className="h-11 rounded-xl"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            Proof of Identity Presented *
                                        </label>
                                        <Select value={validIdType} onValueChange={setValidIdType}>
                                            <SelectTrigger className="h-11 rounded-xl font-semibold">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="PhilSys National ID">PhilSys National ID</SelectItem>
                                                <SelectItem value="School / University Student ID">School / University Student ID</SelectItem>
                                                <SelectItem value="Passport / Driver's License">Passport / Driver&apos;s License</SelectItem>
                                                <SelectItem value="PRC / Civil Service / UMID ID">PRC / Civil Service / UMID ID</SelectItem>
                                                <SelectItem value="Voter's ID / Barangay Resident ID">Voter&apos;s ID / Barangay Resident ID</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: Requested Record Details */}
                            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-white/10">
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-blue-500" />
                                    2. Requested LGU Document or Dataset Specifications
                                </h3>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                        Specific Title or Description of Requested Record / Data *
                                    </label>
                                    <Input
                                        required
                                        value={documentTitle}
                                        onChange={(e) => setDocumentTitle(e.target.value)}
                                        placeholder="e.g. Q1-Q3 2026 Statement of Receipts and Expenditures or Road Concreting POW"
                                        className="h-11 rounded-xl"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            Record Category *
                                        </label>
                                        <Select value={category} onValueChange={setCategory}>
                                            <SelectTrigger className="h-11 rounded-xl font-semibold">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="Budget & Financial Records">Budget & Financial Records</SelectItem>
                                                <SelectItem value="Procurement, Bids & Contracts (BAC)">Procurement, Bids & Contracts (BAC)</SelectItem>
                                                <SelectItem value="Ordinances, Resolutions & Executive Orders">Ordinances, Resolutions & EOs</SelectItem>
                                                <SelectItem value="Infrastructure & Engineering Plans">Infrastructure & Engineering Plans</SelectItem>
                                                <SelectItem value="Land Use, Zoning & Environmental Data">Land Use, Zoning & Environment</SelectItem>
                                                <SelectItem value="Health & Demographics (Aggregate Data)">Health & Demographics (Aggregate)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            Date / Fiscal Period Covered *
                                        </label>
                                        <Input
                                            required
                                            value={coveragePeriod}
                                            onChange={(e) => setCoveragePeriod(e.target.value)}
                                            placeholder="e.g. FY 2025 - FY 2026"
                                            className="h-11 rounded-xl"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                            Preferred Output Format *
                                        </label>
                                        <Select value={preferredFormat} onValueChange={(v) => setPreferredFormat(v as any)}>
                                            <SelectTrigger className="h-11 rounded-xl font-semibold">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl">
                                                <SelectItem value="PDF_DIGITAL">Digital PDF Copy (Online Download)</SelectItem>
                                                <SelectItem value="CSV_EXCEL">Spreadsheet / CSV Dataset</SelectItem>
                                                <SelectItem value="CERTIFIED_COPY">Certified True Physical Copy</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                        Specific Purpose of Request (Required under EO No. 2) *
                                    </label>
                                    <Textarea
                                        required
                                        rows={4}
                                        value={purpose}
                                        onChange={(e) => setPurpose(e.target.value)}
                                        placeholder="State clearly how the requested public data or record will be used (e.g., academic thesis, policy research, community audit, journalistic inquiry)..."
                                        className="rounded-2xl"
                                    />
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                                <span className="font-black uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
                                    Data Privacy & Statutory Undertaking
                                </span>
                                <p>
                                    By submitting this request, I affirm that the requested information will be used solely for the lawful purpose stated above and in compliance with Republic Act No. 10173 (Data Privacy Act of 2012).
                                </p>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab("TRACKER")}
                                    className="px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-white flex items-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer"
                                    style={{ backgroundColor: themeColor }}
                                >
                                    <Send className="w-4 h-4" />
                                    {isSubmitting ? "Generating Tracking Ticket..." : "Submit FOI Request & Start 15-Day Timer"}
                                </button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* TAB 3: FOI MANUAL & STATUTORY EXEMPTIONS */}
            {activeTab === "EXEMPTIONS" && (
                <Card className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-lg">
                    <CardContent className="p-6 sm:p-8 space-y-6">
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Inventory of Exceptions to Executive Order No. 2
                            </span>
                            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                Standard FOI Guidelines & Recognized Exemptions
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                                While the Local Government Unit upholds full fiscal and operational transparency, the following categories of records are exempted from public disclosure under Philippine law:
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                {
                                    title: "1. Personal & Sensitive Information (RA 10173)",
                                    desc: "Individual medical records, personal addresses, contact numbers, social welfare case files, and private taxpayer returns protected under the Data Privacy Act of 2012."
                                },
                                {
                                    title: "2. Pre-Decisional & Ongoing Bid Evaluations (RA 9184)",
                                    desc: "Sealed contractor bids, confidential BAC evaluation deliberations prior to Notice of Award issuance, and internal draft memoranda."
                                },
                                {
                                    title: "3. Law Enforcement & Public Security Operations",
                                    desc: "Active PNP/POSO investigation files, intelligence reports, and tactical disaster security deployment plans."
                                },
                                {
                                    title: "4. Pending Legal Proceedings & Privileged Communications",
                                    desc: "Attorney-client privileged legal opinions of the Municipal Legal Officer and records covered by sub judice rule in pending court or administrative cases."
                                }
                            ].map((ex) => (
                                <div
                                    key={ex.title}
                                    className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/10 space-y-2"
                                >
                                    <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
                                        <AlertTriangle className="w-4 h-4 shrink-0" />
                                        <h4 className="text-xs sm:text-sm font-black uppercase tracking-tight">
                                            {ex.title}
                                        </h4>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                        {ex.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Modal for Newly Created FOI Ticket */}
            <Dialog open={newlyCreatedTicket !== null} onOpenChange={(open) => !open && setNewlyCreatedTicket(null)}>
                <DialogContent className="max-w-lg bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-3xl p-6 text-slate-900 dark:text-white">
                    <DialogHeader className="space-y-2">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-1">
                            <CheckCircle2 className="w-7 h-7" />
                        </div>
                        <DialogTitle className="text-xl font-black uppercase italic tracking-tight">
                            FOI Request Logged!
                        </DialogTitle>
                        <DialogDescription className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            Save your official FOI Tracking Number below to monitor your 15-working-day SLA timer.
                        </DialogDescription>
                    </DialogHeader>

                    {newlyCreatedTicket && (
                        <div className="space-y-4 pt-2">
                            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-between">
                                <div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        Official Tracking Number
                                    </span>
                                    <span className="text-xl font-black text-blue-600 dark:text-blue-400">
                                        {newlyCreatedTicket.trackingNumber}
                                    </span>
                                </div>
                                <button
                                    onClick={() => handleCopyTracking(newlyCreatedTicket.trackingNumber)}
                                    className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs font-black uppercase tracking-wider flex items-center gap-1.5"
                                >
                                    <Copy className="w-3.5 h-3.5" />
                                    Copy
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-3 text-xs">
                                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5">
                                    <span className="text-[9px] font-black uppercase text-slate-400 block">Assigned Office</span>
                                    <span className="font-bold">{newlyCreatedTicket.assignedOffice}</span>
                                </div>
                                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5">
                                    <span className="text-[9px] font-black uppercase text-slate-400 block">15-Working-Day Due Date</span>
                                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                        {format(new Date(newlyCreatedTicket.dueDate), "MMM dd, yyyy")}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => setNewlyCreatedTicket(null)}
                                className="w-full py-3 rounded-xl text-xs font-black uppercase tracking-wider text-white"
                                style={{ backgroundColor: themeColor }}
                            >
                                Done & View Tracker
                            </button>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Modal for Inspecting Ticket Details */}
            <Dialog open={selectedRequest !== null} onOpenChange={(open) => !open && setSelectedRequest(null)}>
                <DialogContent className="max-w-xl bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-3xl p-6 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
                    <DialogHeader className="space-y-2 border-b border-slate-100 dark:border-white/10 pb-4">
                        <div className="flex items-center gap-2">
                            <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                {selectedRequest?.trackingNumber}
                            </span>
                            <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-slate-100 dark:bg-white/10">
                                {selectedRequest?.category}
                            </span>
                        </div>
                        <DialogTitle className="text-lg font-black uppercase italic tracking-tight">
                            {selectedRequest?.documentTitle}
                        </DialogTitle>
                        <DialogDescription className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            Requested by {selectedRequest?.requesterName} ({selectedRequest?.requesterType}) • Period: {selectedRequest?.coveragePeriod}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedRequest && (
                        <div className="space-y-4 pt-2 text-xs">
                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        Date Filed
                                    </span>
                                    <span className="font-bold">
                                        {format(new Date(selectedRequest.createdAt), "MMMM dd, yyyy")}
                                    </span>
                                </div>
                                <div className="p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                        15-Working-Day Statutory Deadline
                                    </span>
                                    <span className="font-bold text-blue-600 dark:text-blue-400">
                                        {format(new Date(selectedRequest.dueDate), "MMMM dd, yyyy")}
                                    </span>
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 space-y-1">
                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                    Stated Purpose
                                </span>
                                <p className="font-medium leading-relaxed">{selectedRequest.purpose}</p>
                            </div>

                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 space-y-1">
                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block">
                                    Records Officer Remarks ({selectedRequest.assignedOffice})
                                </span>
                                <p className="font-medium leading-relaxed">
                                    {selectedRequest.adminRemarks || "Under standard review."}
                                </p>
                            </div>

                            {selectedRequest.status === "APPROVED_RELEASED" && selectedRequest.releasedFileUrl && (
                                <a
                                    href={selectedRequest.releasedFileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-wider flex items-center justify-center gap-2"
                                >
                                    <Download className="w-4 h-4" />
                                    Download Released Document ({selectedRequest.releasedFileName})
                                </a>
                            )}

                            {selectedRequest.status === "EXEMPTED_DENIED" && selectedRequest.exemptionReason && (
                                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-rose-500 block">
                                        Tagged Statutory Exemption Reason
                                    </span>
                                    <p className="font-black text-rose-600 dark:text-rose-400">
                                        {selectedRequest.exemptionReason}
                                    </p>
                                </div>
                            )}

                            <div className="flex justify-end pt-2">
                                <button
                                    onClick={() => setSelectedRequest(null)}
                                    className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-black uppercase tracking-wider"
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

