import { MapPin, Star, BedDouble, Check } from "lucide-react";
import type { Tour } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";

/**
 * Hotels — a horizontal-scroll / grid showcase of the accommodation
 * used on the tour, with category, room type and amenities.
 */
export function TourHotels({ tour }: { tour: Tour }) {
    return (
        <section id="hotels" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Where you'll stay"
                    title="Handpicked accommodation"
                    subtitle="Heritage houseboats, mountain lodges and lakeside hotels — chosen for character, comfort and location."
                />

                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {tour.hotels.map((hotel, i) => (
                        <article
                            key={hotel.name}
                            className="group lift-tilt border-gold-hover spotlight overflow-hidden rounded-2xl border border-border bg-white shadow-card transition hover:shadow-elevated"
                            style={{ animationDelay: `${i * 70}ms` }}
                        >
                            {/* image */}
                            <div className="gold-sweep relative aspect-[16/10] overflow-hidden">
                                <img
                                    src={hotel.image}
                                    alt={hotel.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-transparent to-transparent" />
                                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                                    <div>
                                        <div className="flex items-center gap-1 text-xs font-semibold text-white/90">
                                            <MapPin className="h-3.5 w-3.5 text-accent" />
                                            {hotel.location}
                                        </div>
                                    </div>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-primary shadow-card">
                                        <Star className="h-3 w-3 fill-accent text-accent" />
                                        {hotel.category}
                                    </span>
                                </div>
                            </div>

                            {/* body */}
                            <div className="p-5">
                                <h3 className="font-display text-lg font-bold leading-tight text-foreground">
                                    {hotel.name}
                                </h3>
                                <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                                    <BedDouble className="h-4 w-4 text-accent" />
                                    {hotel.roomType}
                                </div>

                                <div className="mt-4">
                                    <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                                        Amenities
                                    </div>
                                    <ul className="mt-2 flex flex-wrap gap-1.5">
                                        {hotel.amenities.map((a) => (
                                            <li
                                                key={a}
                                                className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent"
                                            >
                                                <Check className="h-3 w-3" />
                                                {a}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
