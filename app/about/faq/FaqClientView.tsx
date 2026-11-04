"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    Home, HelpCircle, ChevronDown, Search, PhoneCall, FileText, CheckCircle2
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import Link from "next/link";

interface FaqClientViewProps {
    themeColor: string;
    brandWord1: string;
    brandWord2: string;
}

const faqList = [
    {
        category: "Account & Registration",
        question: "Who can register for an E-LGU Citizen Portal account?",
        answer: "All bona fide residents, property owners, and business operators within the municipality can register for a free account. Verification requires a valid government-issued ID or Barangay Clearance."
    },
    {
        category: "Account & Registration",
        question: "How long does resident profile verification take?",
        answer: "Standard verification is typically processed within 24 to 48 working hours by the designated Barangay or Municipal Admin once clear supporting documents are uploaded."
    },
    {
        category: "Account & Registration",
        question: "Can I use one account to request documents for my immediate family members?",
        answer: "Yes. Verified residents may submit requests on behalf of their spouse, children, or parents, provided they upload a signed Authorization Letter and valid ID of the family member during the appointment or claim process."
    },
    {
        category: "Permits & Licensing",
        question: "Can I apply for or renew my Business Permit online?",
        answer: "Yes! Navigate to Services > Business Permit to submit your application or renewal requirements online, book an inspection or assessment appointment, and track your BPLO approval status."
    },
    {
        category: "Permits & Licensing",
        question: "How do I apply for Building, Occupancy, Fencing, or Demolition Permits?",
        answer: "Under the Services menu, hover over Engineering Permits and choose the specific clearance you need. Upload the required engineering plans and property documents for evaluation by the Municipal Engineering Office."
    },
    {
        category: "Permits & Licensing",
        question: "What are the requirements for a Tricycle Franchise or POSO Traffic Clearance?",
        answer: "Visit the POSO Digital Services portal under Services > POSO Digital Services. You will need your OR/CR, valid Driver's License, Barangay Clearance, and TODA endorsement for tricycle franchise applications."
    },
    {
        category: "Civil Registry & Tax",
        question: "How can I request a certified copy of a Birth, Marriage, or Death Certificate?",
        answer: "Go to Services > Civil Registry, select the certificate type, fill out the registry details, and choose your preferred appointment date for verification and release at the Local Civil Registrar."
    },
    {
        category: "Civil Registry & Tax",
        question: "How do I secure a Community Tax Certificate (Cedula) or pay Real Property Tax (Amilyar)?",
        answer: "Select Cedula (CTC) or Real Property Tax (RPT) under the Services menu to schedule your Treasury appointment and receive an automated queue ticket for fast-lane processing at the Municipal Treasurer's Office."
    },
    {
        category: "Civil Registry & Tax",
        question: "Is there a discount for early Real Property Tax (Amilyar) payments?",
        answer: "Yes! Property owners who settle their annual Real Property Tax ahead of the statutory deadline enjoy prompt payment discounts in accordance with the Municipal Revenue Code."
    },
    {
        category: "Health & Emergency",
        question: "How do I book a medical check-up at the Rural Health Unit (RHU)?",
        answer: "Visit Services > Rural Health Unit (RHU) to view available clinic schedules, select your health concern, and reserve an appointment slot with our municipal medical staff."
    },
    {
        category: "Health & Emergency",
        question: "How do I report an emergency, road hazard, or request an ambulance?",
        answer: "Use the Emergency menu in the navigation bar to view 24/7 hotlines, submit a real-time geotagged incident report, or check municipal ambulance fleet readiness."
    },
    {
        category: "Health & Emergency",
        question: "Where can I check real-time road closures, CCTV feeds, and active hazards?",
        answer: "Open Updates > Map Monitoring in the top navigation bar to view our interactive spatial map displaying active road works, municipal facilities, emergency response units, and barangay safety status."
    }
];

export function FaqClientView({
    themeColor,
    brandWord1,
    brandWord2,
}: FaqClientViewProps) {
    const [searchQuery, setSearchQuery] = React.useState("");
    const [selectedCategory, setSelectedCategory] = React.useState("All");
    const [openIndices, setOpenIndices] = React.useState<Record<number, boolean>>({
        0: true,
        1: true,
        2: true,
        3: true,
        4: true,
        5: true,
        6: true,
        7: true,
        8: true,
        9: true,
        10: true,
        11: true,
    });

    const categories = ["All", "Account & Registration", "Permits & Licensing", "Civil Registry & Tax", "Health & Emergency"];

    const filteredFaqs = faqList.filter((item) => {
        const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
        const matchesSearch =
            item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    const toggleIndex = (idx: number) => {
        setOpenIndices((prev) => ({
            ...prev,
            [idx]: prev[idx] === undefined ? false : !prev[idx],
        }));
    };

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
                                    Frequently Asked Questions
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border shadow-sm mb-6"
                        style={{ borderColor: `${themeColor}40` }}
                    >
                        <HelpCircle className="w-4 h-4" style={{ color: themeColor }} />
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300">
                            Help & Support Center
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-[0.95]">
                        Frequently Asked <span style={{ color: themeColor }}>Questions</span>
                    </h1>

                    <p className="mt-6 text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
                        Find quick answers to common inquiries about online services, document requirements, and municipal transactions in {brandWord1}{brandWord2}.
                    </p>
                </div>
            </motion.div>

            <div className="max-w-5xl mx-auto px-4 md:px-8 mt-12 space-y-8">
                {/* Search & Category Filter */}
                <div className="space-y-4">
                    <div className="relative">
                        <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search questions or keywords (e.g., Business Permit, Cedula, RHU, Birth Certificate)..."
                            className="pl-12 h-14 rounded-2xl bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 text-sm font-medium shadow-sm"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {categories.map((cat) => {
                            const active = selectedCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all border"
                                    style={
                                        active
                                            ? { backgroundColor: themeColor, color: "#fff", borderColor: themeColor }
                                            : { borderColor: "transparent" }
                                    }
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* FAQ List */}
                <div className="grid grid-cols-1 gap-4">
                    {filteredFaqs.length === 0 ? (
                        <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl p-12 text-center">
                            <p className="text-sm font-bold text-slate-500">
                                No matching questions found. Try adjusting your search keywords.
                            </p>
                        </Card>
                    ) : (
                        filteredFaqs.map((faq, idx) => {
                            const isOpen = openIndices[idx] ?? true;
                            return (
                                <Card
                                    key={faq.question}
                                    className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-2xl shadow-sm overflow-hidden transition-all"
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleIndex(idx)}
                                        className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-slate-50/60 dark:hover:bg-white/[0.02] transition-colors"
                                    >
                                        <div className="space-y-1">
                                            <span
                                                className="text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5"
                                                style={{ color: themeColor }}
                                            >
                                                <CheckCircle2 className="w-3 h-3" />
                                                {faq.category}
                                            </span>
                                            <h3 className="text-base md:text-lg font-black text-slate-900 dark:text-white tracking-tight">
                                                {faq.question}
                                            </h3>
                                        </div>
                                        <div
                                            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-slate-100 dark:bg-white/5 transition-transform duration-200"
                                            style={isOpen ? { backgroundColor: `${themeColor}20`, color: themeColor } : undefined}
                                        >
                                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                                        </div>
                                    </button>

                                    {isOpen && (
                                        <div className="px-6 pb-6 pt-3 border-t border-slate-100 dark:border-white/5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                            {faq.answer}
                                        </div>
                                    )}
                                </Card>
                            );
                        })
                    )}
                </div>

                {/* Support Footer Card */}
                <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg">
                    <CardContent className="p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div className="space-y-1 text-center sm:text-left">
                            <h3 className="text-lg font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                                Still Have Questions?
                            </h3>
                            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
                                Consult our official Citizen&apos;s Charter or reach out to our municipal hotlines for direct assistance.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <Link href="/user/citizens-charter">
                                <Button variant="outline" className="rounded-xl text-xs font-black uppercase tracking-wider h-11 gap-2">
                                    <FileText className="w-4 h-4" />
                                    Citizen&apos;s Charter
                                </Button>
                            </Link>
                            <Link href="/#hotlines">
                                <Button
                                    style={{ backgroundColor: themeColor }}
                                    className="rounded-xl text-xs font-black uppercase tracking-wider text-white h-11 gap-2"
                                >
                                    <PhoneCall className="w-4 h-4" />
                                    Contact Hotlines
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
