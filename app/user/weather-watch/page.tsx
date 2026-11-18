import Link from "next/link";
import { ArrowUpRight, CloudSun, ExternalLink, MapPin, PhoneCall, ShieldAlert } from "lucide-react";
import prisma from "@/lib/db/prisma";
import lguConfig from "@/config/lgu.config.json";
import { buildWeatherAdvisories, SAMPLE_WEATHER } from "@/lib/public-showcase";

export const dynamic = "force-dynamic";

export default async function WeatherWatchPage() {
    const now = new Date();
    const announcements = await prisma.announcement.findMany({
        where: {
            isActive: true,
            approvalStatus: "APPROVED",
            OR: [{ expiryDate: null }, { expiryDate: { gt: now } }],
        },
        orderBy: { createdAt: "desc" },
        take: 40,
        select: { id: true, title: true, content: true, category: true, createdAt: true },
    }).catch((error: unknown) => {
        console.error("Failed to load local weather advisories:", error);
        return [];
    });

    const advisories = buildWeatherAdvisories(announcements);
    const municipality = lguConfig.identity.name.includes("{{") ? "your municipality" : lguConfig.identity.name;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <header className="relative overflow-hidden rounded-[2rem] border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 p-7 sm:p-12">
                <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl" />
                <div className="relative max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-white">
                        <CloudSun className="w-3.5 h-3.5" />
                        Weather Watch
                    </span>
                    <h1 className="mt-5 text-3xl sm:text-5xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                        Weather & <span className="text-sky-600">Safety Advisories</span>
                    </h1>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                        Check local notices for weather-related risks in {municipality}. Values on this showcase page are
                        fictional demo data and do not replace live warnings from PAGASA or direct emergency assistance.
                    </p>
                </div>
            </header>

            <section className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-xs font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
                Sample weather data — not live conditions. Replace with a verified weather feed and official local information before public launch.
            </section>

            <section className="flex flex-col gap-3 rounded-3xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/30 sm:flex-row sm:items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                    <CloudSun className="w-5 h-5" />
                </div>
                <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">Sample alert · Next few hours</p>
                    <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{SAMPLE_WEATHER.alert}</p>
                </div>
            </section>

            <section className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
                <div className="relative overflow-hidden rounded-3xl border border-sky-200 dark:border-sky-900/60 bg-gradient-to-br from-sky-600 to-blue-800 p-6 sm:p-8 text-white">
                    <div className="absolute -right-8 -top-10 opacity-15">
                        <CloudSun className="w-56 h-56" />
                    </div>
                    <div className="relative">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-sky-100">Current conditions · Sample</span>
                        <div className="mt-5 flex items-center gap-5">
                            <CloudSun className="w-16 h-16 text-amber-200" />
                            <div>
                                <p className="text-6xl font-black tracking-tighter">{SAMPLE_WEATHER.temperature}°</p>
                                <p className="mt-1 text-sm font-bold text-sky-100">{SAMPLE_WEATHER.condition} · Demo reading</p>
                            </div>
                        </div>
                        <p className="mt-5 text-xs font-semibold text-sky-100">Illustrative conditions for {municipality}</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    {SAMPLE_WEATHER.metrics.map((metric) => (
                        <div key={metric.label} className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-5">
                            <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">{metric.label}</p>
                            <p className="mt-2 text-xl font-black text-slate-900 dark:text-white">{metric.value}</p>
                            <span className="text-[9px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Sample</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-6">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">7-day outlook</h2>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Example forecast · Demo values</p>
                        </div>
                        <CloudSun className="w-6 h-6 text-sky-500" />
                    </div>
                    <div className="mt-5 divide-y divide-slate-100 dark:divide-white/5">
                        {SAMPLE_WEATHER.forecast.map((day) => (
                            <div key={day.day} className="grid grid-cols-[52px_1fr_auto] items-center gap-3 py-3 first:pt-0 last:pb-0">
                                <span className="text-xs font-black text-slate-700 dark:text-slate-200">{day.day}</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400">{day.condition} · Rain {day.rain}</span>
                                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{day.high}° <span className="text-slate-400">{day.low}°</span></span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-6">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">Temperature trend</h2>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Illustrative 24-hour chart</p>
                        </div>
                        <span className="rounded-full bg-sky-500/10 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-300">Sample</span>
                    </div>
                    <div className="mt-8 flex h-40 items-end justify-between gap-2 border-b border-l border-slate-200 dark:border-white/10 px-3 pb-2">
                        {SAMPLE_WEATHER.hourlyTemperatures.map((height, index) => (
                            <div key={index} className="flex h-full flex-1 items-end">
                                <div
                                    className="w-full rounded-t-md bg-gradient-to-t from-sky-600 to-cyan-300 opacity-90"
                                    style={{ height: `${height}%` }}
                                    title={`Sample temperature point ${index + 1}`}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="mt-2 flex justify-between text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        <span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>12 AM</span>
                    </div>
                </div>
            </section>

            <section className="grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
                <div className="rounded-3xl border border-sky-200 dark:border-sky-900/60 bg-sky-50 dark:bg-sky-950/30 p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-600 text-white">
                            <CloudSun className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">Local forecast</h2>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                A live forecast has not been configured for this LGU portal. For current conditions and official
                                warnings, consult PAGASA directly.
                            </p>
                            <a
                                href="https://www.pagasa.dost.gov.ph/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 inline-flex items-center gap-2 rounded-full bg-sky-700 px-5 py-3 text-xs font-black uppercase tracking-wider text-white hover:bg-sky-800"
                            >
                                PAGASA weather advisories <ExternalLink className="w-4 h-4" />
                            </a>
                            <Link
                                href="/map-monitoring"
                                className="mt-3 inline-flex items-center gap-2 rounded-full border border-sky-700/30 px-5 py-3 text-xs font-black uppercase tracking-wider text-sky-800 hover:bg-sky-100 dark:text-sky-200 dark:hover:bg-white/10 sm:ml-2"
                            >
                                Explore map & landmarks <MapPin className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="rounded-3xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/20 p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-white">
                            <ShieldAlert className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">Need immediate help?</h2>
                            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                Use the LGU emergency directory or submit an incident report. Do not wait for an online update
                                during an emergency.
                            </p>
                            <Link href="/user/hotlines" className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300 hover:underline">
                                <PhoneCall className="w-4 h-4" /> Emergency hotlines <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-5">
                <div>
                    <h2 className="text-xl sm:text-2xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">Local weather advisories</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Approved, active notices published by the LGU.</p>
                </div>
                {advisories.length > 0 ? (
                    <div className="grid gap-4 md:grid-cols-2">
                        {advisories.map((item) => (
                            <article key={item.id} className="rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/70 p-6">
                                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-sky-700 dark:text-sky-300">{item.category}</span>
                                <h3 className="mt-2 text-base font-black text-slate-900 dark:text-white">{item.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 whitespace-pre-line">{item.content}</p>
                                {item.createdAt ? (
                                    <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
                                        Published {item.createdAt.toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" })}
                                    </p>
                                ) : <p className="mt-4 text-[9px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">Fictional demo content — not an active advisory</p>}
                            </article>
                        ))}
                    </div>
                ) : null}
            </section>
        </div>
    );
}
