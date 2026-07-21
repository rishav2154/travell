"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import northeast from "@/assets/northeast.jpg";
import india from "@/assets/india.jpg";
import nepal from "@/assets/nepal.jpg";
import tibet from "@/assets/tibet.jpg";
import bhutan from "@/assets/bhutan.jpg";
import { ChevronLeft, ChevronRight, MapPin, ArrowUpRight } from "lucide-react";
import {
  staggerContainer,
  itemUp,
  fadeLeft,
  fadeRight,
  easeOut,
  easeSnappy,
  spring,
  hoverLift,
  hoverPress,
  loopFloat,
  widthGrowSmall,
} from "@/lib/motion";

const DESTINATIONS = [
  { name: "NORTH EAST", tag: "Misty Hills", img: northeast },
  { name: "INDIA", tag: "Golden Triangle", img: india },
  { name: "NEPAL", tag: "Himalayan Soul", img: nepal },
  { name: "TIBET", tag: "Roof of the World", img: tibet },
  { name: "BHUTAN", tag: "Last Shangri-La", img: bhutan },
];

export function TrendingDestinations() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 20 : 320;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="trending" className="relative bg-classic bg-linen min-h-screen flex flex-col justify-center py-10">
      <div className="mx-auto w-full max-w-7xl px-4">
        {/* Header */}
        <div className="mb-12 flex flex-col items-end justify-between gap-4 md:flex-row md:items-end">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            <motion.div
              className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-accent"
              variants={fadeLeft}
            >
              <motion.span
                className="h-px w-8 bg-accent"
                initial={{ scaleX: 0, originX: 1 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ ...easeOut, delay: 0.2 }}
              />
              Trending Now
            </motion.div>
            <motion.h2
              className="font-display text-4xl font-black tracking-tight text-foreground md:text-5xl"
              variants={itemUp}
            >
              Destinations <span className="text-gold-gradient italic">worth</span> the journey
            </motion.h2>
          </motion.div>
          <motion.p
            className="max-w-sm text-sm text-muted-foreground"
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            Hand-picked escapes our travelers can't stop talking about this season.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="relative">
          <motion.button
            aria-label="Previous"
            onClick={() => scrollByCard(-1)}
            className="absolute -left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full glass text-primary shadow-luxe transition hover:scale-110 hover:bg-accent hover:text-accent-foreground md:-left-6"
            whileHover={{ scale: 1.15, x: -2 }}
            whileTap={hoverPress}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={easeOut}
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>

          <motion.div
            ref={trackRef}
            className="grid grid-flow-col auto-cols-[calc(50%-10px)] gap-5 overflow-x-auto pb-2 md:auto-cols-[calc(33.333%-14px)] lg:auto-cols-[calc(20%-16px)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
          >
            {DESTINATIONS.map((d, i) => (
              <motion.a
                key={d.name}
                href="#"
                data-card
                className="group frame-corners spotlight relative block h-[400px] overflow-hidden rounded-2xl shadow-card lift-tilt"
                style={{ animationDelay: `${i * 80}ms` }}
                variants={itemUp}
                whileHover={{ y: -8 }}
                onMouseMove={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  const r = el.getBoundingClientRect();
                  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  el.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
              >
                <div className="gold-sweep h-full w-full">
                  <motion.img
                    src={d.img}
                    alt={d.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-125"
                    initial={{ scale: 1.15 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                </div>
                {/* Gradient veil */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/90 via-primary-deep/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 transition-colors duration-500 group-hover:from-accent/10 group-hover:to-transparent" />

                {/* Top corner badge */}
                <motion.div
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full glass text-white opacity-0 transition-all duration-300 group-hover:opacity-100"
                  initial={{ scale: 0, rotate: -90 }}
                  whileHover={{ scale: 1, rotate: 0 }}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </motion.div>

                {/* Bottom content */}
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-accent">
                    <motion.span variants={loopFloat} animate="animate">
                      <MapPin className="h-3 w-3" />
                    </motion.span>
                    {d.tag}
                  </div>
                  <div className="font-display text-2xl font-black tracking-wide drop-shadow-lg">
                    {d.name}
                  </div>
                  <div className="mt-1 font-serif italic text-white/80">Travel Destination</div>
                  <motion.div
                    className="mt-3 h-0.5 w-0 rounded-full bg-accent"
                    variants={widthGrowSmall}
                    whileHover="show"
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.button
            aria-label="Next"
            onClick={() => scrollByCard(1)}
            className="absolute -right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full glass text-primary shadow-luxe transition hover:scale-110 hover:bg-accent hover:text-accent-foreground md:-right-6"
            whileHover={{ scale: 1.15, x: 2 }}
            whileTap={hoverPress}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={easeOut}
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
