"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Home, Search, Filter } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import { format } from "date-fns";

interface UserEventsViewProps {
    initialEvents: any[];
    activeBarangays?: string[];
}

export function UserEventsView({
    initialEvents = [],
    activeBarangays = []
}: UserEventsViewProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedBarangay, setSelectedBarangay] = useState("All");

    const barangayList = useMemo(() => {
        return ["All", ...activeBarangays.sort()];
    }, [activeBarangays]);

    const filteredEvents = useMemo(() => {
        return initialEvents.filter(item => {
            const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (item.description || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.category.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesBarangay = selectedBarangay === "All" || item.barangay === selectedBarangay;
            return matchesSearch && matchesBarangay;
        });
    }, [initialEvents, searchQuery, selectedBarangay]);

    const pageTitle = "Community Events";

    return (
        <div className="space-y-6 md:space-y-12 pb-20">
            {/* Breadcrumb section */}
            <div className="md:static -mx-4 md:mx-0 px-4 md:px-0 py-2 md:py-0">
                <Breadcrumb>
                    <BreadcrumbList className="bg-white/50 dark:bg-white/5 backdrop-blur-sm px-4 md:px-6 py-2 md:py-2.5 rounded-xl md:rounded-2xl border border-slate-100 dark:border-white/5 w-fit shadow-sm">
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link href="/" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">
                                    <Home className="w-3.5 h-3.5 mb-0.5" />
                                    Home
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage className="text-[10px] font-black uppercase tracking-widest text-primary italic max-w-[200px] truncate">{pageTitle}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            {/* Header section with Search/Filter - STICKY on Mobile */}
            <div className="sticky md:static top-[64px] sm:top-[80px] md:top-auto z-40 bg-white/95 dark:bg-[#0a0c10]/95 md:bg-transparent md:dark:bg-transparent px-4 md:px-0 pt-4 pb-3 md:py-0 -mx-4 md:mx-0 flex flex-col lg:flex-row lg:items-center justify-between gap-3 md:gap-8 border-b border-slate-200/50 dark:border-white/5 md:border-none shadow-sm md:shadow-none">
                <div className="space-y-4">
                    <div className="flex items-center gap-3 md:gap-4">
                        <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-primary to-primary/80 rounded-xl md:rounded-[22px] flex items-center justify-center shadow-lg md:shadow-2xl shadow-primary/40 transform hover:rotate-3 transition-transform shrink-0">
                            <Calendar className="w-5 h-5 md:w-7 md:h-7 text-white" />
                        </div>
                        <div className="space-y-0.5">
                            <h1 className="text-2xl md:text-5xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none">{pageTitle}</h1>
                            <p className="text-[8px] md:text-[10px] font-bold text-primary uppercase tracking-[0.3em] ml-1">Festivals & Gatherings</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-row items-center gap-2 md:gap-4 w-full lg:w-auto">
                    <div className="relative flex-1 sm:w-[300px] group">
                        <div className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2">
                            <Search className="w-3.5 h-3.5 md:w-4 md:h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                        </div>
                        <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search..."
                            className="pl-9 md:pl-11 h-10 md:h-12 bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl md:rounded-2xl font-bold italic text-xs md:text-sm placeholder:text-slate-400 focus:ring-primary/20 transition-all"
                        />
                    </div>

                    <div className="w-[130px] md:w-[200px] shrink-0">
                        <Select value={selectedBarangay} onValueChange={setSelectedBarangay}>
                            <SelectTrigger className="h-10 md:h-12 bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 rounded-xl md:rounded-2xl font-bold italic text-[10px] md:text-sm focus:ring-primary/20">
                                <Filter className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2 text-primary" />
                                <SelectValue placeholder="Barangay" />
                            </SelectTrigger>
                            <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-white/10 rounded-2xl">
                                {barangayList.map(b => (
                                    <SelectItem key={b} value={b} className="font-bold italic">
                                        {b === "All" ? "All Locations" : b}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 px-2 md:px-0">
                {filteredEvents.map((item, idx) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="group relative"
                    >
                        <Link href={`/user/events/${item.id}`} className="block h-full">
                            <div className="h-full bg-white dark:bg-[#0a0c10] rounded-2xl md:rounded-[3rem] border border-slate-100 dark:border-white/5 shadow-lg shadow-slate-200/50 dark:shadow-none flex flex-col group-hover:border-primary transition-all overflow-hidden">
                                {item.imageUrl && (
                                    <div className="relative aspect-[4/3] md:h-56 w-full overflow-hidden">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={item.imageUrl}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute top-2 left-2 md:top-4 md:left-4">
                                            <div className="px-2 py-1 md:px-4 md:py-2 bg-white/90 backdrop-blur-md rounded-lg md:rounded-2xl text-[7px] md:text-[10px] font-black uppercase tracking-widest text-primary shadow-xl">
                                                {item.category}
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div className="p-3 md:p-8 flex-1 flex flex-col space-y-3 md:space-y-6">
                                    <div className="space-y-2 md:space-y-4 flex-1">
                                        <div className="flex items-center gap-1.5 text-[7px] md:text-[10px] font-black uppercase tracking-widest text-primary italic">
                                            <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                                            <span className="truncate">
                                                {format(new Date(item.startDate), "MMM d, yyyy")}
                                            </span>
                                        </div>

                                        <h3 className="text-sm md:text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight group-hover:text-primary transition-colors leading-tight italic line-clamp-2">
                                            {item.title}
                                        </h3>
                                        {item.isSample && (
                                            <span className="inline-block text-[8px] md:text-[9px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                                                Sample event
                                            </span>
                                        )}

                                        <div className="flex items-start gap-1.5 text-slate-400">
                                            <MapPin className="w-3 h-3 mt-0.5 text-primary shrink-0" />
                                            <span className="text-[7px] md:text-[10px] font-bold uppercase tracking-widest italic leading-relaxed line-clamp-2">
                                                {item.venueName}
                                            </span>
                                        </div>

                                        <p className="line-clamp-2 md:line-clamp-3 text-[10px] md:text-sm text-slate-500 dark:text-slate-400 font-medium italic leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </motion.div>
                ))}
            </div>

            {filteredEvents.length === 0 && (
                <div className="mx-4 md:mx-0 py-24 text-center border-2 border-dashed border-slate-200 dark:border-white/5 rounded-[2.5rem] md:rounded-[4rem] bg-white dark:bg-black/10">
                    <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-400 font-black uppercase tracking-[0.2em] italic text-xs md:text-base">No events scheduled at the moment...</p>
                </div>
            )}
        </div>
    );
}

