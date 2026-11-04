"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    Compass,
    CloudLightning,
    Video,
    ShieldAlert,
    Wind,
    Waves,
    Activity,
    AlertTriangle,
    Radio,
    MapPin,
    Layers,
    Home,
    PhoneCall,
} from "lucide-react";
import { SimulatedSituationMap } from "@/components/maps/SimulatedSituationMap";
import { SimpleDisasterView } from "@/app/admin/disasters/components/SimpleDisasterView";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface MapMonitoringClientViewProps {
    themeColor?: string;
    brandWord1?: string;
    brandWord2?: string;
    initialMaps?: any[];
}

export function MapMonitoringClientView({
    themeColor = "#0038a8",
    brandWord1 = "E-",
    brandWord2 = "LGU",
    initialMaps = [],
}: MapMonitoringClientViewProps) {
    const [selectedMap, setSelectedMap] = React.useState<any>(initialMaps[0] || null);

    const cctvFeeds = [
        {
            id: "cam-01",
            name: "Municipal Hall Junction",
            sector: "Poblacion Central",
            status: "ONLINE",
            fps: "30 FPS · 1080p",
            traffic: "Light Traffic",
        },
        {
            id: "cam-02",
            name: "Public Market Main Gate",
            sector: "Commercial District",
            status: "ONLINE",
            fps: "30 FPS · 1080p",
            traffic: "Moderate Flow",
        },
        {
            id: "cam-03",
            name: "National Highway Crossing",
            sector: "Boundary North",
            status: "ONLINE",
            fps: "30 FPS · 1080p",
            traffic: "Clear Roadway",
        },
        {
            id: "cam-04",
            name: "Bridge & Spillway Sensor",
            sector: "River Basin Sector",
            status: "ONLINE",
            fps: "24 FPS · IR Night",
            traffic: "Water Level Normal",
        },
    ];

    return (
        <main className="flex-1 pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-12">
            {/* Breadcrumb */}
            <div>
                <Breadcrumb>
                    <BreadcrumbList className="bg-white/80 dark:bg-white/5 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-slate-200/80 dark:border-white/10 w-fit shadow-sm">
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link
                                    href="/"
                                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors"
                                >
                                    <Home className="w-3.5 h-3.5 mb-0.5" />
                                    Home
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage
                                className="text-[10px] font-black uppercase tracking-widest italic"
                                style={{ color: themeColor }}
                            >
                                Map Monitoring
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            {/* Hero Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200/70 dark:border-white/10 pb-8">
                <div className="space-y-4 max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] bg-rose-500/10 text-rose-500 border border-rose-500/20">
                        <Radio className="w-3.5 h-3.5 animate-pulse" />
                        <span>Command & Spatial Monitoring Center</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div
                            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-white shadow-xl shrink-0"
                            style={{ backgroundColor: themeColor }}
                        >
                            <Compass className="w-6 h-6 sm:w-7 sm:h-7" />
                        </div>
                        <div>
                            <h1 className="text-3xl sm:text-5xl font-black uppercase italic tracking-tighter text-slate-900 dark:text-white leading-none">
                                Map <span style={{ color: themeColor }}>Monitoring</span>
                            </h1>
                            <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] text-slate-400 mt-1">
                                Interactive Spatial Map, CCTV & Safety Monitor
                            </p>
                        </div>
                    </div>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium italic leading-relaxed">
                        Real-time situational awareness hub of {brandWord1}{brandWord2}. Track community facilities, simulated response units, regional weather systems, and public safety advisories.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <Link href="/road-advisory/local">
                        <Button
                            variant="outline"
                            className="h-11 px-5 rounded-2xl font-black uppercase tracking-widest text-[10px] border-slate-200 dark:border-white/10 gap-2"
                        >
                            <MapPin className="w-4 h-4 text-amber-500" />
                            Live Road Advisory
                        </Button>
                    </Link>
                    <Link href="/user/hotlines">
                        <Button
                            style={{ backgroundColor: themeColor }}
                            className="h-11 px-5 rounded-2xl font-black uppercase tracking-widest text-[10px] text-white gap-2 shadow-lg"
                        >
                            <PhoneCall className="w-4 h-4" />
                            Emergency Hotlines
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Interactive Community Situation Map */}
            <SimulatedSituationMap />

            {/* Live Weather Radar + Environmental Pulse */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-8 bg-white dark:bg-[#0f1420] rounded-[2rem] border border-slate-200 dark:border-white/10 shadow-xl overflow-hidden flex flex-col">
                    <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-white/5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <CloudLightning className="w-5 h-5 text-sky-500" />
                            <div>
                                <h2 className="text-lg font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                                    Live Weather & Wind Radar
                                </h2>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                                    Regional meteorological feed powered by Windy ECMWF
                                </p>
                            </div>
                        </div>
                        <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-sky-500/10 text-sky-500 border border-sky-500/20">
                            Live Satellite Feed
                        </span>
                    </div>
                    <div className="relative flex-1 min-h-[380px] sm:min-h-[440px] bg-slate-900">
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=°C&metricWind=km/h&zoom=6&overlay=wind&product=ecmwf&level=surface&lat=15.9&lon=120.4"
                            frameBorder="0"
                            title="Live Weather Map"
                            loading="lazy"
                            className="absolute inset-0 w-full h-full"
                        />
                    </div>
                </div>

                {/* Environmental Telemetry & Advisories */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="p-6 sm:p-8 bg-white dark:bg-[#0f1420] rounded-[2rem] border border-slate-200 dark:border-white/10 shadow-xl space-y-6 flex-1">
                        <h3 className="text-base font-black text-slate-900 dark:text-white uppercase italic tracking-tight flex items-center gap-2.5">
                            <Activity className="w-5 h-5" style={{ color: themeColor }} />
                            Environmental Telemetry
                        </h3>

                        <div className="space-y-4">
                            {[
                                { label: "Weather Condition", value: "Fair / Partly Cloudy", icon: CloudLightning, color: "text-sky-500" },
                                { label: "Surface Wind", value: "12 – 18 km/h NE", icon: Wind, color: "text-teal-500" },
                                { label: "Waterway / Spillway", value: "Normal Level", icon: Waves, color: "text-blue-500" },
                                { label: "Seismic Alert", value: "Level 0 (Normal)", icon: Activity, color: "text-emerald-500" },
                                { label: "Flood Risk Index", value: "Low Advisory", icon: AlertTriangle, color: "text-amber-500" },
                            ].map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/5"
                                >
                                    <div className="flex items-center gap-3">
                                        <item.icon className={cn("w-4 h-4 shrink-0", item.color)} />
                                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                            {item.label}
                                        </span>
                                    </div>
                                    <span className="text-[11px] font-black text-slate-900 dark:text-white uppercase">
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 sm:p-7 bg-slate-900 dark:bg-[#0a0f1d] rounded-[2rem] border border-white/10 text-white space-y-3 shadow-xl">
                        <div className="flex items-center gap-2.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-400">
                                MDRRMO Operations Status
                            </h4>
                        </div>
                        <p className="text-xs text-slate-300 font-medium italic leading-relaxed">
                            All municipal monitoring nodes and emergency dispatch channels are operating normally. Report road hazards or emergencies immediately through our 24/7 hotlines.
                        </p>
                    </div>
                </div>
            </div>

            {/* Public Safety CCTV Grid (Illustrative Preview) */}
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <Video className="w-5 h-5 text-rose-500" />
                            <h2 className="text-2xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                                Municipal Traffic & Safety Nodes
                            </h2>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium italic mt-1">
                            Key public intersections and critical infrastructure monitoring points
                        </p>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-500/10 text-amber-500 border border-amber-500/20 w-fit">
                        Public Node Status Overview
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {cctvFeeds.map((cam) => (
                        <div
                            key={cam.id}
                            className="rounded-3xl bg-white dark:bg-[#0f1420] border border-slate-200 dark:border-white/10 overflow-hidden shadow-lg flex flex-col justify-between"
                        >
                            <div className="relative h-40 bg-slate-950 p-4 flex flex-col justify-between overflow-hidden">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),transparent_70%)]" />
                                <div className="relative z-10 flex items-center justify-between">
                                    <span className="px-2.5 py-1 rounded-md bg-black/60 border border-white/10 text-[9px] font-mono font-bold text-slate-300 uppercase">
                                        {cam.id}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-[9px] font-black text-emerald-300 uppercase tracking-wider">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        {cam.status}
                                    </span>
                                </div>
                                <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center">
                                    <Video className="w-8 h-8 text-slate-600 mb-1.5" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">
                                        {cam.fps}
                                    </span>
                                </div>
                                <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-slate-400">
                                    <span>{cam.sector}</span>
                                    <span className="text-cyan-400 font-bold">{cam.traffic}</span>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="text-sm font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                                    {cam.name}
                                </h3>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                                    Monitored by POSO & MDRRMO Command
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Published Hazard Maps Section (if any exist in DB) */}
            {initialMaps.length > 0 && (
                <div className="space-y-6 pt-4 border-t border-slate-200/70 dark:border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <ShieldAlert className="w-6 h-6 text-blue-600" />
                            <div>
                                <h2 className="text-2xl font-black uppercase italic tracking-tight text-slate-900 dark:text-white">
                                    Published Hazard & Vulnerability Maps
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium italic">
                                    Official geological and flood susceptibility overlays
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {initialMaps.map((map) => (
                                <button
                                    key={map.id}
                                    onClick={() => setSelectedMap(map)}
                                    className={cn(
                                        "px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 border",
                                        selectedMap?.id === map.id
                                            ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                                            : "bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10"
                                    )}
                                >
                                    <Layers className="w-3.5 h-3.5" />
                                    {map.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    {selectedMap && (
                        <motion.div initial={false} animate={{ opacity: 1 }}>
                            <SimpleDisasterView
                                title={selectedMap.title}
                                description={selectedMap.description || "Official hazard assessment for the municipality."}
                                imagePath={selectedMap.imagePath}
                                riskLevel={selectedMap.riskLevel}
                            />
                        </motion.div>
                    )}
                </div>
            )}
        </main>
    );
}

