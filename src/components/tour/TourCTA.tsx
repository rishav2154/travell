import { Phone, MessageCircle, ChevronRight } from "lucide-react";
import type { Tour } from "@/data/tours";
import { useSiteModals } from "@/components/site/SiteModals";

/**
 * CTA Banner — a full-width call-to-action closing the page, with a
 * gold sweep, shimmer price and dual Book / Enquire actions.
 */
export function TourCTA({ tour }: { tour: Tour }) {
  const { openBooking } = useSiteModals();
  const target = {
    title: tour.title,
    places: tour.location,
    nights: tour.duration,
    price: tour.priceFrom,
  };

  return (
    <section id="cta" className="relative overflow-hidden bg-midnight py-16 text-white md:py-20">
      {/* ambient */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-accent/15 blur-3xl animate-drift" />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-teal/15 blur-3xl animate-drift"
        style={{ animationDelay: "2s" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-linen opacity-10 mix-blend-overlay" />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <div className="mb-3 flex items-center justify-center gap-2">
          <span className="h-px w-8 bg-accent" />
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Ready when you are
          </span>
          <span className="h-px w-8 bg-accent" />
        </div>

        <h2 className="font-display text-3xl font-black leading-tight md:text-5xl">
          Your <span className="text-shimmer-gold">{tour.title}</span> awaits
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
          Limited departures each season. Book now to lock in your dates, your private chauffeur and
          your handpicked stays — with free cancellation up to 30 days before.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => openBooking(target)}
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-bold uppercase tracking-wide text-accent-foreground shadow-elevated transition hover:scale-[1.03] hover:brightness-110 animate-glow-pulse"
          >
            Book this tour
            <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
          <a
            href="https://wa.me/919999619235"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur transition hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/60">
          <Phone className="h-3.5 w-3.5 text-accent" />
          Or call us · +91 99996 19235
        </div>
      </div>
    </section>
  );
}
