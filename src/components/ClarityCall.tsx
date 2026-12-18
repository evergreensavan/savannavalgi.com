"use client";

import Reveal from "./Reveal";
import { CLARITY_CALL } from "@/lib/content";
import { trackWhatsappClick, trackInstagramClick } from "@/lib/analytics";
import {
  Sparkles,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Coins,
  ArrowRight,
  Clock,
} from "lucide-react";

/**
 * Clarity Call — full deep-dive section.
 * Mirrors the LevelUp section's visual structure so the two
 * deep-dives feel like siblings on the page.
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

          {/* "Start here" pill — visual sibling of LevelUp's cohort pill */}
          <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-mountain-700 text-ivory pl-3 pr-5 py-2 shadow-soft">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-ivory/20">
              <Clock className="w-3.5 h-3.5" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] font-medium opacity-90">
              Start here
            </span>
            <span className="font-display text-lg md:text-xl leading-none">
              45 min · ₹500
            </span>
          </div>
        </Reveal>

        {/* ─────────────────────────────── why ─────────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-14 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                {CLARITY_CALL.whyHeading}
              </p>
              <div className="mt-3 h-px w-12 bg-dawn-300" />
            </div>
            <div className="lg:col-span-7 space-y-4">
              {CLARITY_CALL.whyBody.map((line, i) => (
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
              <MessageCircle className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {CLARITY_CALL.rhythmHeading}
              </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight max-w-3xl">
              {CLARITY_CALL.rhythmLead}
            </h3>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLARITY_CALL.rhythmSteps.map((s, i) => (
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
                {CLARITY_CALL.outcomeHeading}
              </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight">
              {CLARITY_CALL.outcomeLead}
            </h3>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="rounded-2xl bg-mountain-700 text-ivory p-8 md:p-10 shadow-soft">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-200 font-medium">
                You leave with
              </p>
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
        </div>

        {/* ───────────────────────── details / pricing ───────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <Coins className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {CLARITY_CALL.detailsHeading}
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {CLARITY_CALL.details.map((t, i) => (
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
              &ldquo;{CLARITY_CALL.detailsPunchline}&rdquo;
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
                  {CLARITY_CALL.forHeading}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {CLARITY_CALL.forList.map((line) => (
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
                  {CLARITY_CALL.notForHeading}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {CLARITY_CALL.notForList.map((line) => (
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
                Start here · 45 min · ₹500
              </p>
              <h3 className="font-display text-3xl md:text-5xl mt-4 leading-tight">
                {CLARITY_CALL.ctaHeading}
              </h3>
              <p className="mt-5 max-w-xl mx-auto text-ivory/80 leading-relaxed">
                {CLARITY_CALL.ctaBody}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={CLARITY_CALL.ctaPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-dawn-400 hover:bg-dawn-500 text-mountain-800 font-medium shadow-glow transition-all duration-300 hover:-translate-y-0.5"
                >
                  {CLARITY_CALL.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={CLARITY_CALL.ctaSecondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-ivory/30 hover:border-ivory text-ivory/90 hover:text-ivory transition-colors"
                >
                  {CLARITY_CALL.ctaSecondary}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
