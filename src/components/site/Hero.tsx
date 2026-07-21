"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroImg from "@/assets/hero-himachal.jpg";
import { ChevronDown, Compass, Sparkles, Star } from "lucide-react";
import { useSiteModals } from "@/components/site/SiteModals";
import {
  easeOut,
  easeSnappy,
  spring,
  springBouncy,
  fadeUp,
  fadeBlur,
  staggerContainer,
  itemUp,
  loopFloat,
  loopSpin,
  loopSpinReverse,
  loopBounce,
  hoverLift,
  hoverPress,
  SplitText,
} from "@/lib/motion";

export function Hero() {
  const { openEnquiry } = useSiteModals();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax transforms
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const yOrbs = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);

  return (
    <section ref={ref} className="relative h-screen min-h-[620px] w-full overflow-hidden bg-aurora">
      {/* Ken Burns background with parallax */}
      <motion.img
        src={heroImg}
        alt="Snowy Himachal mountain road with pine trees"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover animate-kenburns"
        style={{ y: yBg, scale: scaleBg }}
      />

      {/* Cinematic gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-deep/75 via-primary-deep/35 to-primary-deep/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-deep/70 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-linen opacity-40 mix-blend-overlay" />
      <div className="absolute inset-0 vignette" />

      {/* Floating decorative orbs */}
      <motion.div
        className="pointer-events-none absolute left-[8%] top-[18%] h-24 w-24 rounded-full bg-accent/25 blur-2xl animate-drift"
        style={{ y: yOrbs }}
        variants={loopFloat}
        animate="animate"
      />
      <motion.div
        className="pointer-events-none absolute right-[14%] top-[30%] h-40 w-40 rounded-full bg-teal/25 blur-3xl animate-drift"
        style={{ animationDelay: "1.5s", y: yOrbs }}
        variants={loopFloat}
        animate="animate"
        transition={{ delay: 1 }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-[12%] left-[20%] h-32 w-32 rounded-full bg-gold/25 blur-3xl animate-drift"
        style={{ animationDelay: "3s", y: yOrbs }}
        variants={loopFloat}
        animate="animate"
        transition={{ delay: 2 }}
      />

      {/* Slow rotating compass rings */}
      <motion.div
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-accent/20"
        variants={loopSpin}
        animate="animate"
      />
      <motion.div
        className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-accent/10"
        variants={loopSpinReverse}
        animate="animate"
      />
      <motion.div
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full border border-accent/5"
        variants={loopSpin}
        animate="animate"
        transition={{ duration: 60 }}
      />

      {/* Ornamental corner frame */}
      <motion.div
        className="pointer-events-none absolute left-6 top-6 z-20 hidden h-10 w-10 border-l-2 border-t-2 border-accent/50 md:block"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...easeOut, delay: 0.4 }}
      />
      <motion.div
        className="pointer-events-none absolute right-6 top-6 z-20 hidden h-10 w-10 border-r-2 border-t-2 border-accent/50 md:block"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...easeOut, delay: 0.5 }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-6 left-6 z-20 hidden h-10 w-10 border-b-2 border-l-2 border-accent/50 md:block"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...easeOut, delay: 0.6 }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-6 right-6 z-20 hidden h-10 w-10 border-b-2 border-r-2 border-accent/50 md:block"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...easeOut, delay: 0.7 }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4"
        style={{ y: yContent, opacity: opacityContent }}
      >
        <motion.div
          className="max-w-2xl"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.div
            className="mb-5 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-accent"
            variants={itemUp}
          >
            <motion.span variants={loopBounce} animate="animate">
              <Sparkles className="h-3.5 w-3.5" />
            </motion.span>
            Curated Luxury Journeys
          </motion.div>

          <motion.h1
            className="font-display text-5xl font-black leading-[1.05] text-white text-shadow-luxe md:text-7xl"
            variants={fadeBlur}
          >
            Wander Beyond
            <span className="block text-shimmer-gold italic">the Ordinary</span>
          </motion.h1>

          {/* Ornate divider */}
          <motion.div
            className="my-6 flex items-center gap-3"
            variants={itemUp}
          >
            <motion.div
              className="h-px w-16 bg-gradient-to-r from-accent to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ ...easeOut, delay: 0.6 }}
            />
            <motion.div
              className="h-2 w-2 rotate-45 bg-accent shadow-[0_0_0_3px_oklch(0.74_0.16_70/0.2)]"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 45 }}
              transition={{ ...springBouncy, delay: 0.7 }}
            />
            <motion.div
              className="h-px w-28 bg-gradient-to-r from-accent via-accent/40 to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ ...easeOut, delay: 0.75 }}
            />
          </motion.div>

          <motion.p
            className="max-w-xl text-lg leading-relaxed text-white/85 md:text-xl"
            variants={itemUp}
          >
            Handcrafted tours across the Himalayas, islands and beyond — where
            every journey is a story worth telling. Classic comfort, modern ease.
          </motion.p>

          {/* Search / CTA bar */}
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            variants={itemUp}
          >
            <motion.button
              onClick={() => document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" })}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold uppercase tracking-wider text-accent-foreground shadow-luxe transition hover:scale-[1.03] hover:brightness-110 animate-glow-pulse"
              whileHover={hoverLift}
              whileTap={hoverPress}
            >
              <motion.span
                className="inline-flex"
                whileHover={{ rotate: 90 }}
                transition={spring}
              >
                <Compass className="h-4 w-4" />
              </motion.span>
              Explore Packages
            </motion.button>
            <motion.button
              onClick={() => openEnquiry()}
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-accent hover:bg-white/15 hover:text-accent"
              whileHover={{ scale: 1.03, borderColor: "oklch(0.74 0.16 70)" }}
              whileTap={hoverPress}
            >
              Plan My Trip
            </motion.button>
          </motion.div>

          {/* Rating row */}
          <motion.div
            className="mt-10 flex items-center gap-4 text-white/80"
            variants={itemUp}
          >
            <motion.div
              className="flex"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, staggerChildren: 0.08 }}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ ...springBouncy, delay: 1 + i * 0.08 }}
                >
                  <Star className="h-4 w-4 fill-accent text-accent" />
                </motion.span>
              ))}
            </motion.div>
            <div className="text-sm">
              <span className="font-bold text-white">12,000+</span> happy travelers
            </div>
            <div className="hidden h-4 w-px bg-white/30 sm:block" />
            <div className="hidden text-sm sm:block">
              <span className="font-bold text-white">25+</span> destinations
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#trending"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70 transition hover:text-accent"
        aria-label="Scroll down"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...easeOut, delay: 1.4 }}
      >
        <motion.span
          className="inline-block"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-7 w-7" />
        </motion.span>
      </motion.a>

      {/* Bottom fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
