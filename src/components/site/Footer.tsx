import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

const COLS = [
  {
    title: "About the Site",
    items: ["Home", "About Us", "Contact Us", "Tour Packages", "Blog", "Privacy Policy"],
  },
  {
    title: "Indian Top Destinations",
    items: ["Andaman", "Assam", "Kashmir", "Kerala", "Goa", "Rajasthan"],
  },
  {
    title: "Indian Top Destinations",
    items: ["Maharashtra", "Himachal", "Uttarakhand", "Sikkim", "Ladakh", "Meghalaya"],
  },
  {
    title: "International",
    items: ["Thailand", "Bali", "Malaysia", "Sri Lanka", "Dubai", "Bhutan"],
  },
];

export function Footer() {
  return (
    <footer className="bg-primary-deep text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white font-black text-primary">
              <span className="text-accent">T</span>TH
            </div>
            <div>
              <div className="font-display font-extrabold">TRAVEL TECH HUB</div>
              <div className="text-xs text-white/60">Complete Travel Solutions</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Curating handcrafted holidays across India and the world since day one.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <div className="flex items-center gap-2 text-white/80"><Phone className="h-4 w-4 text-accent" /> +91-9999619235</div>
            <div className="flex items-center gap-2 text-white/80"><Mail className="h-4 w-4 text-accent" /> info@traveltechhub.com</div>
            <div className="flex items-center gap-2 text-white/80"><MapPin className="h-4 w-4 text-accent" /> New Delhi, India</div>
          </div>
          <div className="mt-5 flex gap-3">
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-accent"><Facebook className="h-4 w-4" /></a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-accent"><Twitter className="h-4 w-4" /></a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-accent"><Instagram className="h-4 w-4" /></a>
          </div>
        </div>
        {COLS.map((col, i) => (
          <div key={i}>
            <h4 className="font-display text-lg font-bold text-white">{col.title}</h4>
            <div className="mt-3 h-0.5 w-10 bg-accent" />
            <ul className="mt-4 space-y-2">
              {col.items.map((it) => (
                <li key={it}>
                  <a href="#" className="text-sm text-white/70 hover:text-accent">» {it}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/60 md:flex-row">
          <div>© {new Date().getFullYear()} Travel Tech Hub. All rights reserved.</div>
          <div>Designed with ♥ for travelers</div>
        </div>
      </div>
    </footer>
  );
}
