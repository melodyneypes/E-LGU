import { getMultipleSystemSettings } from "@/lib/settings";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Home, AlertTriangle } from "lucide-react";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import lguConfig from "@/config/lgu.config.json";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: `Official Disclaimer & Portal Notice | ${lguConfig.identity.brandName}`,
    description: `Official legal and public information disclaimer for the web portal of ${lguConfig.identity.fullName}, ${lguConfig.identity.province}.`
};

export default async function DisclaimerPage() {
    const settings = await getMultipleSystemSettings([
        "site_logo",
        "brand_word_1",
        "brand_word_2",
        "theme_color",
        "maintenance_mode",
        "social_facebook",
        "social_twitter",
        "social_instagram",
        "contact_address",
        "contact_email",
        "contact_phone"
    ]);

    const isMaintenance = settings.get("maintenance_mode") === "true";
    const themeColor = settings.get("theme_color") || lguConfig.theme.primary || "#0038a8";
    const logoUrl = settings.get("site_logo") || lguConfig.assets.logo || "";
    const brandWord1 = settings.get("brand_word_1") || lguConfig.identity.brandWord1 || "E-";
    const brandWord2 = settings.get("brand_word_2") || lguConfig.identity.brandWord2 || "LGU";
    const facebookUrl = settings.get("social_facebook") || "#";
    const twitterUrl = settings.get("social_twitter") || "#";
    const instagramUrl = settings.get("social_instagram") || "#";
    const rawAddress = settings.get("contact_address") || lguConfig.contact.address;
    const rawEmail = settings.get("contact_email") || lguConfig.contact.email;
    const rawPhone = settings.get("contact_phone") || lguConfig.contact.phone;
    const contactAddress = rawAddress.includes("{{") ? "Municipal Hall, Poblacion" : rawAddress;
    const contactEmail = rawEmail.includes("{{") ? "info@portal.gov.ph" : rawEmail;
    const contactPhone = rawPhone.includes("{{") ? "(075) 000-0000" : rawPhone;

    const portalName = lguConfig.identity.brandName;
    const lguFullName = lguConfig.identity.fullName;
    const lguProvince = lguConfig.identity.province;

    return (
        <div
            className={cn(
                "min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col selection:bg-primary/30 font-sans",
                isMaintenance && "pt-10 sm:pt-12 md:pt-14"
            )}
            style={{ "--primary-theme": themeColor } as React.CSSProperties}
        >
            <Navbar
                logoUrl={logoUrl}
                brandWord1={brandWord1}
                brandWord2={brandWord2}
                themeColor={themeColor}
                isMaintenanceActive={isMaintenance}
            />

            {isMaintenance && (
                <div className="bg-amber-500 text-slate-950 font-bold text-center px-4 h-10 sm:h-12 md:h-14 z-[110] fixed top-0 left-0 right-0 shadow-lg flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                    <span className="animate-pulse inline-block w-2.5 h-2.5 rounded-full bg-red-600 mr-1" />
                    <strong>Maintenance Mode Active:</strong> Some online transactional features and forms are temporarily disabled.
                </div>
            )}

            <main className="flex-1 pb-24">
                <div className="relative pt-32 pb-16 px-4 md:px-8 border-b border-slate-200 dark:border-white/5 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900/50">
                    <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                        <Breadcrumb className="mb-6">
                            <BreadcrumbList className="bg-black/10 dark:bg-white/5 backdrop-blur-md px-5 py-2 rounded-full border border-slate-200 dark:border-white/10 shadow-sm inline-flex">
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link href="/" className="text-[10px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-300 transition-colors flex items-center gap-1.5">
                                            <Home className="w-3.5 h-3.5" />
                                            Home
                                        </Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator className="text-slate-400" />
                                <BreadcrumbItem>
                                    <BreadcrumbPage className="text-[10px] font-black uppercase tracking-widest text-primary italic">Disclaimer</BreadcrumbPage>
                                </BreadcrumbItem>
                            </BreadcrumbList>
                        </Breadcrumb>

                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-black uppercase tracking-widest mb-3">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Public Legal Notice</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter leading-tight">
                            Official Disclaimer
                        </h1>
                        <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium max-w-xl">
                            Terms of use and scope of public information provided on the {portalName} Official Municipal Portal.
                        </p>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto px-4 md:px-8 mt-12 space-y-8">
                    <div className="p-6 md:p-8 rounded-[2rem] bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 shadow-xl space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                        <div>
                            <h2 className="text-lg md:text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight mb-2">
                                1. General Public Information Notice
                            </h2>
                            <p>
                                The information contained on this web portal (<strong className="text-slate-900 dark:text-white">{portalName}</strong>) is provided by the {lguFullName}, {lguProvince} for general public information, citizen service facilitation, and administrative transparency. While the municipal administration endeavors to keep information current and accurate, neither {lguFullName} nor its officials make any warranties or representations of any kind regarding completeness, operational continuity, or absolute accuracy of web representations.
                            </p>
                        </div>

                        <div className="border-t border-slate-100 dark:border-white/5 pt-6">
                            <h2 className="text-lg md:text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight mb-2">
                                2. Verification of Official Records &amp; Citations
                            </h2>
                            <p>
                                Online records, including citation receipts, POSO traffic lookup, zoning assessments, and civil registry appointments, are digital references designed to streamline frontline municipal transactions. Any certified copy, legal settlement, or authoritative dispute must be formally verified through the physical Office of the Local Civil Registrar, Municipal Treasury, POSO, or the Office of the Municipal Mayor.
                            </p>
                        </div>

                        <div className="border-t border-slate-100 dark:border-white/5 pt-6">
                            <h2 className="text-lg md:text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight mb-2">
                                3. External Links &amp; Third-Party Embedded Content
                            </h2>
                            <p>
                                This website may embed and link to third-party providers including payment gateways, OpenStreetMap, and meteorological radar services. {lguFullName} does not exercise operational control over these third-party platforms and assumes no responsibility for third-party network disruptions, terms, or privacy practices.
                            </p>
                        </div>

                        <div className="border-t border-slate-100 dark:border-white/5 pt-6">
                            <h2 className="text-lg md:text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight mb-2">
                                4. Portal Availability &amp; Maintenance
                            </h2>
                            <p>
                                The municipal digital infrastructure may undergo routine security audits, database maintenance, or emergency updates without prior notice. The Local Government Unit shall not be held liable for temporary transactional delays resulting from internet outages, browser incompatibility, or municipal system maintenance.
                            </p>
                        </div>

                        <div className="border-t border-slate-100 dark:border-white/5 pt-6">
                            <h2 className="text-lg md:text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight mb-2">
                                5. Official Inquiries &amp; Assistance Desk
                            </h2>
                            <p>
                                For formal inquiries, clarifications, or technical concerns regarding portal records, citizens may visit {contactAddress} or contact us directly at <strong className="text-slate-900 dark:text-white">{contactEmail}</strong> or telephone <strong className="text-slate-900 dark:text-white">{contactPhone}</strong>.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer
                logoUrl={logoUrl}
                brandWord1={brandWord1}
                brandWord2={brandWord2}
                themeColor={themeColor}
                facebookUrl={facebookUrl}
                twitterUrl={twitterUrl}
                instagramUrl={instagramUrl}
                contactAddress={contactAddress}
                contactEmail={contactEmail}
                contactPhone={contactPhone}
            />
        </div>
    );
}
