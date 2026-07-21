import type { Tour } from "@/data/tours";
import { TourIcon } from "@/components/tour/TourIcon";
import { SectionHeading } from "@/components/tour/SectionHeading";

/**
 * Tour Highlights — a feature-card grid of the standout experiences,
 * each with an icon, title and short description. Cards use the
 * lift-tilt + spotlight + border-gold-hover interactions.
 */
export function TourHighlights({ tour }: { tour: Tour }) {
    return (
        <section id="highlights" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Highlights"
                    title="What makes this trip unforgettable"
                    subtitle="The moments you'll still be talking about on the flight home."
                />

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {tour.highlights.map((h, i) => (
                        <article
                            key={h.title}
                            className="group lift-tilt border-gold-hover spotlight relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-card transition hover:shadow-elevated"
                            style={{ animationDelay: `${i * 70}ms` }}
                        >
                            {/* index watermark */}
                            <span className="pointer-events-none absolute right-4 top-2 font-display text-5xl font-black text-accent/5">
                                {String(i + 1).padStart(2, "0")}
                            </span>

                            <div className="relative">
                                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-teal/10 text-accent ring-1 ring-accent/20 transition group-hover:scale-110 group-hover:rotate-3">
                                    <TourIcon name={h.icon} className="h-6 w-6" />
                                </span>
                                <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                                    {h.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {h.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
