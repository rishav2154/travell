"use client";

import * as React from "react";
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "@/components/ui/accordion";
import { Sunrise, Sun, Moon, BedDouble, UtensilsCrossed, Car, Info, MapPin, Plane } from "lucide-react";
import type { Tour, ItineraryDay } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { fadeUp, fadeBlur, itemUp, staggerContainer, easeOut, easeSnappy, springBouncy, viewportOnce } from "@/lib/motion";

/**
 * Day-wise Itinerary — a vertical timeline with an accordion per day.
 * A small aeroplane travels down the rail as the user scrolls, lighting up
 * each day node as it passes. Each day shows a numbered node, destination,
 * summary, meals/hotel/distance chips, and an expandable detail block.
 */
export function TourItinerary({ tour }: { tour: Tour }) {
    const [openAll, setOpenAll] = React.useState(false);
    const [value, setValue] = React.useState<string[]>(["item-1"]);
    const railRef = React.useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    // Expand / collapse all days
    React.useEffect(() => {
        if (openAll) {
            setValue(tour.itinerary.map((d) => `item-${d.day}`));
        } else {
            setValue(["item-1"]);
        }
    }, [openAll, tour.itinerary]);

    // Scroll progress of the timeline rail → drives the aeroplane position.
    // We measure the rail height in PIXELS and map scroll progress to pixels.
    // (CSS "%" values on `y` are relative to the element's OWN height ~36px,
    //  not the parent rail — so they would barely move the plane at all.)
    const { scrollYProgress } = useScroll({
        target: railRef,
        offset: ["start 70%", "end 60%"],
    });

    const [railPx, setRailPx] = React.useState(0);
    React.useEffect(() => {
        const el = railRef.current;
        if (!el) return;
        const measure = () => setRailPx(el.offsetHeight);
        measure();
        // ResizeObserver keeps the measurement accurate when accordion rows
        // expand/collapse (which changes the rail height dynamically).
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    // Map scroll progress (0→1) to the aeroplane's vertical travel in pixels.
    const planeY = useTransform(scrollYProgress, [0, 1], [0, railPx]);
    const planeOpacity = useTransform(scrollYProgress, [0, 0.02, 0.96, 1], [0, 1, 1, 0]);
    // Slight banking rotation for a playful feel
    const planeRotate = useTransform(scrollYProgress, [0, 0.5, 1], [0, 8, -6]);

    return (
        <section id="itinerary" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Itinerary"
                    title="Day-by-day journey"
                    subtitle="A flexible, private itinerary — built around your pace, not a bus schedule."
                    action={
                        <button
                            onClick={() => setOpenAll((v) => !v)}
                            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-2 text-xs font-bold uppercase tracking-wide text-accent transition hover:bg-accent hover:text-accent-foreground"
                        >
                            {openAll ? "Collapse all" : "Expand all"}
                        </button>
                    }
                />

                <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px]">
                    {/* ===== Timeline ===== */}
                    <div className="relative" ref={railRef}>
                        {/* vertical rail (dashed gradient) */}
                        <div className="pointer-events-none absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-accent/20 to-transparent md:left-[27px]" />

                        {/* Scroll-driven progress fill on the rail */}
                        <motion.div
                            className="pointer-events-none absolute left-[19px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/40 md:left-[27px]"
                            style={{ scaleY: scrollYProgress, height: "calc(100% - 1rem)" }}
                        />

                        {/* The travelling aeroplane — sits on the rail and moves down with scroll */}
                        {!reduceMotion && (
                            <motion.div
                                className="pointer-events-none absolute left-[19px] top-2 z-20 -translate-x-1/2 -translate-y-1/2 md:left-[27px]"
                                style={{ y: planeY, opacity: planeOpacity, rotate: planeRotate }}
                            >
                                <div className="relative">
                                    {/* glow halo */}
                                    <div className="absolute inset-0 -z-10 flex items-center justify-center">
                                        <div className="h-10 w-10 rounded-full bg-accent/30 blur-md" />
                                    </div>
                                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-luxe ring-2 ring-white">
                                        <Plane className="h-4 w-4 -rotate-45" />
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        <Accordion
                            type="multiple"
                            value={value}
                            onValueChange={setValue}
                            className="space-y-4"
                        >
                            {tour.itinerary.map((day, i) => (
                                <DayRow key={day.day} day={day} index={i} progress={scrollYProgress} total={tour.itinerary.length} />
                            ))}
                        </Accordion>
                    </div>

                    {/* ===== Side summary ===== */}
                    <aside className="hidden lg:block">
                        <div className="lg:sticky lg:top-6 lg:self-start">
                            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                                <div className="relative bg-midnight px-6 py-5 text-white">
                                    <div className="absolute inset-0 bg-linen opacity-20 mix-blend-overlay" />
                                    <div className="relative flex items-center gap-2">
                                        <span className="h-px w-6 bg-accent" />
                                        <h3 className="font-display text-lg font-bold">Trip at a glance</h3>
                                    </div>
                                </div>
                                <div className="space-y-3 p-6">
                                    <Stat label="Total days" value={`${tour.days} Days / ${tour.nights} Nights`} />
                                    <Stat label="Destinations" value={tour.quickFacts[0]?.value ?? tour.location} />
                                    <Stat label="Start / End" value={`${tour.quickFacts[3]?.value ?? "SXR"} → ${tour.quickFacts[4]?.value ?? "SXR"}`} />
                                    <Stat label="Travel style" value={tour.tourType} />
                                </div>
                                <div className="border-t border-border bg-muted/30 p-6">
                                    <div className="text-xs font-semibold uppercase tracking-wide text-accent">Legend</div>
                                    <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                                        <LegendItem icon={<Sunrise className="h-3.5 w-3.5 text-amber-500" />} text="Morning activity" />
                                        <LegendItem icon={<Sun className="h-3.5 w-3.5 text-orange-500" />} text="Afternoon activity" />
                                        <LegendItem icon={<Moon className="h-3.5 w-3.5 text-indigo-500" />} text="Evening activity" />
                                        <LegendItem icon={<BedDouble className="h-3.5 w-3.5 text-teal" />} text="Overnight stay" />
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}

function DayRow({ day, index, progress, total }: { day: ItineraryDay; index: number; progress: any; total: number }) {
    const nodeRef = React.useRef<HTMLDivElement>(null);
    const [active, setActive] = React.useState(false);
    const reduceMotion = useReducedMotion();

    // Each node lights up when the scroll progress passes its position.
    // Node i activates when progress crosses (i / total).
    React.useEffect(() => {
        if (reduceMotion) {
            setActive(true);
            return;
        }
        const threshold = total > 1 ? index / (total - 1) : 0;
        return progress.on("change", (v: number) => {
            setActive(v >= threshold - 0.02);
        });
    }, [progress, index, total, reduceMotion]);

    return (
        <AccordionItem
            value={`item-${day.day}`}
            className="relative ml-0 border-0 md:ml-2"
        >
            {/* node */}
            <motion.div
                ref={nodeRef}
                className="absolute left-0 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-sm font-black text-accent-foreground shadow-card ring-4 ring-classic md:h-14 md:w-14 md:text-base"
                animate={active ? { scale: [1, 1.18, 1], boxShadow: "0 0 0 6px oklch(0.74 0.16 70 / 0.25)" } : { scale: 1, boxShadow: "0 0 0 0 rgba(0,0,0,0)" }}
                transition={active ? { duration: 0.5, ease: "easeOut" } : { duration: 0.3 }}
            >
                {day.day}
                {active && (
                    <motion.span
                        className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-teal"
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.3, 1] }}
                        transition={{ duration: 0.4 }}
                    />
                )}
            </motion.div>

            <motion.div
                className="ml-14 overflow-hidden rounded-2xl border border-border bg-white shadow-card transition hover:shadow-elevated md:ml-20"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...easeOut, delay: Math.min(index * 0.06, 0.4) }}
            >
                <AccordionTrigger className="border-gold-hover hover:no-underline">
                    <div className="flex flex-col items-start gap-1 pr-4 text-left">
                        <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                                Day {day.day}
                            </span>
                            {day.distance && day.distance !== "local" && day.distance !== "optional" ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
                                    <Car className="h-3 w-3" /> {day.distance}
                                </span>
                            ) : null}
                        </div>
                        <h3 className="font-display text-base font-bold text-foreground md:text-lg">
                            {day.destination}
                        </h3>
                        <p className="line-clamp-1 text-xs text-muted-foreground md:text-sm">
                            {day.summary}
                        </p>
                    </div>
                </AccordionTrigger>

                <AccordionContent className="px-5 pt-0">
                    <div className="border-t border-border pt-4">
                        {/* chips */}
                        <div className="mb-4 flex flex-wrap gap-2">
                            <Chip icon={<UtensilsCrossed className="h-3.5 w-3.5" />} label="Meals" value={day.meals} />
                            <Chip icon={<BedDouble className="h-3.5 w-3.5" />} label="Stay" value={day.hotel} />
                            {day.distance ? (
                                <Chip icon={<MapPin className="h-3.5 w-3.5" />} label="Distance" value={day.distance} />
                            ) : null}
                        </div>

                        {/* time blocks */}
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <TimeBlock icon={<Sunrise className="h-4 w-4 text-amber-500" />} label="Morning" text={day.morning} />
                            <TimeBlock icon={<Sun className="h-4 w-4 text-orange-500" />} label="Afternoon" text={day.afternoon} />
                            <TimeBlock icon={<Moon className="h-4 w-4 text-indigo-500" />} label="Evening" text={day.evening} />
                            <TimeBlock icon={<BedDouble className="h-4 w-4 text-teal" />} label="Overnight" text={day.overnight} />
                        </div>

                        {/* activities */}
                        {day.activities.length > 0 ? (
                            <div className="mt-4">
                                <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                                    Activities
                                </div>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {day.activities.map((a) => (
                                        <span
                                            key={a}
                                            className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent"
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                            {a}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ) : null}

                        {/* notes */}
                        {day.notes ? (
                            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-50 p-3 text-xs text-amber-700">
                                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                                <span>{day.notes}</span>
                            </div>
                        ) : null}
                    </div>
                </AccordionContent>
            </motion.div>
        </AccordionItem>
    );
}

function Stat({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {label}
            </div>
            <div className="mt-0.5 text-sm font-bold text-foreground">{value}</div>
        </div>
    );
}

function LegendItem({ icon, text }: { icon: React.ReactNode; text: string }) {
    return (
        <li className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted">{icon}</span>
            {text}
        </li>
    );
}

function Chip({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs">
            <span className="text-accent">{icon}</span>
            <span className="font-semibold text-muted-foreground">{label}:</span>
            <span className="font-bold text-foreground">{value}</span>
        </div>
    );
}

function TimeBlock({
    icon,
    label,
    text,
}: {
    icon: React.ReactNode;
    label: string;
    text: string;
}) {
    if (!text || text === "—") return null;
    return (
        <div className="rounded-xl border border-border bg-muted/20 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                {icon}
                {label}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-foreground/80">{text}</p>
        </div>
    );
}
