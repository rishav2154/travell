"use client";

import { motion } from "framer-motion";
import { Plane, Hotel, Camera, UtensilsCrossed, Clock, Tag, ArrowRight, Heart, Users, Mountain, UsersRound, Landmark, Trees, Quote, Star } from "lucide-react";
import kashmir from "@/assets/kashmir.jpg";
import { useSiteModals, type EnquiryTarget } from "@/components/site/SiteModals";
import { useNavigate } from "@tanstack/react-router";
import andaman from "@/assets/andaman.jpg";
import shimla from "@/assets/shimla.jpg";
import vaishno from "@/assets/vaishno.jpg";
import thailand from "@/assets/thailand.jpg";
import malaysia from "@/assets/malaysia.jpg";
import srilanka from "@/assets/srilanka.jpg";
import bali from "@/assets/bali.jpg";
import hongkong from "@/assets/hongkong.jpg";
import {
  staggerContainer,
  staggerFast,
  itemUp,
  fadeLeft,
  fadeRight,
  fadeScale,
  fadeBlur,
  easeOut,
  easeSnappy,
  spring,
  springBouncy,
  hoverLift,
  hoverPress,
  loopFloat,
  loopGlow,
  widthGrowSmall,
} from "@/lib/motion";

type Pkg = {
  title: string;
  img: string;
  nights: string;
  price: string;
  places: string;
};

/** Convert a package title into a URL-safe slug for the /tour/$slug route. */
function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const DOMESTIC: Pkg[] = [
  { title: "Enchanting Jammu Kashmir Package", img: kashmir, nights: "7N / 8D", price: "On Request", places: "Srinagar, Gulmarg, Pahalgam" },
  { title: "Magical Kashmir", img: kashmir, nights: "8N / 9D", price: "On Request", places: "Srinagar, Sonmarg, Gulmarg" },
  { title: "Jewells Of Kashmir", img: shimla, nights: "9N / 10D", price: "On Request", places: "Srinagar, Pahalgam, Yousmarg" },
  { title: "Famous Jammu And Kashmir Tour", img: vaishno, nights: "11N / 12D", price: "On Request", places: "Vaishno Devi, Srinagar, Katra" },
  { title: "Andaman Beach Tour", img: andaman, nights: "5N / 6D", price: "On Request", places: "Port Blair, Havelock, Neil" },
  { title: "Havelock Beach Tour Package", img: andaman, nights: "6N / 7D", price: "On Request", places: "Havelock, Radhanagar Beach" },
  { title: "Andaman Chhota Tour", img: andaman, nights: "6N / 7D", price: "On Request", places: "Port Blair, Havelock" },
  { title: "Romantic Shimla", img: shimla, nights: "3N / 4D", price: "On Request", places: "Shimla, Kufri, Mall Road" },
];

const INTERNATIONAL: Pkg[] = [
  { title: "Exclusive Thailand", img: thailand, nights: "5N / 6D", price: "On Request", places: "Phuket, Bangkok, Phi Phi Island" },
  { title: "Best of Malaysia", img: malaysia, nights: "5N / 6D", price: "On Request", places: "Langkawi, Kuala Lumpur, Round Island" },
  { title: "Amazing Sri Lanka", img: srilanka, nights: "5N / 6D", price: "On Request", places: "Colombo, Dambulla, Kandy, Nuwara Eliya" },
  { title: "Best of Bali", img: bali, nights: "5N / 6D", price: "On Request", places: "Bali, Benoa Watersports, Uluwatu Temple" },
  { title: "Spectacular Hong Kong - Macau", img: hongkong, nights: "5N / 6D", price: "On Request", places: "Hong Kong, Macau, Disneyland" },
];

function ServiceIcon({ Icon, label }: { Icon: typeof Plane; label: string }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-1"
      whileHover={{ y: -3, scale: 1.1 }}
      transition={spring}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent shadow-sm transition group-hover:bg-accent group-hover:text-accent-foreground">
        <Icon className="h-4 w-4" />
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-wide text-foreground/60">{label}</span>
    </motion.div>
  );
}

function PackageCard({ pkg, variant = "domestic" }: { pkg: Pkg; variant?: "domestic" | "international" }) {
  const { openEnquiry } = useSiteModals();
  const navigate = useNavigate();
  const target: EnquiryTarget = { title: pkg.title, places: pkg.places, nights: pkg.nights, price: pkg.price };
  return (
    <motion.article
      className="group spotlight border-gold-hover flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-border lift-tilt"
      variants={itemUp}
      whileHover={{ y: -8 }}
      onMouseMove={(e) => {
        const el = e.currentTarget as HTMLElement;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div className="gold-sweep relative aspect-[4/3] overflow-hidden">
        <motion.img
          src={pkg.img}
          alt={pkg.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-125"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/60 via-transparent to-transparent" />
        {/* Duration chip */}
        <motion.span
          className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ ...easeOut, delay: 0.2 }}
        >
          <Clock className="h-3 w-3" />
          {pkg.nights}
        </motion.span>
        {/* Price chip */}
        <motion.span
          className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-accent-foreground shadow-card"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ ...easeOut, delay: 0.3 }}
        >
          <Tag className="h-3 w-3" />
          {pkg.price}
        </motion.span>
      </div>

      <div className="relative bg-primary px-4 py-4 text-center">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
        <h3 className="font-display text-base font-bold leading-tight text-white">{pkg.title}</h3>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <p className="min-h-[42px] text-sm leading-relaxed text-muted-foreground">{pkg.places}</p>

        <div className="flex items-center justify-between border-t border-border pt-4">
          <ServiceIcon Icon={Plane} label="Flights" />
          <ServiceIcon Icon={Hotel} label="Hotels" />
          <ServiceIcon Icon={Camera} label="Sights" />
          <ServiceIcon Icon={UtensilsCrossed} label="Meals" />
        </div>

        <div className="mt-1 flex gap-2">
          <motion.button
            onClick={() => navigate({ to: "/tour/$slug", params: { slug: slugify(pkg.title) }, search: { title: pkg.title, price: pkg.price } })}
            className="group/btn flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal px-3 py-2.5 text-sm font-bold text-white transition hover:brightness-110"
            whileHover={{ scale: 1.03 }}
            whileTap={hoverPress}
          >
            More Detail
            <motion.span className="inline-block" whileHover={{ x: 3 }} transition={spring}>
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.span>
          </motion.button>
          <motion.button
            onClick={() => openEnquiry(target)}
            className="flex-1 rounded-lg border-2 border-primary bg-white px-3 py-2.5 text-sm font-bold text-primary transition hover:bg-primary hover:text-white"
            whileHover={{ scale: 1.03 }}
            whileTap={hoverPress}
          >
            Enquiry
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

function SectionHeader({ pre, highlight, sub }: { pre: string; highlight: string; sub: string }) {
  return (
    <motion.div
      className="mb-10 max-w-2xl"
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
        {pre}
      </motion.div>
      <motion.h2
        className="font-display text-3xl font-black tracking-tight text-foreground md:text-4xl"
        variants={fadeBlur}
      >
        {highlight}
      </motion.h2>
      <motion.p className="mt-2 text-muted-foreground" variants={itemUp}>{sub}</motion.p>
    </motion.div>
  );
}

export function DomesticPackages() {
  return (
    <section id="packages" className="bg-classic min-h-screen flex flex-col justify-center py-10">
      <div className="mx-auto w-full max-w-7xl px-4">
        <SectionHeader pre="Domestic" highlight="Tour Packages" sub="Amazing experiences to explore the Indian destinations" />
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {DOMESTIC.map((p) => <PackageCard key={p.title} pkg={p} />)}
        </motion.div>
      </div>
    </section>
  );
}

const DEST_PILLS = [
  "Andaman", "Assam", "Agra", "Amritsar", "Araku Valley", "Auli", "Baratang", "Bangalore", "Bodhgaya",
  "Barren Island", "Chandigarh", "Chardham", "Chennai", "Dalhousie", "Darjeeling",
];

export function DestinationPills({ title }: { title?: string }) {
  return (
    <section className="bg-classic py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-4">
        {title && (
          <motion.h3
            className="w-full text-center font-display text-xl font-bold text-primary"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={easeOut}
          >
            {title}
          </motion.h3>
        )}
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          variants={staggerFast}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {DEST_PILLS.map((d) => (
            <motion.a
              key={d}
              href="#"
              className="rounded-full border border-border bg-white px-6 py-2.5 text-sm font-bold text-primary shadow-card transition hover:-translate-y-0.5 hover:border-accent hover:bg-primary hover:text-white"
              variants={itemUp}
              whileHover={{ y: -4, scale: 1.05, borderColor: "oklch(0.74 0.16 70)" }}
              whileTap={hoverPress}
            >
              {d}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function InternationalPackages() {
  return (
    <section className="bg-classic min-h-screen flex flex-col justify-center py-10">
      <div className="mx-auto w-full max-w-7xl px-4">
        <SectionHeader pre="International" highlight="Tour Packages" sub="Amazing experiences to explore the world" />
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {INTERNATIONAL.slice(0, 4).map((p) => <PackageCard key={p.title} pkg={p} variant="international" />)}
        </motion.div>
      </div>
    </section>
  );
}

const INTL_PILLS = [
  "Australia", "Austria", "America", "Bali", "Bhutan", "Bangkok", "Brazil", "Cambodia", "Canada", "Dubai",
  "Denmark", "Europe", "Hongkong", "Hungary", "Istanbul", "Iran", "Jordan", "Kenya",
];

export function InternationalPills() {
  return (
    <section className="bg-classic py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-4">
        <motion.div
          className="flex flex-wrap justify-center gap-3"
          variants={staggerFast}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {INTL_PILLS.map((d) => (
            <motion.a
              key={d}
              href="#"
              className="rounded-full border border-border bg-white px-6 py-2.5 text-sm font-bold text-primary shadow-card transition hover:-translate-y-0.5 hover:border-accent hover:bg-primary hover:text-white"
              variants={itemUp}
              whileHover={{ y: -4, scale: 1.05, borderColor: "oklch(0.74 0.16 70)" }}
              whileTap={hoverPress}
            >
              {d}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function RecommendedPackages() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden bg-midnight min-h-screen flex flex-col justify-center py-10 text-white">
      <div className="absolute inset-0 bg-linen opacity-30 mix-blend-overlay" />
      <motion.div
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        variants={loopFloat}
        animate="animate"
      />
      <motion.div
        className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-teal/15 blur-3xl"
        variants={loopFloat}
        animate="animate"
        transition={{ delay: 1.5 }}
      />

      <div className="relative mx-auto max-w-7xl px-4">
        <motion.div
          className="mb-10 max-w-2xl"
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
            Editor's Pick
          </motion.div>
          <motion.h2
            className="font-display text-3xl font-black tracking-tight md:text-4xl"
            variants={fadeBlur}
          >
            Recommended <span className="text-gold-gradient italic">Tour Packages</span>
          </motion.h2>
          <motion.p className="mt-2 text-white/70" variants={itemUp}>Amazing experiences to explore the Indian destinations</motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {[
            { title: "Joyful Kashmir", days: "6N / 7D", img: kashmir, price: "₹22,350 pp", places: "Srinagar, Sonmarg, Gulmarg, Pahalgam" },
            { title: "Vaishno Devi Tour Package", days: "2N / 3D", img: vaishno, price: "₹9,150", places: "Katra · Vaishno Devi" },
          ].map((p) => (
            <motion.div
              key={p.title}
              className="group flex overflow-hidden rounded-2xl bg-white text-foreground shadow-luxe lift"
              variants={itemUp}
              whileHover={{ y: -6 }}
            >
              <div className="relative w-2/5 overflow-hidden">
                <motion.img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-125"
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-deep/40 to-transparent" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                  <Clock className="h-3 w-3" />
                  {p.days}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-2 p-6">
                <h3 className="font-display text-xl font-bold text-foreground">{p.title}</h3>
                <p className="text-lg font-semibold text-accent">Price {p.price}</p>
                <p className="text-sm text-foreground/70">{p.places}</p>
                <motion.button
                  onClick={() => navigate({ to: "/tour/$slug", params: { slug: slugify(p.title) }, search: { title: p.title, price: p.price } })}
                  className="mt-3 inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition hover:scale-[1.03] hover:brightness-110"
                  whileHover={{ scale: 1.05 }}
                  whileTap={hoverPress}
                >
                  View Details
                  <motion.span className="inline-block" whileHover={{ x: 4 }} transition={spring}>
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const THEMES = [
  { name: "Honeymoon", count: "300+ Packages", Icon: Heart },
  { name: "Family", count: "320+ Packages", Icon: Users },
  { name: "Adventure", count: "350+ Packages", Icon: Mountain },
  { name: "Groups", count: "400+ Packages", Icon: UsersRound },
  { name: "Religious", count: "250+ Packages", Icon: Landmark },
  { name: "Hill Station", count: "200+ Packages", Icon: Trees },
];

export function HolidayThemes() {
  return (
    <section className="bg-classic min-h-screen flex flex-col justify-center py-10">
      <div className="mx-auto w-full max-w-7xl px-4">
        <SectionHeader pre="Holiday Themes" highlight="Select your perfect vibe" sub="Pick the theme that fits your next trip" />
        <motion.div
          className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {THEMES.map((t) => (
            <motion.a
              key={t.name}
              href="#"
              className="group border-gold-hover spotlight flex flex-col items-center gap-3 rounded-2xl border border-border bg-white p-6 text-center shadow-card lift-tilt hover:border-accent"
              variants={itemUp}
              whileHover={{ y: -8 }}
              onMouseMove={(e) => {
                const el = e.currentTarget as HTMLElement;
                const r = el.getBoundingClientRect();
                el.style.setProperty("--mx", `${e.clientX - r.left}px`);
                el.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
            >
              <motion.div
                className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent ring-1 ring-accent/20 transition duration-500 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground group-hover:shadow-[0_0_24px_oklch(0.74_0.16_70/0.45)]"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <t.Icon className="h-7 w-7" />
              </motion.div>
              <div className="font-display text-lg font-bold text-primary">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.count}</div>
              <motion.div
                className="mt-1 h-0.5 w-0 rounded-full bg-accent"
                variants={widthGrowSmall}
                whileHover="show"
                transition={{ duration: 0.5 }}
              />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    name: "Manish Vishwakarma",
    initials: "MV",
    trip: "Andaman Beach Tour",
    quote:
      "This is my dream to visit Andaman location. Thanks to Travel Tech Hub for making it affordable. The staff behavior was excellent — they made my journey so special.",
  },
  {
    name: "Priya Sharma",
    initials: "PS",
    trip: "Magical Kashmir",
    quote:
      "From the shikara ride on Dal Lake to the snow in Gulmarg, every moment felt curated just for us. Truly a five-star experience from start to finish.",
  },
  {
    name: "Rahul Mehta",
    initials: "RM",
    trip: "Best of Bali",
    quote:
      "Seamless planning, gorgeous resorts, and a guide who knew every hidden temple. Travel Tech Hub turned our honeymoon into a lifelong memory.",
  },
];

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-classic bg-linen min-h-screen flex flex-col justify-center py-10">
      <motion.div
        className="pointer-events-none absolute -left-16 top-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl animate-drift"
        variants={loopFloat}
        animate="animate"
      />
      <motion.div
        className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-teal/10 blur-3xl animate-drift"
        style={{ animationDelay: "2s" }}
        variants={loopFloat}
        animate="animate"
        transition={{ delay: 1.5 }}
      />

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Header */}
        <motion.div
          className="mb-12 text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.div
            className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-accent"
            variants={fadeScale}
          >
            <motion.span
              className="h-px w-8 bg-accent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ ...easeOut, delay: 0.2 }}
            />
            Our Travelers
            <motion.span
              className="h-px w-8 bg-accent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ ...easeOut, delay: 0.3 }}
            />
          </motion.div>
          <motion.h2
            className="font-display text-3xl font-black tracking-tight text-foreground md:text-4xl"
            variants={fadeBlur}
          >
            The community <span className="text-gold-gradient italic">says</span>
          </motion.h2>
          <motion.div
            className="mx-auto mt-5 flex max-w-xs items-center justify-center gap-3"
            initial={{ opacity: 0, scaleX: 0.6 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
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
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {REVIEWS.map((r) => (
            <motion.article
              key={r.name}
              className="border-gold-hover spotlight group relative flex flex-col rounded-2xl border border-border bg-white p-7 shadow-card lift-tilt"
              variants={itemUp}
              whileHover={{ y: -8 }}
              onMouseMove={(e) => {
                const el = e.currentTarget as HTMLElement;
                const rect = el.getBoundingClientRect();
                el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                el.style.setProperty("--my", `${e.clientY - rect.top}px`);
              }}
            >
              {/* Quote mark */}
              <div className="mb-4 flex items-center justify-between">
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent ring-1 ring-accent/20 transition group-hover:bg-accent group-hover:text-accent-foreground"
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Quote className="h-5 w-5" />
                </motion.div>
                <motion.div
                  className="flex"
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{ staggerChildren: 0.08, delayChildren: 0.3 }}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.span
                      key={i}
                      variants={{
                        hidden: { scale: 0, rotate: -180 },
                        show: { scale: 1, rotate: 0, transition: { ...springBouncy, delay: i * 0.08 } },
                      }}
                    >
                      <Star className="h-4 w-4 fill-accent text-accent" />
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              <p className="flex-1 text-[15px] leading-relaxed text-foreground/75">
                {r.quote}
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-deep text-sm font-black text-white shadow-card ring-2 ring-accent/30"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={spring}
                >
                  {r.initials}
                </motion.div>
                <div>
                  <div className="font-display text-base font-bold text-foreground">{r.name}</div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-accent">{r.trip}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
