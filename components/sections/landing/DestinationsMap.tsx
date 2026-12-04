"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass, MapPin, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import { AutoScrollText } from "@/components/destinations/AutoScrollText";
import lguConfig from "@/config/lgu.config.json";

export interface BarangayRow {
    name: string;
    description?: string | null;
    coverImageUrl?: string | null;
}

export interface MapDestination {
    id: string;
    name: string;
    description?: string | null;
    imageUrl?: string | null;
    barangay?: string | null;
    address?: string | null;
    category?: string | null;
    href?: string;
}

interface DestinationsMapProps {
    barangays: BarangayRow[];
    destinations: MapDestination[];
    initialBarangay?: string;
}

const normalize = (value?: string | null) =>
    (value || "")
        .toLowerCase()
        .replace(/^barangay\s+/, "")
        .replace(/\./g, "")
        .replace(/\s+/g, " ")
        .trim();

export function DestinationsMap({ barangays, destinations, initialBarangay }: DestinationsMapProps) {
    const lguName = lguConfig.identity.name;
    const lguProvince = lguConfig.identity.province;

    const infoByKey = React.useMemo(() => {
        const map = new Map<string, BarangayRow>();
        for (const b of barangays) map.set(normalize(b.name), b);
        return map;
    }, [barangays]);

    const destinationsByKey = React.useMemo(() => {
        const map = new Map<string, MapDestination[]>();
        for (const spot of destinations) {
            const key = normalize(spot.barangay);
            if (!key) continue;
            const list = map.get(key) ?? [];
            list.push(spot);
            map.set(key, list);
        }
        return map;
    }, [destinations]);

    const defaultKey = React.useMemo(() => {
        if (initialBarangay) {
            const wanted = normalize(initialBarangay);
            if (infoByKey.has(wanted)) return wanted;
        }
        let best = barangays[0] ? normalize(barangays[0].name) : "";
        let bestCount = -1;
        for (const b of barangays) {
            const key = normalize(b.name);
            const count = destinationsByKey.get(key)?.length ?? 0;
            if (count > bestCount) {
                best = key;
                bestCount = count;
            }
        }
        return best;
    }, [barangays, destinationsByKey, infoByKey, initialBarangay]);

    const [selectedKey, setSelectedKey] = React.useState<string | null>(defaultKey);
    const [activeDestinationId, setActiveDestinationId] = React.useState<string | null>(null);

    if (!barangays.length) return null;

    const selectedInfo = selectedKey ? infoByKey.get(selectedKey) ?? barangays[0] : barangays[0];
    const selectedDestinations = selectedKey ? destinationsByKey.get(selectedKey) ?? [] : [];
    const activeDestination =
        selectedDestinations.find((d) => d.id === activeDestinationId) ?? selectedDestinations[0] ?? null;

    const heroImage =
        activeDestination?.imageUrl || selectedInfo?.coverImageUrl || selectedDestinations[0]?.imageUrl || null;
    const spotCount = selectedDestinations.length;

    const selectBarangay = (key: string) => {
        setSelectedKey(key);
        setActiveDestinationId(null);
    };

    return (
        <section id="destinations-map" className="pt-8 md:pt-12 pb-8 md:pb-12 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-0">
                <div className="space-y-2 md:space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-0.5 bg-primary" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                            Destinations
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter">
                        Explore by Barangay
                    </h2>
                </div>
                <p className="text-xs md:text-sm text-slate-500 font-medium italic max-w-sm">
                    Select a barangay to explore its local destinations, landmarks, and community profile.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 mt-6 md:mt-10">
                {/* Right: Barangay Selector Grid */}
                <div className="lg:order-2 lg:col-span-7">
                    <div className="relative h-full rounded-[2rem] bg-slate-50 dark:bg-slate-900/60 ring-1 ring-slate-200 dark:ring-white/10 p-4 md:p-6 overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between gap-3 mb-4">
                            <div className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                                <MapPin className="w-3 h-3 text-primary" />
                                {lguName}, {lguProvince}
                            </div>
                            <div className="hidden sm:flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-slate-400">
                                <span className="w-2 h-2 rounded-full bg-primary" />
                                {barangays.length} barangays
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 flex-1 content-start">
                            {barangays.map((b) => {
                                const key = normalize(b.name);
                                const isSelected = selectedKey === key;
                                const count = destinationsByKey.get(key)?.length ?? 0;

                                return (
                                    <button
                                        key={b.name}
                                        type="button"
                                        onClick={() => selectBarangay(key)}
                                        className={cn(
                                            "group relative rounded-2xl p-3.5 text-left transition-all border cursor-pointer flex flex-col justify-between min-h-[84px]",
                                            isSelected
                                                ? "bg-primary text-white border-primary shadow-lg shadow-primary/25 scale-[1.01]"
                                                : "bg-white dark:bg-slate-950/70 text-slate-800 dark:text-slate-200 border-slate-200/80 dark:border-white/10 hover:border-primary/40 hover:bg-primary/5"
                                        )}
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span
                                                className={cn(
                                                    "text-[9px] font-black uppercase tracking-widest",
                                                    isSelected ? "text-white/80" : "text-slate-400"
                                                )}
                                            >
                                                Barangay
                                            </span>
                                            {count > 0 && (
                                                <span
                                                    className={cn(
                                                        "px-1.5 py-0.5 rounded-full text-[8px] font-black",
                                                        isSelected
                                                            ? "bg-white/20 text-white"
                                                            : "bg-primary/10 text-primary"
                                                    )}
                                                >
                                                    {count}
                                                </span>
                                            )}
                                        </div>
                                        <span className="mt-2 text-xs md:text-sm font-black uppercase tracking-tight truncate">
                                            {b.name}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            <span>Click any barangay tile to preview destinations</span>
                            <Link
                                href="/about/barangays"
                                className="inline-flex items-center gap-1 text-primary hover:underline font-black"
                            >
                                All Barangays <ArrowUpRight className="w-3 h-3" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Left: Selected Barangay / Destination Card */}
                <div className="lg:order-1 lg:col-span-5 lg:relative">
                    <div className="relative h-full rounded-[2rem] bg-white dark:bg-slate-950 ring-1 ring-slate-200 dark:ring-white/10 shadow-xl shadow-slate-900/5 overflow-hidden flex flex-col lg:min-h-[420px]">
                        <div className="relative aspect-[16/6] w-full bg-slate-100 dark:bg-slate-900">
                            {heroImage ? (
                                <Image
                                    key={heroImage}
                                    src={heroImage}
                                    alt={activeDestination?.name || selectedInfo?.name || `${lguName} destination`}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 420px"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-slate-100 to-slate-200 dark:from-primary/20 dark:via-slate-900 dark:to-slate-800 flex items-center justify-center">
                                    <Navigation className="w-10 h-10 text-primary/50" />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 text-white">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={selectedKey ?? "none"}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.25 }}
                                        aria-live="polite"
                                    >
                                        <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/70">
                                            {spotCount > 0
                                                ? `${spotCount} destination${spotCount === 1 ? "" : "s"}`
                                                : "Barangay profile"}
                                        </p>
                                        <h3 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter leading-none mt-1">
                                            {selectedInfo?.name ?? lguName}
                                        </h3>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        <div className="p-5 md:p-6 flex flex-col gap-4 flex-1 min-h-0">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={selectedKey ?? "none"}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.25 }}
                                    className="shrink-0 space-y-3"
                                >
                                    {activeDestination ? (
                                        <>
                                            <div className="flex items-center gap-2">
                                                <span className="shrink-0 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[8px] font-black uppercase tracking-[0.2em]">
                                                    {activeDestination.category || "Destination"}
                                                </span>
                                                {activeDestination.address && (
                                                    <span
                                                        title={activeDestination.address}
                                                        className="min-w-0 flex-1 truncate text-[9px] font-bold uppercase tracking-widest text-slate-400"
                                                    >
                                                        {activeDestination.address}
                                                    </span>
                                                )}
                                            </div>
                                            <h4 className="mt-2.5 text-base md:text-lg font-black text-slate-900 dark:text-white leading-tight">
                                                {activeDestination.name}
                                            </h4>
                                            <div className="mt-2 text-xs md:text-sm text-slate-500 leading-relaxed">
                                                <AutoScrollText
                                                    text={
                                                        activeDestination.description ||
                                                        `A local destination worth the stop in ${lguName}.`
                                                    }
                                                />
                                            </div>
                                            <Link
                                                href={activeDestination.href || `/user/tourism/${activeDestination.id}`}
                                                className="inline-flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.25em] text-primary hover:opacity-70 transition-opacity"
                                            >
                                                View destination
                                                <ArrowUpRight className="w-3 h-3" />
                                            </Link>
                                        </>
                                    ) : (
                                        <>
                                            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                                                {selectedInfo?.description ||
                                                    "This barangay has no tagged destinations yet. Explore the rest of the municipality on the map."}
                                            </p>
                                            <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                                                No destinations tagged yet
                                            </p>
                                        </>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {selectedDestinations.length > 1 && (
                                <div className="custom-scrollbar flex-1 min-h-0 max-h-[200px] -mr-1 space-y-1.5 overflow-y-auto pr-1.5 overscroll-contain">
                                    {selectedDestinations.map((destination) => {
                                        const isActive = activeDestination?.id === destination.id;
                                        return (
                                            <button
                                                key={destination.id}
                                                type="button"
                                                onClick={() => setActiveDestinationId(destination.id)}
                                                className={cn(
                                                    "w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer",
                                                    isActive
                                                        ? "bg-primary/10 ring-1 ring-primary/30"
                                                        : "hover:bg-slate-50 dark:hover:bg-white/5"
                                                )}
                                            >
                                                <span
                                                    className={cn(
                                                        "text-[10px] font-bold truncate",
                                                        isActive
                                                            ? "text-primary"
                                                            : "text-slate-600 dark:text-slate-300"
                                                    )}
                                                >
                                                    {destination.name}
                                                </span>
                                                <span
                                                    className={cn(
                                                        "shrink-0 w-1.5 h-1.5 rounded-full",
                                                        isActive ? "bg-primary" : "bg-slate-300 dark:bg-white/20"
                                                    )}
                                                />
                                            </button>
                                        );
                                    })}
                                </div>
                            )}

                            <Link
                                href="/user/tourism"
                                className="mt-auto shrink-0 w-full px-6 py-3.5 bg-primary hover:opacity-90 text-white rounded-[2rem] font-black uppercase tracking-widest text-[9px] transition-all shadow-lg shadow-primary/25 active:scale-95 flex items-center justify-center gap-2"
                            >
                                <Compass className="w-3.5 h-3.5" />
                                All destinations
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
