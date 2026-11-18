import Link from "next/link";
import { ArrowUpRight, MapPin, Users } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import lguConfig from "@/config/lgu.config.json";
import prisma from "@/lib/db/prisma";
import { buildBarangayDirectory } from "@/lib/public-showcase";

export const dynamic = "force-dynamic";

export default async function BarangaysPage() {
    const records = await prisma.barangayInfo.findMany({
        orderBy: { name: "asc" },
        select: {
            name: true,
            description: true,
            coverImageUrl: true,
            captainName: true,
        },
    }).catch((error: unknown) => {
        console.error("Failed to load public barangay profiles:", error);
        return [];
    });

    const barangays = buildBarangayDirectory(records);

    return (
        <div
            className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans"
            style={{ "--primary-theme": lguConfig.theme.primary } as React.CSSProperties}
        >
            <Navbar themeColor={lguConfig.theme.primary} />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
                <section className="relative overflow-hidden rounded-[2rem] border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-7 sm:p-12 mb-10">
                    <div
                        className="absolute -right-20 -top-24 w-80 h-80 rounded-full blur-3xl opacity-10"
                        style={{ backgroundColor: lguConfig.theme.primary }}
                    />
                    <div className="relative max-w-3xl">
                        <div
                            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white"
                            style={{ backgroundColor: lguConfig.theme.primary }}
                        >
                            <MapPin className="w-3.5 h-3.5" />
                            Local Communities
                        </div>
                        <h1 className="mt-5 text-3xl sm:text-5xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                            Explore Our <span style={{ color: lguConfig.theme.primary }}>Barangays</span>
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                            Find community profiles, local leadership, and updates published by {lguConfig.identity.name}.
                            Barangay information is maintained by the respective local offices.
                        </p>
                    </div>
                </section>

                {barangays.length > 0 ? (
                    <section aria-label="Barangay directory" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {barangays.map((name) => {
                            return (
                                <Link
                                    key={name.name}
                                    href={`/about/barangays/${encodeURIComponent(name.name)}`}
                                    className="group overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div
                                        className="relative h-40 overflow-hidden bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900"
                                        style={name.coverImageUrl ? {
                                            backgroundImage: `linear-gradient(180deg, transparent, rgba(2, 6, 23, .6)), url("${name.coverImageUrl}")`,
                                            backgroundSize: "cover",
                                            backgroundPosition: "center",
                                        } : undefined}
                                    >
                                        {!name.coverImageUrl && (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <MapPin className="w-12 h-12 text-slate-400/70 dark:text-slate-500/70" />
                                            </div>
                                        )}
                                        <span className="absolute left-5 bottom-4 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                                            Barangay Profile
                                        </span>
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h2 className="text-xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                                                    {name.name}
                                                </h2>
                                                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                                                    {name.description}
                                                </p>
                                            </div>
                                            <ArrowUpRight className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-primary transition-colors" />
                                        </div>
                                        <div className="mt-5 flex items-center gap-2 border-t border-slate-100 dark:border-white/5 pt-4 text-xs font-bold text-slate-500 dark:text-slate-400">
                                            <Users className="w-4 h-4" />
                                            {name.captainName || "Sample local leadership"}
                                        </div>
                                        {name.isSample && <p className="mt-2 text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Sample content</p>}
                                    </div>
                                </Link>
                            );
                        })}
                    </section>
                ) : (
                    <div className="rounded-3xl border border-dashed border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.03] px-6 py-14 text-center">
                        <MapPin className="mx-auto w-10 h-10 text-slate-400" />
                        <h2 className="mt-4 text-lg font-black uppercase tracking-wide text-slate-900 dark:text-white">
                            Barangay profiles are not available yet
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            The LGU will publish its barangay directory after configuring the official barangay list.
                        </p>
                    </div>
                )}
            </main>
            <Footer themeColor={lguConfig.theme.primary} />
        </div>
    );
}
