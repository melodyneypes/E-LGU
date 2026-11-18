import Link from "next/link";
import { getMultipleSystemSettings } from "@/lib/settings";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import lguConfig from "@/config/lgu.config.json";
import { Compass, Info, Briefcase, Newspaper, ShieldAlert, Scale, ArrowUpRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SitemapPage() {
    const settings = await getMultipleSystemSettings([
        "maintenance_mode",
    ]);

    const isMaintenance = settings.get("maintenance_mode") === "true";
    const themeColor = lguConfig.theme.primary;

    const sections = [
        {
            title: "Main Navigation",
            icon: Compass,
            links: [
                { name: "Home Portal", href: "/", desc: "Main landing page and community overview" },
                { name: "Careers & Opportunities", href: "/user/jobs", desc: "Local government job openings and civil service postings" },
                { name: "Citizen's Charter", href: "/user/citizens-charter", desc: "Official step-by-step service guide and standards" },
                { name: "Resident Hub Login", href: "/auth/login", desc: "Sign in to access resident digital services" },
            ],
        },
        {
            title: "About Municipality",
            icon: Info,
            links: [
                { name: "About Municipality", href: "/about/municipality", desc: "History, mission, vision, and elected officials" },
                { name: "Explore by Barangay", href: "/about/barangays", desc: "Community profiles, leadership, and local updates" },
                { name: "Transparency & Budget", href: "/user/transparency", desc: "Annual budget, sector allocations, and full disclosure reports" },
                { name: "Bids & Awards (BAC)", href: "/user/bids-and-awards", desc: "Invitations to Bid (ITB), Notices of Award, and procurement registry" },
                { name: "FOI Request & Tracker", href: "/user/foi", desc: "Freedom of Information request form and 15-working-day tracker" },
                { name: "Municipality Social Feed", href: "/about/social-feed", desc: "Community updates and social media announcements" },
                { name: "Facts and Figures", href: "/about/facts-and-figures", desc: "Demographics, economy, and municipal statistics" },
                { name: "Resident Guide", href: "/about/resident-guide", desc: "Essential information for citizens and new residents" },
                { name: "Frequently Asked Questions", href: "/about/faq", desc: "Answers to common inquiries regarding LGU services" },
            ],
        },
        {
            title: "Digital Services & Explore",
            icon: Briefcase,
            links: [
                { name: "Online Services Directory", href: "/user/services", desc: "Permits, clearances, and online certifications" },
                { name: "Where to Stay", href: "/user/accommodation", desc: "Accredited hotels, inns, and local accommodations" },
                { name: "Dining Hub", href: "/user/dining", desc: "Local restaurants, cafes, and culinary spots" },
                { name: "Products & Festivals", href: "/user/products-and-festivals", desc: "Local showcase entries, crafts, and cultural events" },
                { name: "Community Gallery", href: "/user/gallery", desc: "Published photos of events, projects, and destinations" },
            ],
        },
        {
            title: "Updates & Public Advisories",
            icon: Newspaper,
            links: [
                { name: "Upcoming Events", href: "/user/events", desc: "Town fiesta, municipal schedules & activities" },
                { name: "LGU Projects", href: "/user/projects", desc: "Infrastructure, ongoing works & civil projects" },
                { name: "Church Information", href: "/user/church", desc: "Parish schedules, notices & community corner" },
                { name: "Map Monitoring", href: "/map-monitoring", desc: "Interactive spatial map, CCTV & safety monitor" },
                { name: "Weather Watch", href: "/user/weather-watch", desc: "Weather notices, official alerts, and preparedness links" },
                { name: "News & Announcements", href: "/user/updates", desc: "Latest bulletins, announcements & news" },
                { name: "Ordinances & Resolutions", href: "/user/ordinances", desc: "Official local laws, policies & SB resolutions" },
            ],
        },
        {
            title: "Public Safety & Emergency",
            icon: ShieldAlert,
            links: [
                { name: "Emergency Services & Hotlines", href: "/user/hotlines", desc: "24/7 Police, Fire, RHU, and MDRRMO hotlines" },
                { name: "Road Advisory", href: "/road-advisory/local", desc: "Traffic updates, road closures, and infrastructure works" },
                { name: "POSO Portal", href: "/poso/portal", desc: "Public Order and Safety Office digital portal" },
            ],
        },
        {
            title: "Policies & Legal",
            icon: Scale,
            links: [
                { name: "Privacy Policy", href: "/privacy-policy", desc: "Data privacy statement and citizen data protection" },
                { name: "Terms of Use", href: "/terms", desc: "Terms and conditions for using the E-LGU portal" },
            ],
        },
    ];

    return (
        <div
            className={cn(
                "min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col selection:bg-primary/30 font-sans transition-colors duration-300",
                isMaintenance && "pt-10 sm:pt-12 md:pt-14"
            )}
            style={{ "--primary-theme": themeColor } as React.CSSProperties}
        >
            <Navbar
                themeColor={themeColor}
                isMaintenanceActive={isMaintenance}
            />

            <main className="flex-1 pt-36 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <div className="space-y-4 mb-12">
                    <span
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-sm"
                        style={{ backgroundColor: themeColor }}
                    >
                        Portal Directory
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-slate-900 dark:text-white italic">
                        Portal <span style={{ color: themeColor }}>Sitemap</span>
                    </h1>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl font-medium">
                        Complete directory of pages, public resources, digital services, and information hubs available on the official Local Government Unit portal.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sections.map((section) => {
                        const Icon = section.icon;
                        return (
                            <div
                                key={section.title}
                                className="bg-white dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col justify-between"
                            >
                                <div className="space-y-5">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-md shrink-0"
                                            style={{ backgroundColor: themeColor }}
                                        >
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">
                                            {section.title}
                                        </h2>
                                    </div>

                                    <ul className="space-y-3 pt-2 border-t border-slate-100 dark:border-white/5">
                                        {section.links.map((link) => (
                                            <li key={link.name}>
                                                <Link
                                                    href={link.href}
                                                    className="group flex items-start justify-between gap-3 p-2.5 -mx-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                                                >
                                                    <div>
                                                        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                            {link.name}
                                                        </p>
                                                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                                                            {link.desc}
                                                        </p>
                                                    </div>
                                                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-0.5" />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>

            <Footer themeColor={themeColor} />
        </div>
    );
}

