"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/content";

const NAV = [
  { href: "#about", label: "The Practice" },
  { href: "#curriculum", label: "Curriculum" },
  { href: "#teacher", label: "Teacher" },
  { href: "#venue", label: "Venue" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
          href="#top"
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

        <ul className="hidden lg:flex items-center gap-8 text-sm">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="text-mountain-600 hover:text-dawn-500 transition-colors"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#register"
          className="hidden lg:inline-flex items-center gap-2 rounded-full bg-mountain-700 hover:bg-dawn-500 transition-colors text-ivory px-5 py-2.5 text-sm tracking-wide"
        >
          Reserve a seat
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 -mr-2 text-mountain-700"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 bg-ivory/95 backdrop-blur-md ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4 border-t border-mountain-100">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-mountain-600"
              >
                {n.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#register"
              onClick={() => setOpen(false)}
              className="inline-flex w-full justify-center rounded-full bg-mountain-700 text-ivory px-5 py-2.5 text-sm"
            >
              Reserve a seat
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
