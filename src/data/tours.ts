import kashmir from "@/assets/kashmir.jpg";
import shimla from "@/assets/shimla.jpg";
import vaishno from "@/assets/vaishno.jpg";
import andaman from "@/assets/andaman.jpg";
import bali from "@/assets/bali.jpg";
import thailand from "@/assets/thailand.jpg";
import malaysia from "@/assets/malaysia.jpg";
import srilanka from "@/assets/srilanka.jpg";
import hongkong from "@/assets/hongkong.jpg";
import bhutan from "@/assets/bhutan.jpg";
import nepal from "@/assets/nepal.jpg";
import northeast from "@/assets/northeast.jpg";
import tibet from "@/assets/tibet.jpg";
import india from "@/assets/india.jpg";

/* ============================================================
 * Types
 * ========================================================== */

export type Tag =
    | "Luxury"
    | "Best Seller"
    | "Private Tour"
    | "Family Friendly"
    | "Adventure"
    | "Honeymoon"
    | "Hill Station"
    | "Beach";

export type QuickInfoItem = {
    icon: string;
    label: string;
    value: string;
};

export type Highlight = {
    icon: string;
    title: string;
    description: string;
};

export type ItineraryDay = {
    day: number;
    destination: string;
    summary: string;
    meals: string;
    hotel: string;
    activities: string[];
    distance: string;
    morning: string;
    afternoon: string;
    evening: string;
    overnight: string;
    notes?: string;
};

export type Hotel = {
    name: string;
    location: string;
    category: string;
    roomType: string;
    amenities: string[];
    image: string;
};

export type Transport = {
    type: string;
    capacity: string;
    ac: string;
    image: string;
    description: string;
};

export type Activity = {
    name: string;
    duration: string;
    difficulty: string;
    description: string;
    image: string;
};

export type GalleryItem = {
    src: string;
    alt: string;
    type: "photo" | "video" | "360" | "drone";
    span?: boolean;
};

export type Review = {
    name: string;
    initials: string;
    date: string;
    rating: number;
    title: string;
    body: string;
    images?: string[];
    verified: boolean;
};

export type FAQ = {
    q: string;
    a: string;
};

export type RelatedTour = {
    slug: string;
    title: string;
    duration: string;
    location: string;
    price: string;
    rating: number;
    image: string;
};

export type Tour = {
    slug: string;
    title: string;
    location: string;
    rating: number;
    reviewsCount: number;
    duration: string;
    days: number;
    nights: number;
    tags: Tag[];
    priceFrom: string;
    pricePer: string;
    tourType: string;
    availability: string;
    bestTime: string;
    heroImage: string;
    gallery: string[];
    overview: string[];
    quickFacts: { label: string; value: string }[];
    quickInfo: QuickInfoItem[];
    highlights: Highlight[];
    itinerary: ItineraryDay[];
    included: string[];
    excluded: string[];
    hotels: Hotel[];
    transport: Transport[];
    activities: Activity[];
    galleryItems: GalleryItem[];
    mapEmbed: string;
    mapPoints: { name: string; type: string }[];
    reviews: Review[];
    faqs: FAQ[];
    related: RelatedTour[];
};

/* ============================================================
 * Mock data — "Jewels of Kashmir" (premium reference package)
 * ========================================================== */

export const JEWELS_OF_KASHMIR: Tour = {
    slug: "jewels-of-kashmir",
    title: "Jewels of Kashmir",
    location: "Kashmir, India",
    rating: 4.9,
    reviewsCount: 240,
    duration: "10 Days / 9 Nights",
    days: 10,
    nights: 9,
    tags: ["Luxury", "Best Seller", "Private Tour", "Family Friendly", "Adventure"],
    priceFrom: "₹29,999",
    pricePer: "/ Person",
    tourType: "Private Tour",
    availability: "Available",
    bestTime: "March - October",
    heroImage: kashmir,
    gallery: [kashmir, shimla, vaishno, andaman, bali, northeast, india, tibet],
    overview: [
        "Welcome to the 'Paradise on Earth' — a handcrafted 10-day journey through the crown jewels of Kashmir. From the floating gardens of Dal Lake to the snow-capped meadows of Gulmarg, every moment of this tour is designed to feel like a private audience with the Himalayas.",
        "This is not a rushed group tour. You travel in a private chauffeured SUV, stay in handpicked houseboats and heritage hotels, and dine on authentic Kashmiri Wazwan cuisine. Our local experts curate each day around your pace — whether that means a slow shikara ride at sunrise or an adrenaline-charged gondola ride at 14,000 feet.",
        "Expect seamless logistics, 24/7 on-trip support, and the kind of thoughtful touches (welcome kahwa, curated photo stops, flexible meal plans) that turn a good holiday into a story you'll tell for years.",
        "Why choose this package? Because Kashmir rewards travelers who slow down. We've built in two-night stays in every key destination, so you experience the valley — not just pass through it.",
    ],
    quickFacts: [
        { label: "Destination", value: "Srinagar · Gulmarg · Pahalgam · Sonmarg" },
        { label: "Duration", value: "10 Days / 9 Nights" },
        { label: "Group Size", value: "2 – 15 Travellers" },
        { label: "Pickup", value: "Srinagar Airport (SXR)" },
        { label: "Drop", value: "Srinagar Airport (SXR)" },
        { label: "Language", value: "English · Hindi · Kashmiri" },
        { label: "Accommodation", value: "4★ Hotels + Houseboat" },
        { label: "Meals", value: "9 Breakfasts · 5 Dinners" },
    ],
    quickInfo: [
        { icon: "Clock", label: "Duration", value: "10 Days / 9 Nights" },
        { icon: "Hotel", label: "Accommodation", value: "4★ + Houseboat" },
        { icon: "Plane", label: "Flights", value: "Not Included" },
        { icon: "UtensilsCrossed", label: "Meals", value: "Breakfast + Dinner" },
        { icon: "Camera", label: "Sightseeing", value: "All Major Spots" },
        { icon: "Car", label: "Transfers", value: "Private Cab" },
        { icon: "UserRound", label: "Tour Guide", value: "Local Expert" },
        { icon: "Mountain", label: "Difficulty", value: "Easy – Moderate" },
    ],
    highlights: [
        { icon: "Ship", title: "Shikara Ride", description: "Glide across Dal Lake at golden hour on a hand-carved shikara." },
        { icon: "Cable", title: "Gulmarg Gondola", description: "Ride Asia's highest cable car to Apharwat at 14,000 ft." },
        { icon: "Snowflake", title: "Snow Activities", description: "Skiing, sledging and snow-tubing in winter wonderland Gulmarg." },
        { icon: "Trees", title: "Mughal Gardens", description: "Stroll the terraced Nishat, Shalimar and Chashme Shahi." },
        { icon: "Waves", title: "Dal Lake", description: "Overnight on a luxury houseboat on the floating gardens." },
        { icon: "Mountain", title: "Pahalgam Valley", description: "Lidder river, pine forests and the Aru & Betaab valleys." },
        { icon: "Sun", title: "Sonmarg", description: "The 'Meadow of Gold' and the gateway to Zoji La pass." },
        { icon: "BedDouble", title: "Houseboat Stay", description: "A heritage cedar houseboat with carved interiors on the lake." },
    ],
    itinerary: [
        {
            day: 1,
            destination: "Arrival · Srinagar",
            summary: "Arrive at Srinagar airport, transfer to your houseboat on Dal Lake and enjoy a sunset shikara ride.",
            meals: "Dinner",
            hotel: "Deluxe Houseboat, Dal Lake",
            activities: ["Airport pickup", "Welcome kahwa", "Sunset shikara ride"],
            distance: "15 km · 40 min",
            morning: "Arrival at Srinagar (SXR). Meet your chauffeur and local guide for a traditional welcome with kahwa and dry fruits.",
            afternoon: "Transfer to your heritage cedar houseboat on Dal Lake. Settle in and enjoy the floating gardens view.",
            evening: "Sunset shikara ride across Dal Lake, passing through the floating vegetable market and lotus gardens.",
            overnight: "Deluxe Houseboat, Dal Lake",
            notes: "Dress in layers — evenings on the lake are cool even in summer.",
        },
        {
            day: 2,
            destination: "Srinagar · Mughal Gardens",
            summary: "Explore the legendary Mughal Gardens and the old city, then return to the houseboat.",
            meals: "Breakfast · Dinner",
            hotel: "Deluxe Houseboat, Dal Lake",
            activities: ["Nishat Bagh", "Shalimar Bagh", "Chashme Shahi", "Old city walk"],
            distance: "30 km · local",
            morning: "After breakfast, visit Nishat Bagh — the 'Garden of Bliss' with twelve terraces overlooking the lake.",
            afternoon: "Continue to Shalimar Bagh and Chashme Shahi, then explore the old city bazaars for saffron and pashmina.",
            evening: "Return to the houseboat for a traditional Kashmiri Wazwan dinner.",
            overnight: "Deluxe Houseboat, Dal Lake",
        },
        {
            day: 3,
            destination: "Srinagar → Sonmarg",
            summary: "Drive to the 'Meadow of Gold' for alpine meadows and the Thajiwas Glacier viewpoint.",
            meals: "Breakfast · Dinner",
            hotel: "Sonmarg Meadows Resort",
            activities: ["Scenic drive", "Pony ride (optional)", "Thajiwas Glacier viewpoint"],
            distance: "80 km · 3 hrs",
            morning: "Early breakfast, then a scenic drive along the Sindh river to Sonmarg.",
            afternoon: "Optional pony ride or 4x4 to the Thajiwas Glacier. Lunch at a riverside café.",
            evening: "Check in to your meadow-facing resort and unwind with a bonfire (seasonal).",
            overnight: "Sonmarg Meadows Resort",
            notes: "Pony rides are optional and at your own expense. Carry a windcheater.",
        },
        {
            day: 4,
            destination: "Sonmarg → Gulmarg",
            summary: "Travel to Gulmarg, the 'Meadow of Flowers', and ride the famous gondola.",
            meals: "Breakfast · Dinner",
            hotel: "Gulmarg Pine Lodge",
            activities: ["Gulmarg Gondola (Phase I & II)", "Snow activities", "Golf course walk"],
            distance: "130 km · 4 hrs",
            morning: "Drive to Gulmarg through pine forests. On arrival, board the gondola to Kongdori (Phase I).",
            afternoon: "Continue to Apharwat Peak (Phase II, 14,000 ft) for panoramic views and snow activities.",
            evening: "Return to the lodge for a relaxed evening and dinner.",
            overnight: "Gulmarg Pine Lodge",
            notes: "Gondola Phase II operates subject to weather. Skiing gear available on rent.",
        },
        {
            day: 5,
            destination: "Gulmarg → Pahalgam",
            summary: "Journey to Pahalgam, the 'Valley of Shepherds', along the Lidder river.",
            meals: "Breakfast · Dinner",
            hotel: "Lidder River Resort, Pahalgam",
            activities: ["Scenic drive via Srinagar", "Lidder riverside walk", "Local market"],
            distance: "150 km · 5 hrs",
            morning: "Leisurely breakfast, then drive to Pahalgam via Srinagar with a photo stop at saffron fields (in season).",
            afternoon: "Arrive in Pahalgam, check in to your riverside resort, and take a gentle walk along the Lidder.",
            evening: "Explore the local market for Kashmiri handicrafts and woolens.",
            overnight: "Lidder River Resort, Pahalgam",
        },
        {
            day: 6,
            destination: "Pahalgam · Aru & Betaab Valley",
            summary: "Full day exploring the stunning Aru and Betaab valleys around Pahalgam.",
            meals: "Breakfast · Dinner",
            hotel: "Lidder River Resort, Pahalgam",
            activities: ["Aru Valley", "Betaab Valley", "Lidder river crossing", "Photography"],
            distance: "24 km · local",
            morning: "Drive to Aru Valley — a base for the Kolahoi Glacier trek, surrounded by pine forests.",
            afternoon: "Visit Betaab Valley (named after the Bollywood film) for a picnic lunch by the river.",
            evening: "Return to the resort for a relaxed evening.",
            overnight: "Lidder River Resort, Pahalgam",
            notes: "Local union cabs are used for Aru & Betaab (your private cab stays in Pahalgam town).",
        },
        {
            day: 7,
            destination: "Pahalgam → Srinagar",
            summary: "Return to Srinagar and check in to a heritage hotel near the lake.",
            meals: "Breakfast · Dinner",
            hotel: "Heritage Lakeview Hotel, Srinagar",
            activities: ["Return drive", "Shankaracharya Temple (optional)", "Local bazaar"],
            distance: "95 km · 3 hrs",
            morning: "Breakfast and a relaxed drive back to Srinagar.",
            afternoon: "Optional visit to the Shankaracharya Hill temple for panoramic city views.",
            evening: "Check in to your heritage hotel and enjoy a free evening by the lake.",
            overnight: "Heritage Lakeview Hotel, Srinagar",
        },
        {
            day: 8,
            destination: "Srinagar · Old City & Crafts",
            summary: "A deep-dive into Kashmiri crafts — papier-mâché, carpets and walnut wood.",
            meals: "Breakfast",
            hotel: "Heritage Lakeview Hotel, Srinagar",
            activities: ["Craft workshop visit", "Hazratbal Shrine", "Lal Chowk walk"],
            distance: "local",
            morning: "Visit a family-run papier-mâché workshop and a carpet weaving unit.",
            afternoon: "Visit the Hazratbal Shrine and walk through Lal Chowk.",
            evening: "Free evening for last-minute shopping or a lakeside dinner (own expense).",
            overnight: "Heritage Lakeview Hotel, Srinagar",
        },
        {
            day: 9,
            destination: "Srinagar · Day at Leisure",
            summary: "A flexible day — add an excursion to Yusmarg or simply relax by the lake.",
            meals: "Breakfast",
            hotel: "Heritage Lakeview Hotel, Srinagar",
            activities: ["Optional Yusmarg excursion", "Spa / leisure", "Sunset shikara"],
            distance: "optional",
            morning: "Optional excursion to Yusmarg ('Meadow of Jesus') in the pine forests.",
            afternoon: "Return for leisure time — spa, reading, or a final shikara ride.",
            evening: "Farewell dinner (optional) at a lakeside restaurant.",
            overnight: "Heritage Lakeview Hotel, Srinagar",
        },
        {
            day: 10,
            destination: "Departure · Srinagar",
            summary: "Transfer to Srinagar airport for your onward flight home.",
            meals: "Breakfast",
            hotel: "—",
            activities: ["Check-out", "Airport transfer"],
            distance: "15 km · 40 min",
            morning: "Breakfast and check-out. Transfer to Srinagar airport.",
            afternoon: "Board your onward flight with memories of the valley.",
            evening: "—",
            overnight: "—",
            notes: "Flights before 2 PM are recommended to avoid afternoon congestion.",
        },
    ],
    included: [
        "9 Nights accommodation (Hotels + Houseboat)",
        "Daily breakfast & 5 dinners",
        "Private AC SUV with chauffeur",
        "All sightseeing as per itinerary",
        "Shikara ride on Dal Lake",
        "Gulmarg Gondola (Phase I)",
        "All toll, parking & driver allowance",
        "Airport pickup & drop",
        "Local guide in Srinagar",
        "Welcome kahwa & dry fruits",
    ],
    excluded: [
        "Airfare / train tickets",
        "Lunches & 4 dinners",
        "Personal expenses (laundry, bar)",
        "Monument & garden entry fees",
        "Tips & gratuities",
        "Adventure activities (skiing, sledging)",
        "Pony / horse rides",
        "Travel insurance",
        "Anything not mentioned in inclusions",
    ],
    hotels: [
        {
            name: "Deluxe Cedar Houseboat",
            location: "Dal Lake, Srinagar",
            category: "Heritage · 4★ equivalent",
            roomType: "Lake-facing Deluxe Room",
            amenities: ["Carved cedar interiors", "Private deck", "Hot water", "Kashmiri meals", "Shikara pickup"],
            image: kashmir,
        },
        {
            name: "Sonmarg Meadows Resort",
            location: "Sonmarg",
            category: "4★ Mountain Resort",
            roomType: "Meadow-view Cottage",
            amenities: ["Mountain views", "Bonfire (seasonal)", "Restaurant", "Heating", "Garden"],
            image: northeast,
        },
        {
            name: "Gulmarg Pine Lodge",
            location: "Gulmarg",
            category: "4★ Ski Lodge",
            roomType: "Pine-view Deluxe Room",
            amenities: ["Slope views", "Ski storage", "Restaurant", "Fireplace", "Gondola shuttle"],
            image: shimla,
        },
        {
            name: "Lidder River Resort",
            location: "Pahalgam",
            category: "4★ Riverside Resort",
            roomType: "Riverside Cottage",
            amenities: ["River views", "Garden", "Restaurant", "Bonfire", "Trek desk"],
            image: vaishno,
        },
        {
            name: "Heritage Lakeview Hotel",
            location: "Srinagar",
            category: "Heritage · 4★",
            roomType: "Lake-view Heritage Room",
            amenities: ["Lake views", "Heritage décor", "Restaurant", "Garden", "Tour desk"],
            image: india,
        },
    ],
    transport: [
        { type: "Airport Pickup", capacity: "Up to 4 pax", ac: "AC", image: kashmir, description: "Private sedan transfer from Srinagar airport to your houseboat." },
        { type: "Private SUV", capacity: "4 – 6 pax", ac: "AC", image: shimla, description: "Toyota Innova or equivalent for all intercity transfers." },
        { type: "Tempo Traveller", capacity: "8 – 12 pax", ac: "AC", image: vaishno, description: "For larger families and groups travelling together." },
        { type: "Luxury Coach", capacity: "15 – 20 pax", ac: "AC", image: andaman, description: "Mercedes-style coach for large private groups." },
        { type: "Shikara Transfer", capacity: "2 – 6 pax", ac: "Open air", image: bali, description: "Traditional wooden boat for houseboat transfers on Dal Lake." },
    ],
    activities: [
        { name: "Shikara Ride", duration: "1 – 2 hrs", difficulty: "Easy", description: "A serene paddle across Dal Lake's floating gardens at golden hour.", image: kashmir },
        { name: "Snow Sledge", duration: "30 – 60 min", difficulty: "Easy", description: "Sledging and snow-tubing on the slopes of Gulmarg.", image: shimla },
        { name: "Horse Riding", duration: "1 – 3 hrs", difficulty: "Moderate", description: "Pony rides to Thajiwas Glacier and Aru Valley.", image: vaishno },
        { name: "Gondola Ride", duration: "40 min round trip", difficulty: "Easy", description: "Asia's highest cable car to Apharwat Peak at 14,000 ft.", image: northeast },
        { name: "Photography Tour", duration: "Half day", difficulty: "Easy", description: "Curated photo stops with a local guide who knows the light.", image: india },
        { name: "Local Shopping", duration: "2 – 3 hrs", difficulty: "Easy", description: "Saffron, pashmina, papier-mâché and walnut wood in the old city.", image: tibet },
    ],
    galleryItems: [
        { src: kashmir, alt: "Dal Lake houseboat at sunset", type: "photo", span: true },
        { src: shimla, alt: "Snowy Gulmarg slopes", type: "photo" },
        { src: vaishno, alt: "Pahalgam pine forest", type: "photo" },
        { src: northeast, alt: "Sonmarg meadow aerial", type: "drone" },
        { src: andaman, alt: "Shikara on the lake", type: "video" },
        { src: bali, alt: "Mughal garden terrace", type: "photo" },
        { src: india, alt: "Old city bazaar", type: "360" },
        { src: tibet, alt: "Apharwat peak panorama", type: "drone" },
    ],
    mapEmbed:
        "https://www.google.com/maps?q=Srinagar,Gulmarg,Pahalgam,Sonmarg&output=embed",
    mapPoints: [
        { name: "Srinagar Airport (SXR)", type: "Airport" },
        { name: "Dal Lake Houseboat", type: "Hotel" },
        { name: "Mughal Gardens", type: "Sightseeing" },
        { name: "Sonmarg", type: "Tour Stop" },
        { name: "Gulmarg Gondola", type: "Activity" },
        { name: "Pahalgam", type: "Tour Stop" },
        { name: "Aru Valley", type: "Activity" },
    ],
    reviews: [
        {
            name: "Aarav & Diya Kapoor",
            initials: "AK",
            date: "June 2026",
            rating: 5,
            title: "A fairytale honeymoon",
            body: "From the houseboat welcome to the gondola ride, every single day felt curated just for us. Our driver Sameer was punctual, kind and knew every hidden viewpoint. The Wazwan dinner on the houseboat was unforgettable.",
            images: [kashmir, shimla],
            verified: true,
        },
        {
            name: "Rohan Mehta",
            initials: "RM",
            date: "May 2026",
            rating: 5,
            title: "Best family trip ever",
            body: "Travelling with elderly parents and two kids, I was worried about pace. The team built in rest days and the private SUV made everything effortless. Sonmarg and Pahalgam were the highlights for us.",
            images: [vaishno],
            verified: true,
        },
        {
            name: "Sneha Iyer",
            initials: "SI",
            date: "April 2026",
            rating: 5,
            title: "Seamless and luxurious",
            body: "I've done group tours before and hated the rush. This private tour let us linger at every spot. The heritage hotel in Srinagar was gorgeous and the shikara ride at sunset was pure magic.",
            verified: true,
        },
        {
            name: "Vikram Singh",
            initials: "VS",
            date: "March 2026",
            rating: 4,
            title: "Snow in Gulmarg was unreal",
            body: "Gondola Phase II was closed one day due to weather, but the team rearranged the itinerary instantly and we got it the next morning. Snow activities were a blast. Minor: wish lunches were included.",
            images: [northeast, india],
            verified: true,
        },
    ],
    faqs: [
        { q: "Is airfare included in the package?", a: "No. Airfare to/from Srinagar is not included. We can assist you in booking flights at the best available fares on request." },
        { q: "What should I pack for Kashmir?", a: "Layered clothing is essential — warm jackets even in summer, especially for Gulmarg and Sonmarg. Comfortable walking shoes, sunglasses, sunscreen, and a windcheater. In winter (Dec–Feb), carry heavy woolens and snow boots." },
        { q: "Can the itinerary change?", a: "Yes. This is a private tour, so the itinerary is flexible. Weather (especially in Gulmarg) may require us to reorder days. Your travel expert will coordinate any changes with you in real time." },
        { q: "What is the cancellation policy?", a: "Free cancellation up to 30 days before departure. 50% refund 15–30 days before. No refund within 14 days. We recommend travel insurance for unforeseen events." },
        { q: "What is the child policy?", a: "Children below 5 years travel free (without an extra bed). Children 5–11 years are charged a child rate with a shared bed. Children 12+ are charged as adults." },
        { q: "What is the best season to visit?", a: "March to October is ideal for sightseeing, gardens and meadows. December to February is perfect for snow and skiing in Gulmarg. We avoid the monsoon shoulder months of July–August for the meadows." },
        { q: "What payment methods do you accept?", a: "We accept credit/debit cards, UPI, net banking and bank transfer. A 25% advance confirms your booking; the balance is due 15 days before departure." },
    ],
    related: [
        { slug: "magical-kashmir", title: "Magical Kashmir", duration: "8N / 9D", location: "Srinagar · Sonmarg · Gulmarg", price: "₹24,999 pp", rating: 4.8, image: kashmir },
        { slug: "joyful-kashmir", title: "Joyful Kashmir", duration: "6N / 7D", location: "Srinagar · Gulmarg · Pahalgam", price: "₹22,350 pp", rating: 4.7, image: shimla },
        { slug: "vaishno-devi-tour", title: "Vaishno Devi Tour", duration: "2N / 3D", location: "Katra · Vaishno Devi", price: "₹9,150 pp", rating: 4.6, image: vaishno },
        { slug: "leh-ladakh", title: "Leh Ladakh Expedition", duration: "7N / 8D", location: "Leh · Nubra · Pangong", price: "₹34,999 pp", rating: 4.9, image: tibet },
        { slug: "best-of-bali", title: "Best of Bali", duration: "5N / 6D", location: "Bali · Uluwatu", price: "₹39,999 pp", rating: 4.8, image: bali },
        { slug: "exclusive-thailand", title: "Exclusive Thailand", duration: "5N / 6D", location: "Phuket · Bangkok", price: "₹32,999 pp", rating: 4.7, image: thailand },
    ],
};

/* ============================================================
 * Registry — keyed by slug for the dynamic route
 * ========================================================== */

export const TOURS: Record<string, Tour> = {
    "jewels-of-kashmir": JEWELS_OF_KASHMIR,
};

export function getTourBySlug(slug: string): Tour | undefined {
    return TOURS[slug];
}

/* Fallback: any package without dedicated mock data renders the
 * Jewels of Kashmir content but keeps the requested title/price. */
export function getTourOrFallback(slug: string, fallbackTitle?: string, fallbackPrice?: string): Tour {
    const found = TOURS[slug];
    if (found) return found;
    return {
        ...JEWELS_OF_KASHMIR,
        slug: slug || "jewels-of-kashmir",
        title: fallbackTitle || JEWELS_OF_KASHMIR.title,
        priceFrom: fallbackPrice || JEWELS_OF_KASHMIR.priceFrom,
    };
}
