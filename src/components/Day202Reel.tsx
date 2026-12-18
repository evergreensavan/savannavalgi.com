"use client";

import { ExternalLink, Instagram } from "lucide-react";
import Reveal from "./Reveal";
import { DAY_202_REEL } from "@/lib/content";

export default function Day202Reel() {
  return (
    <section id="day-202" className="py-16 md:py-24 bg-ivory-50">
      <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
            {DAY_202_REEL.eyebrow}
          </p>
          <h2 className="font-display text-2xl md:text-4xl text-mountain-700 mt-4 leading-snug">
            &ldquo;{DAY_202_REEL.heading}&rdquo;
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <a
            href={DAY_202_REEL.reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Watch the Day 202 Reel on Instagram"
            className="group relative mt-10 mx-auto block w-full max-w-xs aspect-[9/16] overflow-hidden rounded-2xl border border-mountain-100 bg-mountain-800 shadow-soft"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={DAY_202_REEL.posterSrc}
              alt={DAY_202_REEL.posterAlt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ivory/85 backdrop-blur-sm grid place-items-center">
              <Instagram className="w-4 h-4 text-mountain-700" aria-hidden />
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.12}>
          <a
            href={DAY_202_REEL.linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 text-sm text-mountain-600 hover:text-dawn-500 underline underline-offset-4 decoration-mountain-200 hover:decoration-dawn-300 transition-colors"
          >
            {DAY_202_REEL.linkLabel}
            <ExternalLink className="w-3.5 h-3.5" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
