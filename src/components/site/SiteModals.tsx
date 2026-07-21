"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  LogIn,
  Send,
  MapPin,
  CalendarDays,
  Users,
  Phone,
  Mail,
  Plane,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  Lock,
} from "lucide-react";
import {
  startRazorpayCheckout,
  saveBooking,
  formatINR,
  type BookingDetails,
  type StoredBooking,
} from "@/lib/razorpay";

export type EnquiryTarget = {
  title: string;
  places?: string;
  nights?: string;
  price?: string;
};

type SiteModalsContextValue = {
  openLogin: (variant?: "user" | "agent") => void;
  openEnquiry: (target?: EnquiryTarget) => void;
  openDetails: (target?: EnquiryTarget) => void;
  openBooking: (target?: EnquiryTarget) => void;
};

const SiteModalsContext = React.createContext<SiteModalsContextValue | null>(null);

export function useSiteModals() {
  const ctx = React.useContext(SiteModalsContext);
  if (!ctx) throw new Error("useSiteModals must be used within <SiteModalsProvider>");
  return ctx;
}

export function SiteModalsProvider({ children }: { children: React.ReactNode }) {
  const [loginOpen, setLoginOpen] = React.useState(false);
  const [loginVariant, setLoginVariant] = React.useState<"user" | "agent">("user");
  const [enquiryOpen, setEnquiryOpen] = React.useState(false);
  const [detailsOpen, setDetailsOpen] = React.useState(false);
  const [bookingOpen, setBookingOpen] = React.useState(false);
  const [target, setTarget] = React.useState<EnquiryTarget | undefined>(undefined);

  const openLogin = React.useCallback((variant: "user" | "agent" = "user") => {
    setLoginVariant(variant);
    setLoginOpen(true);
  }, []);

  const openEnquiry = React.useCallback((t?: EnquiryTarget) => {
    setTarget(t);
    setEnquiryOpen(true);
  }, []);

  const openDetails = React.useCallback((t?: EnquiryTarget) => {
    setTarget(t);
    setDetailsOpen(true);
  }, []);

  const openBooking = React.useCallback((t?: EnquiryTarget) => {
    setTarget(t);
    setBookingOpen(true);
  }, []);

  const value = React.useMemo(
    () => ({ openLogin, openEnquiry, openDetails, openBooking }),
    [openLogin, openEnquiry, openDetails, openBooking],
  );

  return (
    <SiteModalsContext.Provider value={value}>
      {children}

      {/* ===== Login Dialog ===== */}
      <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
        <DialogContent className="sm:max-w-md">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl" />
          <DialogHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-card">
              <LogIn className="h-5 w-5" />
            </div>
            <DialogTitle className="font-display text-2xl">
              {loginVariant === "agent" ? "Travel Agent Login" : "Welcome Back"}
            </DialogTitle>
            <DialogDescription>
              {loginVariant === "agent"
                ? "Sign in to your travel agent dashboard."
                : "Sign in to manage your bookings and saved trips."}
            </DialogDescription>
          </DialogHeader>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const email = String(data.get("email") ?? "");
              setLoginOpen(false);
              toast.success("Logged in successfully", {
                description: email
                  ? `Welcome back, ${email.split("@")[0]}!`
                  : "Your dashboard is ready.",
              });
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="login-email">Email</Label>
              <Input
                id="login-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="login-pass">Password</Label>
              <Input
                id="login-pass"
                name="password"
                type="password"
                required
                placeholder="••••••••"
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="accent-[var(--color-accent)]" /> Remember me
              </label>
              <button
                type="button"
                onClick={() => toast.info("Password reset link sent to your email.")}
                className="link-gold text-primary hover:text-accent"
              >
                Forgot password?
              </button>
            </div>
            <DialogFooter>
              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:brightness-110"
              >
                Sign In
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ===== Enquiry Dialog ===== */}
      <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-teal text-white shadow-card">
              <Send className="h-5 w-5" />
            </div>
            <DialogTitle className="font-display text-2xl">Enquire Now</DialogTitle>
            <DialogDescription>
              {target ? `Get a quote for "${target.title}".` : "Tell us about your dream trip."}
            </DialogDescription>
          </DialogHeader>

          {target && (
            <div className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
              <div className="font-semibold text-foreground">{target.title}</div>
              {target.places && <div className="mt-0.5 text-muted-foreground">{target.places}</div>}
              {(target.nights || target.price) && (
                <div className="mt-1 flex gap-3 text-xs font-semibold text-primary">
                  {target.nights && <span>{target.nights}</span>}
                  {target.price && <span>· {target.price}</span>}
                </div>
              )}
            </div>
          )}

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const name = String(data.get("name") ?? "");
              setEnquiryOpen(false);
              toast.success("Enquiry submitted!", {
                description: name
                  ? `Thanks ${name}, our team will call you within 24 hours.`
                  : "Our travel team will reach out shortly.",
              });
            }}
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="enq-name">Name</Label>
                <Input id="enq-name" name="name" required placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="enq-phone">Phone</Label>
                <Input id="enq-phone" name="phone" type="tel" required placeholder="+91 ..." />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="enq-email">Email</Label>
              <Input
                id="enq-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="enq-date">Travel Date</Label>
                <Input id="enq-date" name="date" type="date" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="enq-pax">Travellers</Label>
                <Input id="enq-pax" name="pax" type="number" min={1} defaultValue={2} />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" className="w-full bg-teal text-white hover:brightness-110">
                Submit Enquiry
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ===== Details Dialog ===== */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-card">
              <Plane className="h-5 w-5" />
            </div>
            <DialogTitle className="font-display text-2xl">
              {target?.title ?? "Package Details"}
            </DialogTitle>
            <DialogDescription>A closer look at this curated journey.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {target?.places && (
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                <span className="text-foreground/80">{target.places}</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 p-3">
                <CalendarDays className="h-4 w-4 text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Duration</div>
                  <div className="font-semibold text-foreground">
                    {target?.nights ?? "On Request"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/40 p-3">
                <Users className="h-4 w-4 text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Starting from</div>
                  <div className="font-semibold text-foreground">
                    {target?.price ?? "On Request"}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border p-4">
              <h4 className="mb-2 font-display text-sm font-bold text-foreground">Inclusions</h4>
              <ul className="space-y-1.5 text-sm text-foreground/75">
                <li>✓ Return flights & airport transfers</li>
                <li>✓ Handpicked hotel stays with breakfast</li>
                <li>✓ Guided sightseeing in private cab</li>
                <li>✓ Select meals & all toll/parking</li>
              </ul>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-primary/5 p-3 text-sm text-foreground/80">
              <Phone className="h-4 w-4 text-accent" />
              Need help? Call <span className="font-semibold text-primary">+91-9999619235</span>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDetailsOpen(false);
                openEnquiry(target);
              }}
            >
              Enquire
            </Button>
            <Button
              className="bg-accent text-accent-foreground hover:brightness-110"
              onClick={() => {
                setDetailsOpen(false);
                toast.success("Added to your wishlist!", {
                  description: target?.title,
                });
              }}
            >
              Save Trip
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ===== Booking Dialog (Razorpay demo) ===== */}
      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} target={target} />
    </SiteModalsContext.Provider>
  );
}

/* ============================================================
 * BookingDialog — demo booking flow with Razorpay TEST checkout.
 * Collects traveller details, shows a live price summary, then opens
 * the Razorpay checkout modal (test mode). On success it shows a
 * confirmation with the payment id and persists the booking locally.
 * ========================================================== */
function parsePriceINR(price?: string): number {
  if (!price) return 0;
  // strip everything except digits and commas, then parse
  const digits = price.replace(/[^\d,]/g, "").replace(/,/g, "");
  const n = parseInt(digits, 10);
  return Number.isFinite(n) ? n : 0;
}

function BookingDialog({
  open,
  onOpenChange,
  target,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  target?: EnquiryTarget;
}) {
  const [travellers, setTravellers] = React.useState(2);
  const [processing, setProcessing] = React.useState(false);
  const [confirmation, setConfirmation] = React.useState<StoredBooking | null>(null);

  // Reset confirmation when the dialog is (re)opened.
  React.useEffect(() => {
    if (open) setConfirmation(null);
  }, [open]);

  const unitPrice = parsePriceINR(target?.price);
  const total = unitPrice * travellers;

  const handlePay = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!target) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get("bk-name") ?? "").trim();
    const email = String(data.get("bk-email") ?? "").trim();
    const phone = String(data.get("bk-phone") ?? "").trim();
    const travelDate = String(data.get("bk-date") ?? "").trim();

    if (!name || !email || !phone) {
      toast.error("Please fill in your name, email and phone.");
      return;
    }
    if (total <= 0) {
      toast.error("This package is on request — please enquire instead.");
      return;
    }

    const details: BookingDetails = {
      tourTitle: target.title,
      name,
      email,
      phone,
      travelDate,
      travellers,
      amountInr: total,
    };

    setProcessing(true);
    const result = await startRazorpayCheckout(details);
    setProcessing(false);

    if (result.status === "success") {
      const stored: StoredBooking = {
        ...details,
        paymentId: result.paymentId,
        orderId: result.orderId,
        createdAt: new Date().toISOString(),
        simulated: result.simulated,
      };
      saveBooking(stored);
      setConfirmation(stored);
      toast.success("Payment successful (demo)", {
        description: `Payment ID: ${result.paymentId}`,
      });
    } else if (result.status === "cancelled") {
      toast.info("Payment cancelled", {
        description: "You were not charged. You can try again anytime.",
      });
    } else {
      toast.error("Payment failed", { description: result.error });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/20 blur-2xl" />
        <DialogHeader>
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-card">
            {confirmation ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <CreditCard className="h-5 w-5" />
            )}
          </div>
          <DialogTitle className="font-display text-2xl">
            {confirmation ? "Booking confirmed!" : "Book this tour"}
          </DialogTitle>
          <DialogDescription>
            {confirmation
              ? "Your demo payment was successful. A confirmation has been saved."
              : `Secure demo checkout for "${target?.title ?? "this tour"}".`}
          </DialogDescription>
        </DialogHeader>

        {confirmation ? (
          /* ---- Success state ---- */
          <div className="space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm">
              <div className="flex items-center gap-2 font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Payment captured (TEST mode)
              </div>
              <p className="mt-1 text-emerald-700/80">
                No real money was charged. This is a Razorpay test transaction.
              </p>
            </div>
            <dl className="space-y-2 rounded-lg border border-border bg-muted/40 p-4 text-sm">
              <Row label="Tour" value={confirmation.tourTitle} />
              <Row label="Travellers" value={String(confirmation.travellers)} />
              <Row label="Amount paid" value={formatINR(confirmation.amountInr)} />
              <Row label="Payment ID" value={confirmation.paymentId} mono />
              <Row label="Order ID" value={confirmation.orderId} mono />
              <Row label="Date" value={new Date(confirmation.createdAt).toLocaleString()} />
              {confirmation.simulated && <Row label="Mode" value="Simulated (offline fallback)" />}
            </dl>
            <DialogFooter>
              <Button
                className="w-full bg-accent text-accent-foreground hover:brightness-110"
                onClick={() => onOpenChange(false)}
              >
                Done
              </Button>
            </DialogFooter>
          </div>
        ) : (
          /* ---- Booking form ---- */
          <>
            {target && (
              <div className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
                <div className="font-semibold text-foreground">{target.title}</div>
                {target.places && (
                  <div className="mt-0.5 text-muted-foreground">{target.places}</div>
                )}
                {(target.nights || target.price) && (
                  <div className="mt-1 flex gap-3 text-xs font-semibold text-primary">
                    {target.nights && <span>{target.nights}</span>}
                    {target.price && <span>· {target.price}</span>}
                  </div>
                )}
              </div>
            )}

            <form className="space-y-4" onSubmit={handlePay}>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="bk-name">Name</Label>
                  <Input id="bk-name" name="bk-name" required placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bk-phone">Phone</Label>
                  <Input id="bk-phone" name="bk-phone" type="tel" required placeholder="+91 ..." />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bk-email">Email</Label>
                <Input
                  id="bk-email"
                  name="bk-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="bk-date">Travel Date</Label>
                  <Input id="bk-date" name="bk-date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bk-pax">Travellers</Label>
                  <Input
                    id="bk-pax"
                    name="bk-pax"
                    type="number"
                    min={1}
                    max={20}
                    value={travellers}
                    onChange={(e) =>
                      setTravellers(Math.max(1, Math.min(20, Number(e.target.value) || 1)))
                    }
                  />
                </div>
              </div>

              {/* Price summary */}
              <div className="rounded-lg border border-border bg-white p-3 text-sm">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>
                    {target?.price ?? "On Request"} × {travellers}
                  </span>
                  <span className="font-semibold text-foreground">{formatINR(total)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
                  <span className="font-bold text-foreground">Total payable</span>
                  <span className="font-display text-xl font-black text-primary">
                    {formatINR(total)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-primary/5 p-2.5 text-xs text-foreground/70">
                <Lock className="h-3.5 w-3.5 shrink-0 text-accent" />
                Demo / test mode — no real charge. Use card{" "}
                <code className="rounded bg-muted px-1 py-0.5">4111 1111 1111 1111</code>.
              </div>

              <DialogFooter>
                <Button
                  type="submit"
                  disabled={processing || total <= 0}
                  className="w-full bg-accent text-accent-foreground hover:brightness-110"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Processing…
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4" />
                      Pay {formatINR(total)} with Razorpay
                    </>
                  )}
                </Button>
              </DialogFooter>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Secured by Razorpay · 256-bit encryption
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <dt className="shrink-0 text-muted-foreground">{label}</dt>
      <dd className={`text-right font-medium text-foreground ${mono ? "font-mono text-xs" : ""}`}>
        {value}
      </dd>
    </div>
  );
}

/** Convenience helper for non-form toast actions (e.g. social links). */
export function notifyComingSoon(label: string) {
  toast.info(`${label} is coming soon`, {
    description: "We're polishing this page — check back shortly.",
  });
}

export function notifyContact() {
  toast.info("Reach us anytime", {
    description: "📞 +91-9999619235  ·  ✉️ info@traveltechhub.com",
  });
}

export { Mail, Phone };
