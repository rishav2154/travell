"use client";

import { motion } from "framer-motion";
import { Globe2, Users, Award, Smile } from "lucide-react";
import {
    staggerContainer,
    itemUp,
    fadeScale,
    easeOut,
    easeSnappy,
    springBouncy,
    loopFloat,
    hoverLift,
    hoverPress,
    marqueeX,
    Counter,
} from "@/lib/motion";

const STATS = [
    { icon: Globe2, value: 25, suffix: "+", label: "Destinations" },
    { icon: Users, value: 12, suffix: "K+", label: "Happy Travelers" },
    { icon: Award, value: 15, suffix: "+", label: "Years of Trust" },
    { icon: Smile, value: 4.9, suffix: "★", label: "Avg. Rating", decimals: 1 },
];

const MARQUEE = [
    "Himalayan Escapes",
    "Island Paradise",
    "Royal Rajasthan",
    "Spiritual South",
    "Snow & Serenity",
    "Desert Dreams",
    "Temple Trails",
    "Beach Bliss",
];

export function StatsBand() {
    return (
        <section className="relative overflow-hidden bg-aurora text-white">
            <div className="absolute inset-0 bg-linen opacity-20 mix-blend-overlay" />
            <motion.div
                className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-accent/20 blur-3xl animate-drift"
                variants={loopFloat}
                animate="animate"
            />
            <motion.div
                className="pointer-events-none absolute -left-10 bottom-10 h-48 w-48 rounded-full bg-teal/15 blur-3xl animate-drift"
                style={{ animationDelay: "2s" }}
                variants={loopFloat}
                animate="animate"
                transition={{ delay: 1 }}
            />

            <div className="relative mx-auto max-w-7xl px-4 py-14">
                {/* Ornamental top divider */}
                <motion.div
                    className="mx-auto mb-10 flex max-w-xs items-center justify-center gap-3"
                    initial={{ opacity: 0, scaleX: 0.6 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={easeOut}
                >
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/60" />
                    <motion.span
                        className="text-accent"
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={springBouncy}
                    >
                        ✦
                    </motion.span>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/60" />
                </motion.div>

                <motion.div
                    className="grid grid-cols-2 gap-6 md:grid-cols-4"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {STATS.map((s, i) => (
                        <motion.div
                            key={s.label}
                            className="group relative flex flex-col items-center text-center"
                            variants={itemUp}
                            whileHover={hoverLift}
                        >
                            {/* Vertical gold divider between items */}
                            {i > 0 && (
                                <div className="absolute -left-3 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-accent/40 to-transparent md:block" />
                            )}
                            <motion.div
                                className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-accent ring-1 ring-white/15 transition duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground group-hover:shadow-[0_0_24px_oklch(0.74_0.16_70/0.5)]"
                                variants={fadeScale}
                                whileHover={{ rotate: [0, -10, 10, 0] }}
                                transition={{ duration: 0.5 }}
                            >
                                <s.icon className="h-7 w-7" />
                            </motion.div>
                            <div className="font-display text-4xl font-black text-gradient-gold md:text-5xl">
                                {s.decimals ? (
                                    <Counter
                                        value={s.value}
                                        duration={2}
                                        format={(n) => n.toFixed(s.decimals ?? 0)}
                                    />
                                ) : (
                                    <Counter value={s.value} duration={2} />
                                )}
                                {s.suffix}
                            </div>
                            <div className="mt-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-white/70">{s.label}</div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Ornamental bottom divider */}
                <motion.div
                    className="mx-auto mt-10 flex max-w-xs items-center justify-center gap-3"
                    initial={{ opacity: 0, scaleX: 0.6 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={easeOut}
                >
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/60" />
                    <motion.span
                        className="text-accent"
                        initial={{ scale: 0, rotate: 180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={springBouncy}
                    >
                        ✦
                    </motion.span>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/60" />
                </motion.div>
            </div>

            {/* Marquee strip */}
            <div className="relative border-t border-white/10 py-3.5 overflow-hidden">
                <motion.div
                    className="flex w-max gap-8 whitespace-nowrap"
                    variants={marqueeX}
                    animate="animate"
                >
                    {[...MARQUEE, ...MARQUEE].map((m, i) => (
                        <span key={i} className="flex items-center gap-8 text-sm font-semibold uppercase tracking-[0.25em] text-white/60">
                            {m}
                            <span className="text-accent">✦</span>
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
