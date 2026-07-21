import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const COL_ABOUT = [
  ["Home", "Contact Us", "Pay By Online", "Testimonials", "Security Tips & FAQ"],
  ["About Us", "Terms & Conditions", "Blog", "Feedback"],
];
const COL_INDIA_1 = ["Andaman","East India","Gujarat","Kashmir","Leh Ladakh"];
const COL_INDIA_2 = ["Assam","Goa","Himachal Pradesh","Kerala","Madhya Pradesh"];
const COL_INDIA_3 = ["Maharashtra","North India","South India","Uttarakhand"];
const COL_INDIA_4 = ["North East","Rajasthan","Uttar Pradesh","West India"];

function LinkList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it) => (
        <li key={it}>
          <a href="#" className="text-sm text-white/70 transition hover:text-accent">» {it}</a>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h4 className="font-display text-xl font-bold text-white">About the Site</h4>
            <div className="mt-3 h-0.5 w-12 bg-accent" />
            <div className="mt-5 grid grid-cols-2 gap-6">
              <LinkList items={COL_ABOUT[0]} />
              <LinkList items={COL_ABOUT[1]} />
            </div>
            <div className="mt-6 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-white/80"><Phone className="h-4 w-4 text-accent" /> +91-9999619235</div>
              <div className="flex items-center gap-2 text-white/80"><Mail className="h-4 w-4 text-accent" /> info@traveltechhub.com</div>
              <div className="flex items-center gap-2 text-white/80"><MapPin className="h-4 w-4 text-accent" /> New Delhi, India</div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xl font-bold text-white">Indian Top Destinations</h4>
            <div className="mt-3 h-0.5 w-12 bg-accent" />
            <div className="mt-5 grid grid-cols-2 gap-6">
              <LinkList items={COL_INDIA_1} />
              <LinkList items={COL_INDIA_2} />
            </div>
          </div>

          <div>
            <h4 className="font-display text-xl font-bold text-white">Indian Top Destinations</h4>
            <div className="mt-3 h-0.5 w-12 bg-accent" />
            <div className="mt-5 grid grid-cols-2 gap-6">
              <LinkList items={COL_INDIA_3} />
              <LinkList items={COL_INDIA_4} />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-sm text-white/70 md:flex-row">
          <div>All Rights Reserved <span className="font-bold text-white">Travel Tech Hub</span></div>
          <div className="flex items-center gap-3">
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3b5998] text-white hover:opacity-90"><Facebook className="h-4 w-4" /></a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1da1f2] text-white hover:opacity-90"><Twitter className="h-4 w-4" /></a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888] text-white hover:opacity-90"><Instagram className="h-4 w-4" /></a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e60023] text-white hover:opacity-90"><span className="text-xs font-black">P</span></a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ff0000] text-white hover:opacity-90"><Youtube className="h-4 w-4" /></a>
          </div>
          <div>Design & Developed By <span className="font-bold text-white">Travel Tech Hub</span></div>
        </div>
      </div>
    </footer>
  );
}
