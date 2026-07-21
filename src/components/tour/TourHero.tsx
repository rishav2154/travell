import * as React from "react";
import {
  Star,
  MapPin,
  Clock,
  CalendarCheck,
  Users,
  ShieldCheck,
  Phone,
  MessageCircle,
  Mail,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";
import type { Tour } from "@/data/tours";
import { useSiteModals } from "@/components/site/SiteModals";
import { Lightbox } from "@/components/tour/Lightbox";

const TAG_STYLES: Record<string, string> = {
  Luxury: "bg-accent/15 text-accent ring-accent/30",
  "Best Seller": "bg-teal/15 text-teal ring-teal/30",
  "Private Tour": "bg-primary/10 text-primary ring-primary/20",
  "Family Friendly": "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20",
  Adventure: "bg-orange-500/10 text-orange-600 ring-orange-500/20",
  Honeymoon: "bg-rose-500/10 text-rose-600 ring-rose-500/20",
  "Hill Station": "bg-sky-500/10 text-sky-600 ring-sky-500/20",
  Beach: "bg-cyan-500/10 text-cyan-600 ring-cyan-500/20",
};

export function TourHero({ tour }: { tour: Tour }) {
  const { openEnquiry, openBooking } = useSiteModals();
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [lightboxIndex, setLightboxIndex] = React.useState(0);

  const gallery = tour.gallery;
  const featured = gallery[0];
  const thumbs = gallery.slice(1, 6);

  const openLightbox = (i: number) => {
    setLightboxIndex(i);
    setLightboxOpen(true);
  };

  const target = {
    title: tour.title,
    places: tour.location,
    nights: tour.duration,
    price: tour.priceFrom,
  };

  return (
    <section className="relative overflow-hidden bg-classic">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl animate-drift" />
      <div
        className="pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-teal/10 blur-3xl animate-drift"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-12 lg:pt-12">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <a href="/" className="link-gold hover:text-accent">
            Home
          </a>
          <span>/</span>
          <span className="hover:text-accent">Tours</span>
          <span>/</span>
          <span className="font-semibold text-foreground">{tour.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.7fr_1fr]">
          {/* ===== LEFT: Title + Gallery ===== */}
          <div className="animate-fadeup">
            {/* Title */}
            <h1 className="font-display text-4xl font-black leading-tight tracking-tight text-foreground md:text-5xl">
              {tour.title}
            </h1>

            {/* Meta row */}
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="font-bold text-foreground">{tour.rating}</span>
                <span className="text-muted-foreground">({tour.reviewsCount} Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent" />
                {tour.location}
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Clock className="h-4 w-4 text-accent" />
                {tour.duration}
              </div>
            </div>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {tour.tags.map((t) => (
                <span
                  key={t}
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ring-1 ${TAG_STYLES[t] ?? "bg-muted text-muted-foreground ring-border"}`}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Gallery */}
            <div className="mt-6 grid grid-cols-4 grid-rows-2 gap-3 overflow-hidden rounded-2xl">
              {/* Featured */}
              <button
                onClick={() => openLightbox(0)}
                className="group gold-sweep relative col-span-4 row-span-1 aspect-[16/10] overflow-hidden sm:col-span-2 sm:row-span-2"
              >
                <img
                  src={featured}
                  alt={tour.title}
                  className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/40 to-transparent" />
              </button>

              {/* Thumbnails */}
              {thumbs.map((img, i) => (
                <button
                  key={i}
                  onClick={() => openLightbox(i + 1)}
                  className="group gold-sweep relative hidden aspect-square overflow-hidden sm:block"
                >
                  <img
                    src={img}
                    alt={`${tour.title} ${i + 2}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110"
                  />
                </button>
              ))}

              {/* View all photos overlay */}
              <button
                onClick={() => openLightbox(0)}
                className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-primary shadow-card backdrop-blur transition hover:bg-white"
              >
                <Images className="h-3.5 w-3.5" />
                View All Photos
              </button>
            </div>
          </div>

          {/* ===== RIGHT: Sticky Booking Card ===== */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <div className="border-gold-hover spotlight overflow-hidden rounded-2xl border border-border bg-white shadow-elevated">
              {/* Price header */}
              <div className="relative bg-midnight p-6 text-white">
                <div className="absolute inset-0 bg-linen opacity-20 mix-blend-overlay" />
                <div className="relative">
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Starts From
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-black text-shimmer-gold">
                      {tour.priceFrom}
                    </span>
                    <span className="text-sm font-medium text-white/70">{tour.pricePer}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-white/70">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                    No hidden charges · Free cancellation up to 30 days
                  </div>
                </div>
              </div>

              {/* Facts grid */}
              <div className="grid grid-cols-2 gap-px bg-border">
                <Fact icon={<Clock className="h-4 w-4" />} label="Duration" value={tour.duration} />
                <Fact
                  icon={<Users className="h-4 w-4" />}
                  label="Tour Type"
                  value={tour.tourType}
                />
                <Fact
                  icon={<CalendarCheck className="h-4 w-4" />}
                  label="Availability"
                  value={tour.availability}
                />
                <Fact icon={<Star className="h-4 w-4" />} label="Best Time" value={tour.bestTime} />
              </div>

              {/* CTAs */}
              <div className="space-y-3 p-6">
                <button
                  onClick={() => openBooking(target)}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-accent-foreground shadow-card transition hover:scale-[1.02] hover:brightness-110 animate-glow-pulse"
                >
                  Book Now
                  <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => openEnquiry(target)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-primary bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-primary transition hover:bg-primary hover:text-white"
                >
                  Enquire
                </button>
              </div>

              {/* Travel expert card */}
              <div className="border-t border-border bg-muted/30 p-6">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Need Help?
                </div>
                <div className="mt-2 font-display text-lg font-bold text-foreground">
                  Talk to a Travel Expert
                </div>
                <div className="mt-4 space-y-2.5 text-sm">
                  <a
                    href="tel:+919999619235"
                    className="flex items-center gap-2.5 text-foreground/80 transition hover:text-accent"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal/10 text-teal">
                      <Phone className="h-4 w-4" />
                    </span>
                    Call Now · +91 99996 19235
                  </a>
                  <a
                    href="https://wa.me/919999619235"
                    className="flex items-center gap-2.5 text-foreground/80 transition hover:text-accent"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    WhatsApp Chat
                  </a>
                  <a
                    href="mailto:info@traveltechhub.com"
                    className="flex items-center gap-2.5 text-foreground/80 transition hover:text-accent"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <Mail className="h-4 w-4" />
                    </span>
                    info@traveltechhub.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        images={gallery.map((src, i) => ({ src, alt: `${tour.title} ${i + 1}` }))}
        index={lightboxIndex}
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
      />
    </section>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5 bg-white p-4">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </div>
        <div className="truncate text-sm font-bold text-foreground">{value}</div>
      </div>
    </div>
  );
}
