"use client";

import { ExternalLink, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import InlineVideo from "./InlineVideo";
import TestimonialCard from "./TestimonialCard";
import {
  VIDEO_TESTIMONIALS,
  HOME_TESTIMONIAL_IDS,
  SITE,
} from "@/lib/content";

/**
 * VideoTestimonials — "In their own voice."
 *
 * Written quotes (no names) come first, then the 2020 video reflections.
 *
 * Each testimonial renders as a polaroid-style card matching the aesthetic
 * of the story photos: rounded ivory frame, soft shadow, dawn-coral play
 * button overlay, small uppercase caption strip.
 *
 * The MP4 is hosted by us (under /public/videos), so tapping play swaps
 * the still for a native <video> element with controls — no Instagram
 * chrome, no redirect off-site. The caption still links to the original
 * post on IG for visitors who want to like / comment over there.
 */
export default function VideoTestimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-mountain-700 text-ivory relative overflow-hidden"
    >
      {/* Ambient glows to match the rest of the dark sections */}
      <div
        aria-hidden
        className="absolute -top-40 -left-20 w-96 h-96 rounded-full bg-dawn-500/20 blur-[100px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -right-20 w-96 h-96 rounded-full bg-mountain-300/20 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-300 font-medium">
            From the people I&apos;ve sat with
          </p>
          <h2 className="font-display text-4xl md:text-5xl mt-4 leading-tight">
            In their own{" "}
            <span className="italic text-dawn-300 font-normal">voice.</span>
          </h2>
          <p className="mt-5 text-mountain-100/80 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            In their own words. Names removed for privacy.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HOME_TESTIMONIAL_IDS.map((id, i) => (
            <Reveal key={id} delay={i * 0.05}>
              <TestimonialCard id={id} tone="dark" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 text-center">
          <h3 className="text-xs uppercase tracking-[0.28em] text-dawn-300 font-medium">
            From earlier coaching work (2020)
          </h3>
        </Reveal>

        {/* Cards — responsive layout:
              - Mobile (<sm): horizontal swipe carousel with scroll-snap.
                Each card takes ~80% viewport width with the next one
                peeking at the right edge to signal "swipe for more."
              - sm and up: 2-column grid (the cards' 4:5 aspect makes 2
                columns the right balance for tablet+ widths).
            The "Swipe →" hint only renders on mobile, fades out once any
            scroll has happened (CSS-only, no JS state). */}
        <div className="mt-10">
          {/* MOBILE: swipe carousel */}
          <div className="sm:hidden -mx-6 px-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide flex gap-4 pb-2">
            {VIDEO_TESTIMONIALS.map((v, i) => (
              <figure
                key={v.shortcode}
                className="snap-center shrink-0 w-[80%] max-w-sm"
              >
                <InlineVideo
                  videoSrc={v.src}
                  poster={v.poster}
                  posterAlt={v.posterAlt}
                  aspectClass="aspect-[4/5]"
                  variant="voice"
                />
                <figcaption className="mt-3 px-1 flex flex-col items-center gap-1.5 text-center">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-mountain-100/85">
                    {v.caption}
                  </span>
                  <a
                    href={v.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-mountain-100/55 hover:text-dawn-300 transition-colors"
                  >
                    view on instagram
                    <ExternalLink className="w-3 h-3 flex-none" aria-hidden />
                  </a>
                </figcaption>
                {/* keep delay var alive in case we re-add Reveal animation */}
                <span className="hidden" aria-hidden>{i}</span>
              </figure>
            ))}
            {/* Trailing spacer — gives the last card breathing room on the
                right edge so it can fully snap-center without bumping the
                viewport edge. */}
            <span className="shrink-0 w-2" aria-hidden />
          </div>

          {/* Mobile-only "swipe" affordance — small chevron + label,
              positioned just below the carousel. Quiet but clear. */}
          <div className="sm:hidden mt-3 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-mountain-100/55">
            <span>Swipe</span>
            <ChevronRight className="w-3 h-3" aria-hidden />
          </div>

          {/* TABLET / DESKTOP: original 2-column grid */}
          <div className="hidden sm:grid gap-8 sm:grid-cols-2 md:gap-10 lg:gap-12">
            {VIDEO_TESTIMONIALS.map((v, i) => (
              <Reveal key={v.shortcode} delay={i * 0.06}>
                <figure className="mx-auto w-full max-w-sm">
                  <InlineVideo
                    videoSrc={v.src}
                    poster={v.poster}
                    posterAlt={v.posterAlt}
                    aspectClass="aspect-[4/5]"
                    variant="voice"
                  />
                  <figcaption className="mt-3 px-1 flex flex-col items-center gap-1.5 text-center">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-mountain-100/85">
                      {v.caption}
                    </span>
                    <a
                      href={v.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-mountain-100/55 hover:text-dawn-300 transition-colors"
                    >
                      view on instagram
                      <ExternalLink className="w-3 h-3 flex-none" aria-hidden />
                    </a>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Soft "if this resonates" exit-ramp at the moment of peak proof.
            Lower-pressure than a button — a sentence with the WhatsApp
            link inline. Lives BEFORE the IG fallback so the WhatsApp path
            stays primary and IG stays secondary. */}
        <Reveal className="text-center mt-16" delay={0.05}>
          <p className="text-mountain-100 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            Resonating with what they&apos;re saying?{" "}
            <a
              href={SITE.whatsappUrlClarity}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dawn-300 hover:text-dawn-200 underline underline-offset-4 decoration-dawn-300/40 hover:decoration-dawn-300 transition-colors"
            >
              Send me a quick WhatsApp →
            </a>
          </p>
        </Reveal>

        <Reveal className="text-center mt-6" delay={0.12}>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.24em] text-mountain-100/55 hover:text-dawn-300 transition-colors"
          >
            More on Instagram · {SITE.instagramHandle}
            <ExternalLink className="w-3 h-3" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
