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
    AlertTriangle, Siren, Truck, Scale, FileCheck, HardHat, ShieldAlert,
    Share2, BarChart3, BookOpen, HelpCircle, CalendarDays, Church, Shovel, Zap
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
import { useT } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { isAvailable, LANGUAGES } from "@/lib/i18n";

interface NavbarProps {
    logoUrl?: string;
    brandWord1?: string;
    brandWord2?: string;
    themeColor?: string;
    barangays?: string[];
    isMaintenanceActive?: boolean;
}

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
    const [isAboutHovered, setIsAboutHovered] = React.useState(false);
    const [isMobileAboutOpen, setIsMobileAboutOpen] = React.useState(false);
    const { selectedBarangay } = useBarangay();
    const { t, lang, setLang } = useT();
    const cycleLanguage = () => {
        const options = LANGUAGES.filter((option) => isAvailable(option.code));
        const next = (options.findIndex((option) => option.code === lang) + 1) % options.length;
        setLang(options[next].code);
    };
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
            desc: "Construction & Structural Permits",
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
        },
        {
            name: "Excavation and Ground Permit",
            href: "/user/services/excavation-permit",
            desc: "Earthworks, Trenching & Ground Prep",
            icon: Shovel,
            color: "text-orange-500 bg-orange-500/10"
        },
        {
            name: "Electrical Permit",
            href: "/user/services/electrical-permit",
            desc: "Electrical Wiring, Loads & PEE Clearance",
            icon: Zap,
            color: "text-yellow-500 bg-yellow-500/10"
        }
    ], []);

    const serviceCategories = React.useMemo(() => [
        { name: "Civil Registry", href: "/user/services/civil-registry", desc: "Birth, Marriage, Death Certs & Endorsements", icon: FileText, color: "text-blue-500 bg-blue-500/10" },
        { name: "Business Permit", href: "/user/services/business-permit-appointment", desc: "Apply for New Business & Renewal Permits", icon: Building2, color: "text-cyan-500 bg-cyan-500/10" },
        {
            name: "Engineering Permits",
            href: "/user/services/building-permit",
            desc: "Building, Occupancy, Fencing, Demolition, Excavation & Electrical",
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
            name: "Upcoming Events",
            href: "/user/events",
            desc: "Town fiesta, municipal schedules & activities",
            icon: CalendarDays,
            color: "text-amber-500 bg-amber-500/10"
        },
        {
            name: "LGU Projects",
            href: "/user/projects",
            desc: "Infrastructure, ongoing works & civil projects",
            icon: Building2,
            color: "text-emerald-500 bg-emerald-500/10"
        },
        {
            name: "Church Information",
            href: "/user/church",
            desc: "Parish schedules, notices & community corner",
            icon: Church,
            color: "text-indigo-500 bg-indigo-500/10"
        },
        {
            name: "Map Monitoring",
            href: "/map-monitoring",
            desc: "Interactive spatial map, CCTV & safety monitor",
            icon: Compass,
            color: "text-rose-500 bg-rose-500/10"
        },
        {
            name: "Community Gallery",
            href: "/user/gallery",
            desc: "Photos from local events, projects & destinations",
            icon: Archive,
            color: "text-violet-500 bg-violet-500/10"
        },
        {
            name: "Products & Festivals",
            href: "/user/products-and-festivals",
            desc: "Local products, crafts & community celebrations",
            icon: Globe,
            color: "text-amber-500 bg-amber-500/10"
        },
        {
            name: "Weather Watch",
            href: "/user/weather-watch",
            desc: "Weather notices and emergency preparedness",
            icon: Activity,
            color: "text-sky-500 bg-sky-500/10"
        },
        {
            name: "News & Announcements",
            href: "/user/updates",
            desc: "Latest bulletins, announcements & news",
            icon: Newspaper,
            color: "text-blue-500 bg-blue-500/10"
        },
        {
            name: "Ordinances & Resolutions",
            href: "/user/ordinances",
            desc: "Official local laws, policies & SB resolutions",
            icon: Scale,
            color: "text-purple-500 bg-purple-500/10"
        }
    ], []);

    const aboutItems = React.useMemo(() => [
        {
            name: "About Municipality",
            href: "/about/municipality",
            desc: "History, mission, vision & leadership overview",
            icon: Building2,
            color: "text-blue-500 bg-blue-500/10"
        },
        {
            name: "Explore by Barangay",
            href: "/about/barangays",
            desc: "Community profiles and local leadership",
            icon: MapPin,
            color: "text-cyan-500 bg-cyan-500/10"
        },
        {
            name: "Transparency & Budget",
            href: "/user/transparency",
            desc: "Annual budget, sector allocations & full disclosure",
            icon: BarChart3,
            color: "text-emerald-500 bg-emerald-500/10"
        },
        {
            name: "Bids & Awards (BAC)",
            href: "/user/bids-and-awards",
            desc: "Public procurement, ITBs, NOA & awarded contracts",
            icon: Scale,
            color: "text-amber-500 bg-amber-500/10"
        },
        {
            name: "FOI Request & Tracker",
            href: "/user/foi",
            desc: "Request public LGU records with 15-day SLA timer",
            icon: FileText,
            color: "text-indigo-500 bg-indigo-500/10"
        },
        {
            name: "Municipality Social Feed",
            href: "/about/social-feed",
            desc: "Real-time community updates & social highlights",
            icon: Share2,
            color: "text-cyan-500 bg-cyan-500/10"
        },
        {
            name: "Facts and Figures",
            href: "/about/facts-and-figures",
            desc: "Key demographics, statistics & municipal profile",
            icon: BarChart3,
            color: "text-emerald-500 bg-emerald-500/10"
        },
        {
            name: "Resident Guide",
            href: "/about/resident-guide",
            desc: "Essential step-by-step guides for local citizens",
            icon: BookOpen,
            color: "text-amber-500 bg-amber-500/10"
        },
        {
            name: "Frequently Asked Questions",
            href: "/about/faq",
            desc: "Quick answers to common citizen inquiries",
            icon: HelpCircle,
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

    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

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
            return (
                (pathname === "/" && (activeSection === "#news" || activeSection === "#ordinances")) ||
                pathname.startsWith("/user/events") ||
                pathname.startsWith("/user/projects") ||
                pathname.startsWith("/user/church") ||
                pathname.startsWith("/map-monitoring") ||
                pathname.startsWith("/user/updates") ||
                pathname.startsWith("/user/news") ||
                pathname.startsWith("/user/announcements") ||
                pathname.startsWith("/user/ordinances")
            );
        }
        if (href === "/about") {
            return pathname.startsWith("/about") || pathname.startsWith("/user/transparency") || pathname.startsWith("/user/bids-and-awards") || pathname.startsWith("/user/foi");
        }
        if (href.startsWith("/#")) {
            return pathname === "/" && activeSection === href.slice(1);
        }
        if (href === "/") return pathname === "/" && activeSection === "";
        return pathname === href || pathname.startsWith(href + "/");
    };

    // Scroll to section or navigate to page
    const handleNavClick = (e: React.MouseEvent, href: string) => {
        if (href === "/" && pathname === "/") {
            e.preventDefault();
            window.history.pushState(null, "", "/");
            setActiveSection("");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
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
    const showSolidNav = !isTransparentNavPage || isScrolled;

    const handleThemeToggle = () => {
        const root = document.documentElement;
        const currentlyDark = root.classList.contains("dark");
        const nextTheme = currentlyDark ? "light" : "dark";
        if (nextTheme === "dark") {
            root.classList.add("dark");
            root.classList.remove("light");
            root.style.colorScheme = "dark";
        } else {
            root.classList.remove("dark");
            root.classList.add("light");
            root.style.colorScheme = "light";
        }
        try {
            localStorage.setItem("theme", nextTheme);
        } catch {}
        setTheme(nextTheme);
    };

    const inlineNavbarScrollScript = `
(function() {
    function syncThemeIcons() {
        var isDarkNow = document.documentElement.classList.contains("dark");
        var sunIcons = document.querySelectorAll("[data-theme-icon='sun']");
        var moonIcons = document.querySelectorAll("[data-theme-icon='moon']");
        sunIcons.forEach(function(el) {
            el.style.display = isDarkNow ? "block" : "none";
        });
        moonIcons.forEach(function(el) {
            el.style.display = isDarkNow ? "none" : "block";
        });
        var labels = document.querySelectorAll("[data-theme-label]");
        labels.forEach(function(el) {
            el.textContent = el.getAttribute(isDarkNow ? "data-label-dark" : "data-label-light");
        });
    }

    function applyStoredTheme() {
        try {
            var stored = localStorage.getItem("theme");
            var root = document.documentElement;
            if (stored === "dark") {
                root.classList.add("dark");
                root.classList.remove("light");
                root.style.colorScheme = "dark";
            } else if (stored === "light") {
                root.classList.remove("dark");
                root.classList.add("light");
                root.style.colorScheme = "light";
            }
        } catch (e) {}
        syncThemeIcons();
    }

    function initNavbarScroll() {
        applyStoredTheme();
        var header = document.getElementById("main-navbar-header");
        if (!header || header.dataset.scrollInit === "1") return;
        header.dataset.scrollInit = "1";

        function syncNavbarBg() {
            var isHome = window.location.pathname === "/";
            var scrolled = window.scrollY > 30 || !isHome;
            if (scrolled) {
                header.classList.add("bg-white/95", "dark:bg-[#0a0c10]/95", "backdrop-blur-xl", "shadow-lg", "border-b", "border-slate-200/50", "dark:border-white/10", "is-scrolled");
                header.classList.remove("bg-transparent", "backdrop-blur-none", "shadow-none", "border-transparent", "is-top-transparent");
                header.style.backgroundColor = "";
                header.style.backdropFilter = "";
            } else {
                header.classList.remove("bg-white/95", "dark:bg-[#0a0c10]/95", "backdrop-blur-xl", "shadow-lg", "border-b", "border-slate-200/50", "dark:border-white/10", "is-scrolled");
                header.classList.add("bg-transparent", "backdrop-blur-none", "shadow-none", "border-transparent", "is-top-transparent");
                header.style.backgroundColor = "transparent";
                header.style.backdropFilter = "blur(0px)";
            }
        }

        syncNavbarBg();
        window.addEventListener("scroll", syncNavbarBg, { passive: true });

        var observer = new MutationObserver(syncThemeIcons);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initNavbarScroll);
    } else {
        initNavbarScroll();
    }
    setTimeout(initNavbarScroll, 100);
})();
`;

    return (
        <motion.header
            id="main-navbar-header"
            className={cn(
                "group/header fixed left-0 right-0 z-[100] transition-all duration-300",
                isMaintenanceActive ? "top-10 sm:top-12 md:top-14" : "top-0",
                showSolidNav
                    ? "bg-white/95 dark:bg-[#0a0c10]/95 backdrop-blur-xl shadow-lg border-b border-slate-200/50 dark:border-white/10 is-scrolled"
                    : "bg-transparent backdrop-blur-none shadow-none border-transparent is-top-transparent"
            )}
        >
            <motion.div
                style={{ opacity: showSolidNav ? 1 : borderOpacity }}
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
                            className={cn(
                                "text-lg sm:text-2xl font-black uppercase tracking-tighter italic leading-none transition-colors",
                                showSolidNav ? "text-slate-900 dark:text-white" : "text-white group-[.is-scrolled]/header:text-slate-900 dark:group-[.is-scrolled]/header:text-white"
                            )}
                        >
                            {brandWord1}<span style={{ color: themeColor }}>{brandWord2}</span>
                        </motion.span>
                        <motion.span
                            style={{ opacity: useTransform(scrollY, [0, 80], [0.7, 0.4]) }}
                            className="text-[7px] sm:text-[10px] uppercase font-bold tracking-[0.2em] mt-0.5 hidden sm:block text-slate-400 dark:text-slate-500"
                        >
                            {t("Smart Municipality")}
                        </motion.span>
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
                            style={selectedBarangay !== "All" ? { color: themeColor } : undefined}
                            className={cn(
                                "inline-flex shrink-0 transition-colors",
                                selectedBarangay === "All" && (showSolidNav ? "text-slate-900 dark:text-white" : "text-white group-[.is-scrolled]/header:text-slate-900 dark:group-[.is-scrolled]/header:text-white")
                            )}
                        >
                            <MapPin className="w-3.5 h-3.5" />
                        </motion.span>
                        <div className="flex flex-col items-start leading-none">
                            <span className="text-[8px] font-black uppercase text-slate-400 tracking-wider">{t("Jurisdiction")}</span>
                            <motion.span
                                className={cn(
                                    "text-[10px] xl:text-[11px] font-bold uppercase tracking-wider transition-colors",
                                    selectedBarangay === "All" && (showSolidNav ? "text-slate-900 dark:text-white" : "text-white group-[.is-scrolled]/header:text-slate-900 dark:group-[.is-scrolled]/header:text-white")
                                )}
                                style={selectedBarangay !== "All" ? { color: themeColor } : undefined}
                            >
                                {selectedBarangay === "All" ? t("All Barangays") : selectedBarangay}
                            </motion.span>
                        </div>
                    </button>

                    <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-1" />

                    {/* Main nav links */}
                    {mainLinks.map((link) => {
                        const isActive = isLinkActive(link.href);
                        if (link.name === "About") {
                            return (
                                <div
                                    key={link.name}
                                    className="relative group/about"
                                    onMouseEnter={() => setIsAboutHovered(true)}
                                    onMouseLeave={() => setIsAboutHovered(false)}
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
                                            style={{ color: isActive ? themeColor : undefined }}
                                            className={cn(
                                                "relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 whitespace-nowrap transition-colors",
                                                !isActive && (showSolidNav ? "text-slate-900 dark:text-white" : "text-white group-[.is-scrolled]/header:text-slate-900 dark:group-[.is-scrolled]/header:text-white")
                                            )}
                                        >
                                            <link.icon
                                                className={cn(
                                                    "w-3.5 h-3.5 transition-all duration-200",
                                                    isActive ? "opacity-100 scale-110" : "opacity-60 group-hover/about:opacity-100"
                                                )}
                                            />
                                            <span>
                                                {t(link.name)}
                                            </span>
                                            <ChevronDown className="w-3 h-3 text-slate-400 transition-transform duration-355 group-hover/about:rotate-180" />
                                        </motion.div>
                                    </button>

                                    <div
                                        className={cn(
                                            "absolute left-1/2 -translate-x-1/2 top-[80%] pt-4 w-[350px] z-[120] transition-all duration-200 ease-out",
                                            isAboutHovered
                                                ? "opacity-100 visible translate-y-0 scale-100 pointer-events-auto"
                                                : "opacity-0 invisible translate-y-2 scale-95 pointer-events-none group-hover/about:opacity-100 group-hover/about:visible group-hover/about:translate-y-0 group-hover/about:scale-100 group-hover/about:pointer-events-auto"
                                        )}
                                    >
                                        <div
                                            className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/10 rounded-[2rem] shadow-2xl overflow-hidden p-3 grid grid-cols-1 gap-1.5"
                                            style={{ boxShadow: "0 30px 60px -15px rgba(0,0,0,0.15)" }}
                                        >
                                            {aboutItems.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    onClick={() => setIsAboutHovered(false)}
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
                                    </div>
                                </div>
                            );
                        }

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
                                            style={{ color: isActive ? themeColor : undefined }}
                                            className={cn(
                                                "relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 whitespace-nowrap transition-colors",
                                                !isActive && (showSolidNav ? "text-slate-900 dark:text-white" : "text-white group-[.is-scrolled]/header:text-slate-900 dark:group-[.is-scrolled]/header:text-white")
                                            )}
                                        >
                                            <link.icon
                                                className={cn(
                                                    "w-3.5 h-3.5 transition-all duration-200",
                                                    isActive ? "opacity-100 scale-110" : "opacity-60 group-hover/services:opacity-100"
                                                )}
                                            />
                                            <span>
                                                {t(link.name)}
                                            </span>
                                            <ChevronDown className="w-3 h-3 text-slate-400 transition-transform duration-355 group-hover/services:rotate-180" />
                                        </motion.div>
                                    </button>

                                    <div
                                        className={cn(
                                            "absolute left-1/2 -translate-x-1/2 top-[80%] pt-4 z-[120] transition-all duration-200 ease-out",
                                            isServicesHovered
                                                ? "opacity-100 visible translate-y-0 scale-100 pointer-events-auto"
                                                : "opacity-0 invisible translate-y-2 scale-95 pointer-events-none group-hover/services:opacity-100 group-hover/services:visible group-hover/services:translate-y-0 group-hover/services:scale-100 group-hover/services:pointer-events-auto"
                                        )}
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
                                                            className="relative group/sub"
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

                                                            {/* Side Submenu Panel */}
                                                            <div
                                                                style={{ position: "absolute", left: "100%", top: "-8px" }}
                                                                className={cn(
                                                                    "pl-3.5 w-[344px] z-[130] transition-all duration-150 ease-out",
                                                                    isBuildingSubHovered
                                                                        ? "opacity-100 visible translate-x-0 scale-100 pointer-events-auto"
                                                                        : "opacity-0 invisible -translate-x-2 scale-95 pointer-events-none group-hover/sub:opacity-100 group-hover/sub:visible group-hover/sub:translate-x-0 group-hover/sub:scale-100 group-hover/sub:pointer-events-auto"
                                                                )}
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
                                                            </div>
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
                                    </div>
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
                                            style={{ color: isActive ? themeColor : undefined }}
                                            className={cn(
                                                "relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 whitespace-nowrap transition-colors",
                                                !isActive && (showSolidNav ? "text-slate-900 dark:text-white" : "text-white group-[.is-scrolled]/header:text-slate-900 dark:group-[.is-scrolled]/header:text-white")
                                            )}
                                        >
                                            <link.icon
                                                className={cn(
                                                    "w-3.5 h-3.5 transition-all duration-200",
                                                    isActive ? "opacity-100 scale-110 text-rose-500" : "opacity-70 group-hover/emergency:text-rose-500 group-hover/emergency:opacity-100"
                                                )}
                                            />
                                            <span>
                                                {t(link.name)}
                                            </span>
                                            <ChevronDown className="w-3 h-3 text-slate-400 transition-transform duration-355 group-hover/emergency:rotate-180" />
                                        </motion.div>
                                    </button>

                                    <div
                                        className={cn(
                                            "absolute right-0 top-[80%] pt-4 w-[340px] z-[120] transition-all duration-200 ease-out",
                                            isEmergencyHovered
                                                ? "opacity-100 visible translate-y-0 scale-100 pointer-events-auto"
                                                : "opacity-0 invisible translate-y-2 scale-95 pointer-events-none group-hover/emergency:opacity-100 group-hover/emergency:visible group-hover/emergency:translate-y-0 group-hover/emergency:scale-100 group-hover/emergency:pointer-events-auto"
                                        )}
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
                                    </div>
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
                                            style={{ color: isActive ? themeColor : undefined }}
                                            className={cn(
                                                "relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 whitespace-nowrap transition-colors",
                                                !isActive && (showSolidNav ? "text-slate-900 dark:text-white" : "text-white group-[.is-scrolled]/header:text-slate-900 dark:group-[.is-scrolled]/header:text-white")
                                            )}
                                        >
                                            <link.icon
                                                className={cn(
                                                    "w-3.5 h-3.5 transition-all duration-200",
                                                    isActive ? "opacity-100 scale-110" : "opacity-60 group-hover/updates:opacity-100"
                                                )}
                                            />
                                            <span>
                                                {t(link.name)}
                                            </span>
                                            <ChevronDown className="w-3 h-3 text-slate-400 transition-transform duration-355 group-hover/updates:rotate-180" />
                                        </motion.div>
                                    </button>

                                    <div
                                        className={cn(
                                            "absolute left-1/2 -translate-x-1/2 top-[80%] pt-4 w-[340px] z-[120] transition-all duration-200 ease-out",
                                            isUpdatesHovered
                                                ? "opacity-100 visible translate-y-0 scale-100 pointer-events-auto"
                                                : "opacity-0 invisible translate-y-2 scale-95 pointer-events-none group-hover/updates:opacity-100 group-hover/updates:visible group-hover/updates:translate-y-0 group-hover/updates:scale-100 group-hover/updates:pointer-events-auto"
                                        )}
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
                                    </div>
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
                                    className={cn(
                                        "relative z-10 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 xl:gap-1.5 transition-colors duration-200 whitespace-nowrap",
                                        !isActive && (showSolidNav ? "text-slate-900 dark:text-white" : "text-white group-[.is-scrolled]/header:text-slate-900 dark:group-[.is-scrolled]/header:text-white")
                                    )}
                                    style={{ color: isActive ? themeColor : undefined }}
                                >
                                    <link.icon
                                        className={cn(
                                            "w-3 h-3 xl:w-3.5 xl:h-3.5 transition-all duration-200",
                                            isActive ? "opacity-100 scale-110" : "opacity-60 group-hover:opacity-100"
                                        )}
                                    />
                                    <span className="group-hover:opacity-80 transition-opacity">
                                        {t(link.name)}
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
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">{t("Authenticated")}</span>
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
                                                    <Moon data-theme-icon="sun" className="w-4 h-4 text-slate-400 hidden dark:block" />
                                                    <Sun data-theme-icon="moon" className="w-4 h-4 text-slate-400 block dark:hidden" />
                                                    <span data-theme-label="true" data-label-dark={t("Dark Mode")} data-label-light={t("Light Mode")} className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                                        {isDark ? t("Dark Mode") : t("Light Mode")}
                                                    </span>
                                                </div>
                                                {/* Toggle Switch */}
                                                <button
                                                    type="button"
                                                    data-theme-toggle-btn="true"
                                                    onClick={handleThemeToggle}
                                                    className={cn(
                                                        "w-10 h-5.5 shrink-0 rounded-full relative transition-all duration-300 flex items-center px-0.5 cursor-pointer",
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

                                            <LanguageSwitcher themeColor={themeColor} />

                                            <div className="h-px bg-slate-100 dark:bg-white/5 mx-3 my-1" />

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
                                                >
                                                    {t("My Profile")}
                                                </span>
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
                                                >
                                                    {t("My Applications")}
                                                </span>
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
                                                >
                                                    {t("My Appointments")}
                                                </span>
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
                                                >
                                                    {t("My Reports")}
                                                </span>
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
                                                <span className="text-sm font-semibold text-red-400 group-hover:text-red-500 transition-colors">{t("Log out")}</span>
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        /* ── Login Button ── */
                        <div className="flex items-center gap-2">
                            {/* Language toggle for guest */}
                            <button
                                type="button"
                                onClick={cycleLanguage}
                                aria-label={t("Language")}
                                title={t("Language")}
                                className="h-9 px-2.5 rounded-xl flex items-center justify-center gap-1 text-[10px] font-black uppercase text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
                            >
                                <Globe className="w-4 h-4" />
                                {lang}
                            </button>
                            {/* Theme toggle for guest */}
                            <button
                                type="button"
                                data-theme-toggle-btn="true"
                                onClick={handleThemeToggle}
                                aria-label="Toggle Dark or Light Mode"
                                className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
                            >
                                <Sun data-theme-icon="sun" className="w-4 h-4 hidden dark:block" />
                                <Moon data-theme-icon="moon" className="w-4 h-4 block dark:hidden" />
                            </button>
                            <Link href="/auth/login" className="active:scale-95 transition-all">
                                <Button
                                    style={{ backgroundColor: themeColor, boxShadow: `0 10px 15px -3px ${themeColor}33` }}
                                    className="text-white font-black uppercase tracking-widest px-5 xl:px-8 rounded-2xl h-10 xl:h-12 flex items-center gap-2 text-[10px] border-none"
                                >
                                    <LogIn className="w-4 h-4" />
                                    <span>{t("Log In")}</span>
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
                        type="button"
                        data-theme-toggle-btn="true"
                        onClick={handleThemeToggle}
                        aria-label="Toggle Dark or Light Mode"
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-white bg-slate-100/80 dark:bg-slate-800/80 transition-all cursor-pointer"
                    >
                        <Sun data-theme-icon="sun" className="w-4 h-4 hidden dark:block" />
                        <Moon data-theme-icon="moon" className="w-4 h-4 block dark:hidden" />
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
                                                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400">{t("Welcome Back")}</span>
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
                                                            {t(link.name)}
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
                                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{t("Select Jurisdiction")}</p>
                                            <p className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight leading-none"
                                                style={{ color: selectedBarangay !== "All" ? themeColor : undefined }}>
                                                {selectedBarangay === "All" ? t("Municipality") : selectedBarangay}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-white/5">
                                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                                    </div>
                                </button>

                                <LanguageSwitcher
                                    themeColor={themeColor}
                                    className="rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10"
                                />

                                {/* ── Main Nav Links ── */}
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{t("Navigation")}</p>
                                    <div className="grid grid-cols-1 gap-1.5">
                                        {mainLinks.map((link) => {
                                            const isMobileActive = isLinkActive(link.href);
                                            if (link.name === "About") {
                                                return (
                                                    <div key={link.name} className="flex flex-col gap-1">
                                                        <button
                                                            onClick={() => setIsMobileAboutOpen(!isMobileAboutOpen)}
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
                                                                    {t(link.name)}
                                                                </span>
                                                            </div>
                                                            <ChevronDown
                                                                className={cn(
                                                                    "w-4 h-4 text-slate-400 transition-transform duration-250",
                                                                    isMobileAboutOpen && "rotate-180"
                                                                )}
                                                            />
                                                        </button>

                                                        <AnimatePresence>
                                                            {isMobileAboutOpen && (
                                                                <motion.div
                                                                    initial={{ height: 0, opacity: 0 }}
                                                                    animate={{ height: "auto", opacity: 1 }}
                                                                    exit={{ height: 0, opacity: 0 }}
                                                                    transition={{ duration: 0.25 }}
                                                                    className="overflow-hidden pl-4 pr-1 flex flex-col gap-1"
                                                                >
                                                                    {aboutItems.map((item) => (
                                                                        <Link
                                                                            key={item.name}
                                                                            href={item.href}
                                                                            onClick={() => {
                                                                                setIsOpen(false);
                                                                                setIsMobileAboutOpen(false);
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
                                                                    {t(link.name)}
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
                                                            {t(link.name)}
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
                                    <LogOut className="w-4 h-4" />
                                    {t("Log out")}
                                </Button>
                            ) : (
                                <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                                    <Button
                                        style={{ backgroundColor: themeColor, boxShadow: `0 10px 15px -3px ${themeColor}33` }}
                                        className="w-full text-white h-12 rounded-xl font-bold uppercase tracking-wider text-xs shadow-xl active:scale-95 transition-all outline-none border-none"
                                    >
                                        {t("Log In")}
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
