import { Plane, Hotel, Camera, UtensilsCrossed } from "lucide-react";
import kashmir from "@/assets/kashmir.jpg";
import andaman from "@/assets/andaman.jpg";
import shimla from "@/assets/shimla.jpg";
import vaishno from "@/assets/vaishno.jpg";
import thailand from "@/assets/thailand.jpg";
import malaysia from "@/assets/malaysia.jpg";
import srilanka from "@/assets/srilanka.jpg";
import bali from "@/assets/bali.jpg";
import hongkong from "@/assets/hongkong.jpg";

type Pkg = {
  title: string;
  img: string;
  nights: string;
  price: string;
  places: string;
};

const DOMESTIC: Pkg[] = [
  { title: "Enchanting Jammu Kashmir Package", img: kashmir, nights: "7Night/8Days", price: "On Request", places: "Srinagar, Gulmarg, Pahalgam" },
  { title: "Magical Kashmir", img: kashmir, nights: "8Night/9Days", price: "On Request", places: "Srinagar, Sonmarg, Gulmarg" },
  { title: "Jewells Of Kashmir", img: shimla, nights: "9Night/10Days", price: "On Request", places: "Srinagar, Pahalgam, Yousmarg" },
  { title: "Famous Jammu And Kashmir Tour", img: vaishno, nights: "11Night/12Days", price: "On Request", places: "Vaishno Devi, Srinagar, Katra" },
  { title: "Andaman Beach Tour", img: andaman, nights: "5Night/6Days", price: "On Request", places: "Port Blair, Havelock, Neil" },
  { title: "Havelock Beach Tour Package", img: andaman, nights: "6Night/7Days", price: "On Request", places: "Havelock, Radhanagar Beach" },
  { title: "Andaman Chhota Tour", img: andaman, nights: "6Night/7Days", price: "On Request", places: "Port Blair, Havelock" },
  { title: "Romantic Shimla", img: shimla, nights: "3Night/4Days", price: "On Request", places: "Shimla, Kufri, Mall Road" },
];

const INTERNATIONAL: Pkg[] = [
  { title: "EXCLUSIVE THAILAND", img: thailand, nights: "5Night/6Days", price: "On Request", places: "Phuket, Bangkok, Phi Phi island" },
  { title: "BEST OF MALAYSIA", img: malaysia, nights: "5Night/6Days", price: "On Request", places: "Langkawi, Kuala Lumpur, Round Island Tour" },
  { title: "AMAZING SRI LANKA", img: srilanka, nights: "5Night/6Days", price: "On Request", places: "Colombo, Dambulla, Kandy, Nuwara Eliya" },
  { title: "BEST OF BALI", img: bali, nights: "5Night/6Days", price: "On Request", places: "Bali, Benoa watersports, Uluwatu Temple" },
  { title: "SPECTACULAR HONG KONG - MACAU", img: hongkong, nights: "5Night/6Days", price: "On Request", places: "Hong Kong, Macau, Disneyland" },
];

function ServiceIcon({ Icon, label }: { Icon: typeof Plane; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent shadow-sm">
        <Icon className="h-5 w-5" />
      </div>
      <span className="text-[11px] font-semibold text-foreground/70">{label}</span>
    </div>
  );
}

function PackageCard({ pkg, variant = "domestic" }: { pkg: Pkg; variant?: "domestic" | "international" }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-white shadow-card ring-1 ring-border transition hover:-translate-y-1 hover:shadow-elevated">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={pkg.img} alt={pkg.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
      </div>
      <div className={variant === "international" ? "bg-primary px-4 py-3 text-center" : "bg-primary px-4 py-4 text-center"}>
        <h3 className="font-display text-base font-bold leading-tight text-white">{pkg.title}</h3>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="font-semibold text-primary">{pkg.nights}</span>
          <span className="font-semibold text-primary">₹ {pkg.price}</span>
        </div>
        <p className="min-h-[42px] text-sm text-muted-foreground">{pkg.places}</p>
        <div className="flex items-center justify-between">
          <ServiceIcon Icon={Plane} label="Flights" />
          <ServiceIcon Icon={Hotel} label="Hotels" />
          <ServiceIcon Icon={Camera} label="Sightseeing" />
          <ServiceIcon Icon={UtensilsCrossed} label="Meals" />
        </div>
        <div className="mt-1 flex gap-2">
          <button className="flex-1 rounded-md bg-teal px-3 py-2.5 text-sm font-bold text-white transition hover:brightness-110">More Detail</button>
          <button className="flex-1 rounded-md border-2 border-primary bg-white px-3 py-2.5 text-sm font-bold text-primary transition hover:bg-primary hover:text-white">Enquiry</button>
        </div>
      </div>
    </article>
  );
}

function SectionHeader({ pre, highlight, sub }: { pre: string; highlight: string; sub: string }) {
  return (
    <div className="mb-8 section-title">
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
        {pre} <span className="text-foreground">{highlight}</span>
      </h2>
      <p className="mt-1 text-muted-foreground">{sub}</p>
    </div>
  );
}

export function DomesticPackages() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader pre="DOMESTIC" highlight="TOUR PACKAGES" sub="Amazing Experience To Explore The Indian Destination" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOMESTIC.map((p) => <PackageCard key={p.title} pkg={p} />)}
        </div>
      </div>
    </section>
  );
}

const DEST_PILLS = [
  "Andaman","Assam","Agra","Amritsar","Araku Valley","Auli","Baratang","Bangalore","Bodhgaya",
  "Barren Island","Chandigarh","Chardham","Chennai","Dalhousie","Darjeeling",
];

export function DestinationPills({ title }: { title?: string }) {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-4">
        {title && <h3 className="w-full text-center font-display text-xl font-bold text-primary">{title}</h3>}
        {DEST_PILLS.map((d) => (
          <a key={d} href="#" className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-card transition hover:bg-accent">
            {d}
          </a>
        ))}
      </div>
    </section>
  );
}

export function InternationalPackages() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader pre="INTERNATIONAL" highlight="TOUR PACKAGES" sub="Amazing Experience To Explore The World" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INTERNATIONAL.slice(0, 4).map((p) => <PackageCard key={p.title} pkg={p} variant="international" />)}
        </div>
      </div>
    </section>
  );
}

const INTL_PILLS = [
  "Australia","Austria","America","Bali","Bhutan","Bangkok","Brazil","Cambodia","Canada","Dubai",
  "Denmark","Europe","Hongkong","Hungary","Istanbul","Iran","Jordan","Kenya",
];

export function InternationalPills() {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-4">
        {INTL_PILLS.map((d) => (
          <a key={d} href="#" className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-card transition hover:bg-accent">
            {d}
          </a>
        ))}
      </div>
    </section>
  );
}

export function RecommendedPackages() {
  return (
    <section className="bg-primary-deep py-16 text-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="section-title mb-8" style={{ borderLeftColor: "var(--color-accent)" }}>
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            RECOMMENDED <span className="text-white">TOUR PACKAGES</span>
          </h2>
          <p className="mt-1 text-white/70">Amazing Experience To Explore The Indian Destination</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            { title: "Joy full Kashmir", days: "6Night / 7Days", img: kashmir, price: "22350 pp", places: "Srinagar, Sonmarg, Gulmarg, Pahalgam" },
            { title: "Vaishno Devi Tour Package", days: "2Night / 3Days", img: vaishno, price: "9150", places: "KATRA Vaishno Devi" },
          ].map((p) => (
            <div key={p.title} className="flex overflow-hidden rounded-lg bg-white text-foreground shadow-elevated">
              <div className="relative w-2/5">
                <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-sm bg-primary-deep/90 px-3 py-1 text-xs font-bold text-white">{p.days}</span>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-2 p-6">
                <h3 className="font-display text-xl font-bold text-foreground">{p.title}</h3>
                <p className="text-lg font-semibold text-muted-foreground">Price {p.price}</p>
                <p className="text-sm text-foreground/80">{p.places}</p>
                <button className="mt-2 self-start rounded-sm bg-accent px-5 py-2 text-sm font-bold text-white transition hover:brightness-110">
                  VIEW DETAILS
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const THEMES = [
  { name: "Honeymoon", count: "300+ Packages", emoji: "💑" },
  { name: "Family", count: "320+ Packages", emoji: "👨‍👩‍👧" },
  { name: "Adventure", count: "350+ Packages", emoji: "🥾" },
  { name: "Groups", count: "400+ Packages", emoji: "👥" },
  { name: "Religious", count: "250+ Packages", emoji: "🛕" },
  { name: "Hill Station", count: "200+ Packages", emoji: "🏔️" },
];

export function HolidayThemes() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader pre="SELECT YOUR PACKAGES" highlight="THROUGH HOLIDAY THEMES" sub="Pick the vibe that fits your next trip" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {THEMES.map((t) => (
            <a key={t.name} href="#" className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-white p-6 text-center shadow-card transition hover:-translate-y-1 hover:border-accent hover:shadow-elevated">
              <div className="text-5xl transition group-hover:scale-110">{t.emoji}</div>
              <div className="font-display text-lg font-bold text-primary">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.count}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader pre="OUR TRAVELERS" highlight="COMMUNITY SAYS" sub="Travelers happy with us" />
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-deep text-4xl font-black text-white shadow-elevated">
            MV
          </div>
          <h3 className="mt-6 font-display text-2xl font-bold text-foreground/70">Manish Vishwakarma</h3>
          <div className="mx-auto mt-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-muted-foreground/30 text-2xl text-muted-foreground">
            ❝
          </div>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            This is my dream to visit Andaman location. Thanks to Travel Tech Hub for making it affordable.
            The staff behavior was excellent — they made my journey so special.
          </p>
        </div>
      </div>
    </section>
  );
}
