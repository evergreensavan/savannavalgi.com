"use client";

import { Phone } from "lucide-react";
import Reveal from "./Reveal";
import { SITE } from "@/lib/content";

export default function CallCTA() {
  return (
    <section className="py-20 md:py-28 bg-dawn-100/60 grain relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <p className="text-xs md:text-sm uppercase tracking-[0.28em] text-dawn-600 font-medium">
            A free, unhurried 15-minute call
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-mountain-700 mt-4 leading-tight">
            Not sure if this is right for you?{" "}
            <span className="text-dawn-500 italic font-normal">
              Let&apos;s find out together.
            </span>
          </h2>
          <p className="mt-6 text-mountain-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Choosing your immersion is a real decision. If your heart is curious
            and your mind needs clarity — book a free call with Savan. No
            pressure, no pitch. Just a real conversation.
          </p>
          <a
            href={SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory px-8 py-4 text-sm md:text-base tracking-wide transition-colors"
          >
            <Phone size={18} />
            Book your 15-min call
          </a>
        </Reveal>
      </div>
    </section>
  );
}
