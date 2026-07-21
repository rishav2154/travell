import { MapPin, Navigation } from "lucide-react";
import type { Tour } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";

const POINT_STYLES: Record<string, string> = {
    Airport: "bg-sky-500",
    Hotel: "bg-accent",
    Sightseeing: "bg-teal",
    "Tour Stop": "bg-indigo-500",
    Activity: "bg-rose-500",
};

/**
 * Map — an embedded Google Map (iframe) alongside a legend of the key
 * waypoints on the tour route.
 */
export function TourMap({ tour }: { tour: Tour }) {
    return (
        <section id="map" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Route map"
                    title="Where you'll travel"
                    subtitle="Your route across the valley — every overnight stop and key waypoint mapped out."
                />

                <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
                    {/* Map embed */}
                    <div className="border-gold-hover spotlight overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                        <div className="relative aspect-[16/10] w-full md:aspect-[16/9]">
                            <iframe
                                title={`${tour.title} route map`}
                                src={tour.mapEmbed}
                                className="h-full w-full"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                style={{ border: 0 }}
                                allowFullScreen
                            />
                        </div>
                    </div>

                    {/* Waypoints legend */}
                    <div className="lg:sticky lg:top-6 lg:self-start">
                        <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                            <div className="relative bg-midnight px-6 py-5 text-white">
                                <div className="absolute inset-0 bg-linen opacity-20 mix-blend-overlay" />
                                <div className="relative flex items-center gap-2">
                                    <Navigation className="h-4 w-4 text-accent" />
                                    <h3 className="font-display text-lg font-bold">Tour waypoints</h3>
                                </div>
                            </div>
                            <ol className="relative p-6">
                                <div className="pointer-events-none absolute left-[31px] top-8 bottom-8 w-px bg-border" />
                                {tour.mapPoints.map((p, i) => (
                                    <li key={p.name} className="relative flex items-start gap-3 pb-4 last:pb-0">
                                        <span
                                            className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-card ${POINT_STYLES[p.type] ?? "bg-accent"}`}
                                        >
                                            {i + 1}
                                        </span>
                                        <div className="min-w-0">
                                            <div className="text-sm font-bold text-foreground">{p.name}</div>
                                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                <MapPin className="h-3 w-3 text-accent" />
                                                {p.type}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
