"use client";

import { Link } from "@tanstack/react-router";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { notifyComingSoon, notifyContact } from "@/components/site/SiteModals";
import { motion } from "framer-motion";
import {
  staggerContainer,
  staggerFast,
  itemUp,
  itemLeft,
  fadeUp,
  fadeBlur,
  fadeScale,
  fadeLeft,
  fadeRight,
  widthGrowSmall,
  loopFloat,
  loopGlow,
  loopSpin,
  hoverLift,
  hoverPress,
  spring,
  springBouncy,
  easeOut,
  easeSnappy,
  viewportOnce,
} from "@/lib/motion";

const COL_ABOUT = [
  ["Home", "Contact Us", "Pay By Online", "Testimonials", "Security Tips & FAQ"],
  ["About Us", "Terms & Conditions", "Blog", "Feedback"],
];
const COL_INDIA_1 = ["Andaman", "East India", "Gujarat", "Kashmir", "Leh Ladakh"];
const COL_INDIA_2 = ["Assam", "Goa", "Himachal Pradesh", "Kerala", "Madhya Pradesh"];
const COL_INDIA_3 = ["Maharashtra", "North India", "South India", "Uttarakhand"];
const COL_INDIA_4 = ["North East", "Rajasthan", "Uttar Pradesh", "West India"];

const SOCIALS = [
  { label: "Facebook", Icon: Facebook, hover: "hover:bg-[#3b5998] hover:ring-[#3b5998]" },
  { label: "Twitter", Icon: Twitter, hover: "hover:bg-[#1da1f2] hover:ring-[#1da1f2]" },
  { label: "Instagram", Icon: Instagram, hover: "hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]" },
  { label: "Pinterest", Icon: null, hover: "hover:bg-[#e60023] hover:ring-[#e60023]" },
  { label: "Youtube", Icon: Youtube, hover: "hover:bg-[#ff0000] hover:ring-[#ff0000]" },
];

function LinkList({ items, delay = 0 }: { items: string[]; delay?: number }) {
  return (
    <motion.ul
      className="space-y-2.5"
      variants={staggerFast}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ delayChildren: delay }}
    >
      {items.map((it) => {
        const isBlog = it === "Blog";
        return (
          <motion.li key={it} variants={itemUp}>
            {isBlog ? (
              <Link
                to="/blog"
                className="link-gold text-sm text-white/70 transition hover:text-accent"
              >
                » {it}
              </Link>
            ) : (
              <motion.button
                type="button"
                onClick={() => {
                  if (it === "Home") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else if (it === "Contact Us") {
                    notifyContact();
                  } else {
                    notifyComingSoon(it);
                  }
                }}
                whileHover={{ x: 6, color: "oklch(0.74 0.16 70)" }}
                whileTap={{ scale: 0.96 }}
                transition={easeSnappy}
                className="link-gold text-sm text-white/70 transition hover:text-accent"
              >
                » {it}
              </motion.button>
            )}
          </motion.li>
        );
      })}
    </motion.ul>
  );
}

function ColumnHeading({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...easeOut, delay }}
    >
      <h4 className="font-display text-lg font-bold text-white">{children}</h4>
      <motion.div
        className="mt-3 gold-rule w-12"
        variants={widthGrowSmall}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        transition={{ ...springBouncy, delay: delay + 0.15 }}
      />
    </motion.div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0f0f14] text-white">
      {/* Ambient glows */}
      <motion.div
        className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        variants={loopFloat}
        initial="hidden"
        animate="show"
      />
      <motion.div
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-teal/10 blur-3xl"
        variants={loopFloat}
        initial="hidden"
        animate="show"
        transition={{ delay: 1.5, duration: 9 }}
      />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 rounded-full bg-accent/5 blur-3xl"
        variants={loopGlow}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.8 }}
      />
      <div className="absolute inset-0 bg-linen opacity-20 mix-blend-overlay" />

      {/* Top ornamental divider */}
      <motion.div
        className="relative h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={viewportOnce}
        transition={{ ...easeOut, duration: 1 }}
        style={{ originX: 0.5 }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16">
        {/* Top brand + newsletter */}
        <motion.div
          className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.div variants={fadeLeft}>
            <div className="flex items-center gap-3">
              <motion.div
                className="flex h-14 w-14 items-center justify-center rounded-full bg-primary font-black text-xl shadow-luxe ring-1 ring-accent/40"
                variants={loopGlow}
                initial="hidden"
                animate="show"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={springBouncy}
              >
                <span className="text-accent">T</span>TH
              </motion.div>
              <div>
                <motion.div
                  className="font-display text-2xl font-extrabold leading-none"
                  variants={fadeUp}
                >
                  TRAVEL TECH HUB
                </motion.div>
                <motion.div
                  className="mt-1 text-xs uppercase tracking-[0.25em] text-accent"
                  variants={fadeUp}
                  transition={{ delay: 0.1 }}
                >
                  Complete Travel Solutions
                </motion.div>
              </div>
            </div>
            <motion.p
              className="mt-4 max-w-md text-sm leading-relaxed text-white/60"
              variants={fadeBlur}
            >
              Crafting unforgettable journeys across India and the world. Classic comfort, modern ease, and stories worth telling.
            </motion.p>
          </motion.div>

          <motion.div className="md:justify-self-end md:text-right" variants={fadeRight}>
            <motion.h4
              className="font-display text-xl font-bold"
              variants={fadeUp}
            >
              Join the Wanderlist
            </motion.h4>
            <motion.p
              className="mt-2 text-sm text-white/60"
              variants={fadeUp}
              transition={{ delay: 0.1 }}
            >
              Get exclusive deals & travel inspiration in your inbox.
            </motion.p>
            <motion.form
              className="mt-4 flex max-w-md gap-2 md:ml-auto"
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const email = String(data.get("email") ?? "");
                (e.currentTarget as HTMLFormElement).reset();
                toast.success("Subscribed to the Wanderlist!", {
                  description: email ? `Travel deals are on the way to ${email}.` : "Watch your inbox for exclusive deals.",
                });
              }}
            >
              <motion.input
                name="email"
                type="email"
                required
                placeholder="Your email address"
                whileFocus={{ scale: 1.02 }}
                transition={easeSnappy}
                className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-accent focus:bg-white/10 focus:shadow-[0_0_0_3px_oklch(0.74_0.16_70/0.2)]"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.08, rotate: -8 }}
                whileTap={{ scale: 0.92 }}
                transition={springBouncy}
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-accent-foreground transition hover:brightness-110"
              >
                <Send className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </motion.button>
            </motion.form>
          </motion.div>
        </motion.div>

        {/* Link columns */}
        <motion.div
          className="grid grid-cols-1 gap-10 py-12 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.div variants={itemUp}>
            <ColumnHeading delay={0}>About the Site</ColumnHeading>
            <div className="mt-5 grid grid-cols-2 gap-6">
              <LinkList items={COL_ABOUT[0]} delay={0.2} />
              <LinkList items={COL_ABOUT[1]} delay={0.3} />
            </div>
            <motion.div
              className="mt-6 space-y-2 text-sm"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...easeOut, delay: 0.4 }}
            >
              <motion.div
                className="flex items-center gap-2 text-white/80"
                whileHover={{ x: 4 }}
                transition={easeSnappy}
              >
                <Phone className="h-4 w-4 text-accent" /> +91-9999619235
              </motion.div>
              <motion.div
                className="flex items-center gap-2 text-white/80"
                whileHover={{ x: 4 }}
                transition={easeSnappy}
              >
                <Mail className="h-4 w-4 text-accent" /> info@traveltechhub.com
              </motion.div>
              <motion.div
                className="flex items-center gap-2 text-white/80"
                whileHover={{ x: 4 }}
                transition={easeSnappy}
              >
                <MapPin className="h-4 w-4 text-accent" /> New Delhi, India
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div variants={itemUp} transition={{ delay: 0.1 }}>
            <ColumnHeading delay={0.1}>Indian Top Destinations</ColumnHeading>
            <div className="mt-5 grid grid-cols-2 gap-6">
              <LinkList items={COL_INDIA_1} delay={0.3} />
              <LinkList items={COL_INDIA_2} delay={0.4} />
            </div>
          </motion.div>

          <motion.div variants={itemUp} transition={{ delay: 0.2 }}>
            <ColumnHeading delay={0.2}>More Destinations</ColumnHeading>
            <div className="mt-5 grid grid-cols-2 gap-6">
              <LinkList items={COL_INDIA_3} delay={0.4} />
              <LinkList items={COL_INDIA_4} delay={0.5} />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        className="relative border-t border-white/10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportOnce}
        transition={{ ...easeOut, delay: 0.3 }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-sm text-white/60 md:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ ...easeOut, delay: 0.4 }}
          >
            All Rights Reserved <span className="font-bold text-white">Travel Tech Hub</span>
          </motion.div>
          <motion.div
            className="flex items-center gap-3"
            variants={staggerFast}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={{ delayChildren: 0.5 }}
          >
            {SOCIALS.map((s, i) => (
              <motion.button
                key={s.label}
                variants={itemUp}
                onClick={() => notifyComingSoon(s.label)}
                aria-label={s.label}
                whileHover={{ y: -4, scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                transition={springBouncy}
                className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white ring-1 ring-white/10 transition ${s.hover}`}
              >
                {s.Icon ? <s.Icon className="h-4 w-4" /> : <span className="text-xs font-black">P</span>}
              </motion.button>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ ...easeOut, delay: 0.4 }}
          >
            Design & Developed By <span className="font-bold text-white">Travel Tech Hub</span>
          </motion.div>
        </div>
      </motion.div>
    </footer>
  );
}
