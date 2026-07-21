import { Clock, Gauge, ArrowRight } from "lucide-react";
import type { Tour } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";
import { useSiteModals } from "@/components/site/SiteModals";

/**
 * Activities — a grid of optional / included experiences with duration,
 * difficulty and a short description. Each card has an "Enquire" action.
 */
export function TourActivities({ tour }: { tour: Tour }) {
    const { openEnquiry } = useSiteModals();
    const target = {
        title: tour.title,
        places: tour.location,
        nights: tour.duration,
        price: tour.priceFrom,
    };

    return (
        <section id="activities" className="relative bg-midnight py-16 text-white md:py-20">
            <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Things to do"
                    title={<span className="text-white">Activities & experiences</span>}
                    subtitle={
                        <span className="text-white/70">
                            Curated experiences you can add to your days — from serene to adrenaline.
                        </span>
                    }
                />

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {tour.activities.map((a, i) => (
                        <article
                            key={a.name}
                            className="group lift-tilt relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition hover:border-accent/40 hover:bg-white/10"
                            style={{ animationDelay: `${i * 70}ms` }}
                        >
                            <div className="gold-sweep relative aspect-[16/10] overflow-hidden">
                                <img
                                    src={a.image}
                                    alt={a.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/80 via-primary-deep/20 to-transparent" />
                                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                                    <h3 className="font-display text-lg font-bold text-white">{a.name}</h3>
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="flex flex-wrap gap-2">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
                                        <Clock className="h-3.5 w-3.5 text-accent" />
                                        {a.duration}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
                                        <Gauge className="h-3.5 w-3.5 text-teal" />
                                        {a.difficulty}
                                    </span>
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-white/70">{a.description}</p>

                                <button
                                    onClick={() => openEnquiry(target)}
                                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-accent transition hover:gap-2.5 hover:text-accent-foreground"
                                >
                                    Enquire about this
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
