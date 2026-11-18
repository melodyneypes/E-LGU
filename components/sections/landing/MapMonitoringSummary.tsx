import Link from "next/link";
import { ArrowUpRight, CloudSun, Droplets, Wind } from "lucide-react";
import { SimulatedSituationMap } from "@/components/maps/SimulatedSituationMap";
import { SAMPLE_WEATHER, type WeatherAdvisory } from "@/lib/public-showcase";

export function MapMonitoringSummary({ weatherAdvisories }: { weatherAdvisories: WeatherAdvisory[] }) {
    const featuredWeatherNotice = weatherAdvisories[0];
    const weatherNoticeText = featuredWeatherNotice && !featuredWeatherNotice.isSample
        ? featuredWeatherNotice.title
        : SAMPLE_WEATHER.alert;

    return (
        <section className="max-w-7xl mx-auto px-6 py-8 md:py-12" aria-labelledby="landing-map-monitoring-title">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary">Safety & Weather</p>
                    <h2 id="landing-map-monitoring-title" className="mt-2 text-2xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white md:text-4xl">
                        Map Monitoring Summary
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
                        Sample community situation map and weather snapshot. These are illustrative demo values, not live monitoring data.
                    </p>
                </div>
                <Link
                    href="/map-monitoring"
                    className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-primary hover:underline"
                >
                    Open Map Monitoring <ArrowUpRight className="h-4 w-4" />
                </Link>
            </div>

            <div className="grid items-start gap-5 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <SimulatedSituationMap />
                </div>

                <aside className="overflow-hidden rounded-[2rem] border border-sky-200 bg-gradient-to-br from-sky-700 to-blue-950 p-5 text-white shadow-xl dark:border-sky-900/60 sm:p-6 lg:col-span-4">
                    <div className="flex items-start justify-between gap-3">
                        <div>
                            <span className="inline-flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-sky-100">
                                <CloudSun className="h-4 w-4" />
                                Weather Watch · {featuredWeatherNotice?.isSample ? "Sample" : "LGU Notice"}
                            </span>
                            <h3 className="mt-3 text-3xl font-black uppercase italic tracking-tight">
                                {SAMPLE_WEATHER.temperature}° {SAMPLE_WEATHER.condition}
                            </h3>
                        </div>
                        <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[8px] font-black uppercase tracking-wider text-amber-200">
                            {featuredWeatherNotice?.isSample ? "Demo only" : "Published"}
                        </span>
                    </div>

                    <p className="mt-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-xs leading-relaxed text-sky-50">
                        {weatherNoticeText}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                        {SAMPLE_WEATHER.metrics.slice(0, 4).map((metric, index) => {
                            const Icon = index === 0 ? Droplets : index === 1 ? Wind : CloudSun;
                            return (
                                <div key={metric.label} className="rounded-xl border border-white/10 bg-white/[0.07] p-3">
                                    <div className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-wider text-sky-100">
                                        <Icon className="h-3 w-3" />
                                        {metric.label}
                                    </div>
                                    <p className="mt-1.5 text-sm font-black text-white">{metric.value}</p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-5 border-t border-white/15 pt-4">
                        <div className="flex items-center justify-between gap-3">
                            <h4 className="text-[9px] font-black uppercase tracking-wider text-sky-100">3-day sample outlook</h4>
                            <Link href="/user/weather-watch" className="text-[9px] font-black uppercase tracking-wider text-white hover:underline">
                                Full weather page <ArrowUpRight className="ml-1 inline h-3 w-3" />
                            </Link>
                        </div>
                        <div className="mt-2 divide-y divide-white/10">
                            {SAMPLE_WEATHER.forecast.slice(0, 3).map((day) => (
                                <div key={day.day} className="flex items-center justify-between gap-2 py-2 text-[10px]">
                                    <span className="font-bold text-white">{day.day}</span>
                                    <span className="text-sky-100">{day.condition}</span>
                                    <span className="font-black text-white">{day.high}° / {day.low}°</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className="mt-3 text-[8px] font-bold uppercase tracking-wider text-amber-200">
                        Not a live forecast; check official advisories for current conditions.
                    </p>
                </aside>
            </div>
        </section>
    );
}
