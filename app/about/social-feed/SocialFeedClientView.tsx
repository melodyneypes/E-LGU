"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
    Home, Share2, Heart, MessageCircle, ExternalLink,
    Calendar, CheckCircle2, Sparkles, Bell, Globe, Pin, Radio, Megaphone, Users
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import Link from "next/link";

interface SocialFeedClientViewProps {
    themeColor: string;
    brandWord1: string;
    brandWord2: string;
    facebookUrl?: string;
}

const genericPosts = [
    {
        id: "post-1",
        author: "Public Information Office",
        handle: "@OfficialLGUUpdates",
        date: "2 hours ago",
        category: "Community Update",
        pinned: true,
        content: "Our digital transformation continues! Residents can now conveniently schedule appointments, apply for permits, request civil registry documents, and access municipal services online through the official E-LGU Citizen Portal.",
        likes: 348,
        comments: 42,
        shares: 89,
        tag: "DigitalGovernance"
    },
    {
        id: "post-2",
        author: "Municipal Health Office",
        handle: "@RuralHealthUnit",
        date: "Yesterday",
        category: "Health Advisory",
        pinned: false,
        content: "Free medical check-ups, maternal care consultations, dental screenings, and routine immunization schedules are open this week at the Municipal Rural Health Unit. Walk-ins and online appointments are welcome!",
        likes: 215,
        comments: 28,
        shares: 54,
        tag: "PublicHealth"
    },
    {
        id: "post-3",
        author: "Municipal Engineering & Infrastructure",
        handle: "@LGUInfrastructure",
        date: "2 days ago",
        category: "Project Milestone",
        pinned: false,
        content: "Ongoing road rehabilitation, drainage upgrading, and solar street lighting installation across key barangay corridors to ensure safer night travel and improved local farm-to-market connectivity.",
        likes: 412,
        comments: 53,
        shares: 102,
        tag: "BuildBetterLGU"
    },
    {
        id: "post-4",
        author: "Municipal Agriculture & Livelihood",
        handle: "@AgriServicesLGU",
        date: "4 days ago",
        category: "Community Update",
        pinned: false,
        content: "Distribution of high-yield certified seeds, soil conditioners, and organic fertilizers to registered local farmers has commenced. Visit the Municipal Agriculture Office with your RSBSA stub for verification.",
        likes: 295,
        comments: 39,
        shares: 61,
        tag: "AgriModernization"
    },
    {
        id: "post-5",
        author: "MDRRMO Operations Center",
        handle: "@DisasterResilience",
        date: "5 days ago",
        category: "Safety Preparedness",
        pinned: false,
        content: "24/7 Emergency Operations Center and Quick Response Teams remain on full standby. Save our official emergency hotlines and use the online geotagged incident reporting tool for immediate assistance.",
        likes: 480,
        comments: 31,
        shares: 165,
        tag: "DisasterReady"
    },
    {
        id: "post-6",
        author: "Business Permits & Licensing Office",
        handle: "@BPLOCitizenDesk",
        date: "1 week ago",
        category: "Community Update",
        pinned: false,
        content: "Fast-track your Business Permit applications and renewals through our Business One-Stop Shop (BOSS) online appointment system. Upload your requirements ahead of time for express assessment!",
        likes: 198,
        comments: 24,
        shares: 47,
        tag: "EaseOfDoingBusiness"
    },
    {
        id: "post-7",
        author: "Public Order & Safety Office (POSO)",
        handle: "@POSOTrafficCommand",
        date: "1 week ago",
        category: "Safety Preparedness",
        pinned: false,
        content: "Traffic marshals and school zone safety personnel are deployed daily along major intersections and the public market perimeter. Please observe designated loading and pedestrian zones.",
        likes: 264,
        comments: 19,
        shares: 58,
        tag: "SafeStreets"
    },
    {
        id: "post-8",
        author: "Municipal Social Welfare (MSWDO)",
        handle: "@MSWDOCares",
        date: "2 weeks ago",
        category: "Health Advisory",
        pinned: false,
        content: "Quarterly validation and payout schedules for Senior Citizens, PWDs, and Solo Parent assistance programs are now posted per barangay hall and on our official Updates portal.",
        likes: 356,
        comments: 64,
        shares: 112,
        tag: "SocialWelfare"
    },
    {
        id: "post-9",
        author: "Tourism & Cultural Affairs",
        handle: "@DiscoverOurTown",
        date: "2 weeks ago",
        category: "Project Milestone",
        pinned: false,
        content: "Supporting local culinary hubs, heritage landmarks, and small enterprises! Explore our curated directory of local dining and lodging spots right here on the E-LGU portal.",
        likes: 230,
        comments: 22,
        shares: 49,
        tag: "LocalTourism"
    }
];

const officialChannels = [
    {
        name: "Public Information Office (PIO)",
        role: "Executive Bulletins, Mayor's Advisories & Press Releases",
        status: "Verified Official Channel"
    },
    {
        name: "MDRRMO & Emergency Command",
        role: "24/7 Weather Bulletins, Road Alerts & Rescue Advisories",
        status: "Active 24/7 Feed"
    },
    {
        name: "Municipal Rural Health Unit (RHU)",
        role: "Vaccination Schedules, Medical Missions & Health Tips",
        status: "Verified Health Desk"
    },
    {
        name: "PESO & Livelihood Desk",
        role: "Job Fairs, Local Hiring Notices & Skills Training Updates",
        status: "Career & Livelihood"
    }
];

export function SocialFeedClientView({
    themeColor,
    brandWord1,
    brandWord2,
    facebookUrl
}: SocialFeedClientViewProps) {
    const [activeFilter, setActiveFilter] = React.useState("All");
    const categories = ["All", "Community Update", "Health Advisory", "Project Milestone", "Safety Preparedness"];

    const filteredPosts = activeFilter === "All"
        ? genericPosts
        : genericPosts.filter((p) => p.category === activeFilter);

    const validFacebookUrl = facebookUrl && !facebookUrl.includes("{{") ? facebookUrl : "https://facebook.com";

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
                                    Municipality Social Feed
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>

                    <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border shadow-sm mb-6"
                        style={{ borderColor: `${themeColor}40` }}
                    >
                        <Share2 className="w-4 h-4" style={{ color: themeColor }} />
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300">
                            Connected Community Hub
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter uppercase italic leading-[0.95]">
                        Municipality <span style={{ color: themeColor }}>Social Feed</span>
                    </h1>

                    <p className="mt-6 text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl font-medium leading-relaxed">
                        Stay updated with the latest real-time highlights, public service announcements, and community stories across {brandWord1}{brandWord2}.
                    </p>
                </div>
            </motion.div>

            {/* Filter & Feed Content */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 space-y-12">
                {/* Summary Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-2xl shadow-sm">
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${themeColor}18`, color: themeColor }}>
                                <Radio className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Broadcast Status</p>
                                <h2 className="text-base font-black text-slate-900 dark:text-white uppercase">Daily Verified Updates</h2>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-2xl shadow-sm">
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${themeColor}18`, color: themeColor }}>
                                <Megaphone className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Active Channels</p>
                                <h2 className="text-base font-black text-slate-900 dark:text-white uppercase">PIO • MDRRMO • RHU • BPLO</h2>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-2xl shadow-sm">
                        <CardContent className="p-5 flex items-center gap-4">
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${themeColor}18`, color: themeColor }}>
                                <Users className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Citizen Reach</p>
                                <h2 className="text-base font-black text-slate-900 dark:text-white uppercase">All Barangays Connected</h2>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 shadow-sm">
                    <div className="flex flex-wrap items-center gap-2">
                        {categories.map((cat) => {
                            const active = activeFilter === cat;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setActiveFilter(cat)}
                                    className="px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                                    style={
                                        active
                                            ? { backgroundColor: themeColor, color: "#fff" }
                                            : undefined
                                    }
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>

                    <a
                        href={validFacebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-colors"
                    >
                        <Globe className="w-4 h-4" style={{ color: themeColor }} />
                        Visit Official Page
                        <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                </div>

                {/* Posts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPosts.map((post) => (
                        <motion.div
                            key={post.id}
                            initial={false}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="h-full border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-3xl shadow-lg hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden">
                                <CardContent className="p-6 flex flex-col h-full justify-between space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-black text-xs shadow-md shrink-0"
                                                    style={{ backgroundColor: themeColor }}
                                                >
                                                    LGU
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-1.5">
                                                        <h3 className="text-sm font-black text-slate-900 dark:text-white leading-none">
                                                            {post.author}
                                                        </h3>
                                                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: themeColor }} />
                                                    </div>
                                                    <p className="text-[11px] font-bold text-slate-400 mt-1 flex items-center gap-1.5">
                                                        <span>{post.handle}</span>
                                                        <span>•</span>
                                                        <Calendar className="w-3 h-3" />
                                                        <span>{post.date}</span>
                                                    </p>
                                                </div>
                                            </div>
                                            {post.pinned && (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-amber-500/10 text-amber-500 border border-amber-500/20">
                                                    <Pin className="w-2.5 h-2.5" />
                                                    Pinned
                                                </span>
                                            )}
                                        </div>

                                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300">
                                            <Sparkles className="w-3 h-3" style={{ color: themeColor }} />
                                            {post.category}
                                        </div>

                                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                            {post.content}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs font-bold text-slate-400">
                                        <div className="flex items-center gap-4">
                                            <span className="flex items-center gap-1.5 hover:text-rose-500 transition-colors cursor-pointer">
                                                <Heart className="w-4 h-4" />
                                                {post.likes}
                                            </span>
                                            <span className="flex items-center gap-1.5 hover:text-blue-500 transition-colors cursor-pointer">
                                                <MessageCircle className="w-4 h-4" />
                                                {post.comments}
                                            </span>
                                            <span className="flex items-center gap-1.5 hover:text-emerald-500 transition-colors cursor-pointer">
                                                <Share2 className="w-4 h-4" />
                                                {post.shares}
                                            </span>
                                        </div>
                                        <span className="text-[10px] uppercase tracking-widest font-black" style={{ color: themeColor }}>
                                            #{post.tag}
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Official Department Channels Directory */}
                <div className="space-y-4">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Information Network</span>
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                            Official Municipal Communication Desks
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {officialChannels.map((ch) => (
                            <Card key={ch.name} className="border-slate-200/80 dark:border-white/10 bg-white dark:bg-slate-900 rounded-2xl shadow-sm">
                                <CardContent className="p-5 space-y-2">
                                    <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500">
                                        {ch.status}
                                    </span>
                                    <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight pt-1">
                                        {ch.name}
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                        {ch.role}
                                    </p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Callout Banner */}
                <Card className="border-none rounded-3xl overflow-hidden shadow-xl" style={{ backgroundColor: themeColor }}>
                    <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
                        <div className="space-y-2 text-center md:text-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-[10px] font-black uppercase tracking-widest">
                                <Bell className="w-3.5 h-3.5" />
                                Official Communications
                            </div>
                            <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tight">
                                Never Miss an Official Municipal Bulletin
                            </h2>
                            <p className="text-white/85 text-sm md:text-base max-w-xl font-medium">
                                Check our Announcements & News section for verified executive orders, public advisories, and municipal events.
                            </p>
                        </div>
                        <Link href="/user/updates?tab=news">
                            <Button className="bg-white text-slate-900 hover:bg-slate-100 font-black uppercase tracking-widest text-xs px-6 h-12 rounded-2xl shrink-0">
                                View Official Bulletins
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
