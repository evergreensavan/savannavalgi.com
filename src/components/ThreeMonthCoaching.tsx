"use client";

import Reveal from "./Reveal";
import { THREE_MONTH } from "@/lib/content";
import { trackWhatsappClick, trackInstagramClick } from "@/lib/analytics";
import {
  Mountain,
  CalendarClock,
  CheckCircle2,
  XCircle,
  Coins,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";

/**
 * 3-Month 1:1 Coaching — full deep-dive section.
 *
 * Mirrors the visual structure of ClarityCall and LevelUp so the three
 * deep-dives feel like siblings:
 *   header → why → rhythm (4 steps) → outcome → DISCOVERY → details
 *   → for/notfor → CTA
 *
 * The DISCOVERY block is unique to this offering — the 3-month is the
 * highest commitment on the site, so we explicitly soften the "apply"
 * step with a free 30-min fit-check call before any money/commitment
 * is on the table.
 *
 * Eyebrow icon (Mountain) intentionally echoes the Himalayan-dawn brand
 * + the "deepest work" framing.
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

          {/* Format pill — same visual sibling as ClarityCall's "Start
              here" pill and LevelUp's cohort pill, with calendar icon. */}
          <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-mountain-700 text-ivory pl-3 pr-5 py-2 shadow-soft">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-ivory/20">
              <CalendarClock className="w-3.5 h-3.5" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] font-medium opacity-90">
              By application
            </span>
            <span className="font-display text-lg md:text-xl leading-none">
              12 weeks · weekly 1:1
            </span>
          </div>
        </Reveal>

        {/* ─────────────────────────────── why ─────────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-14 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                {THREE_MONTH.whyHeading}
              </p>
              <div className="mt-3 h-px w-12 bg-dawn-300" />
            </div>
            <div className="lg:col-span-7 space-y-4">
              {THREE_MONTH.whyBody.map((line, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "font-display text-2xl md:text-3xl text-mountain-700 leading-snug"
                      : "text-mountain-600 leading-relaxed"
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ───────────────────────── rhythm (4 steps) ───────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <CalendarClock className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {THREE_MONTH.rhythmHeading}
              </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight max-w-3xl">
              {THREE_MONTH.rhythmLead}
            </h3>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {THREE_MONTH.rhythmSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="relative h-full p-7 rounded-2xl bg-ivory-50 border border-mountain-100 hover:border-dawn-300 hover:shadow-soft transition-all duration-500 overflow-hidden">
                  <span
                    aria-hidden
                    className="absolute -top-4 -right-2 font-display text-[110px] leading-none text-dawn-100 select-none"
                  >
                    {s.n}
                  </span>
                  <div className="relative">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-dawn-500">
                      Step {s.n}
                    </span>
                    <h4 className="font-display text-xl text-mountain-700 mt-2 leading-snug">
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

        {/* ──────────────────────── outcome / takeaway ──────────────────────── */}
        <div className="mt-24 grid lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 text-dawn-500">
              <CheckCircle2 className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {THREE_MONTH.outcomeHeading}
              </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight">
              {THREE_MONTH.outcomeLead}
            </h3>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="rounded-2xl bg-mountain-700 text-ivory p-8 md:p-10 shadow-soft">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-200 font-medium">
                You leave with
              </p>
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
            </div>
          </Reveal>
        </div>

        {/* ─────────────────── DISCOVERY (unique to 3-month) ─────────────────── */}
        {/* Soft sage card to visually distinguish this from the dark
            outcome card and the gradient details cards. The colour also
            quietly signals "low pressure / safe entry point" which is
            exactly what this section communicates. */}
        <Reveal delay={0.05}>
          <div className="mt-20 rounded-3xl bg-sage-100/60 border border-sage-200 p-8 md:p-12 grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-sage-400">
                <HeartHandshake className="w-5 h-5" />
                <p className="text-xs uppercase tracking-[0.24em] font-medium">
                  How we begin
                </p>
              </div>
              <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-4 leading-tight">
                {THREE_MONTH.discoveryHeading}
              </h3>
            </div>
            <div className="lg:col-span-7 space-y-4">
              {THREE_MONTH.discoveryBody.map((line, i) => (
                <p
                  key={i}
                  className="text-mountain-700 leading-relaxed text-base md:text-lg"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ───────────────────────── details / pricing ───────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <Coins className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {THREE_MONTH.detailsHeading}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {THREE_MONTH.details.map((t, i) => (
              <Reveal key={t.label} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-gradient-to-br from-dawn-50 to-ivory-50 border border-dawn-200/60 p-7 hover:shadow-soft transition-all duration-500">
                  <p className="text-xs uppercase tracking-[0.22em] text-mountain-400 font-medium">
                    {t.label}
                  </p>
                  <p className="mt-4 font-display text-3xl md:text-4xl text-mountain-700 leading-tight">
                    {t.value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-8 font-display text-xl md:text-2xl text-mountain-600 italic max-w-3xl leading-snug">
              &ldquo;{THREE_MONTH.detailsPunchline}&rdquo;
            </p>
          </Reveal>
        </div>

        {/* ─────────────────────────── for / not for ─────────────────────────── */}
        <div className="mt-20 grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-2xl bg-sage-100/60 border border-sage-200 p-8">
              <div className="flex items-center gap-2 text-sage-400">
                <CheckCircle2 className="w-5 h-5" />
                <p className="text-xs uppercase tracking-[0.24em] font-medium">
                  {THREE_MONTH.forHeading}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {THREE_MONTH.forList.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 text-mountain-700 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sage-400 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="h-full rounded-2xl bg-ivory-50 border border-mountain-100 p-8">
              <div className="flex items-center gap-2 text-mountain-400">
                <XCircle className="w-5 h-5" />
                <p className="text-xs uppercase tracking-[0.24em] font-medium">
                  {THREE_MONTH.notForHeading}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {THREE_MONTH.notForList.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 text-mountain-500 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-mountain-300 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ─────────────────────────────── CTA ─────────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-20 rounded-3xl bg-gradient-to-br from-mountain-700 to-mountain-800 text-ivory p-10 md:p-14 text-center relative overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(240,164,135,0.25),_transparent_60%)]"
            />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.28em] text-dawn-200 font-medium">
                12 weeks · weekly · Free 30-min discovery call
              </p>
              <h3 className="font-display text-3xl md:text-5xl mt-4 leading-tight">
                {THREE_MONTH.ctaHeading}
              </h3>
              <p className="mt-5 max-w-xl mx-auto text-ivory/80 leading-relaxed">
                {THREE_MONTH.ctaBody}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={THREE_MONTH.ctaPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-dawn-400 hover:bg-dawn-500 text-mountain-800 font-medium shadow-glow transition-all duration-300 hover:-translate-y-0.5"
                >
                  {THREE_MONTH.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={THREE_MONTH.ctaSecondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-ivory/30 hover:border-ivory text-ivory/90 hover:text-ivory transition-colors"
                >
                  {THREE_MONTH.ctaSecondary}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
