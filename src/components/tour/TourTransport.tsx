import { Users, Snowflake, Car } from "lucide-react";
import type { Tour } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";

/**
 * Transportation — a grid of the vehicle options available on the tour,
 * each with capacity, AC status and a short description.
 */
export function TourTransport({ tour }: { tour: Tour }) {
    return (
        <section id="transport" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Getting around"
                    title="Transportation"
                    subtitle="Private, chauffeured and air-conditioned — the right vehicle for your group size."
                />

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {tour.transport.map((t, i) => (
                        <article
                            key={t.type}
                            className="group lift-tilt border-gold-hover spotlight overflow-hidden rounded-2xl border border-border bg-white shadow-card transition hover:shadow-elevated"
                            style={{ animationDelay: `${i * 70}ms` }}
                        >
                            <div className="gold-sweep relative aspect-[16/9] overflow-hidden">
                                <img
                                    src={t.image}
                                    alt={t.type}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/60 to-transparent" />
                                <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary shadow-card">
                                    <Car className="h-3.5 w-3.5 text-accent" />
                                    {t.type}
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="flex flex-wrap gap-2">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-3 py-1 text-xs font-semibold text-teal">
                                        <Users className="h-3.5 w-3.5" />
                                        {t.capacity}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                                        <Snowflake className="h-3.5 w-3.5" />
                                        {t.ac}
                                    </span>
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                                    {t.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
