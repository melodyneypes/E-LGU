"use client";

import * as React from "react";
import { motion, Variants } from "framer-motion";
import {
    Target, Eye, Quote, HeartHandshake, Building2, Home, Globe,
    Landmark, ShieldCheck, Cpu, Users, Clock, MapPin, Phone, Mail, Award, Sprout
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import Link from "next/link";
import { PastMayorsExhibit } from "./PastMayorsExhibit";

interface PastMayor {
    id: string;
    name: string;
    termStart: string;
    termEnd: string;
    description: string | null;
    imageUrl: string | null;
    order: number;
}

interface AboutClientViewProps {
    aboutData: {
        geographyOrDemographics?: string | null;
        mayorImageUrl?: string | null;
        mayorMessage?: string | null;
        history?: string | null;
        mission?: string | null;
        vision?: string | null;
        coreValues?: string | null;
    };
    pastMayors: PastMayor[];
    themeColor: string;
    brandWord1: string;
    brandWord2: string;
    isBarangayView?: boolean;
}

export function AboutClientView({ aboutData, pastMayors, themeColor, brandWord1, brandWord2, isBarangayView }: AboutClientViewProps) {
    const fadeIn: Variants = {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const developmentPillars = [
        {
            icon: Cpu,
            title: "Digital & Smart Governance",
            desc: "Paperless permit processing, automated queue management, and 24/7 citizen portal access for every household."
        },
        {
            icon: Sprout,
            title: "Agricultural & Economic Growth",
            desc: "Modernized irrigation, farm-to-market infrastructure, and livelihood support for farmers and local entrepreneurs."
        },
        {
            icon: Users,
            title: "Inclusive Social Welfare",
            desc: "Accessible Rural Health Unit consultations, educational scholarships, and responsive senior citizen & PWD programs."
        },
        {
            icon: ShieldCheck,
            title: "Resilience & Public Safety",
            desc: "Round-the-clock MDRRMO operations, POSO traffic management, and integrated barangay peace and order networks."
        }
    ];

    const historicalMilestones = [
        {
            era: "Early Settlement",
            title: "Agricultural Foundations",
            detail: "Pioneering farming families established vibrant communities across the fertile plains, laying the groundwork for trade and local governance."
        },
        {
            era: "Municipal Charter",
            title: "Formal Establishment of the Town",
            detail: "Recognition as an independent municipality with organized barangay jurisdictions, a central town plaza, and the first municipal hall."
        },
        {
            era: "Infrastructure Expansion",
            title: "Roads, Schools & Public Market",
            detail: "Construction of all-weather barangay roads, public elementary and secondary schools, rural health stations, and the commercial market center."
        },
        {
            era: "Modern Era",
            title: "E-LGU Digital Transformation",
            detail: "Launch of the unified Smart Municipality Citizen Portal connecting all barangays, municipal offices, and public services online."
        }
    ];

    return (
        <div className="flex-1 pb-32 overflow-hidden">
            {/* Hero Header */}
            <motion.div
                initial={false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="relative pt-32 pb-24 px-4 md:px-8 overflow-hidden border-b border-slate-200 dark:border-white/5"
            >
                {/* Background Blobs */}
                <div
                    className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[40rem] h-[40rem] rounded-full blur-3xl opacity-20 pointer-events-none"
                    style={{ backgroundColor: themeColor }}
                />
                <div
                    className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-10 pointer-events-none"
                    style={{ backgroundColor: themeColor }}
                />

                <div className="max-w-7xl mx-auto relative z-10 flex text-center flex-col items-center">
                    <Breadcrumb className="mb-8 relative z-10">
                        <BreadcrumbList className="bg-slate-900/80 dark:bg-black/40 backdrop-blur-md px-6 py-2.5 rounded-[2rem] border border-white/10 shadow-sm inline-flex">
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
                                <BreadcrumbPage className="text-[10px] font-black uppercase tracking-widest text-white italic">
                                    {isBarangayView ? "About Our Barangay" : "About Our Municipality"}
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    <motion.div
                        initial={false}
                        animate={{ scale: 1, opacity: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border shadow-sm mb-6"
                        style={{ borderColor: `${themeColor}40` }}
                    >
                        <Globe className="w-4 h-4" style={{ color: themeColor }} />
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300">
                            Discover Our Heritage & Governance
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl lg:text-8xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-[0.9]"
                    >
                        Welcome to
                        <br />
                        <span style={{ color: themeColor }}>{isBarangayView ? `Barangay ${brandWord2}` : `${brandWord1}${brandWord2}`}</span>
                    </motion.h1>

                    <motion.p
                        initial={false}
                        animate={{ opacity: 1 }}
                        className="mt-6 md:mt-8 text-base md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed"
                    >
                        {aboutData.geographyOrDemographics || "Learn about our rich history, deep-rooted core values, and our shared vision towards progress."}
                    </motion.p>
                </div>
            </motion.div>

            {/* Main Content Blocks */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 md:mt-24 space-y-16 md:space-y-28">

                {/* Mayor's Message */}
                <motion.div
                    initial={false}
                    animate="visible"
                    variants={fadeIn}
                    className="w-full"
                >
                    <Card className="border border-slate-200/80 dark:border-white/10 shadow-xl bg-white dark:bg-slate-900 rounded-[2rem] overflow-hidden relative w-full">
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-100/60 dark:to-slate-950/50 pointer-events-none" />
                        <div className="p-6 py-8 md:p-12 lg:p-16 relative z-10">

                            <div className="flex flex-col items-center text-center mb-8 md:mb-12">
                                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-md" style={{ backgroundColor: `${themeColor}20`, color: themeColor }}>
                                    <Quote className="w-6 h-6" />
                                </div>
                                <h2 className="text-xs md:text-sm font-extrabold uppercase tracking-[0.2em] text-slate-500 mb-2">Message from the Office</h2>
                                <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none uppercase italic">
                                    {isBarangayView ? "Captain's" : "Mayor's"} <span style={{ color: themeColor }}>Message</span>
                                </h3>
                            </div>

                            <div className="flow-root">
                                {aboutData.mayorImageUrl ? (
                                    <div className="w-full md:w-[280px] lg:w-[320px] aspect-[3/4] rounded-[1.5rem] overflow-hidden shadow-xl mb-6 md:float-left md:mr-10 md:mb-6 group relative bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none z-10" />
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={aboutData.mayorImageUrl}
                                            alt={isBarangayView ? "Captain" : "Mayor"}
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute bottom-6 left-6 right-6 z-20 pointer-events-none">
                                            <p className="text-white text-lg font-black uppercase italic tracking-tighter leading-none">
                                                {isBarangayView ? "Hon. Barangay Captain" : "Hon. Municipal Mayor"}
                                            </p>
                                            <p className="text-white/75 text-[10px] font-bold uppercase tracking-widest mt-1">
                                                Office of the Local Chief Executive
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-full md:w-[280px] lg:w-[320px] aspect-[3/4] rounded-[1.5rem] overflow-hidden shadow-xl mb-6 md:float-left md:mr-10 md:mb-6 relative flex items-center justify-center p-12 bg-slate-100 dark:bg-slate-800">
                                        <div className="text-center opacity-60 space-y-4 relative z-10">
                                            <Building2 className="w-16 h-16 mx-auto" style={{ color: themeColor }} />
                                            <p className="text-xs font-bold uppercase tracking-widest">{isBarangayView ? "Barangay Office" : "Office of the Mayor"}</p>
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <p className="text-base md:text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed italic font-medium whitespace-pre-wrap">
                                        {aboutData.mayorMessage}
                                    </p>
                                    <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 inline-flex items-center gap-3">
                                        <Award className="w-5 h-5" style={{ color: themeColor }} />
                                        <span className="text-xs font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">
                                            Office of the {isBarangayView ? "Punong Barangay" : "Municipal Mayor"} • {brandWord1}{brandWord2}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </motion.div>

                {/* Historical Background */}
                <motion.div
                    initial={false}
                    animate="visible"
                    variants={fadeIn}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
                >
                    <div className="lg:col-span-5 space-y-4 md:space-y-6 relative">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-0.5" style={{ backgroundColor: themeColor }} />
                            <h2 className="text-xs md:text-sm font-extrabold uppercase tracking-[0.3em] text-slate-500">Origins & Heritage</h2>
                        </div>
                        <h3 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter text-slate-900 dark:text-white leading-none uppercase italic">
                            Historical <br /><span style={{ color: themeColor }}>Background</span>
                        </h3>
                        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                            Tracing the journey of our community from its earliest agricultural settlements to a modern, digitally connected municipality.
                        </p>
                    </div>
                    <div className="lg:col-span-7">
                        <Card className="border border-slate-200/80 dark:border-white/10 shadow-xl bg-white dark:bg-slate-900 rounded-3xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1.5 h-full" style={{ backgroundColor: themeColor }} />
                            <CardContent className="p-6 md:p-10">
                                <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-medium">
                                    {aboutData.history}
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </motion.div>

                {/* Historical Milestones Grid */}
                <div className="space-y-6">
                    <div className="flex flex-col items-start">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Key Chapters</span>
                        <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                            Municipal Evolution & Milestones
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {historicalMilestones.map((m, idx) => (
                            <Card key={m.title} className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg">
                                <CardContent className="p-6 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5" style={{ color: themeColor }}>
                                            {m.era}
                                        </span>
                                        <span className="text-xl font-black italic text-slate-300 dark:text-slate-700">
                                            0{idx + 1}
                                        </span>
                                    </div>
                                    <h4 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                        {m.title}
                                    </h4>
                                    <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                        {m.detail}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Mission & Vision Cards */}
                <motion.div
                    initial={false}
                    animate="visible"
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10"
                >
                    {/* Mission Card */}
                    <motion.div variants={fadeIn} className="h-full">
                        <Card className="h-full border-slate-200 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300 group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500 pointer-events-none">
                                <Target className="w-48 h-48" style={{ color: themeColor }} />
                            </div>
                            <CardContent className="p-6 md:p-12 flex flex-col h-full relative z-10">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-md" style={{ backgroundColor: `${themeColor}20`, color: themeColor }}>
                                    <Target className="w-7 h-7" />
                                </div>
                                <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-1">Our Mandate</h2>
                                <h3 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white mb-4 uppercase italic">Mission</h3>
                                <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium whitespace-pre-wrap flex-grow">
                                    {aboutData.mission}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Vision Card */}
                    <motion.div variants={fadeIn} className="h-full">
                        <Card className="h-full border-none shadow-xl hover:shadow-2xl transition-all duration-300 group rounded-3xl overflow-hidden relative" style={{ backgroundColor: themeColor }}>
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500 pointer-events-none">
                                <Eye className="w-48 h-48 text-white" />
                            </div>
                            <CardContent className="p-6 md:p-12 flex flex-col h-full relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-6 shadow-md text-white backdrop-blur-md">
                                    <Eye className="w-7 h-7" />
                                </div>
                                <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/75 mb-1">Our Future</h2>
                                <h3 className="text-2xl md:text-4xl font-black text-white mb-4 uppercase italic">Vision</h3>
                                <p className="text-base md:text-lg text-white/95 leading-relaxed font-medium whitespace-pre-wrap flex-grow">
                                    {aboutData.vision}
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>

                {/* Core Values */}
                <motion.div
                    initial={false}
                    animate="visible"
                    variants={fadeIn}
                    className="max-w-5xl mx-auto"
                >
                    <div className="relative p-8 md:p-14 rounded-3xl text-center border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-lg overflow-hidden">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1" style={{ background: `linear-gradient(90deg, transparent, ${themeColor}, transparent)` }} />

                        <HeartHandshake className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-4 opacity-90" style={{ color: themeColor }} />
                        <h2 className="text-[10px] md:text-xs font-extrabold uppercase tracking-[0.3em] text-slate-400 mb-2">Guiding Principles</h2>
                        <h3 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tight uppercase italic">Core Values</h3>

                        <div className="relative">
                            <p className="text-lg md:text-2xl text-slate-700 dark:text-slate-200 leading-relaxed font-black whitespace-pre-wrap italic relative z-10 px-4">
                                {aboutData.coreValues}
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Strategic Governance Pillars */}
                <div className="space-y-6">
                    <div className="flex flex-col items-center text-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Executive Agenda</span>
                        <h3 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight mt-1">
                            Strategic Development <span style={{ color: themeColor }}>Pillars</span>
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {developmentPillars.map((pillar) => (
                            <Card key={pillar.title} className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg hover:shadow-xl transition-all">
                                <CardContent className="p-6 space-y-4">
                                    <div
                                        className="w-12 h-12 rounded-2xl flex items-center justify-center"
                                        style={{ backgroundColor: `${themeColor}18`, color: themeColor }}
                                    >
                                        <pillar.icon className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                        {pillar.title}
                                    </h4>
                                    <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                        {pillar.desc}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Municipal Hall Operations & Quick Info */}
                <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg overflow-hidden">
                    <CardContent className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-start gap-4">
                            <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${themeColor}18`, color: themeColor }}>
                                <MapPin className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Seat of Government</p>
                                <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase mt-0.5">Municipal Hall Compound</h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Poblacion District, Municipal Civic Center</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${themeColor}18`, color: themeColor }}>
                                <Clock className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Office Hours</p>
                                <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase mt-0.5">Monday – Friday, 8:00 AM – 5:00 PM</h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">24/7 Emergency Operations (MDRRMO / PNP / RHU)</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${themeColor}18`, color: themeColor }}>
                                <Phone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Public Assistance Desk</p>
                                <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase mt-0.5">(075) 000-0000 • info@portal.gov.ph</h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Online Citizen Portal Open 24/7</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </div>

            {pastMayors && pastMayors.length > 0 && (
                <div className="w-full mt-16 md:mt-24">
                    <PastMayorsExhibit
                        mayors={pastMayors}
                        brandWord1={brandWord1}
                        brandWord2={brandWord2}
                        isBarangayView={isBarangayView}
                    />
                </div>
            )}
        </div>
    );
}
