"use client";

import Reveal from "./Reveal";
import TestimonialCard from "./TestimonialCard";
import { CLARITY_CALL } from "@/lib/content";
import {
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Instagram,
  ArrowRight,
  Quote,
  CalendarCheck,
} from "lucide-react";

/**
 * Clarity Call — /clarity-call deep-dive (everything above the FAQ).
 * The FAQ and closing CTA are composed by the page.
 */
export default function ClarityCall() {
  return (
    <section
      id="clarity-call"
      className="relative py-20 md:py-28 bg-gradient-to-b from-ivory via-ivory-50 to-ivory overflow-hidden"
    >
      {/* soft glows */}
      <div
        aria-hidden
        className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-dawn-100/60 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-0 -right-32 h-[24rem] w-[24rem] rounded-full bg-mountain-100/50 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* ─────────────────────────────── header ─────────────────────────────── */}
        <Reveal>
          <div className="flex items-center gap-2 text-dawn-500">
            <Sparkles className="w-4 h-4" />
            <p className="text-xs uppercase tracking-[0.28em] font-medium">
              {CLARITY_CALL.eyebrow}
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-mountain-700 mt-4 leading-[1.05]">
            {CLARITY_CALL.heading}
          </h2>
          <p className="font-display text-2xl md:text-3xl text-dawn-600 mt-3 italic">
            {CLARITY_CALL.accent}
          </p>
          <p className="mt-5 text-mountain-500 text-sm md:text-base tracking-wide">
            {CLARITY_CALL.hook}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={CLARITY_CALL.ctaPrimaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 px-6 py-3.5 rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory font-medium shadow-soft transition-all duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              {CLARITY_CALL.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={CLARITY_CALL.ctaSecondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-mountain-600 hover:text-dawn-500 transition-colors"
            >
              <Instagram className="w-4 h-4" />
              {CLARITY_CALL.ctaSecondary}
            </a>
          </div>
        </Reveal>

        {/* ──────────────────────────── is this you ──────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-16 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                {CLARITY_CALL.isThisYouHeading}
              </p>
              <div className="mt-3 h-px w-12 bg-dawn-300" />
            </div>
            <div className="lg:col-span-7">
              <ul className="space-y-4">
                {CLARITY_CALL.isThisYou.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 font-display text-xl md:text-2xl text-mountain-700 leading-snug"
                  >
                    <CheckCircle2 className="w-5 h-5 text-dawn-500 mt-1.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-mountain-600 leading-relaxed">
                {CLARITY_CALL.isThisYouNote}
              </p>
            </div>
          </div>
        </Reveal>

        {/* ──────────────────────── what happens (3 steps) ─────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <MessageCircle className="w-4 h-4" />
              <h3 className="text-xs uppercase tracking-[0.24em] font-medium">
                {CLARITY_CALL.stepsHeading}
              </h3>
            </div>
          </Reveal>

          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {CLARITY_CALL.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="relative h-full p-7 rounded-2xl bg-ivory-50 border border-mountain-100 hover:border-dawn-300 hover:shadow-soft transition-all duration-500 overflow-hidden">
                  <span
                    aria-hidden
                    className="absolute -top-4 -right-2 font-display text-[110px] leading-none text-dawn-100 select-none"
                  >
                    {s.n}
                  </span>
                  <div className="relative">
                    <h4 className="font-display text-2xl text-mountain-700 leading-snug">
                      {s.title}
                    </h4>
                    <p className="mt-3 text-sm text-mountain-600 leading-relaxed">
                      {s.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ──────────────────────────── outcomes ──────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-24 max-w-3xl rounded-2xl bg-mountain-700 text-ivory p-8 md:p-10 shadow-soft">
            <h3 className="text-xs uppercase tracking-[0.24em] text-dawn-200 font-medium">
              {CLARITY_CALL.outcomesHeading}
            </h3>
            <ul className="mt-6 divide-y divide-mountain-600">
              {CLARITY_CALL.outcomes.map((m, i) => (
                <li
                  key={m}
                  className="flex items-baseline gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <span className="font-display text-dawn-200 text-sm tracking-widest w-6">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-lg md:text-xl text-ivory leading-snug">
                    {m}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* ─────────────────────────── testimonials ─────────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <Quote className="w-4 h-4" />
              <h3 className="text-xs uppercase tracking-[0.24em] font-medium">
                {CLARITY_CALL.testimonialsHeading}
              </h3>
            </div>
          </Reveal>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {CLARITY_CALL.testimonialIds.map((id, i) => (
              <Reveal key={id} delay={i * 0.06}>
                <TestimonialCard id={id} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* ──────────────────────────── how to book ──────────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <CalendarCheck className="w-4 h-4" />
              <h3 className="text-xs uppercase tracking-[0.24em] font-medium">
                {CLARITY_CALL.howToBookHeading}
              </h3>
            </div>
          </Reveal>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {CLARITY_CALL.howToBook.map((line, i) => (
              <Reveal key={line} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-gradient-to-br from-dawn-50 to-ivory-50 border border-dawn-200/60 p-7 hover:shadow-soft transition-all duration-500">
                  <p className="font-display text-3xl text-dawn-400 leading-none">
                    {i + 1}
                  </p>
                  <p className="mt-4 text-mountain-700 leading-relaxed">{line}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
