import { Facebook, Twitter, Instagram, Mail, Phone, User, Rss, ChevronDown } from "lucide-react";
import bali from "@/assets/bali.jpg";

export function TopBar() {
  return (
    <div className="bg-primary-deep text-white text-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
        <div className="flex items-center gap-3">
          <a href="#" className="hover:text-accent"><Facebook className="h-4 w-4" /></a>
          <a href="#" className="hover:text-accent"><Twitter className="h-4 w-4" /></a>
          <a href="#" className="hover:text-accent"><Instagram className="h-4 w-4" /></a>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a href="mailto:info@traveltechhub.com" className="flex items-center gap-1.5 hover:text-accent">
            <Mail className="h-3.5 w-3.5" /> info@traveltechhub.com
          </a>
          <a href="#" className="flex items-center gap-1.5 hover:text-accent"><Rss className="h-3.5 w-3.5" /> Blog</a>
          <a href="#" className="flex items-center gap-1.5 hover:text-accent"><User className="h-3.5 w-3.5" /> Travel Agent Login</a>
          <a href="#" className="flex items-center gap-1.5 hover:text-accent"><User className="h-3.5 w-3.5" /> Login</a>
        </div>
      </div>
    </div>
  );
}

export function Brandbar() {
  return (
    <div className="bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-4 py-6 md:grid-cols-3">
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white font-black text-xl shadow-card">
            <span className="text-accent">T</span>TH
          </div>
          <div>
            <div className="font-display text-xl font-extrabold leading-none text-primary">TRAVEL TECH HUB</div>
            <div className="mt-1 text-xs text-muted-foreground">Complete Travel Solutions</div>
          </div>
        </a>
        <div className="text-center">
          <h1 className="font-display text-3xl font-extrabold text-primary">Travel Tech Hub</h1>
          <p className="text-sm text-muted-foreground">Complete Travel Solution</p>
        </div>
        <div className="flex items-center justify-end gap-2 text-primary">
          <Phone className="h-5 w-5 text-accent" />
          <div>
            <div className="text-xs font-medium text-muted-foreground">Support</div>
            <div className="font-bold">+91-9999619235, +91-8882449096</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --- Mega menu content --- */

const DOMESTIC = [
  "Andaman","Assam","East India","Goa","Gujarat","Himachal Pradesh","Kashmir","Kerala",
  "Leh Ladakh","Madhya Pradesh","Maharashtra","North East","North India","Rajasthan",
  "South India","Uttar Pradesh","Uttarakhand","West India",
];
const INTERNATIONAL = [
  "Bhutan","Dubai","Hongkong","Indonesia","Malaysia","Maldives","Mauritius","Nepal",
  "Singapore","Srilanka","Thailand",
];

function DestinationMenu() {
  return (
    <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-2">
      <div>
        <h4 className="border-b border-border pb-3 font-display text-lg font-bold text-foreground">Domestic</h4>
        <ul className="mt-4 grid grid-cols-3 gap-x-4 gap-y-2 text-sm text-foreground/80">
          {DOMESTIC.map((d) => (
            <li key={d}><a href="#" className="hover:text-accent">› {d}</a></li>
          ))}
        </ul>
        <div className="mt-6"><a href="#" className="inline-block rounded-md bg-teal/20 px-5 py-2 text-sm font-semibold text-teal hover:bg-teal hover:text-white">View All Destination</a></div>
      </div>
      <div>
        <h4 className="border-b border-border pb-3 font-display text-lg font-bold text-foreground">International</h4>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-foreground/80">
          {INTERNATIONAL.map((d) => (
            <li key={d}><a href="#" className="hover:text-accent">› {d}</a></li>
          ))}
        </ul>
        <div className="mt-6"><a href="#" className="inline-block rounded-md bg-teal/20 px-5 py-2 text-sm font-semibold text-teal hover:bg-teal hover:text-white">View All Destination</a></div>
      </div>
    </div>
  );
}

const THEMES = [
  "Honeymoon Tour Packages","Family Tour Packages","Group Tour Packages",
  "Adventure Tour Packages","Women Tour Packages","Senior Citizen Tour Packages",
  "Pilgrimage Tour Package",
];

function ThemeMenu() {
  return (
    <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-3">
      <div>
        <h4 className="border-b border-border pb-3 font-display text-lg font-bold text-foreground">Tour By Theme</h4>
        <ul className="mt-4 space-y-3 text-sm text-foreground/80">
          {THEMES.slice(0, 5).map((t) => (
            <li key={t}><a href="#" className="hover:text-accent">› {t}</a></li>
          ))}
        </ul>
      </div>
      <div>
        <ul className="mt-11 space-y-3 text-sm text-foreground/80">
          {THEMES.slice(5).map((t) => (
            <li key={t}><a href="#" className="hover:text-accent">› {t}</a></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="border-b border-border pb-3 font-display text-lg font-bold text-foreground">Best Offers Package</h4>
        <img src={bali} alt="Best offers" loading="lazy" className="mt-4 h-40 w-full rounded-md object-cover" />
        <div className="mt-3 flex justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />
        </div>
      </div>
    </div>
  );
}

const FAVOURITES = [
  ["Kashmir","Kerala","Goa","Rajasthan"],
  ["Bali","Thailand","Dubai","Singapore"],
  ["Bhutan","Nepal","Malaysia","Maldives"],
];

function FavouritesMenu() {
  return (
    <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-3">
      {FAVOURITES.map((col, i) => (
        <ul key={i} className="space-y-3 text-sm text-foreground/80">
          {col.map((d) => (
            <li key={d}><a href="#" className="hover:text-accent">› {d}</a></li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function PayMenu() {
  return (
    <div className="p-6">
      <ul className="space-y-3 text-sm text-foreground/80">
        <li><a href="#" className="hover:text-accent">› Pay By Credit / Debit Card</a></li>
        <li><a href="#" className="hover:text-accent">› Pay By Net Banking</a></li>
        <li><a href="#" className="hover:text-accent">› Pay By UPI</a></li>
        <li><a href="#" className="hover:text-accent">› Bank Transfer Details</a></li>
      </ul>
    </div>
  );
}

type NavItem = { label: string; menu?: React.ReactNode; full?: boolean };
const NAV: NavItem[] = [
  { label: "HOME" },
  { label: "TOUR DESTINATION", menu: <DestinationMenu />, full: true },
  { label: "TOUR BY THEME", menu: <ThemeMenu />, full: true },
  { label: "FAVOURITE DESTINATIONS", menu: <FavouritesMenu />, full: true },
  { label: "TOUR PACKAGES" },
  { label: "CONTACT US" },
  { label: "PAY NOW", menu: <PayMenu /> },
];

export function Nav() {
  return (
    <nav className="relative bg-primary text-white shadow-card">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center px-2">
        {NAV.map((item) => (
          <li key={item.label} className="group static">
            <a
              href="#"
              className="inline-flex items-center gap-1 px-5 py-4 text-sm font-bold tracking-wide transition-colors group-hover:bg-teal hover:bg-teal"
            >
              {item.label}
              {item.menu && <ChevronDown className="h-3 w-3" />}
            </a>
            {item.menu && (
              <div
                className={
                  (item.full
                    ? "left-0 right-0 mx-auto max-w-7xl"
                    : "right-0 w-64") +
                  " invisible absolute top-full z-40 origin-top scale-95 opacity-0 shadow-elevated ring-1 ring-border bg-white text-foreground transition-all duration-150 group-hover:visible group-hover:scale-100 group-hover:opacity-100"
                }
              >
                {item.menu}
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
