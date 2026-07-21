import northeast from "@/assets/northeast.jpg";
import india from "@/assets/india.jpg";
import nepal from "@/assets/nepal.jpg";
import tibet from "@/assets/tibet.jpg";
import bhutan from "@/assets/bhutan.jpg";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DESTINATIONS = [
  { name: "NORTH EAST", img: northeast },
  { name: "INDIA", img: india },
  { name: "NEPAL", img: nepal },
  { name: "TIBET", img: tibet },
  { name: "BHUTAN", img: bhutan },
];

export function TrendingDestinations() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-8 font-display text-3xl font-bold text-foreground/80">Trending destination</h2>
        <div className="relative">
          <button className="absolute -left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-elevated hover:bg-primary hover:text-white">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {DESTINATIONS.map((d) => (
              <a key={d.name} href="#" className="group relative block h-[380px] overflow-hidden rounded-2xl shadow-card">
                <img src={d.img} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-6 text-center text-white">
                  <div className="font-display text-2xl font-black tracking-wide">{d.name}</div>
                  <div className="mt-1 font-serif italic text-white/90">Travel Destination</div>
                </div>
              </a>
            ))}
          </div>
          <button className="absolute -right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-elevated hover:bg-primary hover:text-white">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
