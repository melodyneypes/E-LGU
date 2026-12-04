"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
    Shield, Menu, X, LogIn, LogOut, Home,
    ChevronDown, ChevronRight, Briefcase, Sun, Moon,
    Newspaper, PhoneCall, Info,
    Compass, MapPin, Globe, Activity, Archive,
    Building2, Hammer, CreditCard, FileText, User,
    AlertTriangle, Siren, Truck, Scale, FileCheck, HardHat, ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { logoutToLogin } from "@/components/auth/logout-to-login";
import { useTheme } from "next-themes";
import { useBarangay } from "@/components/providers/BarangayProvider";
import { BarangaySelectionModal } from "@/components/shared/BarangaySelectionModal";
import { getTransactionTypes } from "@/app/admin/transactions/actions";
import lguConfig from "@/config/lgu.config.json";
import { configuredBarangays } from "@/lib/utils/lgu";
import { NavSearch } from "@/components/layout/NavSearch";

interface NavbarProps {
    logoUrl?: string;
    brandWord1?: string;
    brandWord2?: string;
    themeColor?: string;
    barangays?: string[];
    isMaintenanceActive?: boolean;
}

const NAV_TL: Record<string, string> = {
    "Home": "Tahanan",
    "About": "Tungkol sa Amin",
    "Services": "Mga Serbisyo",
    "Updates": "Mga Balita",
    "Careers": "Mga Trabaho",
    "Citizens Charter": "Karta ng Mamamayan",
    "Emergency": "Emerhensiya",
    "My Profile": "Aking Profile",
    "My Applications": "Aking mga Aplikasyon",
    "My Appointments": "Aking mga Appointment",
    "My Reports": "Aking mga Ulat",
    "Log out": "Mag-log out",
    "Dark Mode": "Madilim na Mode",
    "Light Mode": "Maliwanag na Mode",
    "Jurisdiction": "Nasasakupan",
    "All Barangays": "Lahat ng Barangay",
    "Smart Municipality": "Matalinong Munisipalidad",
    "Access Resident Hub": "Pumasok sa Resident Hub",
    "Login": "Mag-login",
    "Language": "Wika",
};
export function Navbar({ isMaintenanceActive = false }: NavbarProps) {
    const barangays = configuredBarangays;
    const themeColor = lguConfig.theme.primary;
    const logoUrl = lguConfig.assets.logo;
    const brandWord1 = lguConfig.identity.brandWord1;
    const brandWord2 = lguConfig.identity.brandWord2;
    const { data: session, status } = useSession();
    const pathname = usePathname();
    const [isOpen, setIsOpen] = React.useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
    const [isBarangayModalOpen, setIsBarangayModalOpen] = React.useState(false);
    const [isServicesHovered, setIsServicesHovered] = React.useState(false);
    const [isBuildingSubHovered, setIsBuildingSubHovered] = React.useState(false);
    const [isMobileServicesOpen, setIsMobileServicesOpen] = React.useState(false);
    const [isMobileBuildingPermitsOpen, setIsMobileBuildingPermitsOpen] = React.useState(false);
    const [isEmergencyHovered, setIsEmergencyHovered] = React.useState(false);
    const [isMobileEmergencyOpen, setIsMobileEmergencyOpen] = React.useState(false);
    const [isUpdatesHovered, setIsUpdatesHovered] = React.useState(false);
    const [isMobileUpdatesOpen, setIsMobileUpdatesOpen] = React.useState(false);
    const { selectedBarangay } = useBarangay();
    const [lang, setLang] = React.useState<"en" | "tl">("en");
    React.useEffect(() => {
        try {
            const saved = localStorage.getItem("elgu-lang");
            if (saved === "en" || saved === "tl") setLang(saved);
        } catch {}
    }, []);
    const changeLang = (l: "en" | "tl") => {
        setLang(l);
        try { localStorage.setItem("elgu-lang", l); } catch {}
    };
    const tr = (text: string) => (lang === "tl" ? (NAV_TL[text] ?? text) : text);
    const { scrollY } = useScroll();
    const isTransparentNavPage = pathname === "/";

    const emergencyItems = React.useMemo(() => [
        {
            name: "Emergency Hotlines",
            href: "/#hotlines",
            desc: "24/7 Police, Fire, RHU & MDRRMO Direct Response",
            icon: PhoneCall,
            color: "text-rose-500 bg-rose-500/10"
        },
        {
            name: "Submit Incident Report",
            href: "/#reports",
            desc: "Citizen Incident, Hazard & Emergency Reporting",
            icon: AlertTriangle,
            color: "text-red-500 bg-red-500/10"
        },
        {
            name: "Ambulance & Dispatch",
            href: "/#ambulance",
            desc: "Municipal Fleet Readiness & Transport",
            icon: Truck,
            color: "text-amber-500 bg-amber-500/10"
        },
        {
            name: "Live Road Advisory",
            href: "/road-advisory/local",
            desc: "Active Road Closures, Floodings & Detours",
            icon: Compass,
            color: "text-amber-500 bg-amber-500/10"
        }
    ], []);

    const buildingSubPermits = React.useMemo(() => [
        {
            name: "Building Permit",
            href: "/user/services/building-permit",
            desc: "Construction & Electrical Permits",
            icon: Hammer,
            color: "text-amber-500 bg-amber-500/10"
        },
        {
            name: "Occupancy Permit",
            href: "/user/services/occupancy",
            desc: "Occupancy Permits & Clearances",
            icon: FileCheck,
            color: "text-cyan-500 bg-cyan-500/10"
        },
        {
            name: "Fencing Permit",
            href: "/user/services/fencing-permit",
            desc: "Perimeter & Enclosure Permits",
            icon: Shield,
            color: "text-cyan-500 bg-cyan-500/10"
        },
        {
            name: "Demolition Permit",
            href: "/user/services/demolition-permit",
            desc: "Structure Removal & Site Clearing",
            icon: AlertTriangle,
            color: "text-rose-500 bg-rose-500/10"
        }
    ], []);

    const serviceCategories = React.useMemo(() => [
        { name: "Civil Registry", href: "/user/services/civil-registry", desc: "Birth, Marriage, Death Certs & Endorsements", icon: FileText, color: "text-blue-500 bg-blue-500/10" },
        { name: "Business Permit", href: "/user/services/business-permit-appointment", desc: "Apply for New Business & Renewal Permits", icon: Building2, color: "text-cyan-500 bg-cyan-500/10" },
        {
            name: "Engineering Permits",
            href: "/user/services/building-permit",
            desc: "Building, Occupancy, Fencing & Demolition",
            icon: HardHat,
            color: "text-amber-500 bg-amber-500/10",
            hasSubmenu: true,
            subItems: buildingSubPermits
        },
        { name: "Cedula (CTC)", href: "/user/services/cedula-appointment", desc: "Community Tax Certificate Issuance", icon: CreditCard, color: "text-indigo-500 bg-indigo-500/10" },
        { name: "Real Property Tax (RPT)", href: "/user/services/rpt-appointment", desc: "Amilyar Payment & Tax Clearance", icon: Building2, color: "text-purple-500 bg-purple-500/10" },
        { name: "Rural Health Unit (RHU)", href: "/user/services/rural-health-unit", desc: "Medical Check-up & Clinical Consultation", icon: Activity, color: "text-rose-500 bg-rose-500/10" },
        { name: "POSO Portal", href: "/poso/portal", desc: "Traffic Violations & Citation Inquiries", icon: ShieldAlert, color: "text-cyan-500 bg-cyan-500/10" },
    ], [buildingSubPermits]);

    const updatesItems = React.useMemo(() => [
        {
            name: "News & Announcements",
            href: "/#news",
            desc: "Latest bulletins, announcements & news",
            icon: Newspaper,
            color: "text-blue-500 bg-blue-500/10"
        },
        {
            name: "Ordinances & Resolutions",
            href: "/#ordinances",
            desc: "Official local laws, policies & SB resolutions",
            icon: Scale,
            color: "text-purple-500 bg-purple-500/10"
        }
    ], []);

    const [activeCategories, setActiveCategories] = React.useState<string[]>([
        "Civil Registry",
        "Business Permit",
        "Engineering Permits",
        "Cedula (CTC)",
        "Real Property Tax (RPT)",
        "Rural Health Unit (RHU)"
    ]);

    React.useEffect(() => {
        getTransactionTypes().then((res) => {
            if (res.success && res.data) {
                const activeCodes = res.data.map((t: any) => t.code as string);
                const categoriesToShow: string[] = [];

                if (activeCodes.some(code => code.startsWith("LCR_"))) {
                    categoriesToShow.push("Civil Registry");
                }
                if (activeCodes.some(code => code.startsWith("BUSINESS_PERMIT"))) {
                    categoriesToShow.push("Business Permit");
                }
                if (activeCodes.some(code => code.startsWith("BUILDING_PERMIT") || code.startsWith("OCCUPANCY") || code.startsWith("FENCING") || code.startsWith("DEMOLITION")) || true) {
                    categoriesToShow.push("Engineering Permits");
                }
                if (activeCodes.some(code => code.startsWith("CEDULA"))) {
                    categoriesToShow.push("Cedula (CTC)");
                }
                if (activeCodes.some(code => code.startsWith("RPT_")) || true) {
                    categoriesToShow.push("Real Property Tax (RPT)");
                }
                if (activeCodes.some(code => code.startsWith("RHU_")) || true) {
                    categoriesToShow.push("Rural Health Unit (RHU)");
                }
                categoriesToShow.push("POSO Portal");

                setActiveCategories(categoriesToShow);
            }
        }).catch((err) => {
            console.error("Failed to load active categories for Navbar dropdown:", err);
        });
    }, []);

    const displayedCategories = React.useMemo(() => {
        return serviceCategories.filter(cat => activeCategories.includes(cat.name));
    }, [activeCategories, serviceCategories]);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    const backgroundColor = useTransform(
        scrollY,
        [0, 60],
        [isTransparentNavPage ? "rgba(255, 255, 255, 0)" : "rgba(255, 255, 255, 0.95)", "rgba(255, 255, 255, 0.95)"]
    );

    const darkBackgroundColor = useTransform(
        scrollY,
        [0, 60],
        [isTransparentNavPage ? "rgba(10, 12, 16, 0)" : "rgba(10, 12, 16, 0.95)", "rgba(10, 12, 16, 0.95)"]
    );

    const backdropBlur = useTransform(
        scrollY,
        [0, 60],
        [isTransparentNavPage ? "blur(0px)" : "blur(20px)", "blur(20px)"]
    );

    const color = useTransform(
        scrollY,
        [0, 60],
        [isTransparentNavPage ? "rgba(255, 255, 255, 1)" : "rgba(15, 23, 42, 1)", "rgba(15, 23, 42, 1)"]
    );

    const darkColor = useTransform(
        scrollY,
        [0, 60],
        ["rgba(255, 255, 255, 1)", "rgba(255, 255, 255, 1)"]
    );

    const shadow = useTransform(
        scrollY,
        [0, 60],
        [isTransparentNavPage ? "none" : "0 4px 30px -10px rgba(0, 0, 0, 0.1)", "0 4px 30px -10px rgba(0, 0, 0, 0.1)"]
    );

    const borderOpacity = useTransform(scrollY, [0, 60], [isTransparentNavPage ? 0 : 1, 1]);

    const isAuth = status === "authenticated";
    const [activeSection, setActiveSection] = React.useState("");

    // EFFECT 1: Immediately sync active state from URL hash when pathname changes.
    // This handles cross-page navigation (e.g., /about → /#services) where
    // IntersectionObserver can't fire because sections haven't mounted yet.
    React.useEffect(() => {
        if (pathname === "/") {
            const hash = window.location.hash;
            if (hash) {
                setActiveSection(hash);
            }
        } else {
            setActiveSection("");
        }
    }, [pathname]);

    // EFFECT 2: IntersectionObserver for scroll-based active detection.
    // Handles same-page scrolling. Uses a retry loop because sections are
    // nextDynamic (lazy loaded) and may not exist in DOM immediately.
    React.useEffect(() => {
        if (pathname !== "/") return;

        const sectionIds = ["services", "tourism", "news", "ordinances", "careers", "hotlines", "reports", "ambulance"];
        const observers: IntersectionObserver[] = [];
        let retryTimer: ReturnType<typeof setTimeout>;

        const attachObservers = (attempt = 0) => {
            sectionIds.forEach((id) => {
                if (observers.some((o) => (o as any).__id === id)) return;
                const el = document.getElementById(id);
                if (!el) return;
                const observer = new IntersectionObserver(
                    ([entry]) => {
                        if (entry.isIntersecting) {
                            setActiveSection(`#${id}`);
                        }
                    },
                    { threshold: 0.25, rootMargin: "-96px 0px 0px 0px" }
                );
                (observer as any).__id = id;
                observer.observe(el);
                observers.push(observer);
            });

            const allFound = sectionIds.every((id) => document.getElementById(id));
            if (!allFound && attempt < 5) {
                retryTimer = setTimeout(() => attachObservers(attempt + 1), 500);
            }
        };

        attachObservers();

        return () => {
            observers.forEach((obs) => obs.disconnect());
            clearTimeout(retryTimer);
        };
    }, [pathname]);

    // Smart active link detection
    const isLinkActive = (href: string): boolean => {
        if (href === "/#hotlines") {
            return pathname === "/" && (activeSection === "#hotlines" || activeSection === "#reports" || activeSection === "#ambulance");
        }
        if (href === "/#news") {
            return pathname === "/" && (activeSection === "#news" || activeSection === "#ordinances");
        }
        if (href.startsWith("/#")) {
            return pathname === "/" && activeSection === href.slice(1);
        }
        if (href === "/") return pathname === "/" && activeSection === "";
        return pathname === href || pathname.startsWith(href + "/");
    };

    // Scroll to section or navigate to page
    const handleNavClick = (e: React.MouseEvent, href: string) => {
        if (!href.startsWith("/#")) return;
        if (pathname !== "/") return; // Allow default Link behavior if not on homepage

        const id = href.slice(2).split("?")[0];
        e.preventDefault();
        window.history.pushState(null, "", `#${id}`);
        setActiveSection(`#${id}`);

        let attempts = 0;
        const maxAttempts = 15;
        const delays = [0, 50, 150, 300, 500, 700, 1000, 1300, 1600, 2000];

        const scrollToTarget = () => {
            const el = document.getElementById(id);
            if (el) {
                const navbarHeight = 96;
                const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
                window.scrollTo({ top, behavior: "smooth" });
                return;
            }
            if (attempts < maxAttempts) {
                setTimeout(scrollToTarget, delays[attempts] || 300);
                attempts++;
            }
        };

        scrollToTarget();
    };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const userRole = (session?.user as { role?: string })?.role;
    const userName = session?.user?.name || "Member";
    const userEmail = session?.user?.email || "";

    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    // Close dropdown when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        setIsDropdownOpen(false);
        setIsOpen(false);
        localStorage.removeItem("selectedBarangay");
        await logoutToLogin();
    };

    // Prevent body scroll when mobile menu is open
    React.useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    // Main nav links (no auth-specific links — those go in the dropdown)
    const mainLinks = [
        { name: "Home", href: "/", icon: Home },
        { name: "About", href: "/about", icon: Info },
        { name: "Services", href: "/#services", icon: Briefcase },
        { name: "Updates", href: "/#news", icon: Newspaper },
        { name: "Careers", href: "/#careers", icon: Briefcase },
        { name: "Citizens Charter", href: "/user/citizens-charter", icon: FileText },
        { name: "Emergency", href: "/#hotlines", icon: Siren },
    ];

    // Dropdown-specific links (only shown when authenticated)
    const userDropdownLinks = [
        { name: "My Profile", href: "/user/resident-profile", icon: User },
        { name: "My Applications", href: "/user/services/requests", icon: FileText },
        { name: "My Appointments", href: "/user/appointment", icon: Activity },
        { name: "My Reports", href: "/user/reports", icon: Archive },
    ];

    const activeTheme = mounted ? resolvedTheme : "light";
    const isDark = activeTheme === "dark";

    return (
        <motion.header
            style={{
                backgroundColor: isDark ? darkBackgroundColor : backgroundColor,
                backdropFilter: backdropBlur,
                boxShadow: shadow,
            }}
            className={cn(
                "fixed left-0 right-0 z-[100] transition-colors duration-300",
                isMaintenanceActive ? "top-10 sm:top-12 md:top-14" : "top-0"
            )}
        >
            <motion.div
                style={{ opacity: borderOpacity }}
                className="absolute inset-x-0 bottom-0 h-px bg-slate-200/50 dark:bg-white/5"
            />
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 md:h-24 flex items-center justify-between gap-2 sm:gap-4">

                {/* ── Logo ── */}
                <Link href={selectedBarangay && selectedBarangay !== "All" ? `/?barangay=${selectedBarangay}` : "/"} className="flex items-center gap-2 sm:gap-3 group shrink-0">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg overflow-hidden relative"
                        style={{ backgroundColor: themeColor, boxShadow: `0 10px 15px -3px ${themeColor}33` }}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={logoUrl || lguConfig.assets.logo}
                            alt="E-LGU Logo"
                            onError={(e) => {
                                const target = e.currentTarget;
                                target.style.display = "none";
                                const fallback = target.nextElementSibling as HTMLElement | null;
                                if (fallback) fallback.style.display = "flex";
                            }}
                            className="w-full h-full object-contain p-1"
                        />
                        <div className="hidden w-full h-full items-center justify-center">
                            <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.div>
                    <div className="flex flex-col">
                        <motion.span
                            style={{ color: isDark ? darkColor : color }}
                            className="text-lg sm:text-2xl font-black uppercase tracking-tighter italic leading-none"
                        >
                            {brandWord1}<span style={{ color: themeColor }}>{brandWord2}</span>
                        </motion.span>
                        <motion.span
                            style={{ opacity: useTransform(scrollY, [0, 80], [0.7, 0.4]) }}
                            className="text-[7px] sm:text-[10px] uppercase font-bold tracking-[0.2em] mt-0.5 hidden sm:block text-slate-400 dark:text-slate-500"
                        >{tr("Smart Municipality")}</motion.span>
                    </div>
                </Link>

                {/* ── Desktop Navigation ── */}
                <nav className="hidden lg:flex items-center gap-0.5 bg-white/5 dark:bg-black/5 p-1 rounded-full backdrop-blur-sm">
                    {/* Jurisdiction Switcher */}
                    <button
                        onClick={() => setIsBarangayModalOpen(true)}
                        className="relative px-3 xl:px-5 py-2 group overflow-hidden flex items-center gap-1.5 transition-all hover:bg-slate-50 dark:hover:bg-white/5 rounded-full"
                    >
                        <motion.span
                            style={{ color: selectedBarangay !== "All" ? themeColor : (isDark ? darkColor : color) }}
                            className="inline-flex shrink-0"
                        >
                            <MapPin className="w-3.5 h-3.5" />
                        </motion.span>
                        <div className="flex flex-col items-start leading-none">
                            <span className="text-[8px] font-black uppercase text-slate-400 tracking-wider">{tr("Jurisdiction")}</span>
                            <motion.span
                                className="text-[10px] xl:text-[11px] font-bold uppercase tracking-wider"
                                style={{ color: selectedBarangay !== "All" ? themeColor : (isDark ? darkColor : color) }}
                            >
                                {selectedBarangay === "All" ? tr("All Barangays") : selectedBarangay}
                            </motion.span>
                        </div>
                    </button>

                    <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-1" />

                    {/* Main nav links */}
                    {mainLinks.map((link) => {
                        const isActive = isLinkActive(link.href);
                        if (link.name === "Services") {
                            return (
                                <div
                                    key={link.name}
                                    className="relative group/services"
                                    onMouseEnter={() => setIsServicesHovered(true)}
                                    onMouseLeave={() => {
                                        setIsServicesHovered(false);
                                        setIsBuildingSubHovered(false);
                                    }}
                                >
                                    <button
                                        type="button"
                                        className="relative px-3 xl:px-4 py-2.5 pb-3 group overflow-hidden rounded-full flex items-center gap-1 xl:gap-1.5 transition-colors duration-200"
                                        style={{ color: isActive ? themeColor : undefined }}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 rounded-full -z-0"
                                                style={{ backgroundColor: `${themeColor}18` }}
                                                initial={false}
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                        <motion.div
                                            style={{ color: isActive ? themeColor : (isDark ? darkColor : color) }}
                                            className="relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 whitespace-nowrap"
                                        >
                                            <link.icon
                                                className={cn(
                                                    "w-3.5 h-3.5 transition-all duration-200",
                                                    isActive ? "opacity-100 scale-110" : "opacity-60 group-hover/services:opacity-100"
                                                )}
                                            />
                                            <span>
                                                {tr(link.name)}
                                            </span>
                                            <ChevronDown className="w-3 h-3 text-slate-400 transition-transform duration-355 group-hover/services:rotate-180" />
                                        </motion.div>
                                    </button>

                                    <AnimatePresence>
                                        {isServicesHovered && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                                                transition={{ duration: 0.2, ease: "easeOut" }}
                                                className="absolute left-1/2 -translate-x-1/2 top-[80%] pt-4 z-[120]"
                                            >
                                                <div
                                                    className="w-[340px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-[2rem] shadow-2xl p-3 grid grid-cols-1 gap-1.5"
                                                    style={{ boxShadow: "0 30px 60px -15px rgba(0,0,0,0.15)" }}
                                                >
                                                    {displayedCategories.map((cat: any) => {
                                                        if (cat.hasSubmenu) {
                                                            return (
                                                                <div
                                                                    key={cat.name}
                                                                    className="relative"
                                                                    onMouseEnter={() => setIsBuildingSubHovered(true)}
                                                                    onMouseLeave={() => setIsBuildingSubHovered(false)}
                                                                >
                                                                    <div
                                                                        className={cn(
                                                                            "flex items-center justify-between p-3.5 rounded-2xl transition-colors cursor-pointer group/item",
                                                                            isBuildingSubHovered
                                                                                ? "bg-amber-500/10 dark:bg-amber-500/15"
                                                                                : "hover:bg-slate-50 dark:hover:bg-white/5"
                                                                        )}
                                                                    >
                                                                        <div className="flex items-center gap-3.5">
                                                                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover/item:scale-105 shadow-sm", cat.color)}>
                                                                                <cat.icon className="w-5 h-5" />
                                                                            </div>
                                                                            <div className="flex flex-col text-left">
                                                                                <span className="text-[10px] xl:text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                                    {cat.name}
                                                                                </span>
                                                                                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-1 leading-tight uppercase italic">
                                                                                    {cat.desc}
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                        <ChevronRight
                                                                            className={cn(
                                                                                "w-4 h-4 transition-all shrink-0 ml-1",
                                                                                isBuildingSubHovered ? "text-amber-500 translate-x-1" : "text-slate-400 group-hover/item:text-amber-500 group-hover/item:translate-x-0.5"
                                                                            )}
                                                                        />
                                                                    </div>

                                                                    {/* Side Submenu Panel (Directly aligned with this source item) */}
                                                                    <AnimatePresence>
                                                                        {isBuildingSubHovered && (
                                                                            <motion.div
                                                                                initial={{ opacity: 0, x: -8, scale: 0.96 }}
                                                                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                                                                exit={{ opacity: 0, x: -8, scale: 0.96 }}
                                                                                transition={{ duration: 0.15, ease: "easeOut" }}
                                                                                style={{ position: "absolute", left: "100%", top: "-8px" }}
                                                                                className="pl-3.5 w-[344px] z-[130]"
                                                                            >
                                                                                <div
                                                                                    className="w-[330px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-[2rem] shadow-2xl p-3 grid grid-cols-1 gap-1.5 backdrop-blur-xl"
                                                                                    style={{ boxShadow: "0 30px 60px -15px rgba(0,0,0,0.2)" }}
                                                                                >
                                                                                    <div className="px-3 py-1.5 border-b border-slate-100 dark:border-white/5 mb-1 flex items-center justify-between">
                                                                                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                                                                            Engineering Clearances
                                                                                        </span>
                                                                                    </div>
                                                                                    {buildingSubPermits.map((sub: any) => (
                                                                                        <Link
                                                                                            key={sub.name}
                                                                                            href={sub.href}
                                                                                            onClick={() => {
                                                                                                setIsServicesHovered(false);
                                                                                                setIsBuildingSubHovered(false);
                                                                                            }}
                                                                                            className="flex items-center gap-3.5 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group/subitem"
                                                                                        >
                                                                                            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover/subitem:scale-105 shadow-sm", sub.color)}>
                                                                                                <sub.icon className="w-4 h-4" />
                                                                                            </div>
                                                                                            <div className="flex flex-col text-left">
                                                                                                <span className="text-[10px] xl:text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                                                    {sub.name}
                                                                                                </span>
                                                                                                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-1 leading-tight uppercase italic">
                                                                                                    {sub.desc}
                                                                                                </span>
                                                                                            </div>
                                                                                        </Link>
                                                                                    ))}
                                                                                </div>
                                                                            </motion.div>
                                                                        )}
                                                                    </AnimatePresence>
                                                                </div>
                                                            );
                                                        }

                                                        return (
                                                            <Link
                                                                key={cat.name}
                                                                href={cat.href}
                                                                onMouseEnter={() => setIsBuildingSubHovered(false)}
                                                                onClick={() => {
                                                                    setIsServicesHovered(false);
                                                                    setIsBuildingSubHovered(false);
                                                                }}
                                                                className="flex items-center gap-3.5 p-3.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group/item"
                                                            >
                                                                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover/item:scale-105 shadow-sm", cat.color)}>
                                                                    <cat.icon className="w-5 h-5" />
                                                                </div>
                                                                <div className="flex flex-col text-left">
                                                                    <span className="text-[10px] xl:text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                        {cat.name}
                                                                    </span>
                                                                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-1 leading-tight uppercase italic">
                                                                        {cat.desc}
                                                                    </span>
                                                                </div>
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        }

                        if (link.name === "Emergency") {
                            return (
                                <div
                                    key={link.name}
                                    className="relative group/emergency"
                                    onMouseEnter={() => setIsEmergencyHovered(true)}
                                    onMouseLeave={() => setIsEmergencyHovered(false)}
                                >
                                    <button
                                        type="button"
                                        className="relative px-3 xl:px-4 py-2.5 pb-3 group overflow-hidden rounded-full flex items-center gap-1 xl:gap-1.5 transition-colors duration-200"
                                        style={{ color: isActive ? themeColor : undefined }}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 rounded-full -z-0"
                                                style={{ backgroundColor: `${themeColor}18` }}
                                                initial={false}
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                        <motion.div
                                            style={{ color: isActive ? themeColor : (isDark ? darkColor : color) }}
                                            className="relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 whitespace-nowrap"
                                        >
                                            <link.icon
                                                className={cn(
                                                    "w-3.5 h-3.5 transition-all duration-200",
                                                    isActive ? "opacity-100 scale-110 text-rose-500" : "opacity-70 group-hover/emergency:text-rose-500 group-hover/emergency:opacity-100"
                                                )}
                                            />
                                            <span>
                                                {tr(link.name)}
                                            </span>
                                            <ChevronDown className="w-3 h-3 text-slate-400 transition-transform duration-355 group-hover/emergency:rotate-180" />
                                        </motion.div>
                                    </button>

                                    <AnimatePresence>
                                        {isEmergencyHovered && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                                                transition={{ duration: 0.2, ease: "easeOut" }}
                                                className="absolute right-0 top-[80%] pt-4 w-[340px] z-[120]"
                                            >
                                                <div
                                                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-[2rem] shadow-2xl overflow-hidden p-3 grid grid-cols-1 gap-1.5"
                                                    style={{ boxShadow: "0 30px 60px -15px rgba(0,0,0,0.15)" }}
                                                >
                                                    {emergencyItems.map((item) => (
                                                        <Link
                                                            key={item.name}
                                                            href={item.href}
                                                            onClick={(e) => {
                                                                if (item.href.startsWith("/#")) {
                                                                    handleNavClick(e, item.href);
                                                                }
                                                                setIsEmergencyHovered(false);
                                                            }}
                                                            className="flex items-center gap-3.5 p-3.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group/item"
                                                        >
                                                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover/item:scale-105 shadow-sm", item.color)}>
                                                                <item.icon className="w-5 h-5" />
                                                            </div>
                                                            <div className="flex flex-col text-left">
                                                                <span className="text-[10px] xl:text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                    {item.name}
                                                                </span>
                                                                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-1 leading-tight uppercase italic">
                                                                    {item.desc}
                                                                </span>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        }

                        if (link.name === "Updates") {
                            return (
                                <div
                                    key={link.name}
                                    className="relative group/updates"
                                    onMouseEnter={() => setIsUpdatesHovered(true)}
                                    onMouseLeave={() => setIsUpdatesHovered(false)}
                                >
                                    <button
                                        type="button"
                                        className="relative px-3 xl:px-4 py-2.5 pb-3 group overflow-hidden rounded-full flex items-center gap-1 xl:gap-1.5 transition-colors duration-200"
                                        style={{ color: isActive ? themeColor : undefined }}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 rounded-full -z-0"
                                                style={{ backgroundColor: `${themeColor}18` }}
                                                initial={false}
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                        <motion.div
                                            style={{ color: isActive ? themeColor : (isDark ? darkColor : color) }}
                                            className="relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 whitespace-nowrap"
                                        >
                                            <link.icon
                                                className={cn(
                                                    "w-3.5 h-3.5 transition-all duration-200",
                                                    isActive ? "opacity-100 scale-110" : "opacity-60 group-hover/updates:opacity-100"
                                                )}
                                            />
                                            <span>
                                                {tr(link.name)}
                                            </span>
                                            <ChevronDown className="w-3 h-3 text-slate-400 transition-transform duration-355 group-hover/updates:rotate-180" />
                                        </motion.div>
                                    </button>

                                    <AnimatePresence>
                                        {isUpdatesHovered && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                                                transition={{ duration: 0.2, ease: "easeOut" }}
                                                className="absolute left-1/2 -translate-x-1/2 top-[80%] pt-4 w-[340px] z-[120]"
                                            >
                                                <div
                                                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-[2rem] shadow-2xl overflow-hidden p-3 grid grid-cols-1 gap-1.5"
                                                    style={{ boxShadow: "0 30px 60px -15px rgba(0,0,0,0.15)" }}
                                                >
                                                    {updatesItems.map((item) => (
                                                        <Link
                                                            key={item.name}
                                                            href={item.href}
                                                            onClick={(e) => {
                                                                if (item.href.startsWith("/#")) {
                                                                    handleNavClick(e, item.href);
                                                                }
                                                                setIsUpdatesHovered(false);
                                                            }}
                                                            className="flex items-center gap-3.5 p-3.5 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group/item"
                                                        >
                                                            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover/item:scale-105 shadow-sm", item.color)}>
                                                                <item.icon className="w-5 h-5" />
                                                            </div>
                                                            <div className="flex flex-col text-left">
                                                                <span className="text-[10px] xl:text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                    {item.name}
                                                                </span>
                                                                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-1 leading-tight uppercase italic text-left">
                                                                    {item.desc}
                                                                </span>
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className={cn("relative px-3 xl:px-4 py-2.5 pb-3 group overflow-hidden rounded-full", link.name === "Home" && "hidden 2xl:block")}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 rounded-full -z-0"
                                        style={{ backgroundColor: `${themeColor}18` }}
                                        initial={false}
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <motion.div
                                    className="relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 transition-colors duration-200 whitespace-nowrap"
                                    style={{ color: isActive ? themeColor : (isDark ? darkColor : color) }}
                                >
                                    <link.icon
                                        className={cn(
                                            "w-3 h-3 xl:w-3.5 xl:h-3.5 transition-all duration-200",
                                            isActive ? "opacity-100 scale-110" : "opacity-60 group-hover:opacity-100"
                                        )}
                                    />
                                    <span className="group-hover:opacity-80 transition-opacity">
                                        {tr(link.name)}
                                    </span>
                                </motion.div>
                                {/* Active bottom indicator */}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeIndicator"
                                        className="absolute bottom-1 left-1/2 -translate-x-1/2 h-[3px] w-5 rounded-full"
                                        style={{ backgroundColor: themeColor }}
                                        initial={false}
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* ── Desktop Right Actions ── */}
                <div className="hidden lg:flex items-center gap-2 shrink-0">
                    <NavSearch themeColor={themeColor} />
                    {isAuth ? (
                        /* ── User Avatar Dropdown ── */
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setIsDropdownOpen((v) => !v)}
                                className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 pl-1.5 pr-3 py-1.5 rounded-2xl hover:border-slate-300 dark:hover:border-white/20 transition-all active:scale-95"
                            >
                                {/* Avatar */}
                                <div
                                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[11px] font-black uppercase shadow-sm"
                                    style={{ backgroundColor: themeColor }}
                                >
                                    {userName.charAt(0)}
                                </div>
                                <div className="flex flex-col items-start">
                                    <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 leading-none">Member</span>
                                    <span className="text-[11px] font-bold text-slate-900 dark:text-white truncate max-w-[90px] leading-tight">{userName}</span>
                                </div>
                                <ChevronDown
                                    className={cn(
                                        "w-3.5 h-3.5 text-slate-400 transition-transform duration-300",
                                        isDropdownOpen && "rotate-180"
                                    )}
                                />
                            </button>

                            {/* Dropdown Panel */}
                            <AnimatePresence>
                                {isDropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                                        transition={{ type: "spring", damping: 28, stiffness: 400 }}
                                        className="absolute right-0 top-[calc(100%+10px)] w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-white/10 overflow-hidden z-50"
                                        style={{ boxShadow: "0 20px 60px -10px rgba(0,0,0,0.2)" }}
                                    >
                                        {/* Header */}
                                        <div className="px-4 py-3 border-b border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/5">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black uppercase text-sm shadow-md"
                                                    style={{ backgroundColor: themeColor, boxShadow: `0 4px 12px ${themeColor}50` }}
                                                >
                                                    {userName.charAt(0)}
                                                </div>
                                                <div className="flex flex-col overflow-hidden">
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">Authenticated</span>
                                                    <span className="text-sm font-bold text-slate-900 dark:text-white truncate">{userName}</span>
                                                    <span className="text-[10px] text-slate-400 truncate">{userEmail}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Menu Items */}
                                        <div className="py-2">
                                            {/* Theme Toggle Row */}
                                            <div className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    {isDark
                                                        ? <Moon className="w-4 h-4 text-slate-400" />
                                                        : <Sun className="w-4 h-4 text-slate-400" />
                                                    }
                                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                                        {tr(isDark ? "Dark Mode" : "Light Mode")}
                                                    </span>
                                                </div>
                                                {/* Toggle Switch */}
                                                <button
                                                    onClick={() => setTheme(isDark ? "light" : "dark")}
                                                    className={cn(
                                                        "w-10 h-5.5 rounded-full relative transition-all duration-300 flex items-center px-0.5",
                                                        isDark ? "bg-slate-700" : "bg-slate-200"
                                                    )}
                                                    style={isDark ? { backgroundColor: `${themeColor}80` } : undefined}
                                                >
                                                    <motion.div
                                                        layout
                                                        className="w-4 h-4 rounded-full bg-white shadow-sm"
                                                        animate={{ x: isDark ? 18 : 0 }}
                                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                                    />
                                                </button>
                                            </div>

                                            <div className="h-px bg-slate-100 dark:bg-white/5 mx-3 my-1" />

                                            {/* Language */}
                                            <div className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <Globe className="w-4 h-4 text-slate-400" />
                                                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{tr("Language")}</span>
                                                </div>
                                                <div className="flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 p-0.5">
                                                    {(["en", "tl"] as const).map((l) => (
                                                        <button
                                                            key={l}
                                                            type="button"
                                                            onClick={() => changeLang(l)}
                                                            className={cn("px-2.5 py-1 rounded-full text-[10px] font-black uppercase", lang === l ? "text-white" : "text-slate-500")}
                                                            style={lang === l ? { backgroundColor: themeColor } : undefined}
                                                        >
                                                            {l}
                                                        </button>
                                                    ))}
                                                    <span title="Pangasinan translation is pending native-speaker review" className="px-2.5 py-1 text-[10px] font-black uppercase text-slate-300 dark:text-slate-600 cursor-not-allowed">PAG</span>
                                                </div>
                                            </div>

                                            {/* My Profile */}
                                            <Link
                                                href="/user/resident-profile"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className={cn(
                                                    "flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group",
                                                    isLinkActive("/user/resident-profile") && "bg-slate-50 dark:bg-white/5"
                                                )}
                                            >
                                                <User
                                                    className="w-4 h-4 transition-colors"
                                                    style={{ color: isLinkActive("/user/resident-profile") ? themeColor : undefined }}
                                                />
                                                <span
                                                    className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
                                                    style={{ color: isLinkActive("/user/resident-profile") ? themeColor : undefined }}
                                                >{tr("My Profile")}</span>
                                                {isLinkActive("/user/resident-profile") && (
                                                    <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeColor }} />
                                                )}
                                            </Link>

                                            {/* My Applications */}
                                            <Link
                                                href="/user/services/requests"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className={cn(
                                                    "flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group",
                                                    isLinkActive("/user/services/requests") && "bg-slate-50 dark:bg-white/5"
                                                )}
                                            >
                                                <FileText
                                                    className="w-4 h-4 transition-colors"
                                                    style={{ color: isLinkActive("/user/services/requests") ? themeColor : undefined }}
                                                />
                                                <span
                                                    className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
                                                    style={{ color: isLinkActive("/user/services/requests") ? themeColor : undefined }}
                                                >{tr("My Applications")}</span>
                                                {isLinkActive("/user/services/requests") && (
                                                    <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeColor }} />
                                                )}
                                            </Link>

                                            {/* My Appointments */}
                                            <Link
                                                href="/user/appointment"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className={cn(
                                                    "flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group",
                                                    isLinkActive("/user/appointment") && "bg-slate-50 dark:bg-white/5"
                                                )}
                                            >
                                                <Activity
                                                    className="w-4 h-4 transition-colors"
                                                    style={{ color: isLinkActive("/user/appointment") ? themeColor : undefined }}
                                                />
                                                <span
                                                    className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
                                                    style={{ color: isLinkActive("/user/appointment") ? themeColor : undefined }}
                                                >{tr("My Appointments")}</span>
                                                {isLinkActive("/user/appointment") && (
                                                    <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeColor }} />
                                                )}
                                            </Link>

                                            {/* My Reports */}
                                            <Link
                                                href="/user/reports"
                                                onClick={() => setIsDropdownOpen(false)}
                                                className={cn(
                                                    "flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group",
                                                    isLinkActive("/user/reports") && "bg-slate-50 dark:bg-white/5"
                                                )}
                                            >
                                                <Archive
                                                    className="w-4 h-4 transition-colors"
                                                    style={{ color: isLinkActive("/user/reports") ? themeColor : undefined }}
                                                />
                                                <span
                                                    className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
                                                    style={{ color: isLinkActive("/user/reports") ? themeColor : undefined }}
                                                >{tr("My Reports")}</span>
                                                {isLinkActive("/user/reports") && (
                                                    <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeColor }} />
                                                )}
                                            </Link>

                                            <div className="h-px bg-slate-100 dark:bg-white/5 mx-3 my-1" />

                                            {/* Log Out */}
                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors group"
                                            >
                                                <LogOut className="w-4 h-4 text-red-400 group-hover:text-red-500 transition-colors" />
                                                <span className="text-sm font-semibold text-red-400 group-hover:text-red-500 transition-colors">{tr("Log out")}</span>
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        /* ── Login Button ── */
                        <div className="flex items-center gap-2">
                            {/* Theme toggle for guest */}
                            <button
                                onClick={() => setTheme(isDark ? "light" : "dark")}
                                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                            >
                                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                            </button>
                            <Link href="/auth/login" className="active:scale-95 transition-all">
                                <Button
                                    style={{ backgroundColor: themeColor, boxShadow: `0 10px 15px -3px ${themeColor}33` }}
                                    className="text-white font-black uppercase tracking-widest px-5 xl:px-8 rounded-2xl h-10 xl:h-12 flex items-center gap-2 text-[10px] border-none"
                                >
                                    <LogIn className="w-4 h-4" />
                                    <span className="hidden xl:inline">{tr("Access Resident Hub")}</span>
                                    <span className="xl:hidden">{tr("Login")}</span>
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* ── Mobile/Tablet Controls ── */}
                <div className="flex lg:hidden items-center gap-2">
                    <NavSearch themeColor={themeColor} />
                    {/* Theme toggle */}
                    <button
                        onClick={() => setTheme(isDark ? "light" : "dark")}
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-700 dark:hover:text-white bg-slate-100/80 dark:bg-slate-800/80 transition-all"
                    >
                        {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                    {/* Hamburger */}
                    <button
                        className="w-9 h-9 flex items-center justify-center bg-slate-100/80 dark:bg-slate-800/80 rounded-xl border border-white/10 transition-all active:scale-95"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        <motion.div style={{ color: isDark ? darkColor : color }}>
                            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </motion.div>
                    </button>
                </div>
            </div>

            {/* ── Premium Mobile Menu ── */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.97 }}
                        transition={{ type: "spring", damping: 25, stiffness: 400 }}
                        className="absolute top-full left-0 right-0 h-[calc(100vh-64px)] sm:h-[calc(100vh-80px)] bg-white/97 dark:bg-slate-950/97 backdrop-blur-2xl border-t border-slate-100 dark:border-white/5 shadow-2xl flex flex-col"
                    >
                        {/* Scrollable Content */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar">
                            <div className="px-4 sm:px-6 py-5 flex flex-col gap-5 max-w-lg mx-auto">

                                {/* ── User Card (if authenticated) ── */}
                                {isAuth && (
                                    <div className="rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 overflow-hidden">
                                        {/* User Info */}
                                        <div className="flex items-center gap-3 p-4 border-b border-slate-100 dark:border-white/5">
                                            <div
                                                className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-base font-black shadow-md"
                                                style={{ backgroundColor: themeColor, boxShadow: `0 4px 12px ${themeColor}40` }}
                                            >
                                                {userName.charAt(0)}
                                            </div>
                                            <div className="flex flex-col overflow-hidden">
                                                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">Welcome Back</span>
                                                <span className="text-sm font-black text-slate-900 dark:text-white italic tracking-tight uppercase truncate">{userName}</span>
                                                <span className="text-[10px] text-slate-400 truncate">{userEmail}</span>
                                            </div>
                                        </div>
                                        {/* User Quick Links (2x2 Grid) */}
                                        <div className="grid grid-cols-2 gap-2 p-3 bg-slate-100/40 dark:bg-white/[0.02]">
                                            {userDropdownLinks.map((link) => {
                                                const isActive = isLinkActive(link.href);
                                                return (
                                                    <Link
                                                        key={link.name}
                                                        href={link.href}
                                                        onClick={() => setIsOpen(false)}
                                                        className={cn(
                                                            "flex items-center gap-2.5 p-2.5 rounded-xl border transition-all active:scale-95",
                                                            isActive
                                                                ? "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 shadow-sm"
                                                                : "bg-white/60 dark:bg-white/5 border-transparent hover:bg-white dark:hover:bg-slate-900"
                                                        )}
                                                    >
                                                        <div
                                                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                                                            style={{ backgroundColor: isActive ? themeColor : undefined }}
                                                        >
                                                            <link.icon
                                                                className="w-4 h-4"
                                                                style={{ color: isActive ? "#fff" : themeColor }}
                                                            />
                                                        </div>
                                                        <span
                                                            className="text-[11px] font-black uppercase tracking-tight truncate text-slate-800 dark:text-slate-200"
                                                            style={{ color: isActive ? themeColor : undefined }}
                                                        >
                                                            {tr(link.name)}
                                                        </span>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

                                {/* ── Barangay Switcher ── */}
                                <button
                                    onClick={() => { setIsBarangayModalOpen(true); setIsOpen(false); }}
                                    className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 flex items-center justify-between group active:scale-[0.98] transition-all"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center shadow-sm">
                                            <MapPin className="w-5 h-5" style={{ color: themeColor }} />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Select Jurisdiction</p>
                                            <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight leading-none"
                                                style={{ color: selectedBarangay !== "All" ? themeColor : undefined }}>
                                                {selectedBarangay === "All" ? "Municipality" : selectedBarangay}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-white/5">
                                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                                    </div>
                                </button>

                                {/* ── Main Nav Links ── */}
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Navigation</p>
                                    <div className="grid grid-cols-1 gap-1.5">
                                        {mainLinks.map((link) => {
                                            const isMobileActive = isLinkActive(link.href);
                                            if (link.name === "Services") {
                                                return (
                                                    <div key={link.name} className="flex flex-col gap-1">
                                                        <button
                                                            onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                                                            className="flex items-center justify-between p-3 rounded-xl border transition-all active:scale-[0.98] w-full text-left"
                                                            style={isMobileActive
                                                                ? { borderColor: `${themeColor}40`, backgroundColor: `${themeColor}0d` }
                                                                : { borderColor: "transparent", backgroundColor: undefined }
                                                            }
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div
                                                                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all bg-slate-100 dark:bg-white/10"
                                                                    style={isMobileActive ? { backgroundColor: themeColor } : undefined}
                                                                >
                                                                    <link.icon
                                                                        className="w-4 h-4"
                                                                        style={{ color: isMobileActive ? "#fff" : themeColor }}
                                                                    />
                                                                </div>
                                                                <span
                                                                    className="text-sm font-bold uppercase tracking-wide text-slate-800 dark:text-white"
                                                                    style={isMobileActive ? { color: themeColor } : undefined}
                                                                >
                                                                    {tr(link.name)}
                                                                </span>
                                                            </div>
                                                            <ChevronDown
                                                                className={cn(
                                                                    "w-4 h-4 text-slate-400 transition-transform duration-250",
                                                                    isMobileServicesOpen && "rotate-180"
                                                                )}
                                                            />
                                                        </button>

                                                        <AnimatePresence>
                                                            {isMobileServicesOpen && (
                                                                <motion.div
                                                                    initial={{ height: 0, opacity: 0 }}
                                                                    animate={{ height: "auto", opacity: 1 }}
                                                                    exit={{ height: 0, opacity: 0 }}
                                                                    transition={{ duration: 0.25 }}
                                                                    className="overflow-hidden pl-4 pr-1 flex flex-col gap-1"
                                                                >
                                                                    {displayedCategories.map((cat: any) => {
                                                                        if (cat.hasSubmenu) {
                                                                            return (
                                                                                <div key={cat.name} className="flex flex-col gap-1">
                                                                                    <button
                                                                                        type="button"
                                                                                        onClick={() => setIsMobileBuildingPermitsOpen(!isMobileBuildingPermitsOpen)}
                                                                                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors w-full text-left"
                                                                                    >
                                                                                        <div className="flex items-center gap-3">
                                                                                            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm", cat.color)}>
                                                                                                <cat.icon className="w-4 h-4" />
                                                                                            </div>
                                                                                            <div className="flex flex-col text-left">
                                                                                                <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                                                    {cat.name}
                                                                                                </span>
                                                                                                <span className="text-[8px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-0.5 leading-tight uppercase italic">
                                                                                                    {cat.desc}
                                                                                                </span>
                                                                                            </div>
                                                                                        </div>
                                                                                        <ChevronDown
                                                                                            className={cn(
                                                                                                "w-3.5 h-3.5 text-slate-400 transition-transform duration-200",
                                                                                                isMobileBuildingPermitsOpen && "rotate-180 text-amber-500"
                                                                                            )}
                                                                                        />
                                                                                    </button>

                                                                                    <AnimatePresence>
                                                                                        {isMobileBuildingPermitsOpen && (
                                                                                            <motion.div
                                                                                                initial={{ height: 0, opacity: 0 }}
                                                                                                animate={{ height: "auto", opacity: 1 }}
                                                                                                exit={{ height: 0, opacity: 0 }}
                                                                                                transition={{ duration: 0.2 }}
                                                                                                className="overflow-hidden pl-5 pr-1 flex flex-col gap-1 border-l-2 border-amber-500/20 ml-4 my-1"
                                                                                            >
                                                                                                {cat.subItems?.map((sub: any) => (
                                                                                                    <Link
                                                                                                        key={sub.name}
                                                                                                        href={sub.href}
                                                                                                        onClick={() => {
                                                                                                            setIsOpen(false);
                                                                                                            setIsMobileServicesOpen(false);
                                                                                                            setIsMobileBuildingPermitsOpen(false);
                                                                                                        }}
                                                                                                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                                                                                                    >
                                                                                                        <div className={cn("w-7 h-7 rounded-md flex items-center justify-center shrink-0 shadow-sm", sub.color)}>
                                                                                                            <sub.icon className="w-3.5 h-3.5" />
                                                                                                        </div>
                                                                                                        <div className="flex flex-col text-left">
                                                                                                            <span className="text-[11px] font-bold text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                                                                {sub.name}
                                                                                                            </span>
                                                                                                            <span className="text-[7.5px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-0.5 leading-tight uppercase italic">
                                                                                                                {sub.desc}
                                                                                                            </span>
                                                                                                        </div>
                                                                                                    </Link>
                                                                                                ))}
                                                                                            </motion.div>
                                                                                        )}
                                                                                    </AnimatePresence>
                                                                                </div>
                                                                            );
                                                                        }

                                                                        return (
                                                                            <Link
                                                                                key={cat.name}
                                                                                href={cat.href}
                                                                                onClick={() => {
                                                                                    setIsOpen(false);
                                                                                    setIsMobileServicesOpen(false);
                                                                                }}
                                                                                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                                                                            >
                                                                                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm", cat.color)}>
                                                                                    <cat.icon className="w-4 h-4" />
                                                                                </div>
                                                                                <div className="flex flex-col text-left">
                                                                                    <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                                        {cat.name}
                                                                                    </span>
                                                                                    <span className="text-[8px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-0.5 leading-tight uppercase italic">
                                                                                        {cat.desc}
                                                                                    </span>
                                                                                </div>
                                                                            </Link>
                                                                        );
                                                                    })}
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                );
                                            }

                                            if (link.name === "Updates") {
                                                return (
                                                    <div key={link.name} className="flex flex-col gap-1">
                                                        <button
                                                            onClick={() => setIsMobileUpdatesOpen(!isMobileUpdatesOpen)}
                                                            className="flex items-center justify-between p-3 rounded-xl border transition-all active:scale-[0.98] w-full text-left"
                                                            style={isMobileActive
                                                                ? { borderColor: `${themeColor}40`, backgroundColor: `${themeColor}0d` }
                                                                : { borderColor: "transparent", backgroundColor: undefined }
                                                            }
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div
                                                                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all bg-blue-500/10 text-blue-500"
                                                                    style={isMobileActive ? { backgroundColor: themeColor, color: "#fff" } : undefined}
                                                                >
                                                                    <link.icon
                                                                        className="w-4 h-4"
                                                                    />
                                                                </div>
                                                                <span
                                                                    className="text-sm font-bold uppercase tracking-wide text-slate-800 dark:text-white"
                                                                    style={isMobileActive ? { color: themeColor } : undefined}
                                                                >
                                                                    Updates & Legislation
                                                                </span>
                                                            </div>
                                                            <ChevronDown
                                                                className={cn(
                                                                    "w-4 h-4 text-slate-400 transition-transform duration-250",
                                                                    isMobileUpdatesOpen && "rotate-180"
                                                                )}
                                                            />
                                                        </button>

                                                        <AnimatePresence>
                                                            {isMobileUpdatesOpen && (
                                                                <motion.div
                                                                    initial={{ height: 0, opacity: 0 }}
                                                                    animate={{ height: "auto", opacity: 1 }}
                                                                    exit={{ height: 0, opacity: 0 }}
                                                                    transition={{ duration: 0.25 }}
                                                                    className="overflow-hidden pl-4 pr-1 flex flex-col gap-1"
                                                                >
                                                                    {updatesItems.map((item) => (
                                                                        <Link
                                                                            key={item.name}
                                                                            href={item.href}
                                                                            onClick={(e) => {
                                                                                if (item.href.startsWith("/#")) {
                                                                                    handleNavClick(e, item.href);
                                                                                }
                                                                                setIsOpen(false);
                                                                                setIsMobileUpdatesOpen(false);
                                                                            }}
                                                                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                                                                        >
                                                                            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm", item.color)}>
                                                                                <item.icon className="w-4 h-4" />
                                                                            </div>
                                                                            <div className="flex flex-col text-left">
                                                                                <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                                    {item.name}
                                                                                </span>
                                                                                <span className="text-[8px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-0.5 leading-tight uppercase italic">
                                                                                    {item.desc}
                                                                                </span>
                                                                            </div>
                                                                        </Link>
                                                                    ))}
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                );
                                            }

                                            if (link.name === "Emergency") {
                                                return (
                                                    <div key={link.name} className="flex flex-col gap-1">
                                                        <button
                                                            onClick={() => setIsMobileEmergencyOpen(!isMobileEmergencyOpen)}
                                                            className="flex items-center justify-between p-3 rounded-xl border transition-all active:scale-[0.98] w-full text-left"
                                                            style={isMobileActive
                                                                ? { borderColor: `${themeColor}40`, backgroundColor: `${themeColor}0d` }
                                                                : { borderColor: "transparent", backgroundColor: undefined }
                                                            }
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div
                                                                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all bg-rose-500/10 text-rose-500"
                                                                    style={isMobileActive ? { backgroundColor: themeColor, color: "#fff" } : undefined}
                                                                >
                                                                    <link.icon
                                                                        className="w-4 h-4"
                                                                    />
                                                                </div>
                                                                <span
                                                                    className="text-sm font-bold uppercase tracking-wide text-slate-800 dark:text-white"
                                                                    style={isMobileActive ? { color: themeColor } : undefined}
                                                                >
                                                                    Emergency & Safety
                                                                </span>
                                                            </div>
                                                            <ChevronDown
                                                                className={cn(
                                                                    "w-4 h-4 text-slate-400 transition-transform duration-250",
                                                                    isMobileEmergencyOpen && "rotate-180"
                                                                )}
                                                            />
                                                        </button>

                                                        <AnimatePresence>
                                                            {isMobileEmergencyOpen && (
                                                                <motion.div
                                                                    initial={{ height: 0, opacity: 0 }}
                                                                    animate={{ height: "auto", opacity: 1 }}
                                                                    exit={{ height: 0, opacity: 0 }}
                                                                    transition={{ duration: 0.25 }}
                                                                    className="overflow-hidden pl-4 pr-1 flex flex-col gap-1"
                                                                >
                                                                    {emergencyItems.map((item) => (
                                                                        <Link
                                                                            key={item.name}
                                                                            href={item.href}
                                                                            onClick={(e) => {
                                                                                if (item.href.startsWith("/#")) {
                                                                                    handleNavClick(e, item.href);
                                                                                }
                                                                                setIsOpen(false);
                                                                                setIsMobileEmergencyOpen(false);
                                                                            }}
                                                                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                                                                        >
                                                                            <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-sm", item.color)}>
                                                                                <item.icon className="w-4 h-4" />
                                                                            </div>
                                                                            <div className="flex flex-col text-left">
                                                                                <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider leading-none">
                                                                                    {item.name}
                                                                                </span>
                                                                                <span className="text-[8px] text-slate-400 dark:text-slate-500 font-bold tracking-tight mt-0.5 leading-tight uppercase italic">
                                                                                    {item.desc}
                                                                                </span>
                                                                            </div>
                                                                        </Link>
                                                                    ))}
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                );
                                            }

                                            return (
                                                <Link
                                                    key={link.name}
                                                    href={link.href}
                                                    onClick={(e) => {
                                                        handleNavClick(e, link.href);
                                                        setIsOpen(false);
                                                    }}
                                                    className="flex items-center justify-between p-3 rounded-xl border transition-all active:scale-[0.98]"
                                                    style={isMobileActive
                                                        ? { borderColor: `${themeColor}40`, backgroundColor: `${themeColor}0d` }
                                                        : { borderColor: "transparent", backgroundColor: undefined }
                                                    }
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all bg-slate-100 dark:bg-white/10"
                                                            style={isMobileActive ? { backgroundColor: themeColor } : undefined}
                                                        >
                                                            <link.icon
                                                                className="w-4 h-4"
                                                                style={{ color: isMobileActive ? "#fff" : themeColor }}
                                                            />
                                                        </div>
                                                        <span
                                                            className="text-sm font-bold uppercase tracking-wide text-slate-800 dark:text-white"
                                                            style={isMobileActive ? { color: themeColor } : undefined}
                                                        >
                                                            {tr(link.name)}
                                                        </span>
                                                    </div>
                                                    <ChevronDown
                                                        className="w-4 h-4 -rotate-90 text-slate-300"
                                                        style={isMobileActive ? { color: themeColor } : undefined}
                                                    />
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── Sticky Footer ── */}
                        <div className="p-4 sm:p-6 bg-white/60 dark:bg-slate-950/60 backdrop-blur-md border-t border-slate-100 dark:border-white/5 pb-8 sm:pb-6 flex flex-col gap-2">
                            {isAuth ? (
                                <Button
                                    onClick={handleLogout}
                                    className="w-full bg-red-500 hover:bg-red-600 text-white h-12 rounded-xl font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-500/20"
                                >
                                    <LogOut className="w-4 h-4" />{tr("Log out")}</Button>
                            ) : (
                                <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                                    <Button
                                        style={{ backgroundColor: themeColor, boxShadow: `0 10px 15px -3px ${themeColor}33` }}
                                        className="w-full text-white h-12 rounded-xl font-bold uppercase tracking-wider text-xs shadow-xl active:scale-95 transition-all outline-none border-none"
                                    >
                                        Access Member Hub
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <BarangaySelectionModal
                isOpen={isBarangayModalOpen}
                onClose={() => setIsBarangayModalOpen(false)}
                barangays={barangays}
                themeColor={themeColor}
            />
        </motion.header>
    );
}
