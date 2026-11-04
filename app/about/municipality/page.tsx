import { getMultipleSystemSettings } from "@/lib/settings";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutClientView } from "../AboutClientView";
import { cn } from "@/lib/utils";
import lguConfig from "@/config/lgu.config.json";
import { getAboutData, getLeaders } from "@/app/admin/about/actions";

export const dynamic = "force-dynamic";

export default async function AboutMunicipalityPage() {
    const [settings, dbAbout, dbPastMayors] = await Promise.all([
        getMultipleSystemSettings(["maintenance_mode"]),
        getAboutData(null).catch(() => null),
        getLeaders(null).catch(() => []),
    ]);

    const isMaintenance = settings.get("maintenance_mode") === "true";
    const themeColor = lguConfig.theme.primary;
    const cleanText = (val: string | null | undefined, fallback: string) => {
        if (!val || val.includes("{{") || val.trim().length < 25) return fallback;
        return val;
    };

    const aboutData = {
        history: cleanText(
            dbAbout?.history || lguConfig.about.history,
            "Rooted in a proud heritage of community solidarity and agricultural resilience, our municipality has grown from a vibrant farming settlement into a progressive, digitally empowered local government unit committed to uplifting every barangay.\n\nOriginally established by pioneering families who cultivated the fertile central plains, the town steadily evolved into an important trading and agricultural hub in the province. Over the decades, civic leaders and industrious citizens worked hand in hand to build schools, farm-to-market roads, irrigation canals, and health centers.\n\nToday, through the E-LGU Smart Municipality initiative, we honor our historic roots while embracing modern digital governance—ensuring faster public service delivery, full fiscal transparency, and sustainable development for generations to come."
        ),
        mission: cleanText(
            dbAbout?.mission || lguConfig.about.mission,
            "To deliver transparent, responsive, and inclusive public service through digital innovation, sustainable local development, agricultural modernization, and active citizen participation across all barangays."
        ),
        vision: cleanText(
            dbAbout?.vision || lguConfig.about.vision,
            "A peaceful, prosperous, and smart municipality where empowered citizens thrive in a resilient, disaster-ready, and progressive community guided by integrity and good governance."
        ),
        coreValues: cleanText(
            dbAbout?.coreValues || lguConfig.about.coreValues,
            "Integrity • Transparency • Excellence • Compassion • Accountability • Unity in Public Service"
        ),
        geographyOrDemographics: cleanText(
            dbAbout?.geographyOrDemographics || lguConfig.about.geographyOrDemographics,
            "Learn about our rich history, deep-rooted core values, municipal leadership, and our shared vision towards sustainable municipal progress."
        ),
        mayorMessage: cleanText(
            dbAbout?.mayorMessage || lguConfig.about.mayorMessage,
            "Welcome to our official E-LGU Citizen Portal!\n\nAs we embrace modern digital governance, our administration remains steadfast in bringing municipal services closer, faster, and more accessible to every resident, family, and local business owner. Through this unified platform, you can conveniently request civil registry documents, apply for permits, check real-time disaster and traffic advisories, and stay informed on municipal projects.\n\nTrue progress is built on trust, transparency, and collaboration. Together with our Sangguniang Bayan, department heads, and barangay officials, we are committed to building a safer, greener, and more prosperous municipality where no citizen is left behind. Mabuhay ang ating bayan!"
        ),
        mayorImageUrl: dbAbout?.mayorImageUrl || lguConfig.assets.officialPortrait,
    };

    const defaultPastMayors = [
        {
            id: "leader-1",
            name: "Hon. Emilio R. Valderama",
            termStart: "1998",
            termEnd: "2007",
            description: "Spearheaded the modernization of the Municipal Public Market and commercial district\nExpanded the municipal rural electrification and potable water supply program to all outlying barangays\nEstablished the Municipal Scholarship and Youth Technical Skills Training Program",
            imageUrl: null,
            order: 1,
        },
        {
            id: "leader-2",
            name: "Hon. Ricardo M. Soriano",
            termStart: "2007",
            termEnd: "2016",
            description: "Championed comprehensive farm-to-market road concreting and irrigation rehabilitation\nConstructed the modernized Municipal Rural Health Unit and Birthing Facility\nInstitutionalized the Municipal Disaster Risk Reduction and Management Operations Center",
            imageUrl: null,
            order: 2,
        },
        {
            id: "leader-3",
            name: "Hon. Victoria L. Mendoza",
            termStart: "2016",
            termEnd: "2022",
            description: "Pioneered the computerized Business One-Stop Shop (BOSS) and automated treasury system\nLaunched the Green Municipality & Solid Waste Management Processing Center\nStrengthened social pension, livelihood grants, and mobile clinic programs for senior citizens",
            imageUrl: null,
            order: 3,
        },
    ];

    const pastMayors = dbPastMayors && dbPastMayors.length > 0 ? dbPastMayors : defaultPastMayors;

    return (
        <div
            className={cn(
                "min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col selection:bg-primary/30 font-sans",
                isMaintenance && "pt-10 sm:pt-12 md:pt-14"
            )}
            style={{ "--primary-theme": themeColor } as React.CSSProperties}
        >
            <Navbar themeColor={themeColor} isMaintenanceActive={isMaintenance} />

            {isMaintenance && (
                <div className="bg-amber-500 text-slate-950 font-bold text-center px-4 h-10 sm:h-12 md:h-14 z-[110] fixed top-0 left-0 right-0 shadow-lg flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
                    <span className="animate-pulse inline-block w-2.5 h-2.5 rounded-full bg-red-600 mr-1" />
                    <strong>Maintenance Mode Active:</strong> Some online transactional features and forms are temporarily disabled.
                </div>
            )}

            <AboutClientView
                aboutData={aboutData}
                pastMayors={pastMayors}
                themeColor={themeColor}
                brandWord1={lguConfig.identity.brandWord1}
                brandWord2={lguConfig.identity.brandWord2}
            />

            <Footer themeColor={themeColor} />
        </div>
    );
}
