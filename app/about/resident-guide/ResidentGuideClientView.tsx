"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    Home, BookOpen, FileText, Building2, CreditCard,
    HeartPulse, Siren, CheckCircle2, ArrowRight, ShieldCheck,
    Landmark, ShieldAlert, Clock, MapPin
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import Link from "next/link";

interface ResidentGuideClientViewProps {
    themeColor: string;
    brandWord1: string;
    brandWord2: string;
}

export function ResidentGuideClientView({
    themeColor,
    brandWord1,
    brandWord2,
}: ResidentGuideClientViewProps) {
    const onboardingSteps = [
        {
            step: "01",
            title: "Create Your Citizen Account",
            desc: "Register on the E-LGU portal using a valid email address and mobile number to unlock online municipal services.",
            href: "/auth/register",
            cta: "Register Now"
        },
        {
            step: "02",
            title: "Complete Resident Verification",
            desc: "Fill out your Resident Profile and upload a valid government ID or Barangay Clearance for verified status.",
            href: "/user/resident-profile",
            cta: "Go to Profile"
        },
        {
            step: "03",
            title: "Request Permits & Appointments",
            desc: "Submit applications for Civil Registry, Business Permits, Cedula, Engineering Clearances, or RHU check-ups online.",
            href: "/#services",
            cta: "Browse Services"
        },
        {
            step: "04",
            title: "Track Status & Receive Updates",
            desc: "Monitor real-time application progress, download digital queue tickets, and receive notifications in your hub.",
            href: "/user/services/requests",
            cta: "Track Requests"
        }
    ];

    const serviceGuides = [
        {
            title: "Civil Registry Documents",
            office: "Local Civil Registrar (LCR)",
            processingTime: "15–30 mins (Certified Copy)",
            icon: FileText,
            color: "text-blue-500 bg-blue-500/10",
            href: "/user/services/civil-registry",
            requirements: [
                "Valid Government-issued ID of the document owner or requester",
                "Signed Authorization Letter & Valid ID of representative (if applicable)",
                "Exact full name, date, and place of birth, marriage, or death",
                "Official receipt of processing fee from the Municipal Treasury"
            ]
        },
        {
            title: "Business Permit & Licensing (BPLO)",
            office: "Business Permits & Licensing Office",
            processingTime: "1–2 Working Days (BOSS)",
            icon: Building2,
            color: "text-cyan-500 bg-cyan-500/10",
            href: "/user/services/business-permit-appointment",
            requirements: [
                "DTI / SEC / CDA Registration Certificate",
                "Barangay Business Clearance for the current year",
                "Community Tax Certificate (Cedula)",
                "Sanitary Permit, Zoning Clearance & Fire Safety Inspection Certificate (FSIC)"
            ]
        },
        {
            title: "Community Tax Certificate (Cedula)",
            office: "Municipal Treasurer's Office (MTO)",
            processingTime: "10–15 mins",
            icon: CreditCard,
            color: "text-indigo-500 bg-indigo-500/10",
            href: "/user/services/cedula-appointment",
            requirements: [
                "Valid ID showing residential address in the municipality",
                "Declaration of gross annual income or salary (for employed/business owners)",
                "Previous year's Cedula or BIR Form 2316 (optional reference)",
                "Booked online appointment slot via the Citizen Portal"
            ]
        },
        {
            title: "Real Property Tax (Amilyar / RPT)",
            office: "Assessor & Municipal Treasury",
            processingTime: "15–20 mins",
            icon: Landmark,
            color: "text-emerald-500 bg-emerald-500/10",
            href: "/user/services/real-property-tax-appointment",
            requirements: [
                "Latest Official Receipt of Real Property Tax payment",
                "Tax Declaration Number (TDN) or Property Index Number (PIN)",
                "Valid ID of Property Owner or Authorized Representative",
                "Early payments qualify for statutory prompt payment discounts"
            ]
        },
        {
            title: "Engineering & Building Permits",
            office: "Office of the Municipal Engineer",
            processingTime: "3–5 Working Days",
            icon: ShieldCheck,
            color: "text-amber-500 bg-amber-500/10",
            href: "/user/services/building-permit",
            requirements: [
                "Certified True Copy of Land Title (OCT/TCT) & Updated Tax Declaration",
                "5 Sets of Signed and Sealed Architectural, Structural, Electrical & Plumbing Plans",
                "Barangay Construction Clearance & MPDC Locational Clearance",
                "Bill of Materials, Cost Estimates, and PRC Licenses of signing engineers"
            ]
        },
        {
            title: "Rural Health Unit (RHU) Consultations",
            office: "Municipal Health Office",
            processingTime: "Same-Day Consultation",
            icon: HeartPulse,
            color: "text-rose-500 bg-rose-500/10",
            href: "/user/services/rural-health-unit",
            requirements: [
                "Verified Resident Profile or Patient Record Number",
                "Online consultation schedule or walk-in triage slip",
                "PhilHealth ID / Konsulta Registration (for free medicine & laboratory benefits)",
                "Previous medical prescriptions or diagnostic results (if applicable)"
            ]
        },
        {
            title: "Public Order & Safety (POSO) Clearance",
            office: "Public Order & Safety Office",
            processingTime: "15–30 mins",
            icon: ShieldAlert,
            color: "text-orange-500 bg-orange-500/10",
            href: "/user/poso",
            requirements: [
                "Valid Driver's License or Official Receipt / Certificate of Registration (OR/CR)",
                "Barangay Clearance or TODA Membership Endorsement (for tricycle franchises)",
                "Citation ticket reference number (for traffic violation settlement)",
                "Event road-use request letter (for parade or temporary street closure permits)"
            ]
        },
        {
            title: "Emergency & Incident Reporting",
            office: "MDRRMO 24/7 Command Center",
            processingTime: "Immediate Dispatch",
            icon: Siren,
            color: "text-red-500 bg-red-500/10",
            href: "/#reports",
            requirements: [
                "Exact location, barangay landmark, or pinned GPS map coordinates",
                "Clear photo evidence or brief description of the hazard/emergency",
                "Active mobile contact number for MDRRMO / PNP / BFP responder callback",
                "Number of individuals requiring medical or rescue assistance"
            ]
        }
    ];

    const officeDirectory = [
        { office: "Office of the Municipal Mayor", location: "2nd Floor, Main Municipal Hall", hours: "Mon–Fri, 8:00 AM – 5:00 PM", services: "Executive Clearances, Endorsements, Public Assistance" },
        { office: "Local Civil Registrar (LCR)", location: "Ground Floor, West Wing", hours: "Mon–Fri, 8:00 AM – 5:00 PM", services: "Birth, Marriage, Death Certificates & Late Registration" },
        { office: "Municipal Treasurer's Office (MTO)", location: "Ground Floor, Central Lobby", hours: "Mon–Fri, 8:00 AM – 5:00 PM", services: "Cedula, Real Property Tax, Business Tax & Official Receipts" },
        { office: "Business Permits & Licensing (BPLO)", location: "Ground Floor, One-Stop Shop", hours: "Mon–Fri, 8:00 AM – 5:00 PM", services: "New Business Permits, Renewals & Mayor's Clearances" },
        { office: "Municipal Engineering & MPDC", location: "2nd Floor, East Wing", hours: "Mon–Fri, 8:00 AM – 5:00 PM", services: "Building, Occupancy, Fencing, Demolition & Zoning Permits" },
        { office: "Municipal Rural Health Unit (RHU)", location: "Municipal Health Compound", hours: "Mon–Fri (OPD) / 24/7 Emergency", services: "Medical Check-ups, Maternal Care, Immunization & MedCerts" }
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
                                    Resident Guide
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border shadow-sm mb-6"
                        style={{ borderColor: `${themeColor}40` }}
                    >
                        <BookOpen className="w-4 h-4" style={{ color: themeColor }} />
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300">
                            Citizen Service Handbook
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-[0.95]">
                        Resident <span style={{ color: themeColor }}>Guide</span>
                    </h1>

                    <p className="mt-6 text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
                        Your complete step-by-step directory on how to register, prepare documentary requirements, and transact seamlessly with {brandWord1}{brandWord2}.
                    </p>
                </div>
            </motion.div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 space-y-16">
                {/* 4-Step Onboarding */}
                <div className="space-y-6">
                    <div className="flex flex-col items-start">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Getting Started</span>
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                            How to Use the E-LGU Portal
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {onboardingSteps.map((item) => (
                            <motion.div
                                key={item.step}
                                initial={false}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <Card className="h-full border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg flex flex-col justify-between">
                                    <CardContent className="p-6 flex flex-col h-full justify-between space-y-6">
                                        <div className="space-y-3">
                                            <span
                                                className="inline-block text-2xl font-black italic tracking-tighter"
                                                style={{ color: themeColor }}
                                            >
                                                STEP {item.step}
                                            </span>
                                            <h3 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                                                {item.desc}
                                            </p>
                                        </div>

                                        <Link
                                            href={item.href}
                                            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest hover:opacity-80 transition-opacity"
                                            style={{ color: themeColor }}
                                        >
                                            {item.cta}
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Essential Requirements Checklist */}
                <div className="space-y-6">
                    <div className="flex flex-col items-start">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Preparation Checklist</span>
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                            Service Requirements & Processing Standards
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {serviceGuides.map((guide) => (
                            <motion.div
                                key={guide.title}
                                initial={false}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <Card className="h-full border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg flex flex-col justify-between">
                                    <CardContent className="p-6 md:p-8 flex flex-col h-full justify-between space-y-6">
                                        <div className="space-y-4">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${guide.color}`}>
                                                        <guide.icon className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-base font-black text-slate-900 dark:text-white uppercase tracking-tight leading-snug">
                                                            {guide.title}
                                                        </h3>
                                                        <p className="text-[11px] font-bold text-slate-400 mt-0.5">
                                                            {guide.office}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 shrink-0">
                                                    <Clock className="w-3 h-3" style={{ color: themeColor }} />
                                                    {guide.processingTime}
                                                </span>
                                            </div>

                                            <ul className="space-y-2.5 pt-2">
                                                {guide.requirements.map((req) => (
                                                    <li key={req} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: themeColor }} />
                                                        <span>{req}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="pt-4 border-t border-slate-100 dark:border-white/5">
                                            <Link href={guide.href}>
                                                <Button
                                                    variant="outline"
                                                    className="w-full rounded-xl text-[11px] font-black uppercase tracking-widest h-10"
                                                >
                                                    Proceed to Service
                                                </Button>
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Municipal Offices Directory */}
                <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg overflow-hidden">
                    <CardContent className="p-6 md:p-10 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">On-Site Guide</span>
                                <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                    Municipal Hall Office Directory
                                </h2>
                            </div>
                            <Link href="/user/citizens-charter">
                                <Button variant="outline" className="rounded-xl text-xs font-black uppercase tracking-widest h-10">
                                    View Full Citizen&apos;s Charter
                                </Button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {officeDirectory.map((dir) => (
                                <div key={dir.office} className="p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 space-y-2">
                                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight">
                                        {dir.office}
                                    </h3>
                                    <p className="text-[11px] font-bold flex items-center gap-1.5" style={{ color: themeColor }}>
                                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                                        {dir.location}
                                    </p>
                                    <p className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
                                        <Clock className="w-3.5 h-3.5 shrink-0" />
                                        {dir.hours}
                                    </p>
                                    <p className="text-xs text-slate-600 dark:text-slate-300 font-medium pt-1">
                                        {dir.services}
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
