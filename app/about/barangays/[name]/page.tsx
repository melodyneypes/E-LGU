import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Building2, Mail, MapPin, Phone, Users } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import lguConfig from "@/config/lgu.config.json";
import prisma from "@/lib/db/prisma";
import { configuredBarangays } from "@/lib/utils/lgu";

export const dynamic = "force-dynamic";

export default async function BarangayProfilePage({
    params,
}: {
    params: Promise<{ name: string }>;
}) {
    const { name: routeName } = await params;
    const decodedName = decodeURIComponent(routeName.replace(/%(?![0-9a-f]{2})/gi, "%25"));
    const candidateNames = Array.from(new Set([routeName, decodedName]));
    const barangayRecords = await prisma.barangayInfo.findMany({
        where: { name: { in: candidateNames } },
        select: {
            name: true,
            description: true,
            coverImageUrl: true,
            captainName: true,
            captainMessage: true,
            captainImageUrl: true,
            history: true,
            mission: true,
            vision: true,
        },
    }).catch((error: unknown) => {
        console.error(`Failed to load barangay profile "${routeName}":`, error);
        return [];
    });

    const barangay = barangayRecords.find((record) => candidateNames.includes(record.name)) || null;
    const name = barangay?.name || candidateNames.find((candidate) => configuredBarangays.includes(candidate)) || routeName;

    if (!barangay && !configuredBarangays.includes(name)) notFound();

    const officials = await prisma.official.findMany({
        where: { barangay: name, isActive: true },
        orderBy: { order: "asc" },
        select: {
            id: true,
            name: true,
            position: true,
            contactNumber: true,
            email: true,
        },
    }).catch((error: unknown) => {
        console.error(`Failed to load officials for barangay "${name}":`, error);
        return [];
    });

    const title = barangay?.name || name;
    const updatesHref = `/user/updates?barangay=${encodeURIComponent(name)}`;
    const hasProfileDetails = Boolean(barangay?.history || barangay?.mission || barangay?.vision || barangay?.captainMessage);
    const isSampleProfile = !hasProfileDetails;
    const sampleOfficials = isSampleProfile && officials.length === 0 ? [
        { id: "sample-captain", name: "Alex Reyes (Sample)", position: "Punong Barangay", contactNumber: null, email: null },
        { id: "sample-secretary", name: "Jamie Santos (Sample)", position: "Barangay Secretary", contactNumber: null, email: null },
    ] : [];
    const displayOfficials = officials.length ? officials : sampleOfficials;

    return (
        <div
            className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans"
            style={{ "--primary-theme": lguConfig.theme.primary } as React.CSSProperties}
        >
            <Navbar themeColor={lguConfig.theme.primary} />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
                <Link
                    href="/about/barangays"
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    All Barangays
                </Link>

                <section className="relative mt-6 overflow-hidden rounded-[2rem] border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900">
                    <div
                        className="h-52 sm:h-72 bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900"
                        style={barangay?.coverImageUrl ? {
                            backgroundImage: `linear-gradient(90deg, rgba(2, 6, 23, .78), rgba(2, 6, 23, .15)), url("${barangay.coverImageUrl}")`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        } : undefined}
                    />
                    <div className="p-6 sm:p-10">
                        <div
                            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white"
                            style={{ backgroundColor: lguConfig.theme.primary }}
                        >
                            <MapPin className="w-3.5 h-3.5" />
                            {lguConfig.identity.name}
                        </div>
                        {isSampleProfile && (
                            <span className="ml-2 inline-flex rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-amber-800 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                                Sample profile
                            </span>
                        )}
                        <h1 className="mt-4 text-3xl sm:text-5xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                            Barangay <span style={{ color: lguConfig.theme.primary }}>{title}</span>
                        </h1>
                        <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                            {barangay?.description || `This page is the local information hub for ${title}. Official community details and contacts will appear here when published by the LGU.`}
                        </p>
                    </div>
                </section>

                <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
                    <section className="space-y-6">
                        {barangay && (barangay.history || barangay.mission || barangay.vision || barangay.captainMessage) ? (
                            <div className="grid gap-4 sm:grid-cols-2">
                                {[
                                    { title: "Community Background", value: barangay.history },
                                    { title: "Mission", value: barangay.mission },
                                    { title: "Vision", value: barangay.vision },
                                    { title: "Message from Local Leadership", value: barangay.captainMessage },
                                ].filter((item) => item.value).map((item) => (
                                    <article key={item.title} className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-6">
                                        <h2 className="text-xs font-black uppercase tracking-[0.16em] text-primary">{item.title}</h2>
                                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.value}</p>
                                    </article>
                                ))}
                            </div>
                        ) : isSampleProfile ? (
                            <div className="grid gap-4 sm:grid-cols-2">
                                {[
                                    { title: "Community Background", value: `Sample profile for ${title}. Replace this text with the barangay's verified history and community profile.` },
                                    { title: "Mission", value: "To provide responsive, inclusive, and community-centered local service. Sample text for showcase purposes." },
                                    { title: "Vision", value: "A safe, resilient, and connected community where residents can access local services and information. Sample text for showcase purposes." },
                                    { title: "Local Services", value: "Barangay clearance, community assistance, local announcements, and referrals. Confirm the actual services and requirements with the barangay office." },
                                ].map((item) => (
                                    <article key={item.title} className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-6">
                                        <h2 className="text-xs font-black uppercase tracking-[0.16em] text-primary">{item.title}</h2>
                                        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.value}</p>
                                        <span className="mt-4 inline-block text-[9px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Sample content</span>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-3xl border border-dashed border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.03] p-7">
                                <h2 className="text-sm font-black uppercase tracking-widest text-slate-900 dark:text-white">
                                    Community information
                                </h2>
                                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                    Background, services, and contact details for this barangay have not yet been published.
                                    Please check the LGU updates or contact the municipal government for verified information.
                                </p>
                            </div>
                        )}

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Link href={updatesHref} className="group rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-5 hover:border-primary/40 transition-colors">
                                <div className="flex items-center justify-between">
                                    <Users className="w-5 h-5 text-primary" />
                                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-primary" />
                                </div>
                                <h2 className="mt-4 text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">Local updates</h2>
                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">View notices tagged for {title}.</p>
                            </Link>
                            <Link href={`/user/events?barangay=${encodeURIComponent(name)}`} className="group rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-5 hover:border-primary/40 transition-colors">
                                <div className="flex items-center justify-between">
                                    <Building2 className="w-5 h-5 text-primary" />
                                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-primary" />
                                </div>
                                <h2 className="mt-4 text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">Community events</h2>
                                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">See public events published for {title}.</p>
                            </Link>
                        </div>
                    </section>

                    <aside className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-6 sm:p-7">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                <Users className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">Local leadership</h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Official directory</p>
                            </div>
                        </div>
                        {displayOfficials.length > 0 ? (
                            <ul className="mt-5 divide-y divide-slate-100 dark:divide-white/5">
                                {displayOfficials.map((official) => (
                                    <li key={official.id} className="py-4 first:pt-0 last:pb-0">
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">{official.name}</p>
                                        <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">{official.position}</p>
                                        {(official.contactNumber || official.email) && (
                                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                                                {official.contactNumber && (
                                                    <a href={`tel:${official.contactNumber}`} className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                                                        <Phone className="w-3.5 h-3.5" />{official.contactNumber}
                                                    </a>
                                                )}
                                                {official.email && (
                                                    <a href={`mailto:${official.email}`} className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
                                                        <Mail className="w-3.5 h-3.5" />Email
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                Local officials and office contacts will be listed here once verified information is published.
                            </p>
                        )}
                        {isSampleProfile && <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Names shown are sample data</p>}
                        <Link href="/user/officials" className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-primary hover:underline">
                            Municipal officials <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </aside>
                </div>
            </main>
            <Footer themeColor={lguConfig.theme.primary} />
        </div>
    );
}
