"use client";

import * as React from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { useBarangay } from "@/components/providers/BarangayProvider";
import lguConfig from "@/config/lgu.config.json";

interface FooterProps {
    logoUrl?: string;
    brandWord1?: string;
    brandWord2?: string;
    themeColor?: string;
    facebookUrl?: string;
    twitterUrl?: string;
    instagramUrl?: string;
    contactAddress?: string;
    contactEmail?: string;
    contactPhone?: string;
}

function resolveField(value: string | undefined, fallback: string): string {
    if (!value || value.trim() === "" || value.includes("{{")) {
        return fallback;
    }
    return value;
}

export function Footer(props: FooterProps) {
    const themeColor = props.themeColor || lguConfig.theme.primary;
    const logoUrl = props.logoUrl || lguConfig.assets.logo;
    const brandWord1 = props.brandWord1 || lguConfig.identity.brandWord1;
    const brandWord2 = props.brandWord2 || lguConfig.identity.brandWord2;
    const facebookUrl = props.facebookUrl || lguConfig.social.facebook;
    const twitterUrl = props.twitterUrl || lguConfig.social.twitter;
    const instagramUrl = props.instagramUrl || lguConfig.social.instagram;

    const contactAddress = resolveField(props.contactAddress || lguConfig.contact.address, "Municipal Hall, Poblacion");
    const contactEmail = resolveField(props.contactEmail || lguConfig.contact.email, "info@portal.gov.ph");
    const contactPhone = resolveField(props.contactPhone || lguConfig.contact.phone, "(075) 000-0000");

    const { selectedBarangay } = useBarangay();

    const ensureAbsoluteUrl = (url: string) => {
        if (!url || url === "#" || url.includes("{{")) return "#";
        if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("mailto:") || url.startsWith("tel:")) {
            return url;
        }
        return `https://${url}`;
    };

    const quickLinks = [
        { name: "About Us", href: "/about/municipality" },
        { name: "Sitemap", href: "/sitemap" },
        { name: "Transparency Seal", href: "/user/transparency" },
        { name: "Bids & Awards (BAC)", href: "/user/bids-and-awards" },
        { name: "FOI Request (eFOI)", href: "/user/foi" },
        { name: "Weather Watch", href: "/user/weather-watch" },
        { name: "Road Advisory", href: "/road-advisory/local" },
        { name: "POSO Portal", href: "/poso/portal" },
        { name: "Citizens Charter", href: "/user/citizens-charter" },
        { name: "Privacy Policy", href: "/privacy-policy" },
    ];

    const exploreHubLinks = [
        { name: "Social Feed", href: "/about/social-feed" },
        { name: "Facts & Figures", href: "/about/facts-and-figures" },
        { name: "Resident Guide", href: "/about/resident-guide" },
        { name: "Where to Stay", href: "/user/accommodation" },
        { name: "Dining Hub", href: "/user/dining" },
        { name: "Explore by Barangay", href: "/about/barangays" },
        { name: "Products & Festivals", href: "/user/products-and-festivals" },
        { name: "Gallery", href: "/user/gallery" },
    ];

    const governmentLinks = [
        { name: "Municipality Official Portal", href: lguConfig.identity.website || "https://www.gov.ph" },
        { name: "Provincial Government", href: "https://www.gov.ph" },
        { name: "COA (Commission on Audit)", href: "https://www.coa.gov.ph" },
        { name: "DILG", href: "https://www.dilg.gov.ph" },
        { name: "eGov PH", href: "https://e.gov.ph" },
        { name: "BLGF", href: "https://blgf.gov.ph" },
        { name: "PSA", href: "https://psa.gov.ph" },
    ];

    return (
        <footer className="bg-white dark:bg-[#040711] border-t border-slate-100 dark:border-white/5 pt-16 md:pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-slate-100 dark:border-white/5">
                {/* Column 1: Brand Column */}
                <div className="lg:col-span-3 space-y-6 pr-0 lg:pr-4">
                    <Link href={selectedBarangay && selectedBarangay !== "All" ? `/?barangay=${selectedBarangay}` : "/"} className="flex items-center gap-3">
                        <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden shrink-0"
                            style={{ backgroundColor: themeColor, boxShadow: `0 10px 15px -3px ${themeColor}33` }}
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={logoUrl || lguConfig.assets.logo} alt="Logo" className="w-full h-full object-contain p-1" />
                        </div>
                        <span className="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white italic">
                            {brandWord1}<span style={{ color: themeColor }}>{brandWord2}</span>
                        </span>
                    </Link>
                    <p className="text-xs md:text-[13px] text-slate-500 dark:text-slate-400 font-medium italic leading-relaxed">
                        Official digital portal of the Local Government Unit. Dedicated to transparent governance and citizen empowerment.
                    </p>
                    <div className="flex items-center gap-3 pt-1">
                        {[
                            { Icon: Facebook, url: facebookUrl, label: "Facebook" },
                            { Icon: Twitter, url: twitterUrl, label: "Twitter" },
                            { Icon: Instagram, url: instagramUrl, label: "Instagram" }
                        ].map(({ Icon, url, label }, idx) => (
                            <Link
                                key={idx}
                                href={ensureAbsoluteUrl(url)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-white transition-all"
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = themeColor;
                                    e.currentTarget.style.borderColor = themeColor;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = "";
                                    e.currentTarget.style.borderColor = "";
                                }}
                            >
                                <Icon className="w-4 h-4" />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Column 2: Quick Links */}
                <div className="lg:col-span-2 space-y-5">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-300">
                        Quick Links
                    </h4>
                    <ul className="space-y-3.5">
                        {quickLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="text-[11px] md:text-xs font-extrabold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors uppercase tracking-[0.14em] leading-none block"
                                    onMouseEnter={(e) => (e.currentTarget.style.color = themeColor)}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 3: Explore Hub */}
                <div className="lg:col-span-2 space-y-5">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-300">
                        Explore Hub
                    </h4>
                    <ul className="space-y-3.5">
                        {exploreHubLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    className="text-[11px] md:text-xs font-extrabold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors uppercase tracking-[0.14em] leading-none block"
                                    onMouseEnter={(e) => (e.currentTarget.style.color = themeColor)}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 4: Government Links */}
                <div className="lg:col-span-3 space-y-5 pr-0 lg:pr-4">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-300">
                        Government Links
                    </h4>
                    <ul className="space-y-3.5">
                        {governmentLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-3 text-[11px] font-extrabold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors uppercase tracking-[0.1em] leading-none"
                                    onMouseEnter={(e) => (e.currentTarget.style.color = themeColor)}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "")}
                                >
                                    <span className="truncate">{link.name}</span>
                                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Column 5: Contact Us */}
                <div className="lg:col-span-2 space-y-5">
                    <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-300">
                        Contact Us
                    </h4>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: themeColor }} />
                            <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-wider leading-snug">
                                {contactAddress}
                            </span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-4 h-4 shrink-0" style={{ color: themeColor }} />
                            <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-wider break-all">
                                {contactEmail}
                            </span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-4 h-4 shrink-0" style={{ color: themeColor }} />
                            <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                                {contactPhone}
                            </span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[9px] md:text-[10px] font-black uppercase tracking-[0.28em] text-slate-400 text-center md:text-left">
                <p className="flex items-center justify-center md:justify-start gap-2.5 flex-wrap">
                    <span>© {new Date().getFullYear()} {brandWord1}{brandWord2}. ALL RIGHTS RESERVED.</span>
                    <span className="text-[8px] bg-slate-100 dark:bg-white/10 px-2.5 py-0.5 rounded-full font-extrabold tracking-widest text-slate-500 dark:text-slate-400">
                        v1.0.4
                    </span>
                </p>
                <div className="flex items-center gap-8">
                    <Link href="/sitemap" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                        Sitemap
                    </Link>
                    <Link href="/privacy-policy" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                        Privacy
                    </Link>
                    <Link href="/terms" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                        Terms
                    </Link>
                </div>
            </div>
        </footer>
    );
}
