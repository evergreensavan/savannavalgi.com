"use client";

import { Instagram, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/content";
import { trackWhatsappClick, trackInstagramClick } from "@/lib/analytics";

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
            I&apos;m not a teacher. I hold space for people to pause, reflect, and
            find the next clear step — through Clarity Calls and 1:1 coaching.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-dawn-300">
            Explore
          </p>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li>
              <a className="hover:text-dawn-300" href="/#story">
                My story
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="/#offerings">
                What I offer
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="/#why">
                Why work with me
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="/#faq">
                FAQ
              </a>
            </li>
            <li>
              <a className="hover:text-dawn-300" href="/#contact">
                Book a Clarity Call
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
              <MessageCircle size={15} className="text-dawn-300" />
              <a
                className="hover:text-dawn-300"
                href={SITE.whatsappUrlGeneral}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp · {SITE.whatsappDisplay}
              </a>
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
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-7 items-center justify-center rounded-full bg-dawn-500 hover:bg-dawn-400 text-ivory px-5 py-2.5 text-sm transition-colors"
          >
            DM &quot;{SITE.dmKeyword}&quot; on Instagram
          </a>
        </div>
      </div>

      <div className="border-t border-mountain-600/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-ivory/55">
          <p>
            © {year} {SITE.brand}. Held with care.
          </p>
          <p className="italic">I&apos;m still learning. So is everyone.</p>
        </div>
      </div>
    </footer>
  );
}
