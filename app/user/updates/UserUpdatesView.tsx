"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Newspaper, Megaphone, Calendar, ArrowRight, Tag, User, Pin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserBreadcrumb } from "@/components/shared/UserBreadcrumb";
import { useBarangay } from "@/components/providers/BarangayProvider";

export function UserUpdatesView({
    initialNews = [],
    initialAnnouncements = [],
}: {
    initialNews: any[];
    initialAnnouncements?: any[];
}) {
    const { selectedBarangay } = useBarangay();

    const filteredNews = React.useMemo(() => {
        if (!selectedBarangay || selectedBarangay === "All") {
            return initialNews;
        }
        return initialNews.filter((n: any) => !n.barangay || n.barangay === selectedBarangay);
    }, [initialNews, selectedBarangay]);

    const filteredAnnouncements = React.useMemo(() => {
        if (!selectedBarangay || selectedBarangay === "All") {
            return initialAnnouncements;
        }
        return initialAnnouncements.filter((a: any) => !a.barangay || a.barangay === selectedBarangay);
    }, [initialAnnouncements, selectedBarangay]);

    const featuredNews = filteredNews.length > 0 ? filteredNews[0] : null;
    const remainingNews = filteredNews.slice(1);

    return (
        <div className="space-y-10 pb-20">
            <UserBreadcrumb />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30">
                            <Newspaper className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-none">
                                News & Announcements
                            </h1>
                            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.25em] mt-1">
                                Latest Bulletins, Announcements & Official News
                            </p>
                        </div>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium italic max-w-2xl text-sm md:text-base">
                        Stay informed with official municipal bulletins, public advisories, and community stories across our Local Government Unit.
                    </p>
                </div>
            </div>

            <Tabs defaultValue="news" className="space-y-10">
                <TabsList className="bg-slate-100 dark:bg-white/5 p-1.5 h-14 rounded-2xl w-full sm:w-auto">
                    <TabsTrigger
                        value="news"
                        className="h-full px-6 sm:px-8 rounded-xl font-black uppercase tracking-widest text-[10px] data-[state=active]:bg-primary data-[state=active]:text-white transition-all"
                    >
                        <Newspaper className="w-4 h-4 mr-2" />
                        Latest News ({filteredNews.length})
                    </TabsTrigger>
                    <TabsTrigger
                        value="announcements"
                        className="h-full px-6 sm:px-8 rounded-xl font-black uppercase tracking-widest text-[10px] data-[state=active]:bg-primary data-[state=active]:text-white transition-all"
                    >
                        <Megaphone className="w-4 h-4 mr-2" />
                        Announcements ({filteredAnnouncements.length})
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="news" className="space-y-12 outline-none">
                    {featuredNews && (
                        <Link href={`/user/news/${featuredNews.id}`} className="block">
                            <motion.div
                                initial={false}
                                animate={{ opacity: 1, y: 0 }}
                                className="relative aspect-auto md:aspect-[21/9] min-h-[380px] md:min-h-[420px] rounded-[2.5rem] overflow-hidden group cursor-pointer shadow-2xl bg-slate-900"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={featuredNews.imageUrl || "/images/lgu-logo.png"}
                                    alt={featuredNews.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6 z-20">
                                    <div className="space-y-3 max-w-2xl">
                                        <span className="inline-block px-4 py-1.5 bg-primary text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg italic">
                                            Featured Bulletin
                                        </span>
                                        <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter leading-tight">
                                            {featuredNews.title}
                                        </h2>
                                        <p className="text-slate-200 font-medium italic line-clamp-2 text-sm md:text-base">
                                            {featuredNews.content}
                                        </p>
                                    </div>
                                    <Button className="h-12 sm:h-14 px-8 bg-white text-slate-900 hover:bg-white/90 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl flex items-center gap-2 shrink-0 w-fit">
                                        Read Full Story
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            </motion.div>
                        </Link>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {remainingNews.map((item) => (
                            <Link
                                key={item.id}
                                href={`/user/news/${item.id}`}
                                className="bg-white dark:bg-[#0a0c10] rounded-[2rem] border border-slate-200/80 dark:border-white/10 overflow-hidden shadow-lg flex flex-col group hover:border-primary transition-all"
                            >
                                <div className="relative aspect-video overflow-hidden bg-slate-900">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={item.imageUrl || "/images/lgu-logo.png"}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest text-slate-900 shadow-md flex items-center gap-1.5">
                                            <Tag className="w-3 h-3 text-blue-600" />
                                            {item.category || "News"}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col">
                                    <div className="flex items-center gap-4 text-slate-400">
                                        <div className="flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-widest">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {format(new Date(item.publishDate), "MMM d, yyyy")}
                                        </div>
                                        <div className="flex items-center gap-1.5 font-bold text-[10px] uppercase tracking-widest">
                                            <User className="w-3.5 h-3.5" />
                                            {item.author || "LGU Information Office"}
                                        </div>
                                    </div>

                                    <h3 className="text-lg md:text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight group-hover:text-primary transition-colors leading-tight italic">
                                        {item.title}
                                    </h3>

                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium italic line-clamp-3 leading-relaxed flex-1">
                                        {item.content}
                                    </p>

                                    <span className="text-[10px] text-primary font-black uppercase tracking-widest flex items-center gap-2 pt-2">
                                        Read Story
                                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {filteredNews.length === 0 && (
                        <div className="py-20 text-center border-2 border-dashed border-slate-200 dark:border-white/10 rounded-3xl flex flex-col items-center gap-3">
                            <Newspaper className="w-12 h-12 text-slate-300 dark:text-slate-600" />
                            <p className="font-black uppercase tracking-widest text-xs text-slate-400">
                                No published news stories yet
                            </p>
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="announcements" className="outline-none">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredAnnouncements.map((item) => (
                            <Link
                                key={item.id}
                                href={`/user/announcements/${item.id}`}
                                className="group bg-white dark:bg-[#0a0c10] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-white/10 hover:border-primary/40 transition-all shadow-lg flex flex-col justify-between gap-4"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            {item.isPinned && (
                                                <span className="bg-primary text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1">
                                                    <Pin className="w-2.5 h-2.5" />
                                                    Pinned
                                                </span>
                                            )}
                                            <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                                                {item.priority || "Normal"} Priority
                                            </span>
                                        </div>
                                        <span className="text-[10px] font-black text-slate-400 uppercase italic tracking-widest">
                                            {format(new Date(item.createdAt), "MMM d, yyyy")}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight group-hover:text-primary transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium italic line-clamp-3 leading-relaxed">
                                        {item.content}
                                    </p>
                                </div>
                                <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    <span className="flex items-center gap-1.5">
                                        <Tag className="w-3.5 h-3.5 text-primary" />
                                        {item.category || "Public Advisory"}
                                    </span>
                                    <span className="text-primary flex items-center gap-1">
                                        View Notice <ArrowRight className="w-3.5 h-3.5" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {filteredAnnouncements.length === 0 && (
                        <div className="py-20 text-center border-2 border-dashed border-slate-200 dark:border-white/10 rounded-3xl flex flex-col items-center gap-3">
                            <Megaphone className="w-12 h-12 text-slate-300 dark:text-slate-600" />
                            <p className="font-black uppercase tracking-widest text-xs text-slate-400">
                                No active announcements at this time
                            </p>
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
