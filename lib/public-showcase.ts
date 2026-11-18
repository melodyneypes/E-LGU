import { configuredBarangays } from "@/lib/utils/lgu";

export interface BarangayDirectoryItem {
    name: string;
    description: string;
    coverImageUrl: string | null;
    captainName: string | null;
    isSample: boolean;
}

export interface GalleryItem {
    id: string;
    title: string;
    imageUrl: string;
    category: string;
    date: string;
    href: string;
    isSample: boolean;
}

export interface ProductFestivalItem {
    id: string;
    title: string;
    category: string;
    description: string | null;
    imageUrl: string | null;
    href: string;
    date?: string;
    isSample: boolean;
}

export interface ProductFestivalShowcase {
    products: ProductFestivalItem[];
    festivals: ProductFestivalItem[];
    isShowingSamples: boolean;
}

export interface WeatherAdvisory {
    id: string;
    title: string;
    category: string;
    content: string;
    createdAt: Date | null;
    isSample: boolean;
}

export const SAMPLE_WEATHER = {
    alert: "Possible passing showers in the afternoon — demo text only.",
    temperature: 28,
    condition: "Partly cloudy",
    metrics: [
        { label: "Humidity", value: "76%" },
        { label: "Wind", value: "12 km/h" },
        { label: "Wind gusts", value: "18 km/h" },
        { label: "Rainfall", value: "1.5 mm" },
        { label: "Rain chance", value: "35%" },
        { label: "UV index", value: "Moderate" },
    ],
    forecast: [
        { day: "Day 1", condition: "Partly cloudy", high: 31, low: 25, rain: "30%" },
        { day: "Day 2", condition: "Light rain", high: 30, low: 24, rain: "50%" },
        { day: "Day 3", condition: "Cloudy", high: 29, low: 24, rain: "40%" },
        { day: "Day 4", condition: "Partly cloudy", high: 32, low: 25, rain: "20%" },
        { day: "Day 5", condition: "Light rain", high: 30, low: 24, rain: "45%" },
        { day: "Day 6", condition: "Cloudy", high: 29, low: 23, rain: "35%" },
        { day: "Day 7", condition: "Partly cloudy", high: 31, low: 24, rain: "25%" },
    ],
    hourlyTemperatures: [42, 52, 62, 78, 88, 82, 68, 55, 48, 38, 32, 28],
};

function getUpcomingEventWindow(
    startMonth: number,
    startDay: number,
    endMonth: number,
    endDay: number,
    startHour: number,
    endHour: number
) {
    const now = new Date();
    let year = now.getFullYear();
    if (new Date(year, startMonth, startDay, startHour) < now) year += 1;

    return {
        startDate: new Date(year, startMonth, startDay, startHour),
        endDate: new Date(year, endMonth, endDay, endHour),
    };
}

const fiestaDates = getUpcomingEventWindow(4, 14, 4, 16, 9, 21);
const christmasBazaarDates = getUpcomingEventWindow(10, 27, 11, 24, 10, 20);

export const SAMPLE_EVENTS = [
    {
        id: "sample-town-fiesta",
        title: "Town Fiesta & Cultural Week",
        description: "A fictional showcase celebration with a street parade, local food fair, cultural performances, and family activities.",
        category: "Sample Fiesta",
        ...fiestaDates,
        venueName: "Municipal Plaza & Civic Grounds",
        address: "Poblacion",
        contactNumber: "(075) 555-0402",
        imageUrl: "/images/discovery/eco-park-town-plaza.webp",
        reminders: ["Sample event for showcase purposes only", "Confirm the schedule with the LGU before attending"],
        latitude: 16.0,
        longitude: 120.4,
        googleMapsUrl: "https://maps.google.com",
        isPublished: true,
        isSample: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        barangay: null,
    },
    {
        id: "sample-christmas-bazaar",
        title: "Christmas Bazaar Launch & Holiday Market",
        description: "A fictional holiday market launch featuring local crafts, seasonal treats, community booths, and evening entertainment.",
        category: "Sample Bazaar",
        ...christmasBazaarDates,
        venueName: "Municipal Plaza",
        address: "Poblacion",
        contactNumber: "(075) 555-0403",
        imageUrl: "/images/discovery/dining-cafe-guests.webp",
        reminders: ["Sample event for showcase purposes only", "Vendor details and hours are fictional"],
        latitude: 16.0,
        longitude: 120.4,
        googleMapsUrl: "https://maps.google.com",
        isPublished: true,
        isSample: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        barangay: null,
    },
];

function formatDate(value: Date, options: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" }) {
    return value.toLocaleDateString("en-PH", options);
}

export function buildBarangayDirectory(
    records: Array<{
        name: string;
        description: string | null;
        coverImageUrl: string | null;
        captainName: string | null;
    }>
): BarangayDirectoryItem[] {
    const recordsByName = new Map(records.map((record) => [record.name, record]));
    const names = Array.from(new Set([
        ...configuredBarangays,
        ...records.map((record) => record.name),
    ])).sort((a, b) => a.localeCompare(b));

    return names.map((name) => {
        const record = recordsByName.get(name);
        return {
            name,
            description: record?.description || "Sample community profile and local information for showcase purposes.",
            coverImageUrl: record?.coverImageUrl || null,
            captainName: record?.captainName || null,
            isSample: !record || /sample/i.test(record.description || ""),
        };
    });
}

export function buildGalleryItems({
    news,
    events,
    projects,
    places,
}: {
    news: Array<{ id: string; title: string; category: string; imageUrl: string | null; images: string[]; publishDate: Date }>;
    events: Array<{ id: string; title: string; category: string; imageUrl: string | null; startDate: Date }>;
    projects: Array<{ id: string; title: string; category: string; imageUrl: string | null; updatedAt: Date }>;
    places: Array<{ id: string; name: string; category: string; imageUrl: string | null; updatedAt: Date }>;
}): GalleryItem[] {
    const items: GalleryItem[] = [
        ...news.flatMap((item) => Array.from(new Set([item.imageUrl, ...item.images].filter((image): image is string => Boolean(image))))
            .map((imageUrl, index) => ({
                id: `news-${item.id}-${index}`,
                title: item.title,
                imageUrl,
                category: item.category || "News",
                date: formatDate(item.publishDate),
                href: `/user/news/${item.id}`,
                isSample: false,
            }))),
        ...events.filter((item) => item.imageUrl).map((item) => ({
            id: `event-${item.id}`,
            title: item.title,
            imageUrl: item.imageUrl!,
            category: item.category || "Event",
            date: formatDate(item.startDate),
            href: `/user/events/${item.id}`,
            isSample: false,
        })),
        ...projects.filter((item) => item.imageUrl).map((item) => ({
            id: `project-${item.id}`,
            title: item.title,
            imageUrl: item.imageUrl!,
            category: item.category || "Project",
            date: formatDate(item.updatedAt),
            href: `/user/projects/${item.id}`,
            isSample: false,
        })),
        ...places.filter((item) => item.imageUrl).map((item) => ({
            id: `place-${item.id}`,
            title: item.name,
            imageUrl: item.imageUrl!,
            category: item.category || "Destination",
            date: formatDate(item.updatedAt),
            href: `/user/tourism/${item.id}`,
            isSample: false,
        })),
    ];

    if (items.length > 0) return items;

    return [
        {
            id: "sample-project-one",
            title: "Community Improvement Project",
            imageUrl: "/images/projects/solar-street-lighting.webp",
            category: "Sample Project",
            date: "Sample showcase photo",
            href: "/user/projects",
            isSample: true,
        },
        {
            id: "sample-project-two",
            title: "Public Facilities and Services",
            imageUrl: "/images/projects/evacuation-civic-center.webp",
            category: "Sample Community",
            date: "Sample showcase photo",
            href: "/user/projects",
            isSample: true,
        },
        {
            id: "sample-destination",
            title: "Local Places and Destinations",
            imageUrl: "/images/discovery/eco-park-town-plaza.webp",
            category: "Sample Destination",
            date: "Sample showcase photo",
            href: "/user/tourism",
            isSample: true,
        },
    ];
}

export function buildProductFestivalShowcase(
    events: Array<{ id: string; title: string; category: string; description: string | null; startDate: Date; imageUrl: string | null }>,
    listings: Array<{ id: string; name: string; category: string; description: string | null; imageUrl: string | null }>
): ProductFestivalShowcase {
    const publishedFestivals = events.filter((event) => /festival|fiesta|cultural|bazaar/i.test(`${event.category} ${event.title}`));
    const publishedProducts = listings.filter((listing) => /product|craft|food|local/i.test(`${listing.category} ${listing.name}`));

    const festivals: ProductFestivalItem[] = [
        ...SAMPLE_EVENTS.map((item) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            description: item.description,
            imageUrl: item.imageUrl,
            href: `/user/events/${item.id}`,
            date: formatDate(item.startDate, { year: "numeric", month: "long", day: "numeric" }),
            isSample: true,
        })),
        ...publishedFestivals.map((item) => ({
            id: item.id,
            title: item.title,
            category: item.category,
            description: item.description,
            imageUrl: item.imageUrl,
            href: `/user/events/${item.id}`,
            date: formatDate(item.startDate, { year: "numeric", month: "long", day: "numeric" }),
            isSample: false,
        })),
    ];

    const products: ProductFestivalItem[] = publishedProducts.length > 0
        ? publishedProducts.map((item) => ({
            id: item.id,
            title: item.name,
            category: item.category,
            description: item.description,
            imageUrl: item.imageUrl,
            href: `/user/tourism/${item.id}`,
            isSample: false,
        }))
        : [
            {
                id: "sample-handwoven-basket",
                title: "Handwoven Market Basket",
                category: "Sample Local Craft",
                description: "An illustrative listing for locally made woven goods. Replace with an approved product description and producer details.",
                imageUrl: "/images/discovery/lodge-patio.webp",
                href: "/user/tourism",
                isSample: true,
            },
            {
                id: "sample-rice-cakes",
                title: "Traditional Rice Cakes",
                category: "Sample Local Food",
                description: "An illustrative showcase entry for a local specialty. Confirm ingredients, producer, and availability before publishing.",
                imageUrl: "/images/discovery/dining-plated-meal.webp",
                href: "/user/dining",
                isSample: true,
            },
        ];

    return {
        products,
        festivals,
        isShowingSamples: products.some((item) => item.isSample) || festivals.some((item) => item.isSample),
    };
}

const weatherKeywords = /weather|rain|flood|storm|typhoon|tropical|heat|wind|pagasa/i;

export function buildWeatherAdvisories(
    announcements: Array<{ id: string; title: string; category: string; content: string; createdAt: Date }>
): WeatherAdvisory[] {
    const advisories = announcements
        .filter((item) => weatherKeywords.test(`${item.title} ${item.category} ${item.content}`))
        .map((item) => ({ ...item, isSample: false }));

    return advisories.length > 0 ? advisories : [{
        id: "sample-weather-advisory",
        title: "Sample Local Weather Notice",
        category: "Sample notice",
        content: "This is illustrative showcase text only. Replace it with an approved local advisory when one is issued.",
        createdAt: null,
        isSample: true,
    }];
}
