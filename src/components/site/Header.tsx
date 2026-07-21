import { Facebook, Twitter, Instagram, Mail, Phone, User, Rss } from "lucide-react";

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

const NAV = [
  { label: "HOME", hasMenu: false },
  { label: "TOUR DESTINATION", hasMenu: true },
  { label: "TOUR BY THEME", hasMenu: true },
  { label: "FAVOURITE DESTINATIONS", hasMenu: true },
  { label: "TOUR PACKAGES", hasMenu: false },
  { label: "CONTACT US", hasMenu: false },
  { label: "PAY NOW", hasMenu: true },
];

export function Nav() {
  return (
    <nav className="bg-primary text-white shadow-card">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center px-2">
        {NAV.map((item) => (
          <li key={item.label}>
            <a href="#" className="inline-flex items-center gap-1 px-5 py-4 text-sm font-bold tracking-wide transition-colors hover:bg-primary-deep">
              {item.label}
              {item.hasMenu && <span className="text-[10px]">▾</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
