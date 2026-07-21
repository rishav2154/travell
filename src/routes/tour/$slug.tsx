import { createFileRoute } from "@tanstack/react-router";
import type { Tour } from "@/data/tours";
import { getTourOrFallback } from "@/data/tours";
import { TopBar, Brandbar, Nav } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { TourHero } from "@/components/tour/TourHero";
import { TourOverview } from "@/components/tour/TourOverview";
import { QuickInfo } from "@/components/tour/QuickInfo";
import { TourHighlights } from "@/components/tour/TourHighlights";
import { TourItinerary } from "@/components/tour/TourItinerary";
import { TourInclusions } from "@/components/tour/TourInclusions";
import { TourHotels } from "@/components/tour/TourHotels";
import { TourTransport } from "@/components/tour/TourTransport";
import { TourActivities } from "@/components/tour/TourActivities";
import { TourGallery } from "@/components/tour/TourGallery";
import { TourMap } from "@/components/tour/TourMap";
import { TourReviews } from "@/components/tour/TourReviews";
import { TourFAQ } from "@/components/tour/TourFAQ";
import { TourRelated } from "@/components/tour/TourRelated";
import { TourCTA } from "@/components/tour/TourCTA";
import { MobileStickyBar } from "@/components/tour/MobileStickyBar";

export const Route = createFileRoute("/tour/$slug")({
    validateSearch: () => ({ title: "", price: "" }) as {
        title?: string;
        price?: string;
    },
    loaderDeps: ({ search }) => ({ title: search.title, price: search.price }),
    loader: ({ params, deps }) => {
        const tour: Tour = getTourOrFallback(
            params.slug,
            deps.title,
            deps.price,
        );
        return { tour };
    },
    head: ({ loaderData }) => {
        const tour = loaderData?.tour;
        const title = tour
            ? `${tour.title} — Premium Tour Package`
            : "Tour Package";
        const description = tour
            ? `${tour.title} · ${tour.duration} · ${tour.location}. ${tour.overview.slice(0, 140)}…`
            : "Explore our premium curated tour packages.";
        return {
            title,
            meta: [
                { name: "description", content: description },
                { name: "og:title", content: title },
                { name: "og:description", content: description },
                { name: "og:type", content: "website" },
            ],
        };
    },
    component: TourPage,
});

function TourPage() {
    const { tour } = Route.useLoaderData();
    return (
        <div className="min-h-screen bg-classic pb-20 lg:pb-0">
            <TopBar />
            <Brandbar />
            <Nav />
            <TourHero tour={tour} />
            <TourOverview tour={tour} />
            <QuickInfo tour={tour} />
            <TourHighlights tour={tour} />
            <TourItinerary tour={tour} />
            <TourInclusions tour={tour} />
            <TourHotels tour={tour} />
            <TourTransport tour={tour} />
            <TourActivities tour={tour} />
            <TourGallery tour={tour} />
            <TourMap tour={tour} />
            <TourReviews tour={tour} />
            <TourFAQ tour={tour} />
            <TourRelated tour={tour} />
            <TourCTA tour={tour} />
            <Footer />
            <MobileStickyBar tour={tour} />
        </div>
    );
}
