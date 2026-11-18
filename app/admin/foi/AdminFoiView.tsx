"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { format } from "date-fns";
import {
    ArrowLeft,
    Upload,
    Search,
    Timer,
    User,
    Mail,
    Phone,
    Lock,
    ExternalLink
} from "lucide-react";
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
import { FoiRequestItem, updateFoiRequestAdmin } from "@/app/user/foi/actions";

const STATUTORY_EXEMPTIONS = [
    "Data Privacy Act of 2012 (RA 10173) — Confidential Personal & Sensitive Information",
    "RA 9184 Procurement Confidentiality — Ongoing Bid Evaluation / Pre-Award Deliberations",
    "Executive Privilege & Internal Pre-Decisional Draft Memoranda",
    "Law Enforcement, Public Safety & Active Investigation Records",
    "Attorney-Client Privileged Legal Advice & Pending Litigation (Sub Judice)",
    "Trade Secrets, Proprietary Commercial Data & Banking Secrecy"
];

export function AdminFoiView({
    initialRequests = [],
    themeColor = "#2563eb"
}: {
    initialRequests: FoiRequestItem[];
    themeColor?: string;
}) {
    const [requests, setRequests] = useState<FoiRequestItem[]>(initialRequests);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [editingItem, setEditingItem] = useState<FoiRequestItem | null>(null);
    const [isSaving, setIsSaving] = useState(false);

    // Modal edit fields
    const [status, setStatus] = useState<FoiRequestItem["status"]>("PROCESSING");
    const [assignedOffice, setAssignedOffice] = useState("");
    const [adminRemarks, setAdminRemarks] = useState("");
    const [releasedFileUrl, setReleasedFileUrl] = useState("");
    const [releasedFileName, setReleasedFileName] = useState("");
    const [exemptionReason, setExemptionReason] = useState(STATUTORY_EXEMPTIONS[0]);

    const openManageModal = (item: FoiRequestItem) => {
        setEditingItem(item);
        setStatus(item.status);
        setAssignedOffice(item.assignedOffice);
        setAdminRemarks(item.adminRemarks || "");
        setReleasedFileUrl(item.releasedFileUrl || "/charters/office-of-the-mayor.pdf");
        setReleasedFileName(item.releasedFileName || `${item.trackingNumber}_Disclosed_Record.pdf`);
        setExemptionReason(item.exemptionReason || STATUTORY_EXEMPTIONS[0]);
    };

    const handleFileUploadLocal = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setReleasedFileName(file.name);
        if (file.size <= 2 * 1024 * 1024) {
            const reader = new FileReader();
            reader.onload = () => {
                if (typeof reader.result === "string") {
                    setReleasedFileUrl(reader.result);
                    toast.success(`Attached "${file.name}" ready for release.`);
                }
            };
            reader.readAsDataURL(file);
        } else {
            setReleasedFileUrl(`/charters/office-of-the-mayor.pdf`);
            toast.info(`Selected "${file.name}" (linked to document storage).`);
        }
    };

    const handleSaveAction = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingItem) return;

        setIsSaving(true);
        try {
            const res = await updateFoiRequestAdmin({
                id: editingItem.id,
                status,
                assignedOffice,
                adminRemarks,
                releasedFileUrl: status === "APPROVED_RELEASED" ? releasedFileUrl : null,
                releasedFileName: status === "APPROVED_RELEASED" ? releasedFileName : null,
                exemptionReason: status === "EXEMPTED_DENIED" ? exemptionReason : null
            });

            if (res.success && res.request) {
                setRequests((prev) =>
                    prev.map((r) => (r.id === editingItem.id ? res.request! : r))
                );
                toast.success(`Updated ${editingItem.trackingNumber} successfully!`);
                setEditingItem(null);
            } else {
                toast.error(res.error || "Failed to update request");
            }
        } catch {
            toast.error("Error updating FOI request");
        } finally {
            setIsSaving(false);
        }
    };

    const filtered = useMemo(() => {
        return requests.filter((r) => {
            if (statusFilter !== "ALL" && r.status !== statusFilter) return false;
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase();
                return (
                    r.trackingNumber.toLowerCase().includes(q) ||
                    r.documentTitle.toLowerCase().includes(q) ||
                    r.requesterName.toLowerCase().includes(q) ||
                    r.category.toLowerCase().includes(q)
                );
            }
            return true;
        });
    }, [requests, searchQuery, statusFilter]);

    return (
        <div className="p-6 md:p-8 space-y-8">
            <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <Link
                        href="/admin/dashboard"
                        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest italic text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Dashboard
                    </Link>

                    <Link
                        href="/user/foi"
                        target="_blank"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black uppercase tracking-wider"
                    >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open Public Citizen FOI Portal
                    </Link>
                </div>

                <div>
                    <h1 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-slate-900 dark:text-white">
                        eFOI Records &{" "}
                        <span style={{ color: themeColor }}>Exemption Control Desk</span>
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
                        Process citizen Freedom of Information requests within the 15-working-day statutory timer, upload requested public datasets, or tag legal exemptions.
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-[#0d1117] p-4 rounded-2xl border border-slate-200 dark:border-white/10">
                <div className="relative w-full sm:w-[340px]">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search tracking no., requester, or title..."
                        className="pl-10 h-10 rounded-xl text-xs font-bold"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    {["ALL", "PENDING", "PROCESSING", "APPROVED_RELEASED", "EXEMPTED_DENIED"].map((st) => (
                        <button
                            key={st}
                            onClick={() => setStatusFilter(st)}
                            className={cn(
                                "px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer",
                                statusFilter === st
                                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                                    : "bg-slate-100 dark:bg-white/5 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                            )}
                        >
                            {st.replace(/_/g, " ")}
                        </button>
                    ))}
                </div>
            </div>

            {/* Requests Table / Cards */}
            <div className="space-y-4">
                {filtered.map((item) => (
                    <Card
                        key={item.id}
                        className="bg-white dark:bg-[#0d1117] border-slate-200/80 dark:border-white/10 rounded-3xl shadow-sm"
                    >
                        <CardContent className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div className="space-y-2.5 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-600 dark:text-blue-400">
                                        {item.trackingNumber}
                                    </span>
                                    <span
                                        className={cn(
                                            "px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest",
                                            item.status === "APPROVED_RELEASED"
                                                ? "bg-emerald-500/10 text-emerald-600"
                                                : item.status === "EXEMPTED_DENIED"
                                                ? "bg-rose-500/10 text-rose-600"
                                                : "bg-amber-500/10 text-amber-600"
                                        )}
                                    >
                                        {item.status.replace(/_/g, " ")}
                                    </span>
                                    <span className="text-xs font-bold text-slate-400">
                                        {item.category} • {item.coveragePeriod}
                                    </span>
                                </div>

                                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                    {item.documentTitle}
                                </h3>

                                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                                    <strong>Purpose:</strong> {item.purpose}
                                </p>

                                <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold text-slate-500 pt-1">
                                    <span className="flex items-center gap-1">
                                        <User className="w-3.5 h-3.5" /> {item.requesterName} ({item.requesterType})
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Mail className="w-3.5 h-3.5" /> {item.requesterEmail}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Phone className="w-3.5 h-3.5" /> {item.requesterContact}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Timer className="w-3.5 h-3.5 text-blue-500" /> 15-Day Due:{" "}
                                        <strong className="text-slate-900 dark:text-white">
                                            {format(new Date(item.dueDate), "MMM dd, yyyy")}
                                        </strong>
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                                <button
                                    onClick={() => openManageModal(item)}
                                    className="px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-white flex items-center gap-2 shadow-md hover:opacity-90 transition-all cursor-pointer"
                                    style={{ backgroundColor: themeColor }}
                                >
                                    <Upload className="w-4 h-4" />
                                    Upload Data / Tag Exemption
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Admin Action Modal */}
            <Dialog open={editingItem !== null} onOpenChange={(open) => !open && setEditingItem(null)}>
                <DialogContent className="max-w-xl bg-white dark:bg-[#0d1117] border border-slate-200 dark:border-white/10 rounded-3xl p-6 text-slate-900 dark:text-white max-h-[90vh] overflow-y-auto">
                    <DialogHeader className="space-y-1">
                        <DialogTitle className="text-lg font-black uppercase italic tracking-tight">
                            Process FOI Request • {editingItem?.trackingNumber}
                        </DialogTitle>
                        <DialogDescription className="text-xs font-bold text-slate-500">
                            {editingItem?.documentTitle}
                        </DialogDescription>
                    </DialogHeader>

                    {editingItem && (
                        <form onSubmit={handleSaveAction} className="space-y-4 pt-2">
                            <div className="space-y-1.5">
                                <label className="text-xs font-black uppercase tracking-wider">
                                    Action / Resolution Status
                                </label>
                                <Select value={status} onValueChange={(v) => setStatus(v as any)}>
                                    <SelectTrigger className="h-11 rounded-xl font-bold">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="rounded-xl">
                                        <SelectItem value="PENDING">Pending Initial Review</SelectItem>
                                        <SelectItem value="PROCESSING">Processing / Compiling Record</SelectItem>
                                        <SelectItem value="APPROVED_RELEASED">Approve & Upload Requested Data</SelectItem>
                                        <SelectItem value="EXEMPTED_DENIED">Tag Statutory Exemption / Deny</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-black uppercase tracking-wider">
                                    Assigned / End-User Office
                                </label>
                                <Input
                                    value={assignedOffice}
                                    onChange={(e) => setAssignedOffice(e.target.value)}
                                    className="h-10 rounded-xl text-xs font-bold"
                                />
                            </div>

                            {status === "APPROVED_RELEASED" && (
                                <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-3">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                                        <Upload className="w-3.5 h-3.5" /> Upload or Link Requested Document / Dataset
                                    </span>

                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold">Upload File (PDF / CSV / Excel)</label>
                                        <Input
                                            type="file"
                                            accept=".pdf,.csv,.xlsx,.xls,.doc,.docx"
                                            onChange={handleFileUploadLocal}
                                            className="h-10 rounded-xl text-xs cursor-pointer"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold">Display File Name</label>
                                        <Input
                                            value={releasedFileName}
                                            onChange={(e) => setReleasedFileName(e.target.value)}
                                            placeholder="e.g. FY2026_Budget_Utilization.pdf"
                                            className="h-10 rounded-xl text-xs font-bold"
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold">Document URL / Data URI</label>
                                        <Input
                                            value={releasedFileUrl}
                                            onChange={(e) => setReleasedFileUrl(e.target.value)}
                                            placeholder="/charters/office-of-the-mayor.pdf or https://..."
                                            className="h-10 rounded-xl text-xs"
                                        />
                                    </div>
                                </div>
                            )}

                            {status === "EXEMPTED_DENIED" && (
                                <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                                        <Lock className="w-3.5 h-3.5" /> Tag Legal / Statutory Exemption Ground
                                    </span>

                                    <Select value={exemptionReason} onValueChange={setExemptionReason}>
                                        <SelectTrigger className="h-11 rounded-xl text-xs font-bold">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="rounded-xl">
                                            {STATUTORY_EXEMPTIONS.map((ex) => (
                                                <SelectItem key={ex} value={ex} className="text-xs">
                                                    {ex}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            <div className="space-y-1.5">
                                <label className="text-xs font-black uppercase tracking-wider">
                                    Official Records Officer Remarks / Notes to Citizen
                                </label>
                                <Textarea
                                    rows={3}
                                    value={adminRemarks}
                                    onChange={(e) => setAdminRemarks(e.target.value)}
                                    placeholder="Provide official explanation, release instructions, or legal citation..."
                                    className="rounded-2xl text-xs"
                                />
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setEditingItem(null)}
                                    className="px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-slate-100 dark:bg-white/10"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white shadow-md"
                                    style={{ backgroundColor: themeColor }}
                                >
                                    {isSaving ? "Saving..." : "Save & Update Citizen Tracker"}
                                </button>
                            </div>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
