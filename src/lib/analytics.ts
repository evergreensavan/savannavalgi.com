/**
 * Site-wide analytics — typed event helpers.
 *
 * We use Google Analytics 4 (loaded via @next/third-parties in layout.tsx,
 * gated on the NEXT_PUBLIC_GA_ID env var). Vercel Web Analytics on the
 * free Hobby tier only supports page views — custom events require Pro
 * ($20/mo), so GA4 is the cheaper path here.
 *
 * Each event answers a specific question we'd actually ask:
 *   - whatsapp_click  → which CTA placements actually drive WhatsApp opens?
 *   - instagram_click → does IG work as an alt funnel? Which IG account?
 *   - offering_explored → which offering card on the homepage gets the most
 *                         "tell me more" curiosity?
 *   - read_full_story → who's deeply curious enough to leave the homepage
 *                       and read the long-form story page?
 *   - booking_form_submit → deepest intent signal (form actually submitted)
 *
 * Usage:
 *   import { trackWhatsappClick } from "@/lib/analytics";
 *   <a onClick={() => trackWhatsappClick({ location: "header", offering: "level_up" })} ... />
 *
 * All events are no-ops on the server, in dev, and when GA isn't loaded
 * (e.g. NEXT_PUBLIC_GA_ID isn't set on this environment, or an ad-blocker
 * is suppressing gtag). They never throw.
 */

// CTA locations across the site — closed enum so typos surface at compile
// time and Vercel/GA4 dashboards stay clean (no "header" + "Header" + "hdr"
// mess from string-literal drift).
export type CtaLocation =
  | "header" // desktop or mobile header pill
  | "hero_pill" // /level-up clickable date pill
  | "bottom_cta" // any page's closing CTA card
  | "offering_card" // homepage offerings grid card
  | "faq_tail" // soft line below the FAQ
  | "video_testimonials_tail" // CTA below the video grid
  | "booking_form" // CTA inside the contact/booking form
  | "footer" // footer "get in touch" links
  | "story_close"; // quiet line at the end of /story

// Which offering the click is associated with (for whatsapp_click).
// "general" = no specific offering attached (e.g. footer link).
export type OfferingKey =
  | "clarity_call"
  | "level_up"
  | "coaching" // 3-month 1:1
  | "spaces" // community gatherings
  | "general";

// Instagram has two distinct accounts that serve different purposes —
// tracking which one was clicked tells us where attention flows.
export type InstagramAccount = "savannavalgi" | "sitwithsavan";

// Minimal global declaration for window.gtag — added by @next/third-parties
// at runtime once GA4 loads. Marked optional so server-side calls compile.
declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string | number | boolean>,
    ) => void;
  }
}

/**
 * Low-level send. Safe to call from anywhere — silently no-ops if gtag
 * isn't present (SSR, dev-without-GA-ID, ad-blocker, etc).
 *
 * In development, also logs to the browser console so we can verify
 * instrumentation works without needing GA4 to be set up. The dev log is
 * stripped out of production bundles by Next's tree-shaker — it's gated
 * on a literal `process.env.NODE_ENV === "development"` check that
 * resolves to `false` at build time for prod.
 */
function sendEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;

  if (process.env.NODE_ENV === "development") {
    // Cyan tag, monospace, easy to spot in a noisy console.
    // eslint-disable-next-line no-console
    console.info(
      `%c[analytics]%c ${name}`,
      "color:#0ea5e9;font-weight:600",
      "color:inherit",
      params ?? {},
    );
  }

  if (typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, params);
  } catch {
    // Analytics must never break user experience. Swallow.
  }
}

// ─── Typed helpers — one per event in the taxonomy ─────────────────────────

export function trackWhatsappClick(params: {
  location: CtaLocation;
  offering: OfferingKey;
}): void {
  sendEvent("whatsapp_click", params);
}

export function trackInstagramClick(params: {
  location: CtaLocation;
  account: InstagramAccount;
}): void {
  sendEvent("instagram_click", params);
}

export function trackOfferingExplored(params: {
  offering: Exclude<OfferingKey, "general">;
}): void {
  sendEvent("offering_explored", params);
}

export function trackReadFullStory(): void {
  sendEvent("read_full_story");
}

export function trackBookingFormSubmit(params: {
  intent: "clarity_call" | "three_month_coaching";
}): void {
  sendEvent("booking_form_submit", params);
}
