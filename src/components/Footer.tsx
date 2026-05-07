"use client";

import { Instagram, Mail, Phone } from "lucide-react";
import { SITE } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-mountain-800 text-ivory/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-2xl text-ivory">{SITE.brand}</p>
          <p className="text-xs uppercase tracking-[0.18em] text-dawn-300 mt-1">
            {SITE.tagline}
          </p>
          <p className="mt-6 text-sm leading-relaxed text-ivory/65 max-w-sm">
            A 21-day Vipassana-rooted immersion to build clarity, lasting habits,
            and the freedom of an inner vacation amidst city life.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-dawn-300">
            Explore
          </p>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li>
              <a className="hover:text-dawn-300" href="#about">
                The Practice
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="#curriculum">
                Curriculum
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="#teacher">
                Teacher
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="#pricing">
                Pricing
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="#faq">
                FAQ
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="#register">
                Reserve a seat
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-dawn-300">
            Get in touch
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Mail size={15} className="text-dawn-300" />
              <a className="hover:text-dawn-300" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={15} className="text-dawn-300" />
              <span>{SITE.whatsapp}</span>
            </li>
            <li className="flex items-center gap-3">
              <Instagram size={15} className="text-dawn-300" />
              <a
                className="hover:text-dawn-300"
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE.instagramHandle}
              </a>
            </li>
          </ul>

          <a
            href={SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-7 items-center justify-center rounded-full bg-dawn-500 hover:bg-dawn-400 text-ivory px-5 py-2.5 text-sm transition-colors"
          >
            Book a 15-min call
          </a>
        </div>
      </div>

      <div className="border-t border-mountain-600/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-ivory/55">
          <p>
            © {year} {SITE.brand}. Held with care in the Himalayas.
          </p>
          <p className="italic">
            Built for the city-tired soul.
          </p>
        </div>
      </div>
    </footer>
  );
}
