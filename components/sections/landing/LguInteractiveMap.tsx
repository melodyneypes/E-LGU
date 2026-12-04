"use client";

import React from "react";
import Link from "next/link";
import { Compass, ExternalLink } from "lucide-react";
import { SimulatedSituationMap } from "@/components/maps/SimulatedSituationMap";
import lguConfig from "@/config/lgu.config.json";
import { configuredBarangays } from "@/lib/utils/lgu";

export function LguInteractiveMap() {
    const lguName = lguConfig.identity.name;
    const lguProvince = lguConfig.identity.province;

    return (
        <section id="interactive-map" className="py-10 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                        <Compass className="w-4 h-4 text-emerald-600" />
                        <span>Municipal Geospatial Directory</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                        Explore {lguName}, {lguProvince}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        Navigate through {configuredBarangays.length} barangays, municipal facilities, schools, clinics, and public landmarks across {lguName}.
                    </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    <Link
                        href="/map-monitoring"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold shadow-md hover:bg-slate-800 dark:hover:bg-slate-100 transition-all"
                    >
                        <span>Full Map View</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                </div>
            </div>

            <div className="relative w-full rounded-3xl overflow-hidden border border-slate-200/90 dark:border-white/10 shadow-2xl bg-slate-100 dark:bg-slate-900">
                <SimulatedSituationMap />
            </div>
        </section>
    );
}

export default LguInteractiveMap;
