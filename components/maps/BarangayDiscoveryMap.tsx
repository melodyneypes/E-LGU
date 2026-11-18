"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    ChevronRight,
    MapPin,
    MapPinned,
    Navigation,
} from "lucide-react";
import { cn } from "@/lib/utils";
import lguConfig from "@/config/lgu.config.json";

const barangays = [
    { name: "Barangay 1", points: "77,218 82,130 154,76 251,58 316,103 287,176 301,236 229,284 139,274", label: [190, 188] },
    { name: "Barangay 2", points: "251,58 352,62 438,98 493,165 475,238 408,286 339,322 229,284 301,236 287,176 316,103", label: [410, 220] },
];

const destinations = [
    {
        id: "hall-lights",
        title: "Municipal Hall Christmas Lights Display",
        category: "Sample Holiday Attraction",
        description: "A fictional seasonal display at the municipal grounds, with a small community market and evening activities.",
        barangay: "Barangay 1",
        imageUrl: "/images/municipality-digital-services.webp",
        href: "/user/events/sample-christmas-bazaar",
    },
    {
        id: "town-plaza",
        title: "Municipal Plaza & Civic Center",
        category: "Sample Destination",
        description: "A sample public gathering place for community programs, local celebrations, and weekend activities.",
        barangay: "Barangay 1",
        imageUrl: "/images/discovery/eco-park-town-plaza.webp",
        href: "/user/tourism",
    },
    {
        id: "public-market",
        title: "Community Public Market",
        category: "Sample Local Market",
        description: "An illustrative listing for the municipal market and nearby local vendors.",
        barangay: "Barangay 1",
        imageUrl: "/images/discovery/dining-cafe-guests.webp",
        href: "/user/tourism",
    },
    {
        id: "parish-church",
        title: "St. Joseph the Patriarch Parish",
        category: "Sample Heritage Site",
        description: "A sample heritage stop near the town center. Confirm opening hours before visiting.",
        barangay: "Barangay 2",
        imageUrl: "/images/discovery/lodge-exterior.webp",
        href: "/user/church",
    },
    {
        id: "fiesta-street-dance",
        title: "Town Fiesta Street Dancing",
        category: "Sample Cultural Event",
        description: "A fictional fiesta activity featuring local performers, community groups, and a town-center parade.",
        barangay: "Barangay 2",
        imageUrl: "/images/discovery/eco-park-town-plaza.webp",
        href: "/user/events/sample-town-fiesta",
    },
];

export function BarangayDiscoveryMap() {
    const [selectedBarangay, setSelectedBarangay] = useState("Barangay 1");
    const [selectedDestinationId, setSelectedDestinationId] = useState(destinations[0].id);
    const selectedDestination = destinations.find((destination) => destination.id === selectedDestinationId) || destinations[0];
    const destinationCount = destinations.filter((destination) => destination.barangay === selectedBarangay).length;

    return (
        <section className="overflow-hidden rounded-[2rem] border border-slate-200 bg-[#080d1b] shadow-2xl dark:border-white/10">
            <div className="grid lg:grid-cols-[minmax(300px,.78fr)_minmax(0,1.22fr)]">
                <div className="flex min-h-[520px] flex-col border-b border-white/10 bg-[#080d1b] lg:border-b-0 lg:border-r">
                    <div className="relative h-40 overflow-hidden sm:h-48">
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `linear-gradient(180deg, rgba(2, 6, 23, .04), rgba(2, 6, 23, .92)), url("${selectedDestination.imageUrl}")`,
                            }}
                        />
                        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/65 px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.18em] text-white backdrop-blur">
                            <MapPinned className="h-3 w-3 text-blue-400" />
                            Sample Destination Map
                        </div>
                        <div className="absolute inset-x-5 bottom-4">
                            <span className="text-[8px] font-black uppercase tracking-[0.2em] text-blue-300">{selectedDestination.category}</span>
                            <h2 className="mt-1 text-lg font-black leading-tight text-white sm:text-xl">{selectedDestination.title}</h2>
                        </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-400">Local Discovery</p>
                                <h3 className="mt-1 text-lg font-black uppercase italic tracking-tight text-white">Explore Barangay</h3>
                            </div>
                            <span className="shrink-0 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-[8px] font-black uppercase tracking-wider text-blue-300">
                                {destinations.length} Sample Places
                            </span>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-slate-400">{selectedDestination.description}</p>

                        <div className="mt-4 flex-1 space-y-1">
                            {destinations.map((destination) => (
                                <button
                                    key={destination.id}
                                    type="button"
                                    onClick={() => {
                                        setSelectedDestinationId(destination.id);
                                        setSelectedBarangay(destination.barangay);
                                    }}
                                    aria-pressed={selectedDestination.id === destination.id}
                                    className={cn(
                                        "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                                        selectedDestination.id === destination.id
                                            ? "bg-blue-950/70 text-blue-300"
                                            : "text-slate-300 hover:bg-white/5"
                                    )}
                                >
                                    <MapPin className={cn("h-3.5 w-3.5 shrink-0", selectedDestination.id === destination.id ? "text-blue-400" : "text-slate-500")} />
                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-[10px] font-bold">{destination.title}</span>
                                        <span className="mt-0.5 block text-[8px] font-semibold uppercase tracking-wider text-slate-500">{destination.barangay}</span>
                                    </span>
                                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                                </button>
                            ))}
                        </div>

                        <Link
                            href={selectedDestination.href}
                            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-4 py-3 text-[9px] font-black uppercase tracking-[0.16em] text-white transition-colors hover:bg-blue-600"
                        >
                            View Selected Place <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                </div>

                <div className="flex min-h-[520px] flex-col bg-[#0a1020] p-4 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-blue-400">
                                <MapPin className="h-3 w-3" />
                                {lguConfig.identity.name}
                            </div>
                            <h3 className="mt-1 text-xl font-black uppercase italic tracking-tight text-white">Barangay Map</h3>
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[8px] font-black uppercase tracking-wider text-slate-300">
                            {barangays.length} Sample Barangays
                        </span>
                    </div>

                    <div className="relative mt-3 min-h-[360px] flex-1 overflow-hidden rounded-2xl border border-white/5 bg-[#070c18] sm:min-h-[390px]">
                        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(#475569_0.7px,transparent_0.7px)] [background-size:18px_18px]" />
                        <svg
                            role="img"
                            aria-label={`Illustrative sample barangay map for ${lguConfig.identity.name}. Select Barangay 1 or Barangay 2 to explore sample locations.`}
                            viewBox="0 0 600 450"
                            className="absolute inset-0 h-full w-full"
                            preserveAspectRatio="xMidYMid meet"
                        >
                            <path d="M77 218 L82 130 L154 76 L251 58 L352 62 L438 98 L493 165 L475 238 L408 286 L339 322 L229 284 L139 274 Z" fill="#19243a" stroke="#71809a" strokeWidth="2" />
                            {barangays.map((barangay) => {
                                const isSelected = selectedBarangay === barangay.name;
                                return (
                                    <g key={barangay.name}>
                                        <polygon
                                            points={barangay.points}
                                            role="button"
                                            tabIndex={0}
                                            aria-label={`Select sample barangay ${barangay.name}`}
                                            aria-pressed={isSelected}
                                            onClick={() => setSelectedBarangay(barangay.name)}
                                            onKeyDown={(event) => {
                                                if (event.key === "Enter" || event.key === " ") {
                                                    event.preventDefault();
                                                    setSelectedBarangay(barangay.name);
                                                }
                                            }}
                                            className={cn(
                                                "cursor-pointer transition-colors focus-visible:outline-none",
                                                isSelected ? "fill-blue-600 stroke-blue-300" : "fill-slate-700 stroke-slate-500 hover:fill-slate-600"
                                            )}
                                            strokeWidth={2}
                                        />
                                        <text
                                            x={barangay.label[0]}
                                            y={barangay.label[1]}
                                            textAnchor="middle"
                                            dominantBaseline="middle"
                                            className={cn(
                                                "pointer-events-none select-none text-[9px] font-black uppercase",
                                                isSelected ? "fill-white" : "fill-slate-200"
                                            )}
                                        >
                                            {barangay.name}
                                        </text>
                                    </g>
                                );
                            })}
                        </svg>

                        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950/80 px-2.5 py-2 text-[8px] font-black uppercase tracking-wider text-slate-300 backdrop-blur">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                            {selectedBarangay} · {destinationCount} sample places
                        </div>
                        <div className="absolute bottom-3 right-3 rounded-lg border border-amber-300/20 bg-slate-950/80 px-2.5 py-2 text-[8px] font-bold uppercase tracking-wider text-amber-200 backdrop-blur">
                            Illustrative boundaries · not official
                        </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                        <p className="text-[8px] font-black uppercase tracking-[0.18em] text-slate-400">
                            <Navigation className="mr-1 inline h-3 w-3 text-blue-400" />
                            Select a barangay to explore
                        </p>
                        <Link href="/about/barangays" className="text-[8px] font-black uppercase tracking-wider text-blue-300 hover:text-blue-200">
                            Barangay profiles <ArrowUpRight className="ml-1 inline h-3 w-3" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
