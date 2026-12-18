"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ExternalLink, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/content";
import { trackWhatsappClick, type OfferingKey } from "@/lib/analytics";

/**
 * Nav link shape.
 *
 * - `href`            destination (always absolute "/#anchor" so it works
 *                     from /clarity-call and /level-up too)
 * - `label`           text to display
 * - `children`        if present, this becomes a dropdown trigger; the
 *                     parent `href` is still followed if you click the
 *                     label itself (or it just opens the dropdown on
 *                     hover for desktop / tap for mobile)
 * - `external`        opens in a new tab + adds the small arrow icon
 *                     (used for the WhatsApp child link)
 * - `note`            small uppercase price/format hint shown next to
 *                     the dropdown item label
 */
type NavItem = {
  href: string;
  label: string;
  external?: boolean;
  note?: string;
  children?: NavItem[];
};

// All in-site nav links use absolute "/#anchor" URLs (not bare "#anchor")
// so they work consistently from every route — the homepage, /clarity-call,
// and /level-up. Browsers correctly smooth-scroll within the same page and
// navigate-then-scroll across pages.
const NAV: NavItem[] = [
  { href: "/#story", label: "My story" },
  {
    href: "/#offerings",
    label: "What I offer",
    children: [
      { href: "/clarity-call", label: "Clarity Call" },
      { href: "/level-up", label: "21-Day Level Up" },
      { href: "/coaching", label: "3-Month 1:1 Coaching" },
    ],
  },
  { href: "/#testimonials", label: "Voices" },
  { href: "/spaces", label: "Spaces" },
  { href: "/#notes", label: "Notes" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

/**
 * Header CTA shape — one entry per route.
 *
 * The visitor's *intent* depends on which page they're reading. A blanket
 * "Book a Clarity Call" button felt mismatched on the deep-dive pages
 * (someone on /level-up has already chosen Level Up — give them the
 * matching action, not a generic clarity-call funnel). So we resolve the
 * CTA per-route via usePathname() below.
 *
 * `external: true` opens in a new tab + adds the WhatsApp/IG arrow icon
 * styling (handled at render-time).
 *
 * Note: header CTA is desktop-only. On mobile, each page surfaces its
 * own contextual CTA inline (e.g. the clickable date pill on /level-up).
 */
type HeaderCta = { label: string; href: string; external?: boolean };

const ROUTE_CTAS: Record<string, HeaderCta> = {
  // Dedicated 21-Day Level Up page → direct WhatsApp claim, prefilled
  // with the cohort the visitor is reading about.
  "/level-up": {
    label: "Reserve my spot",
    href: "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20join%20the%20June%201%20Level%20Up%20cohort.",
    external: true,
  },
  // 3-Month 1:1 Coaching page → matches the page's own primary CTA tone.
  "/coaching": {
    label: "Apply for 1:1 coaching",
    href: "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20apply%20for%20the%203-month%201%3A1%20discovery%20call.",
    external: true,
  },
  // Clarity Call page → straight to WhatsApp with the matching prefill,
  // not /#offerings (they've already chosen Clarity Call).
  "/clarity-call": {
    label: "Book a Clarity Call",
    href: "https://wa.me/918762352136?text=Hi%20Savan%2C%20I%27d%20like%20to%20book%20a%20Clarity%20Call.",
    external: true,
  },
  // Spaces page is community / event-led, not a coaching offering — so
  // the CTA matches the page's own primary action.
  "/spaces": {
    label: "Join the WhatsApp community",
    href: "https://chat.whatsapp.com/Ex2F7TusmnU0iFvRrbfkEv",
    external: true,
  },
};

const DEFAULT_CTA: HeaderCta = {
  label: "Book a Clarity Call",
  href: "/#offerings",
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Page-aware CTA. usePathname() returns null briefly during the very
  // first render in some edge-cases — we fall through to the default.
  const pathname = usePathname();
  const cta = (pathname && ROUTE_CTAS[pathname]) || DEFAULT_CTA;

  // Which top-level nav item has its dropdown open. Single value (string |
  // null) — only one dropdown can be open at a time. We track this for
  // BOTH desktop hover and mobile tap so the same NAV array drives both.
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Hover intent timer — gives a small grace window when moving the
  // cursor between the trigger and the dropdown panel so the menu doesn't
  // close mid-traverse.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close any open dropdown on Escape (desktop convention, helps a11y).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/85 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
        <a
          href="/"
          className="flex flex-col leading-none group"
          aria-label="Home"
        >
          <span className="font-display text-xl md:text-2xl text-mountain-700 tracking-wide">
            {SITE.brand}
          </span>
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-dawn-500/90 mt-0.5">
            {SITE.tagline}
          </span>
        </a>

        {/* DESKTOP NAV */}
        <ul className="hidden lg:flex items-center gap-8 text-sm">
          {NAV.map((n) => {
            const hasChildren = n.children && n.children.length > 0;
            const isOpen = openDropdown === n.label;

            // Plain link — no dropdown.
            if (!hasChildren) {
              return (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className="text-mountain-600 hover:text-dawn-500 transition-colors"
                  >
                    {n.label}
                  </a>
                </li>
              );
            }

            // Dropdown trigger — opens on hover, also clickable to scroll
            // to the section (so people who already use it as "scroll to
            // offerings" don't lose that behaviour).
            return (
              <li
                key={n.label}
                className="relative"
                onMouseEnter={() => {
                  cancelClose();
                  setOpenDropdown(n.label);
                }}
                onMouseLeave={scheduleClose}
              >
                <a
                  href={n.href}
                  className="inline-flex items-center gap-1 text-mountain-600 hover:text-dawn-500 transition-colors"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                >
                  {n.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </a>

                {/* Panel */}
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 transition-all duration-200 ${
                    isOpen
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-1"
                  }`}
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                >
                  <ul className="bg-ivory rounded-2xl shadow-soft border border-mountain-100 overflow-hidden">
                    {n.children!.map((c) => (
                      <li key={c.label}>
                        <a
                          href={c.href}
                          target={c.external ? "_blank" : undefined}
                          rel={c.external ? "noopener noreferrer" : undefined}
                          className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-dawn-50/60 transition-colors group"
                          onClick={() => setOpenDropdown(null)}
                        >
                          <span className="flex flex-col">
                            <span className="font-display text-base text-mountain-700 group-hover:text-dawn-600 transition-colors leading-tight">
                              {c.label}
                            </span>
                            {c.note && (
                              <span className="text-[10px] uppercase tracking-[0.18em] text-mountain-500 mt-1">
                                {c.note}
                              </span>
                            )}
                          </span>
                          {c.external && (
                            <ExternalLink
                              className="w-3.5 h-3.5 mt-1.5 text-mountain-400 group-hover:text-dawn-500 flex-none transition-colors"
                              aria-hidden
                            />
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Right cluster — desktop shows the full solid CTA; mobile
            shows a quiet outline-pill "Book →" alongside the hamburger.
            The mobile pill is deliberately understated (no fill, subtle
            border) so it doesn't compete visually with the primary
            action on the page itself (e.g. the bold dawn-500 date pill
            on /level-up). It's a "if you already know what you want"
            shortcut, not the primary call. */}
        <div className="flex items-center gap-2">
          {/* Desktop CTA (lg+) — full label, solid pill */}
          <a
            href={cta.href}
            target={cta.external ? "_blank" : undefined}
            rel={cta.external ? "noopener noreferrer" : undefined}
            className="hidden lg:inline-flex items-center gap-2 rounded-full bg-mountain-700 hover:bg-dawn-500 transition-colors text-ivory px-5 py-2.5 text-sm tracking-wide"
          >
            {cta.label}
            {cta.external && (
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden />
            )}
          </a>

          {/* Mobile CTA (below lg) — small solid pill, "Book →".
              Same color treatment as the desktop CTA (dark mountain on
              ivory text, dawn-500 on hover) so the brand action looks
              consistent across breakpoints — just sized down to fit. */}
          <a
            href={cta.href}
            target={cta.external ? "_blank" : undefined}
            rel={cta.external ? "noopener noreferrer" : undefined}
            className="group lg:hidden inline-flex items-center gap-1 rounded-full bg-mountain-700 hover:bg-dawn-500 transition-colors text-ivory px-3.5 py-1 text-xs font-medium tracking-wide"
          >
            Book
            <ArrowRight
              className="w-3 h-3 opacity-80 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 -mr-2 text-mountain-700"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAV */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 bg-ivory/95 backdrop-blur-md ${
          open ? "max-h-[36rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4 border-t border-mountain-100">
          {NAV.map((n) => {
            const hasChildren = n.children && n.children.length > 0;
            const isOpen = openDropdown === n.label;

            if (!hasChildren) {
              return (
                <li key={n.label}>
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-mountain-600"
                  >
                    {n.label}
                  </a>
                </li>
              );
            }

            // Mobile accordion — tap parent to expand/collapse children.
            // Children are rendered inline (not floating panel) since we
            // already have vertical scroll real-estate.
            return (
              <li key={n.label}>
                <button
                  type="button"
                  className="w-full flex items-center justify-between py-2 text-mountain-600"
                  onClick={() => setOpenDropdown(isOpen ? null : n.label)}
                  aria-expanded={isOpen}
                >
                  <span>{n.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  />
                </button>
                <div
                  className={`overflow-hidden transition-[max-height,opacity] duration-200 ${
                    isOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <ul className="pl-3 ml-1 border-l border-mountain-200/60 my-1">
                    {n.children!.map((c) => (
                      <li key={c.label}>
                        <a
                          href={c.href}
                          target={c.external ? "_blank" : undefined}
                          rel={c.external ? "noopener noreferrer" : undefined}
                          onClick={() => {
                            setOpen(false);
                            setOpenDropdown(null);
                          }}
                          className="flex items-start justify-between gap-2 py-2 pr-1"
                        >
                          <span className="flex flex-col">
                            <span className="text-mountain-700 leading-tight">
                              {c.label}
                            </span>
                            {c.note && (
                              <span className="text-[10px] uppercase tracking-[0.18em] text-mountain-500 mt-0.5">
                                {c.note}
                              </span>
                            )}
                          </span>
                          {c.external && (
                            <ExternalLink
                              className="w-3.5 h-3.5 mt-1 text-mountain-400 flex-none"
                              aria-hidden
                            />
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
          <li className="pt-2">
            <a
              href={cta.href}
              target={cta.external ? "_blank" : undefined}
              rel={cta.external ? "noopener noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="inline-flex w-full justify-center items-center gap-2 rounded-full bg-mountain-700 text-ivory px-5 py-2.5 text-sm"
            >
              {cta.label}
              {cta.external && (
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden />
              )}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
