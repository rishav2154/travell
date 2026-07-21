/* ============================================================
 * Razorpay demo integration (TEST / DEMO mode only)
 * ------------------------------------------------------------
 * This module opens the real Razorpay Checkout.js modal using a
 * public TEST key. No real money is ever charged — Razorpay's
 * test mode accepts cards like 4111 1111 1111 1111 and returns a
 * fake `payment_id` on success.
 *
 * If the Razorpay script fails to load (e.g. offline / blocked),
 * we fall back to a fully simulated success so the booking flow
 * still completes end-to-end in the demo.
 * ========================================================== */

/** Public Razorpay TEST key — safe to ship in client bundles. */
export const RAZORPAY_TEST_KEY_ID = "rzp_test_1DP5mmOlF5G5ag";

/** Shape of the booking we hand to Razorpay + persist locally. */
export type BookingDetails = {
  tourTitle: string;
  name: string;
  email: string;
  phone: string;
  travelDate: string;
  travellers: number;
  amountInr: number; // total in whole rupees
};

/** Result returned from `startRazorpayCheckout`. */
export type RazorpayResult =
  | { status: "success"; paymentId: string; signature: string; orderId: string; simulated: boolean }
  | { status: "cancelled" }
  | { status: "failed"; error: string };

/* Minimal typings for the global Razorpay object injected by checkout.js. */
interface RazorpayOptions {
  key: string;
  amount: number; // paise
  currency: string;
  name: string;
  description?: string;
  image?: string;
  prefill?: { name: string; email: string; contact: string };
  notes?: Record<string, string>;
  theme?: { color: string };
  order_id?: string;
  handler: (response: RazorpayResponse) => void;
  modal?: { ondismiss: () => void; escape?: boolean; backdropclose?: boolean };
}
interface RazorpayResponse {
  razorpay_payment_id?: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}
interface RazorpayInstance {
  open: () => void;
  on?: (event: string, handler: (resp: unknown) => void) => void;
}
interface RazorpayGlobal {
  new (options: RazorpayOptions): RazorpayInstance;
  Checkout?: { open: (o: RazorpayOptions) => void };
}
declare global {
  interface Window {
    Razorpay?: RazorpayGlobal;
  }
}

const SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";
let scriptPromise: Promise<void> | null = null;

/** Inject the Razorpay checkout.js script once, memoized. */
export function loadRazorpayScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("SSR"));
  if (window.Razorpay) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (existing) {
      if (window.Razorpay) return resolve();
      existing.addEventListener("load", () =>
        window.Razorpay ? resolve() : reject(new Error("Razorpay not available")),
      );
      existing.addEventListener("error", () => reject(new Error("Failed to load Razorpay")));
      return;
    }
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => (window.Razorpay ? resolve() : reject(new Error("Razorpay not available")));
    s.onerror = () => reject(new Error("Failed to load Razorpay"));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

/** Format rupees as ₹ with Indian grouping. */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Generate a short pseudo order id for the demo (no backend needed). */
function demoOrderId(): string {
  return `order_demo_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Open the Razorpay checkout modal in TEST mode.
 * Resolves with a success/cancelled/failed result. If the script
 * cannot be loaded, we simulate a successful test payment so the
 * demo booking flow still completes.
 */
export async function startRazorpayCheckout(details: BookingDetails): Promise<RazorpayResult> {
  const amountPaise = Math.max(1, Math.round(details.amountInr) * 100);
  const orderId = demoOrderId();

  try {
    await loadRazorpayScript();
  } catch (err) {
    // Offline / blocked — simulate a successful demo payment.
    return simulateSuccess(details, orderId);
  }

  if (!window.Razorpay) {
    return simulateSuccess(details, orderId);
  }

  return new Promise<RazorpayResult>((resolve) => {
    let settled = false;
    const options: RazorpayOptions = {
      key: RAZORPAY_TEST_KEY_ID,
      amount: amountPaise,
      currency: "INR",
      name: "Travel Tech Hub",
      description: `Booking: ${details.tourTitle}`,
      image: "/favicon.ico",
      order_id: orderId,
      prefill: {
        name: details.name,
        email: details.email,
        contact: details.phone,
      },
      notes: {
        tour: details.tourTitle,
        travel_date: details.travelDate,
        travellers: String(details.travellers),
        mode: "DEMO / TEST",
      },
      theme: { color: "#b8860b" },
      handler: (response) => {
        settled = true;
        resolve({
          status: "success",
          paymentId: response.razorpay_payment_id ?? `pay_demo_${Date.now()}`,
          signature: response.razorpay_signature ?? "demo_signature",
          orderId: response.razorpay_order_id ?? orderId,
          simulated: false,
        });
      },
      modal: {
        ondismiss: () => {
          if (!settled) resolve({ status: "cancelled" });
        },
        escape: true,
        backdropclose: false,
      },
    };

    try {
      const RazorpayCtor = window.Razorpay;
      if (!RazorpayCtor) {
        resolve(simulateSuccess(details, orderId));
        return;
      }
      const rzp = new RazorpayCtor(options);
      rzp.open();
    } catch {
      resolve(simulateSuccess(details, orderId));
    }
  });
}

/** Fallback: simulate a successful test payment when Razorpay can't load. */
function simulateSuccess(details: BookingDetails, orderId: string): RazorpayResult {
  return {
    status: "success",
    paymentId: `pay_demo_${Date.now().toString(36)}`,
    signature: "demo_signature",
    orderId,
    simulated: true,
  };
}

/** Persist a confirmed booking to localStorage so users can view it later. */
export type StoredBooking = BookingDetails & {
  paymentId: string;
  orderId: string;
  createdAt: string;
  simulated: boolean;
};

export function saveBooking(booking: StoredBooking): void {
  if (typeof window === "undefined") return;
  try {
    const key = "tth_bookings";
    const existing: StoredBooking[] = JSON.parse(localStorage.getItem(key) ?? "[]");
    existing.unshift(booking);
    localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
  } catch {
    /* ignore quota / parse errors in demo */
  }
}
