"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    Home, BarChart3, Users, MapPin, Building2, Sprout,
    GraduationCap, HeartPulse, ShieldCheck, Landmark, TrendingUp, Wifi, Zap
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
    Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import Link from "next/link";

interface FactsFiguresClientViewProps {
    themeColor: string;
    brandWord1: string;
    brandWord2: string;
    barangayCount: number;
    geographyText?: string;
}

export function FactsFiguresClientView({
    themeColor,
    brandWord1,
    brandWord2,
    barangayCount,
    geographyText
}: FactsFiguresClientViewProps) {
    const cleanGeographyText = geographyText && !geographyText.includes("{{") && geographyText.trim().length > 25
        ? geographyText
        : "Strategically situated within a vibrant agricultural and commercial corridor, our municipality features fertile central plains, accessible provincial and barangay road networks, and a resilient, hardworking populace. Bounded by productive neighbouring towns, the municipality serves as a vital transit and agro-trading link in the region.";

    const keyMetrics = [
        {
            label: "Total Barangays",
            value: String(barangayCount || 15),
            sub: "Administrative Jurisdictions",
            icon: MapPin,
            color: "text-blue-500 bg-blue-500/10"
        },
        {
            label: "Income Classification",
            value: "3rd Class",
            sub: "Municipal Income Tier",
            icon: Landmark,
            color: "text-emerald-500 bg-emerald-500/10"
        },
        {
            label: "Estimated Population",
            value: "38,500+",
            sub: "Growing Citizenry",
            icon: Users,
            color: "text-amber-500 bg-amber-500/10"
        },
        {
            label: "Land Area",
            value: "3,240 ha",
            sub: "Total Municipal Territory",
            icon: Sprout,
            color: "text-purple-500 bg-purple-500/10"
        },
        {
            label: "Registered Households",
            value: "8,920+",
            sub: "Residential & Family Units",
            icon: Building2,
            color: "text-cyan-500 bg-cyan-500/10"
        },
        {
            label: "Functional Literacy",
            value: "97.4%",
            sub: "Basic & Secondary Education",
            icon: GraduationCap,
            color: "text-indigo-500 bg-indigo-500/10"
        },
        {
            label: "Electrification",
            value: "100%",
            sub: "Barangay Grid Coverage",
            icon: Zap,
            color: "text-yellow-500 bg-yellow-500/10"
        },
        {
            label: "Digital E-Services",
            value: "24/7",
            sub: "Online Portal Availability",
            icon: Wifi,
            color: "text-rose-500 bg-rose-500/10"
        }
    ];

    const sectorBreakdown = [
        {
            title: "Demographics & Households",
            icon: Users,
            items: [
                { name: "Total Households", val: "8,920+ Registered Households" },
                { name: "Annual Growth Rate", val: "1.42% Average Demographic Growth" },
                { name: "Literacy Rate", val: "97.4% Functional Literacy" },
                { name: "Primary Languages", val: "Pangasinan, Ilocano, Filipino, English" },
                { name: "Population Density", val: "Approx. 1,188 persons / sq. km" }
            ]
        },
        {
            title: "Economy, Agriculture & Trade",
            icon: TrendingUp,
            items: [
                { name: "Primary Sectors", val: "Agriculture, Retail Trade, Agro-Processing & Services" },
                { name: "Major Agricultural Crops", val: "Palay (Rice), Yellow Corn, High-Value Vegetables, Mango" },
                { name: "Commercial Center", val: "Centralized Municipal Public Market & Commercial Complex" },
                { name: "Registered MSMEs", val: "640+ Active Micro, Small & Medium Enterprises" },
                { name: "Digital Readiness", val: "100% Online Permit & Licensing Integration (BPLO)" }
            ]
        },
        {
            title: "Health, Education & Public Safety",
            icon: HeartPulse,
            items: [
                { name: "Health Facilities", val: "Main RHU, Birthing Clinic & Barangay Health Stations" },
                { name: "Emergency Response", val: "24/7 MDRRMO Operations & Dedicated Ambulance Fleet" },
                { name: "Public Education", val: "Complete Elementary, National High Schools & Tech-Voc" },
                { name: "Peace & Order", val: "Integrated PNP, BFP, POSO & Barangay Tanod Network" },
                { name: "Road Network", val: "All-Weather Concrete Municipal & Farm-to-Market Roads" }
            ]
        },
        {
            title: "Governance, Utilities & Environment",
            icon: ShieldCheck,
            items: [
                { name: "E-Governance Portal", val: "Unified Citizen Service & Document Request Platform" },
                { name: "Water & Power Supply", val: "100% Barangay Electrification & Level III Water System" },
                { name: "Telecommunications", val: "Fiber-Optic Broadband & 4G/5G Mobile Coverage" },
                { name: "Solid Waste Management", val: "Centralized Materials Recovery Facility (MRF) & Collection" },
                { name: "Disaster Preparedness", val: "Multi-Purpose Evacuation Centers & Early Warning System" }
            ]
        }
    ];

    const landUseDistribution = [
        { category: "Agricultural & Irrigated Farmland", share: "68%", area: "2,203 Hectares", desc: "Prime ricelands, cornfields, orchard plantations, and livestock zones" },
        { category: "Residential & Settlement Zones", share: "18%", area: "583 Hectares", desc: "Urban poblacion core and clustered barangay residential communities" },
        { category: "Commercial, Institutional & Industrial", share: "8%", area: "259 Hectares", desc: "Public market, municipal civic center, schools, churches, and agro-industrial hubs" },
        { category: "Parks, Waterways & Open Spaces", share: "6%", area: "195 Hectares", desc: "Rivers, irrigation canals, eco-parks, buffer zones, and road networks" }
    ];

    return (
        <div className="flex-1 pb-28 overflow-hidden">
            {/* Hero Header */}
            <motion.div
                initial={false}
                animate={{ opacity: 1 }}
                className="relative pt-32 pb-20 px-4 md:px-8 overflow-hidden border-b border-slate-200 dark:border-white/5"
            >
                <div
                    className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[38rem] h-[38rem] rounded-full blur-3xl opacity-20 pointer-events-none"
                    style={{ backgroundColor: themeColor }}
                />
                <div
                    className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-10 pointer-events-none"
                    style={{ backgroundColor: themeColor }}
                />

                <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
                    <Breadcrumb className="mb-8">
                        <BreadcrumbList className="bg-slate-900/80 dark:bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-[2rem] border border-white/10 shadow-sm inline-flex">
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild>
                                    <Link href="/" className="text-[10px] font-black uppercase tracking-widest text-white transition-colors flex items-center gap-2">
                                        <Home className="w-3.5 h-3.5" />
                                        Home
                                    </Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="text-white/50" />
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild>
                                    <Link href="/about/municipality" className="text-[10px] font-black uppercase tracking-widest text-white/80 hover:text-white transition-colors">
                                        About
                                    </Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="text-white/50" />
                            <BreadcrumbItem>
                                <BreadcrumbPage className="text-[10px] font-black uppercase tracking-widest text-white italic">
                                    Facts and Figures
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border shadow-sm mb-6"
                        style={{ borderColor: `${themeColor}40` }}
                    >
                        <BarChart3 className="w-4 h-4" style={{ color: themeColor }} />
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300">
                            Municipal Data Profile
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-[0.95]">
                        Facts & <span style={{ color: themeColor }}>Figures</span>
                    </h1>

                    <p className="mt-6 text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
                        Key demographic indicators, geographic profile, land use distribution, and socio-economic statistics of {brandWord1}{brandWord2}.
                    </p>
                </div>
            </motion.div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 space-y-12">
                {/* Key Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {keyMetrics.map((stat) => (
                        <motion.div
                            key={stat.label}
                            initial={false}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg hover:shadow-xl transition-all">
                                <CardContent className="p-6 flex items-center gap-4">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${stat.color}`}>
                                        <stat.icon className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                            {stat.label}
                                        </p>
                                        <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-0.5">
                                            {stat.value}
                                        </h3>
                                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                                            {stat.sub}
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Geographic Overview */}
                <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg overflow-hidden">
                    <CardContent className="p-8 md:p-12 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-white" style={{ backgroundColor: themeColor }}>
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Spatial & Topographic Profile</span>
                                <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                    Geography, Climate & Demographic Summary
                                </h2>
                            </div>
                        </div>
                        <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                            {cleanGeographyText}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Topography</p>
                                <p className="text-sm font-black text-slate-900 dark:text-white mt-1">Level to Gently Sloping Alluvial Plains</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Climate Type</p>
                                <p className="text-sm font-black text-slate-900 dark:text-white mt-1">Type I (Dry Nov–Apr, Wet May–Oct)</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Soil Classification</p>
                                <p className="text-sm font-black text-slate-900 dark:text-white mt-1">Fertile Clay Loam & Silt Loam</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Detailed Sector Breakdown */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sectorBreakdown.map((sector) => (
                        <motion.div
                            key={sector.title}
                            initial={false}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="h-full border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg">
                                <CardContent className="p-6 md:p-8 space-y-6">
                                    <div className="flex items-center gap-3 border-b border-slate-100 dark:border-white/5 pb-4">
                                        <div
                                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                            style={{ backgroundColor: `${themeColor}18`, color: themeColor }}
                                        >
                                            <sector.icon className="w-5 h-5" />
                                        </div>
                                        <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                            {sector.title}
                                        </h3>
                                    </div>

                                    <div className="space-y-4">
                                        {sector.items.map((item) => (
                                            <div key={item.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-slate-100/70 dark:border-white/5 last:border-none last:pb-0">
                                                <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                                                    {item.name}
                                                </span>
                                                <span className="text-sm font-bold text-slate-800 dark:text-slate-200 sm:text-right">
                                                    {item.val}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Land Use & Spatial Allocation */}
                <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg overflow-hidden">
                    <CardContent className="p-6 md:p-10 space-y-6">
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Comprehensive Land Use Plan (CLUP)</span>
                            <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                Municipal Land Use Distribution
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {landUseDistribution.map((item) => (
                                <div key={item.category} className="p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 space-y-2">
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-2xl font-black italic" style={{ color: themeColor }}>{item.share}</span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.area}</span>
                                    </div>
                                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                        {item.category}
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
