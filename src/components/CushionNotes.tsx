"use client";

import Reveal from "./Reveal";
import { CUSHION_NOTES } from "@/lib/content";
import { Quote, ArrowUpRight } from "lucide-react";

export default function CushionNotes() {
  return (
    <section
      id="notes"
      className="relative py-20 md:py-28 bg-gradient-to-b from-mountain-50 via-ivory to-ivory overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -top-32 right-1/3 h-[22rem] w-[22rem] rounded-full bg-dawn-100/60 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
        {/* ─────────────── header ─────────────── */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
              {CUSHION_NOTES.eyebrow}
            </p>
            <h2 className="font-display text-4xl md:text-6xl text-mountain-700 mt-4 leading-[1.05]">
              {CUSHION_NOTES.heading}
            </h2>
            <p className="font-display text-xl md:text-2xl text-dawn-600 mt-3 italic">
              {CUSHION_NOTES.accent}
            </p>
            <p className="mt-6 text-mountain-600 leading-relaxed max-w-xl mx-auto">
              {CUSHION_NOTES.body}
            </p>
          </div>
        </Reveal>

        {/* ─────────────── quote wall (masonry via CSS columns) ─────────────── */}
        <div className="mt-16 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {CUSHION_NOTES.notes.map((n, i) => (
            <Reveal key={`${n.day}-${i}`} delay={(i % 3) * 0.05}>
              <figure className="group mb-5 break-inside-avoid rounded-2xl bg-ivory-50 border border-mountain-100 hover:border-dawn-300 hover:shadow-soft transition-all duration-500 p-6 md:p-7 relative">
                <Quote
                  aria-hidden
                  className="absolute top-5 right-5 w-5 h-5 text-dawn-200 group-hover:text-dawn-300 transition-colors"
                />
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-dawn-500 font-medium">
                    {n.day}
                  </span>
                  <span className="text-mountain-200">·</span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-mountain-400">
                    {n.tag}
                  </span>
                </div>
                <blockquote className="mt-4 font-display text-lg md:text-xl text-mountain-700 leading-snug">
                  &ldquo;{n.text}&rdquo;
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* ─────────────── footer CTA ─────────────── */}
        <Reveal delay={0.1}>
          <div className="mt-14 text-center">
            <a
              href={CUSHION_NOTES.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory px-6 py-3.5 text-sm tracking-wide transition-colors"
            >
              {CUSHION_NOTES.ctaLabel}
              <ArrowUpRight size={14} />
            </a>
            <p className="mt-4 text-mountain-400 text-xs italic">
              The practice is real. So is life. Some days I miss too.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
