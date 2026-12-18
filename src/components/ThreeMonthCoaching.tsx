"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import TestimonialCard from "./TestimonialCard";
import { CHECKIN_STRIP, THREE_MONTH } from "@/lib/content";
import {
  Mountain,
  CalendarClock,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  Instagram,
  ListChecks,
  MessageCircle,
} from "lucide-react";

/**
 * 3-Month 1:1 Coaching — /coaching deep-dive (everything above the FAQ).
 * The FAQ and closing CTA are composed by the page. Never show a price.
 */
export default function ThreeMonthCoaching() {
  return (
    <section
      id="coaching"
      className="relative py-20 md:py-28 bg-gradient-to-b from-ivory via-ivory-50 to-ivory overflow-hidden"
    >
      {/* soft glows — same palette as siblings */}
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
            <Mountain className="w-4 h-4" />
            <p className="text-xs uppercase tracking-[0.28em] font-medium">
              {THREE_MONTH.eyebrow}
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-mountain-700 mt-4 leading-[1.05]">
            {THREE_MONTH.heading}
          </h2>
          <p className="font-display text-2xl md:text-3xl text-dawn-600 mt-3 italic">
            {THREE_MONTH.accent}
          </p>
          <p className="mt-5 text-mountain-500 text-sm md:text-base tracking-wide">
            {THREE_MONTH.hook}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href={THREE_MONTH.ctaPrimaryHref}
              className="inline-flex w-fit items-center gap-2 px-6 py-3.5 rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory font-medium shadow-soft transition-all duration-300 hover:-translate-y-0.5"
            >
              {THREE_MONTH.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={THREE_MONTH.ctaSecondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-mountain-600 hover:text-dawn-500 transition-colors"
            >
              <Instagram className="w-4 h-4" />
              {THREE_MONTH.ctaSecondary}
            </a>
          </div>
        </Reveal>

        {/* ──────────────────────────── is this you ──────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-16 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                {THREE_MONTH.isThisYouHeading}
              </p>
              <div className="mt-3 h-px w-12 bg-dawn-300" />
            </div>
            <ul className="lg:col-span-7 space-y-4">
              {THREE_MONTH.isThisYou.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 font-display text-xl md:text-2xl text-mountain-700 leading-snug"
                >
                  <CheckCircle2 className="w-5 h-5 text-dawn-500 mt-1.5 shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* ─────────────────────────── why three months ─────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-20 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <h3 className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                {THREE_MONTH.whyHeading}
              </h3>
              <div className="mt-3 h-px w-12 bg-dawn-300" />
            </div>
            <p className="lg:col-span-7 font-display text-xl md:text-2xl text-mountain-700 leading-snug">
              {THREE_MONTH.whyBody}
            </p>
          </div>
        </Reveal>

        {/* ──────────────────────── what we work on (6 steps) ─────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <CalendarClock className="w-4 h-4" />
              <h3 className="text-xs uppercase tracking-[0.24em] font-medium">
                {THREE_MONTH.stepsHeading}
              </h3>
            </div>
          </Reveal>

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {THREE_MONTH.steps.map((s, i) => (
              <Reveal key={s.n} delay={(i % 3) * 0.06}>
                <div className="relative h-full p-7 rounded-2xl bg-ivory-50 border border-mountain-100 hover:border-dawn-300 hover:shadow-soft transition-all duration-500 overflow-hidden">
                  <span
                    aria-hidden
                    className="absolute -top-4 -right-2 font-display text-[110px] leading-none text-dawn-100 select-none"
                  >
                    {s.n}
                  </span>
                  <div className="relative">
                    <h4 className="font-display text-xl md:text-2xl text-mountain-700 leading-snug">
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

        {/* ──────────────────────────── what's included ──────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-24 max-w-3xl rounded-2xl bg-gradient-to-br from-dawn-50 to-ivory-50 border border-dawn-200/60 p-8 md:p-10">
            <div className="flex items-center gap-3 text-dawn-500">
              <ListChecks className="w-4 h-4" />
              <h3 className="text-xs uppercase tracking-[0.24em] font-medium">
                {THREE_MONTH.includedHeading}
              </h3>
            </div>
            <ul className="mt-6 space-y-3">
              {THREE_MONTH.included.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-mountain-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-dawn-500 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* ──────────────────────── daily check-ins strip ──────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <MessageCircle className="w-4 h-4" />
              <h3 className="text-xs uppercase tracking-[0.24em] font-medium">
                {THREE_MONTH.checkinsHeading}
              </h3>
            </div>
          </Reveal>

          <div className="mt-8 max-w-3xl grid gap-5">
            <Reveal>
              <div className="rounded-2xl bg-sage-100/60 border border-sage-200 p-6 md:p-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-sage-400 font-medium">
                  {CHECKIN_STRIP.label}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {CHECKIN_STRIP.bubbles.map((b) => (
                    <p
                      key={b}
                      className="rounded-2xl rounded-bl-sm bg-ivory-50 border border-sage-200 px-4 py-2.5 text-sm md:text-base text-mountain-700 shadow-soft"
                    >
                      {b}
                    </p>
                  ))}
                </div>
                <p className="mt-5 text-sm text-mountain-600 italic">
                  {CHECKIN_STRIP.caption}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <TestimonialCard id="t5" />
            </Reveal>
          </div>
        </div>

        {/* ──────────────────────────── outcomes ──────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-24 max-w-3xl rounded-2xl bg-mountain-700 text-ivory p-8 md:p-10 shadow-soft">
            <h3 className="text-xs uppercase tracking-[0.24em] text-dawn-200 font-medium">
              {THREE_MONTH.outcomesHeading}
            </h3>
            <ul className="mt-6 divide-y divide-mountain-600">
              {THREE_MONTH.outcomes.map((m, i) => (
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
            <p className="mt-6 pt-6 border-t border-mountain-600 text-sm text-mountain-100/80 leading-relaxed">
              {THREE_MONTH.outcomesNote}
            </p>
          </div>
        </Reveal>

        {/* ──────────────────────────── how it begins ──────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-20 rounded-3xl bg-sage-100/60 border border-sage-200 p-8 md:p-12 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <HeartHandshake className="w-5 h-5 text-sage-400" />
              <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-4 leading-tight">
                {THREE_MONTH.beginHeading}
              </h3>
            </div>
            <p className="lg:col-span-7 text-mountain-700 leading-relaxed text-base md:text-lg">
              {THREE_MONTH.beginBody}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
