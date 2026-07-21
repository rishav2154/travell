import { Link } from "@tanstack/react-router";
import { Star, Clock, MapPin, ArrowRight } from "lucide-react";
import type { Tour } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";

/**
 * Related Tours — a grid of similar packages that link to their own
 * detail pages via TanStack Router's <Link>.
 */
export function TourRelated({ tour }: { tour: Tour }) {
    return (
        <section id="related" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="You may also like"
                    title="Related tours"
                    subtitle="Hand-picked alternatives with a similar feel — different durations, same standard of care."
                />

                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {tour.related.map((r) => (
                        <Link
                            key={r.slug}
                            to="/tour/$slug"
                            params={{ slug: r.slug }}
                            className="group lift-tilt border-gold-hover spotlight block overflow-hidden rounded-2xl border border-border bg-white shadow-card transition hover:shadow-elevated"
                        >
                            <div className="gold-sweep relative aspect-[16/10] overflow-hidden">
                                <img
                                    src={r.image}
                                    alt={r.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/70 via-transparent to-transparent" />
                                <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-primary shadow-card">
                                    <Star className="h-3 w-3 fill-accent text-accent" />
                                    {r.rating.toFixed(1)}
                                </div>
                                <div className="absolute bottom-3 left-3 right-3">
                                    <h3 className="font-display text-lg font-bold leading-tight text-white">
                                        {r.title}
                                    </h3>
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <MapPin className="h-3.5 w-3.5 text-accent" />
                                    <span className="line-clamp-1">{r.location}</span>
                                </div>
                                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <Clock className="h-3.5 w-3.5 text-accent" />
                                    {r.duration}
                                </div>
                                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                                    <div>
                                        <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                            From
                                        </div>
                                        <div className="font-display text-lg font-black text-foreground">
                                            {r.price}
                                        </div>
                                    </div>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-bold text-accent transition group-hover:gap-2 group-hover:bg-accent group-hover:text-accent-foreground">
                                        View
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
