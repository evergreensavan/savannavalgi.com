"use client";

import { ExternalLink, Instagram } from "lucide-react";
import Reveal from "./Reveal";
import InstagramEmbed from "./InstagramEmbed";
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
          {DAY_202_REEL.reelUrl ? (
            <div className="mt-10 flex justify-center">
              <InstagramEmbed url={DAY_202_REEL.reelUrl} />
            </div>
          ) : (
            <a
              href={DAY_202_REEL.linkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 mx-auto flex max-w-sm aspect-[4/5] flex-col items-center justify-center gap-3 rounded-2xl border border-mountain-100 bg-gradient-to-br from-mountain-50 to-dawn-50 text-mountain-600 shadow-soft hover:border-dawn-300 transition-colors"
            >
              <Instagram className="w-8 h-8 text-dawn-500" aria-hidden />
              <span className="font-display text-xl">Day 202</span>
              <span className="text-[11px] uppercase tracking-[0.22em] text-mountain-500">
                Watch on Instagram
              </span>
            </a>
          )}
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
