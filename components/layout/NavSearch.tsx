"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
    Search, X, CornerDownLeft, ArrowRight,
    FileText, Building2, Hammer, FileCheck, Shield, AlertTriangle, CreditCard,
    Activity, ShieldAlert, Info, Briefcase, PhoneCall, Truck, Compass,
    Newspaper, Scale, User, Archive, Siren,
} from "lucide-react";
import { cn } from "@/lib/utils";

type SearchItem = {
    name: string;
    href: string;
    desc: string;
    group: "Services" | "Pages" | "Emergency" | "Updates" | "Account";
    keywords?: string; // extra words (English/Tagalog) so people can find it
    authOnly?: boolean;
};

// Static index only: no database, no network. Safe for the demo.
const SEARCH_ITEMS: SearchItem[] = [
    // Services
    { name: "Civil Registry", href: "/user/services/civil-registry", desc: "Birth, Marriage, Death Certificates & Endorsements", group: "Services", keywords: "birth certificate marriage death psa lcr kapanganakan kasal" },
    { name: "Business Permit", href: "/user/services/business-permit-appointment", desc: "New Business & Renewal Permits", group: "Services", keywords: "negosyo mayor's permit renew bplo" },
    { name: "Building Permit", href: "/user/services/building-permit", desc: "Construction & Electrical Permits", group: "Services", keywords: "construction engineering electrical" },
    { name: "Occupancy Permit", href: "/user/services/occupancy", desc: "Occupancy Permits & Clearances", group: "Services", keywords: "engineering clearance" },
    { name: "Fencing Permit", href: "/user/services/fencing-permit", desc: "Perimeter & Enclosure Permits", group: "Services", keywords: "fence bakod engineering" },
    { name: "Demolition Permit", href: "/user/services/demolition-permit", desc: "Structure Removal & Site Clearing", group: "Services", keywords: "demolish remove structure engineering" },
    { name: "Cedula (CTC)", href: "/user/services/cedula-appointment", desc: "Community Tax Certificate Issuance", group: "Services", keywords: "community tax certificate ctc" },
    { name: "Real Property Tax (RPT)", href: "/user/services/rpt-appointment", desc: "Amilyar Payment & Tax Clearance", group: "Services", keywords: "amilyar land tax property clearance" },
    { name: "Rural Health Unit (RHU)", href: "/user/services/rural-health-unit", desc: "Medical Check-up & Clinical Consultation", group: "Services", keywords: "health clinic doctor medical konsulta" },
    { name: "POSO Portal", href: "/poso/portal", desc: "Traffic Violations & Citation Inquiries", group: "Services", keywords: "traffic ticket violation citation" },

    // Pages
    { name: "About", href: "/about", desc: "About the municipality and this portal", group: "Pages", keywords: "info municipality" },
    { name: "Citizens Charter", href: "/user/citizens-charter", desc: "Services, requirements, fees and processing times", group: "Pages", keywords: "charter requirements fees processing time" },
    { name: "Services Overview", href: "/#services", desc: "All municipal services on the home page", group: "Pages", keywords: "serbisyo" },
    { name: "Careers", href: "/#careers", desc: "Job openings in the municipality", group: "Pages", keywords: "jobs hiring work trabaho vacancy" },

    // Emergency
    { name: "Emergency Hotlines", href: "/#hotlines", desc: "Police, Fire, RHU & MDRRMO direct lines", group: "Emergency", keywords: "police fire pulis bumbero mdrrmo contact number" },
    { name: "Submit Incident Report", href: "/#reports", desc: "Report an incident, hazard or concern", group: "Emergency", keywords: "report concern hazard reklamo complaint" },
    { name: "Ambulance & Dispatch", href: "/#ambulance", desc: "Municipal fleet readiness & transport", group: "Emergency", keywords: "ambulansya transport" },
    { name: "Live Road Advisory", href: "/road-advisory/local", desc: "Road closures, floods & detours", group: "Emergency", keywords: "traffic flood baha detour closure" },

    // Updates
    { name: "News & Announcements", href: "/#news", desc: "Latest bulletins and announcements", group: "Updates", keywords: "balita advisory bulletin" },
    { name: "Ordinances & Resolutions", href: "/#ordinances", desc: "Local laws, policies & SB resolutions", group: "Updates", keywords: "law batas sangguniang bayan" },

    // Account (signed-in only)
    { name: "My Profile", href: "/user/resident-profile", desc: "Your resident profile", group: "Account", authOnly: true, keywords: "account settings" },
    { name: "My Applications", href: "/user/services/requests", desc: "Track your service requests", group: "Account", authOnly: true, keywords: "requests status track" },
    { name: "My Appointments", href: "/user/appointment", desc: "Your scheduled appointments", group: "Account", authOnly: true, keywords: "schedule booking" },
    { name: "My Reports", href: "/user/reports", desc: "Reports you have submitted", group: "Account", authOnly: true, keywords: "incident history" },
];

// Icon + colour per result (same palette as the navbar dropdowns)
const ITEM_ICONS: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
    "/user/services/civil-registry": { icon: FileText, color: "text-blue-500 bg-blue-500/10" },
    "/user/services/business-permit-appointment": { icon: Building2, color: "text-cyan-500 bg-cyan-500/10" },
    "/user/services/building-permit": { icon: Hammer, color: "text-amber-500 bg-amber-500/10" },
    "/user/services/occupancy": { icon: FileCheck, color: "text-cyan-500 bg-cyan-500/10" },
    "/user/services/fencing-permit": { icon: Shield, color: "text-cyan-500 bg-cyan-500/10" },
    "/user/services/demolition-permit": { icon: AlertTriangle, color: "text-rose-500 bg-rose-500/10" },
    "/user/services/cedula-appointment": { icon: CreditCard, color: "text-indigo-500 bg-indigo-500/10" },
    "/user/services/rpt-appointment": { icon: Building2, color: "text-purple-500 bg-purple-500/10" },
    "/user/services/rural-health-unit": { icon: Activity, color: "text-rose-500 bg-rose-500/10" },
    "/poso/portal": { icon: ShieldAlert, color: "text-cyan-500 bg-cyan-500/10" },
    "/about": { icon: Info, color: "text-slate-500 bg-slate-500/10" },
    "/user/citizens-charter": { icon: FileText, color: "text-emerald-500 bg-emerald-500/10" },
    "/#services": { icon: Briefcase, color: "text-blue-500 bg-blue-500/10" },
    "/#careers": { icon: Briefcase, color: "text-violet-500 bg-violet-500/10" },
    "/#hotlines": { icon: PhoneCall, color: "text-rose-500 bg-rose-500/10" },
    "/#reports": { icon: AlertTriangle, color: "text-red-500 bg-red-500/10" },
    "/#ambulance": { icon: Truck, color: "text-amber-500 bg-amber-500/10" },
    "/road-advisory/local": { icon: Compass, color: "text-amber-500 bg-amber-500/10" },
    "/#news": { icon: Newspaper, color: "text-blue-500 bg-blue-500/10" },
    "/#ordinances": { icon: Scale, color: "text-purple-500 bg-purple-500/10" },
    "/user/resident-profile": { icon: User, color: "text-slate-500 bg-slate-500/10" },
    "/user/services/requests": { icon: FileText, color: "text-blue-500 bg-blue-500/10" },
    "/user/appointment": { icon: Activity, color: "text-rose-500 bg-rose-500/10" },
    "/user/reports": { icon: Archive, color: "text-amber-500 bg-amber-500/10" },
};

function ItemIcon({ item }: { item: SearchItem }) {
    const entry = ITEM_ICONS[item.href] ?? { icon: Siren, color: "text-slate-500 bg-slate-500/10" };
    const Icon = entry.icon;
    return (
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm", entry.color)}>
            <Icon className="w-5 h-5" />
        </div>
    );
}

// Shown as quick chips when the search box is empty (like EMapandan's "Popular searches")
const POPULAR: { label: string; href: string }[] = [
    { label: "Business Permit", href: "/user/services/business-permit-appointment" },
    { label: "Cedula (CTC)", href: "/user/services/cedula-appointment" },
    { label: "Civil Registry", href: "/user/services/civil-registry" },
    { label: "Building Permit", href: "/user/services/building-permit" },
    { label: "Real Property Tax", href: "/user/services/rpt-appointment" },
    { label: "RHU Check-up", href: "/user/services/rural-health-unit" },
    { label: "Emergency Hotlines", href: "/#hotlines" },
    { label: "Ordinances", href: "/#ordinances" },
];

const GROUP_ORDER: SearchItem["group"][] = ["Services", "Pages", "Emergency", "Updates", "Account"];

interface NavSearchProps {
    themeColor: string;
    className?: string;
}

export function NavSearch({ themeColor, className }: NavSearchProps) {
    const router = useRouter();
    const pathname = usePathname();
    const { status } = useSession();
    const isAuth = status === "authenticated";

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [active, setActive] = React.useState(0);
    const [mounted, setMounted] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => setMounted(true), []);

    const results = React.useMemo(() => {
        const q = query.trim().toLowerCase();
        const pool = SEARCH_ITEMS.filter((i) => !i.authOnly || isAuth);
        if (!q) return pool.filter((i) => i.group === "Services" || i.group === "Pages");
        const terms = q.split(/\s+/);
        return pool
            .map((item) => {
                const hay = `${item.name} ${item.desc} ${item.keywords ?? ""}`.toLowerCase();
                if (!terms.every((t) => hay.includes(t))) return null;
                // name matches rank higher
                const score = item.name.toLowerCase().includes(q) ? 0 : 1;
                return { item, score };
            })
            .filter(Boolean)
            .sort((a, b) => a!.score - b!.score)
            .map((r) => r!.item);
    }, [query, isAuth]);

    // group for display, but keep a flat list for keyboard navigation
    const grouped = React.useMemo(() => {
        const map = new Map<SearchItem["group"], SearchItem[]>();
        GROUP_ORDER.forEach((g) => {
            const items = results.filter((r) => r.group === g);
            if (items.length) map.set(g, items);
        });
        return map;
    }, [results]);
    const flat = React.useMemo(() => Array.from(grouped.values()).flat(), [grouped]);

    const close = React.useCallback(() => {
        setOpen(false);
        setQuery("");
        setActive(0);
    }, []);

    const go = React.useCallback(
        (href: string) => {
            close();
            if (href.startsWith("/#") && pathname === "/") {
                const id = href.slice(2);
                window.history.pushState(null, "", `#${id}`);
                const el = document.getElementById(id);
                if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 96;
                    window.scrollTo({ top, behavior: "smooth" });
                }
                return;
            }
            router.push(href);
        },
        [close, pathname, router]
    );

    // Ctrl/Cmd + K to open, Escape to close
    React.useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setOpen((v) => !v);
            } else if (e.key === "Escape") {
                close();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [close]);

    React.useEffect(() => {
        if (open) {
            const t = setTimeout(() => inputRef.current?.focus(), 30);
            return () => clearTimeout(t);
        }
    }, [open]);

    React.useEffect(() => setActive(0), [query]);

    const onInputKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => Math.min(i + 1, Math.max(flat.length - 1, 0)));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (flat[active]) go(flat[active].href);
        }
    };

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Search"
                className={cn(
                    "h-9 rounded-xl flex items-center justify-center gap-2 text-slate-500 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all active:scale-95",
                    "w-9 2xl:w-auto 2xl:px-3.5",
                    className
                )}
            >
                <Search className="w-4 h-4" />
                <span className="hidden 2xl:inline text-[11px] font-semibold text-slate-400">
                    What are you looking for?
                </span>
            </button>

            {mounted &&
                open &&
                createPortal(
                    <div
                        className="fixed inset-0 z-[300] flex items-start justify-center px-4 pt-[12vh] bg-slate-950/50 backdrop-blur-sm"
                        onMouseDown={(e) => {
                            if (e.target === e.currentTarget) close();
                        }}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Search the portal"
                    >
                        <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-white/10 overflow-hidden">
                            {/* Input */}
                            <div className="flex items-center gap-3 px-5 h-16 border-b border-slate-100 dark:border-white/10">
                                <Search className="w-5 h-5 shrink-0" style={{ color: themeColor }} />
                                <input
                                    ref={inputRef}
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    onKeyDown={onInputKeyDown}
                                    placeholder="What are you looking for?"
                                    className="flex-1 bg-transparent outline-none text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400"
                                />
                                <button
                                    type="button"
                                    onClick={close}
                                    aria-label="Close search"
                                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Results */}
                            <div className="max-h-[50vh] overflow-y-auto p-2">
                                {!query.trim() && (
                                    <div className="px-3 pt-2 pb-3">
                                        <p className="pb-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                            Popular searches
                                        </p>
                                        <div className="flex flex-wrap gap-2">
                                            {POPULAR.map((p) => (
                                                <button
                                                    key={p.label}
                                                    type="button"
                                                    onClick={() => go(p.href)}
                                                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                                                >
                                                    <Search className="w-3 h-3" style={{ color: themeColor }} />
                                                    {p.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {flat.length === 0 ? (
                                    <div className="py-10 text-center">
                                        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                                            No results for &ldquo;{query}&rdquo;
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1">
                                            Try &ldquo;permit&rdquo;, &ldquo;cedula&rdquo;, &ldquo;hotline&rdquo; or &ldquo;news&rdquo;.
                                        </p>
                                    </div>
                                ) : (
                                    Array.from(grouped.entries()).map(([group, items]) => (
                                        <div key={group} className="mb-1">
                                            <p className="px-3 pt-2 pb-1 text-[9px] font-black uppercase tracking-widest text-slate-400">
                                                {group}
                                            </p>
                                            {items.map((item) => {
                                                const idx = flat.indexOf(item);
                                                const isActive = idx === active;
                                                return (
                                                    <button
                                                        key={item.href + item.name}
                                                        type="button"
                                                        onMouseEnter={() => setActive(idx)}
                                                        onClick={() => go(item.href)}
                                                        className={cn(
                                                            "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors",
                                                            isActive ? "bg-slate-100 dark:bg-white/10" : "hover:bg-slate-50 dark:hover:bg-white/5"
                                                        )}
                                                    >
                                                        <div className="flex items-center gap-3 min-w-0">
                                                        <ItemIcon item={item} />
                                                        <div className="flex flex-col min-w-0">
                                                            <span
                                                                className="text-xs font-black uppercase tracking-wider truncate"
                                                                style={{ color: isActive ? themeColor : undefined }}
                                                            >
                                                                <span className={isActive ? "" : "text-slate-800 dark:text-white"}>{item.name}</span>
                                                            </span>
                                                            <span className="text-[10px] text-slate-400 font-semibold truncate mt-0.5">
                                                                {item.desc}
                                                            </span>
                                                        </div>
                                                        </div>
                                                        <ArrowRight
                                                            className={cn("w-4 h-4 shrink-0 transition-opacity", isActive ? "opacity-100" : "opacity-0")}
                                                            style={{ color: themeColor }}
                                                        />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Footer hint */}
                            <div className="hidden sm:flex items-center justify-between px-5 py-2.5 border-t border-slate-100 dark:border-white/10 text-[10px] font-semibold text-slate-400">
                                <span className="flex items-center gap-1.5">
                                    <CornerDownLeft className="w-3 h-3" /> to open
                                </span>
                                <span>&uarr; &darr; to move &middot; Esc to close &middot; Ctrl+K to search</span>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}
