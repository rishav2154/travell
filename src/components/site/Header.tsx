"use client";

import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Facebook, Twitter, Instagram, Mail, Phone, User, Rss, ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import bali from "@/assets/bali.jpg";
import { useSiteModals, notifyComingSoon, notifyContact, type EnquiryTarget } from "@/components/site/SiteModals";
import {
  menuGrid,
  menuItem,
  staggerFast,
  hoverLift,
  hoverPress,
  loopFloat,
  loopPulse,
  easeSnappy,
  spring,
} from "@/lib/motion";

/* ============================================================
 * Destination data — shared with the mega menu & sub-buttons
 * ========================================================== */

const DOMESTIC = [
  "Andaman", "Assam", "East India", "Goa", "Gujarat", "Himachal Pradesh", "Kashmir", "Kerala",
  "Leh Ladakh", "Madhya Pradesh", "Maharashtra", "North East", "North India", "Rajasthan",
  "South India", "Uttar Pradesh", "Uttarakhand", "West India",
];
const INTERNATIONAL = [
  "Bhutan", "Dubai", "Hongkong", "Indonesia", "Malaysia", "Maldives", "Mauritius", "Nepal",
  "Singapore", "Srilanka", "Thailand",
];

/* ============================================================
 * TopBar
 * ========================================================== */

export function TopBar() {
  const { openLogin } = useSiteModals();
  return (
    <div className="bg-primary-deep text-white text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={easeSnappy}
        >
          <motion.button
            whileHover={{ scale: 1.2, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => notifyComingSoon("Facebook")}
            aria-label="Facebook"
            className="transition hover:text-accent"
          >
            <Facebook className="h-4 w-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.2, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => notifyComingSoon("Twitter")}
            aria-label="Twitter"
            className="transition hover:text-accent"
          >
            <Twitter className="h-4 w-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.2, y: -2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => notifyComingSoon("Instagram")}
            aria-label="Instagram"
            className="transition hover:text-accent"
          >
            <Instagram className="h-4 w-4" />
          </motion.button>
        </motion.div>
        <motion.div
          className="flex flex-wrap items-center gap-5"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={easeSnappy}
        >
          <a href="mailto:info@traveltechhub.com" className="link-gold flex items-center gap-1.5 hover:text-accent">
            <Mail className="h-3.5 w-3.5" /> info@traveltechhub.com
          </a>
          <Link to="/blog" className="link-gold flex items-center gap-1.5 hover:text-accent">
            <Rss className="h-3.5 w-3.5" /> Blog
          </Link>
          <button onClick={() => openLogin("agent")} className="link-gold flex items-center gap-1.5 hover:text-accent">
            <User className="h-3.5 w-3.5" /> Travel Agent Login
          </button>
          <button onClick={() => openLogin("user")} className="link-gold flex items-center gap-1.5 hover:text-accent">
            <User className="h-3.5 w-3.5" /> Login
          </button>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================
 * Brandbar
 * ========================================================== */

export function Brandbar() {
  return (
    <div className="relative bg-white">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-4 py-6 md:grid-cols-3">
        <motion.a
          href="/"
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={easeSnappy}
          whileHover={{ scale: 1.02 }}
        >
          <motion.div
            className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white font-black text-xl shadow-card ring-1 ring-accent/30"
            variants={loopPulse}
            animate="animate"
          >
            <span className="text-accent">T</span>TH
          </motion.div>
          <div>
            <div className="font-display text-xl font-extrabold leading-none text-primary">TRAVEL TECH HUB</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-accent">Complete Travel Solutions</div>
          </div>
        </motion.a>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...easeSnappy, delay: 0.08 }}
        >
          <h1 className="font-display text-3xl font-extrabold text-primary">Travel Tech Hub</h1>
          <p className="text-sm text-muted-foreground">Complete Travel Solution</p>
        </motion.div>
        <motion.div
          className="flex items-center justify-end gap-2 text-primary"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...easeSnappy, delay: 0.16 }}
        >
          <motion.div
            className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent"
            variants={loopFloat}
            animate="animate"
          >
            <Phone className="h-5 w-5" />
          </motion.div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">24/7 Support</div>
            <div className="font-bold">+91-9999619235, +91-8882449096</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================
 * Mega menu content
 * ========================================================== */

function DestinationMenu({ onPick }: { onPick: (d: string) => void }) {
  return (
    <motion.div
      className="grid grid-cols-1 gap-8 p-8 md:grid-cols-2"
      variants={menuGrid}
      initial="hidden"
      animate="show"
    >
      <div>
        <h4 className="border-b border-border pb-3 font-display text-lg font-bold text-foreground">Domestic</h4>
        <motion.ul
          className="mt-4 grid grid-cols-3 gap-x-4 gap-y-2 text-sm text-foreground/80"
          variants={staggerFast}
          initial="hidden"
          animate="show"
        >
          {DOMESTIC.map((d) => (
            <motion.li key={d} variants={menuItem}>
              <button
                onClick={() => onPick(d)}
                className="group flex w-full items-center gap-1 text-left transition hover:text-accent"
              >
                <span className="text-accent transition group-hover:translate-x-1">›</span>
                <span className="group-hover:underline">{d}</span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
        <motion.button
          whileHover={hoverLift}
          whileTap={hoverPress}
          onClick={() => onPick("View All Destination")}
          className="mt-6 inline-block rounded-md bg-teal/20 px-5 py-2 text-sm font-semibold text-teal hover:bg-teal hover:text-white"
        >
          View All Destination
        </motion.button>
      </div>
      <div>
        <h4 className="border-b border-border pb-3 font-display text-lg font-bold text-foreground">International</h4>
        <motion.ul
          className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-foreground/80"
          variants={staggerFast}
          initial="hidden"
          animate="show"
        >
          {INTERNATIONAL.map((d) => (
            <motion.li key={d} variants={menuItem}>
              <button
                onClick={() => onPick(d)}
                className="group flex w-full items-center gap-1 text-left transition hover:text-accent"
              >
                <span className="text-accent transition group-hover:translate-x-1">›</span>
                <span className="group-hover:underline">{d}</span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
        <motion.button
          whileHover={hoverLift}
          whileTap={hoverPress}
          onClick={() => onPick("View All International")}
          className="mt-6 inline-block rounded-md bg-teal/20 px-5 py-2 text-sm font-semibold text-teal hover:bg-teal hover:text-white"
        >
          View All Destination
        </motion.button>
      </div>
    </motion.div>
  );
}

const THEMES = [
  "Honeymoon Tour Packages", "Family Tour Packages", "Group Tour Packages",
  "Adventure Tour Packages", "Women Tour Packages", "Senior Citizen Tour Packages",
  "Pilgrimage Tour Package",
];

function ThemeMenu({ onPick }: { onPick: (t: string) => void }) {
  return (
    <motion.div
      className="grid grid-cols-1 gap-8 p-8 md:grid-cols-3"
      variants={menuGrid}
      initial="hidden"
      animate="show"
    >
      <div>
        <h4 className="border-b border-border pb-3 font-display text-lg font-bold text-foreground">Tour By Theme</h4>
        <motion.ul
          className="mt-4 space-y-3 text-sm text-foreground/80"
          variants={staggerFast}
          initial="hidden"
          animate="show"
        >
          {THEMES.slice(0, 5).map((t) => (
            <motion.li key={t} variants={menuItem}>
              <button onClick={() => onPick(t)} className="group flex items-center gap-1 text-left transition hover:text-accent">
                <span className="text-accent transition group-hover:translate-x-1">›</span>
                <span className="group-hover:underline">{t}</span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <div>
        <motion.ul
          className="mt-11 space-y-3 text-sm text-foreground/80"
          variants={staggerFast}
          initial="hidden"
          animate="show"
        >
          {THEMES.slice(5).map((t) => (
            <motion.li key={t} variants={menuItem}>
              <button onClick={() => onPick(t)} className="group flex items-center gap-1 text-left transition hover:text-accent">
                <span className="text-accent transition group-hover:translate-x-1">›</span>
                <span className="group-hover:underline">{t}</span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <div>
        <h4 className="border-b border-border pb-3 font-display text-lg font-bold text-foreground">Best Offers Package</h4>
        <motion.img
          src={bali}
          alt="Best offers"
          loading="lazy"
          className="mt-4 h-40 w-full rounded-md object-cover"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={easeSnappy}
        />
        <div className="mt-3 flex justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
        </div>
      </div>
    </motion.div>
  );
}

const FAVOURITES = [
  ["Kashmir", "Kerala", "Goa", "Rajasthan"],
  ["Bali", "Thailand", "Dubai", "Singapore"],
  ["Bhutan", "Nepal", "Malaysia", "Maldives"],
];

function FavouritesMenu({ onPick }: { onPick: (d: string) => void }) {
  return (
    <motion.div
      className="grid grid-cols-1 gap-8 p-8 md:grid-cols-3"
      variants={menuGrid}
      initial="hidden"
      animate="show"
    >
      {FAVOURITES.map((col, i) => (
        <motion.ul
          key={i}
          className="space-y-3 text-sm text-foreground/80"
          variants={staggerFast}
          initial="hidden"
          animate="show"
        >
          {col.map((d) => (
            <motion.li key={d} variants={menuItem}>
              <button onClick={() => onPick(d)} className="group flex items-center gap-1 text-left transition hover:text-accent">
                <span className="text-accent transition group-hover:translate-x-1">›</span>
                <span className="group-hover:underline">{d}</span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      ))}
    </motion.div>
  );
}

function PayMenu({ onPick }: { onPick: (m: string) => void }) {
  const items = [
    "Pay By Credit / Debit Card",
    "Pay By Net Banking",
    "Pay By UPI",
    "Bank Transfer Details",
  ];
  return (
    <motion.div
      className="p-6"
      variants={menuGrid}
      initial="hidden"
      animate="show"
    >
      <motion.ul
        className="space-y-3 text-sm text-foreground/80"
        variants={staggerFast}
        initial="hidden"
        animate="show"
      >
        {items.map((m) => (
          <motion.li key={m} variants={menuItem}>
            <button onClick={() => onPick(m)} className="group flex items-center gap-1 text-left transition hover:text-accent">
              <span className="text-accent transition group-hover:translate-x-1">›</span>
              <span className="group-hover:underline">{m}</span>
            </button>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}

/* ============================================================
 * Nav — sticky / max-to-top with scroll-aware shrink
 * ========================================================== */

type NavItem = {
  label: string;
  menu?: (onPick: (s: string) => void) => React.ReactNode;
  full?: boolean;
};

const NAV: NavItem[] = [
  { label: "HOME" },
  { label: "TOUR DESTINATION", menu: (onPick) => <DestinationMenu onPick={onPick} />, full: true },
  { label: "TOUR BY THEME", menu: (onPick) => <ThemeMenu onPick={onPick} />, full: true },
  { label: "FAVOURITE DESTINATIONS", menu: (onPick) => <FavouritesMenu onPick={onPick} />, full: true },
  { label: "TOUR PACKAGES" },
  { label: "BLOG" },
  { label: "CONTACT US" },
  { label: "PAY NOW", menu: (onPick) => <PayMenu onPick={onPick} /> },
];

export function Nav() {
  const { openEnquiry } = useSiteModals();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 80);
  });

  /** Handle a destination / theme / pay sub-button pick. */
  const handlePick = (label: string) => {
    // Close any open mobile menu first
    setMobileOpen(false);

    // Scroll to the packages section so the user sees results
    const packagesEl = document.getElementById("packages");
    if (packagesEl) {
      packagesEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Open an enquiry modal pre-filled with the picked destination
    const target: EnquiryTarget = { title: label };
    openEnquiry(target);
  };

  const handleNav = (label: string) => {
    setMobileOpen(false);
    switch (label) {
      case "HOME":
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      case "TOUR DESTINATION":
        document.getElementById("trending")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "TOUR PACKAGES":
        document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
        break;
      case "CONTACT US":
        notifyContact();
        break;
      case "BLOG":
        window.location.assign("/blog");
        break;
      case "PAY NOW":
        notifyComingSoon("Online Payment");
        break;
      default:
        notifyComingSoon(label);
    }
  };

  return (
    <motion.nav
      className="sticky top-0 z-50 bg-primary text-white shadow-card backdrop-blur supports-[backdrop-filter]:bg-primary/95"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1, boxShadow: scrolled ? "0 10px 30px -10px rgba(0,0,0,0.45)" : "0 0 0 rgba(0,0,0,0)" }}
      transition={spring}
    >
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

      {/* Desktop nav */}
      <ul className="mx-auto hidden max-w-7xl flex-wrap items-center px-2 md:flex">
        {NAV.map((item, idx) => (
          <motion.li
            key={item.label}
            className="group static"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...easeSnappy, delay: 0.05 * idx }}
          >
            <motion.button
              type="button"
              onClick={() => handleNav(item.label)}
              className="group/link relative inline-flex items-center gap-1 px-5 py-4 text-sm font-bold tracking-wide transition-colors group-hover:bg-teal hover:bg-teal"
              whileHover={{ y: 1 }}
              whileTap={{ scale: 0.97 }}
            >
              {item.label}
              {item.menu && (
                <ChevronDown className="h-3 w-3 transition group-hover:rotate-180" />
              )}
              <span className="absolute inset-x-3 bottom-1.5 h-0.5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-300 group-hover/link:scale-x-100" />
            </motion.button>
            {item.menu && (
              <div
                className={
                  (item.full
                    ? "left-0 right-0 mx-auto max-w-7xl"
                    : "right-0 w-64") +
                  " invisible absolute top-full z-40 origin-top scale-95 opacity-0 shadow-elevated ring-1 ring-border bg-white text-foreground transition-all duration-150 group-hover:visible group-hover:scale-100 group-hover:opacity-100"
                }
              >
                {item.menu(handlePick)}
              </div>
            )}
          </motion.li>
        ))}
      </ul>

      {/* Mobile toggle */}
      <div className="flex items-center justify-between px-4 py-3 md:hidden">
        <span className="font-display text-sm font-bold tracking-wide text-accent">MENU</span>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          className="rounded-md bg-white/10 p-2 text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={easeSnappy}
            className="overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 pb-4">
              {NAV.map((item, idx) => (
                <MobileNavItem
                  key={item.label}
                  label={item.label}
                  delay={0.04 * idx}
                  onNav={handleNav}
                  onPick={handlePick}
                  renderMenu={item.menu}
                />
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-accent"
        style={{ scaleX: scrollY }}
      />
    </motion.nav>
  );
}

/** A single collapsible item inside the mobile menu. */
function MobileNavItem({
  label,
  delay,
  onNav,
  onPick,
  renderMenu,
}: {
  label: string;
  delay: number;
  onNav: (label: string) => void;
  onPick: (s: string) => void;
  renderMenu?: (onPick: (s: string) => void) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <motion.li
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ ...easeSnappy, delay }}
      className="border-b border-white/10"
    >
      <div className="flex items-center">
        <button
          onClick={() => onNav(label)}
          className="flex-1 py-3 text-left text-sm font-bold tracking-wide"
        >
          {label}
        </button>
        {renderMenu && (
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Expand"
            className="p-2"
          >
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={easeSnappy}>
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </button>
        )}
      </div>
      <AnimatePresence>
        {open && renderMenu && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={easeSnappy}
            className="overflow-hidden bg-white text-foreground"
          >
            {renderMenu(onPick)}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
