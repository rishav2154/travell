import { Quote, Sparkles } from "lucide-react";
import type { Tour } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";

/**
 * Overview section — a two-column layout:
 *  - Left: rich narrative paragraphs from `tour.overview`
 *  - Right: a sticky "Quick Facts" card built from `tour.quickFacts`
 */
export function TourOverview({ tour }: { tour: Tour }) {
    return (
        <section id="overview" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Overview"
                    title="About this journey"
                    subtitle="Everything you need to know before you pack your bags — the story, the pace, and the small details that make this tour different."
                />

                <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr]">
                    {/* ===== LEFT: Narrative ===== */}
                    <div className="animate-fadeup">
                        <div className="relative">
                            <Quote className="absolute -left-2 -top-6 h-12 w-12 text-accent/15" />
                            <div className="relative space-y-5 text-[15px] leading-relaxed text-foreground/80 md:text-base">
                                {tour.overview.map((para, i) => (
                                    <p
                                        key={i}
                                        className={
                                            i === 0
                                                ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-5xl first-letter:font-black first-letter:leading-[0.8] first-letter:text-accent"
                                                : ""
                                        }
                                    >
                                        {para}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Why choose strip */}
                        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-accent/20 bg-accent/5 p-5">
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                                <Sparkles className="h-4.5 w-4.5" />
                            </span>
                            <p className="text-sm leading-relaxed text-foreground/80">
                                <span className="font-bold text-foreground">Why this package?</span>{" "}
                                Two-night stays in every key destination, a private chauffeur throughout,
                                and 24/7 on-trip support — so you experience the valley, not just pass
                                through it.
                            </p>
                        </div>
                    </div>

                    {/* ===== RIGHT: Quick Facts card ===== */}
                    <div className="lg:sticky lg:top-6 lg:self-start">
                        <div className="border-gold-hover spotlight overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                            <div className="relative bg-midnight px-6 py-5 text-white">
                                <div className="absolute inset-0 bg-linen opacity-20 mix-blend-overlay" />
                                <div className="relative flex items-center gap-2">
                                    <span className="h-px w-6 bg-accent" />
                                    <h3 className="font-display text-lg font-bold">Quick Facts</h3>
                                </div>
                            </div>
                            <dl className="divide-y divide-border">
                                {tour.quickFacts.map((f) => (
                                    <div
                                        key={f.label}
                                        className="flex items-start justify-between gap-4 px-6 py-3.5"
                                    >
                                        <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                            {f.label}
                                        </dt>
                                        <dd className="text-right text-sm font-bold text-foreground">
                                            {f.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
