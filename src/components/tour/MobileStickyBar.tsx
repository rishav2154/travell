import { Star, ChevronRight } from "lucide-react";
import type { Tour } from "@/data/tours";
import { useSiteModals } from "@/components/site/SiteModals";

/**
 * MobileStickyBar — a fixed bottom booking bar visible only on small
 * screens (below the lg breakpoint). Shows price, rating and a Book
 * Now button that opens the enquiry modal.
 */
export function MobileStickyBar({ tour }: { tour: Tour }) {
  const { openBooking } = useSiteModals();
  const target = {
    title: tour.title,
    places: tour.location,
    nights: tour.duration,
    price: tour.priceFrom,
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 shadow-elevated backdrop-blur lg:hidden">
      <div className="flex items-center gap-3 px-4 py-3">
        {/* price */}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl font-black text-foreground">
              {tour.priceFrom}
            </span>
            <span className="text-xs font-medium text-muted-foreground">{tour.pricePer}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3 fill-accent text-accent" />
            <span className="font-bold text-foreground">{tour.rating}</span>
            <span>· {tour.duration}</span>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => openBooking(target)}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-accent-foreground shadow-card transition active:scale-95"
        >
          Book Now
          <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
