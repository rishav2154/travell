import type { Tour } from "@/data/tours";
import { TourIcon } from "@/components/tour/TourIcon";
import { SectionHeading } from "@/components/tour/SectionHeading";

/**
 * Quick Information — a responsive grid of icon cards summarising the
 * practical inclusions of the tour (duration, accommodation, meals, etc.).
 */
export function QuickInfo({ tour }: { tour: Tour }) {
    return (
        <section id="quick-info" className="relative bg-midnight py-16 text-white md:py-20">
            {/* ambient glow */}
            <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="At a glance"
                    title={<span className="text-white">Tour information</span>}
                    subtitle={
                        <span className="text-white/70">
                            The essentials, laid out clearly — no fine print, no surprises.
                        </span>
                    }
                />

                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {tour.quickInfo.map((item, i) => (
                        <div
                            key={item.label}
                            className="group lift-tilt relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-accent/40 hover:bg-white/10"
                            style={{ animationDelay: `${i * 60}ms` }}
                        >
                            {/* spotlight follow */}
                            <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100 spotlight" />

                            <div className="relative">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent ring-1 ring-accent/25 transition group-hover:scale-110">
                                    <TourIcon name={item.icon} className="h-5 w-5" />
                                </span>
                                <div className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-white/50">
                                    {item.label}
                                </div>
                                <div className="mt-1 text-sm font-bold leading-snug text-white">
                                    {item.value}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
