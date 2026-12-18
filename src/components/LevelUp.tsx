"use client";

import Reveal from "./Reveal";
import { LEVEL_UP } from "@/lib/content";
import { trackWhatsappClick, trackInstagramClick } from "@/lib/analytics";
import {
  Sparkles,
  Moon,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Coins,
  Users,
  ArrowRight,
  Calendar,
} from "lucide-react";

/**
 * CHECKIN_SCREENSHOTS — real WhatsApp accountability screenshots from
 * the last cohort, shared with permission. Each is a tall portrait PNG
 * captured from the cohort's group chat. The alt text is descriptive
 * enough that visitors using screen readers get the substance of each
 * check-in (the habit, not just "screenshot").
 *
 * Files live under /public/photos/level-up/whatsapp/. To swap or extend
 * the gallery, drop new PNGs into that folder and update the array.
 */
const CHECKIN_SCREENSHOTS = [
  {
    src: "/photos/level-up/whatsapp/checkin-01-dance.png",
    alt: "WhatsApp check-in: 5 minutes of dancing led to fresh ideas before bed.",
  },
  {
    src: "/photos/level-up/whatsapp/checkin-02-reading.png",
    alt: "WhatsApp check-in: open book, page 24-29 read on day 2.",
  },
  {
    src: "/photos/level-up/whatsapp/checkin-03-day3.png",
    alt: "WhatsApp check-in: Day 3 done — run completed and Atomic Habits chapter 3 finished.",
  },
  {
    src: "/photos/level-up/whatsapp/checkin-04-basketball.png",
    alt: "WhatsApp check-in: basketball played today, water bottles forgotten.",
  },
];

export default function LevelUp() {
  return (
    <section
      id="level-up"
      className="relative py-20 md:py-28 bg-gradient-to-b from-ivory via-ivory-50 to-ivory overflow-hidden"
    >
      {/* soft mountain glow */}
      <div
        aria-hidden
        className="absolute -top-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-dawn-100/60 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-0 -left-32 h-[24rem] w-[24rem] rounded-full bg-mountain-100/50 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* ─────────────────────────────── header ─────────────────────────────── */}
        <Reveal>
          <div className="flex items-center gap-2 text-dawn-500">
            <Sparkles className="w-4 h-4" />
            <p className="text-xs uppercase tracking-[0.28em] font-medium">
              {LEVEL_UP.eyebrow}
            </p>
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-mountain-700 mt-4 leading-[1.05]">
            {LEVEL_UP.heading}
          </h2>
          <p className="font-display text-2xl md:text-3xl text-dawn-600 mt-3 italic">
            {LEVEL_UP.accent}
          </p>
          <p className="mt-5 text-mountain-500 text-sm md:text-base tracking-wide">
            {LEVEL_UP.hook}
          </p>

          {/* Cohort CTA pill — was an informational div, now a clickable
              link to WhatsApp. This is the page's primary above-the-fold
              CTA on mobile (since the header CTA is desktop-only). The
              arrow + hover lift make the click affordance unmistakable;
              the dawn-500 color preserves urgency. */}
          <a
            href={LEVEL_UP.ctaPrimaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 inline-flex items-center gap-2.5 rounded-full bg-dawn-500 hover:bg-dawn-600 transition-all duration-200 text-ivory pl-3 pr-4 py-2 shadow-soft hover:shadow-glow hover:-translate-y-0.5"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-ivory/20">
              <Calendar className="w-3.5 h-3.5" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.22em] font-medium opacity-95">
              Reserve my spot
            </span>
            <span className="font-display text-lg md:text-xl leading-none">
              {LEVEL_UP.nextCohortDate}
            </span>
            <ArrowRight
              className="w-4 h-4 ml-0.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </Reveal>

        {/* ─────────────────────────────── hero photo ───────────────────────────────
            Group photo placed as the hero visual so the page leads with
            "real humans, real room" before any text-heavy explanation.

            Honesty matters here — this is NOT a Level Up cohort photo,
            it's from one of the Open Mics Savan hosts (a separate
            community gathering). Past cohort members happened to show up.
            The two-line caption makes that separation plain so visitors
            don't form the wrong assumption: the program isn't centred
            around Open Mics, but the community sometimes meets at them. */}
        <Reveal delay={0.1}>
          <figure className="mt-12 relative rounded-3xl overflow-hidden shadow-soft border border-mountain-100 bg-ivory-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/level-up/cohort-group.jpg"
              alt="Past 21-Day Level Up cohort members at one of Savan's Open Mic events in Bangalore — a separate community gathering, not part of the Level Up program"
              loading="lazy"
              className="w-full h-auto aspect-[3/2] md:aspect-[16/9] object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <figcaption className="absolute bottom-0 inset-x-0 px-5 md:px-8 py-4 md:py-5 bg-gradient-to-t from-mountain-700/90 via-mountain-700/55 to-transparent">
              <p className="text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-dawn-200/95 font-medium">
                A separate gathering · not part of Level Up
              </p>
              <p className="text-sm md:text-base text-ivory/95 leading-snug mt-1.5">
                Past cohort members at one of the Open Mics I host · Bangalore
              </p>
            </figcaption>
          </figure>
        </Reveal>

        {/* ─────────────────────────────── why ─────────────────────────────── */}
        <Reveal delay={0.05}>
          <div className="mt-14 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                {LEVEL_UP.whyHeading}
              </p>
              <div className="mt-3 h-px w-12 bg-dawn-300" />
              {/* Savan portrait — anchors "Why I'm doing this" to the
                  specific human. Small, polaroid-style, with a quiet
                  caption. Keeps the visual weight of the column light
                  so the body text on the right still leads. */}
              <figure className="mt-8 max-w-[200px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/photos/level-up/savan-portrait.jpg"
                  alt="Savan Navalgi"
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover rounded-2xl shadow-soft border border-mountain-100"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <figcaption className="mt-3 text-[11px] uppercase tracking-[0.22em] text-mountain-500">
                  Led by Savan Navalgi
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-7 space-y-4">
              {LEVEL_UP.whyBody.map((line, i) => (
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

        {/* ─────────────────────────────── habits ─────────────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                {LEVEL_UP.habitsHeading}
              </p>
              <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight">
                {LEVEL_UP.habitsLead}
              </h3>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-wrap gap-3">
              {LEVEL_UP.habits.map((h) => (
                <span
                  key={h}
                  className="px-4 py-2 rounded-full bg-ivory-50 border border-mountain-100 text-sm text-mountain-700 hover:border-dawn-300 hover:text-dawn-600 transition-colors"
                >
                  {h}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ─────────────────────────────── daily ritual ─────────────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <Moon className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {LEVEL_UP.dailyHeading}
              </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight max-w-3xl">
              {LEVEL_UP.dailyLead}
            </h3>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LEVEL_UP.dailySteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.06}>
                <div className="relative h-full p-7 rounded-2xl bg-ivory-50 border border-mountain-100 hover:border-dawn-300 hover:shadow-soft transition-all duration-500 overflow-hidden">
                  <span
                    aria-hidden
                    className="absolute -top-4 -right-2 font-display text-[110px] leading-none text-dawn-100 select-none"
                  >
                    {s.n}
                  </span>
                  <div className="relative">
                    <h4 className="font-display text-xl text-mountain-700 leading-snug">
                      {s.label}
                    </h4>
                    <p className="mt-3 text-sm text-mountain-500 leading-relaxed">
                      {s.sub}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* ───────── what daily check-ins actually look like ─────────
              Sits right after the planned-process step cards, so the
              eye reads: "here's the planned rhythm" → "here's what
              actual humans posted in the WhatsApp group." Same screen,
              same scroll, no theory-vs-practice gap.

              Layout: 2-up on tablet, 4-up on desktop. Mobile keeps a
              horizontal swipe carousel like the testimonial section —
              the screenshots are tall portrait so a column-stack would
              feel endless on a phone. */}
          <div className="mt-16 md:mt-20">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto">
                <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                  From the actual cohort
                </p>
                <h4 className="font-display text-2xl md:text-3xl text-mountain-700 mt-3 leading-snug">
                  What the daily check-ins actually looked like.
                </h4>
                <p className="mt-4 text-sm text-mountain-500 italic">
                  Real WhatsApp messages from the last cohort.
                </p>
              </div>
            </Reveal>

            {/* MOBILE: swipe carousel */}
            <div className="mt-10 sm:hidden -mx-6 px-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide flex gap-4 pb-2">
              {CHECKIN_SCREENSHOTS.map((c) => (
                <figure
                  key={c.src}
                  className="snap-center shrink-0 w-[78%] max-w-xs rounded-2xl overflow-hidden bg-ivory-50 border border-mountain-100 shadow-soft"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.src}
                    alt={c.alt}
                    loading="lazy"
                    className="w-full h-auto block"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </figure>
              ))}
              <span aria-hidden className="shrink-0 w-2" />
            </div>

            {/* TABLET / DESKTOP: 2-up tablet, 4-up desktop grid */}
            <div className="hidden sm:grid mt-10 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {CHECKIN_SCREENSHOTS.map((c, i) => (
                <Reveal key={c.src} delay={i * 0.05}>
                  <figure className="rounded-2xl overflow-hidden bg-ivory-50 border border-mountain-100 hover:border-dawn-300 hover:shadow-soft transition-all duration-500">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.src}
                      alt={c.alt}
                      loading="lazy"
                      className="w-full h-auto block"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* ─────────────────────────────── weekend ─────────────────────────────── */}
        <div className="mt-24 grid lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 text-dawn-500">
              <CalendarDays className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {LEVEL_UP.weekendHeading}
              </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight">
              {LEVEL_UP.weekendLead}
            </h3>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="relative rounded-2xl bg-mountain-700 text-ivory p-8 md:p-10 shadow-soft overflow-hidden">
              {/* Floating book cover — small, top-right corner. Makes
                  "Atomic Habits-based" tangible without making the book
                  the main subject. Slight tilt + soft shadow so it reads
                  as a polaroid pinned to the card. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/level-up/atomic-habits.jpg"
                alt="Atomic Habits by James Clear — book cover"
                className="hidden md:block absolute top-7 right-7 w-20 lg:w-24 h-auto rounded-md shadow-glow rotate-3 ring-1 ring-ivory/15"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-200 font-medium">
                Atomic Habits · 1-hour deep dive
              </p>
              <ul className="mt-6 divide-y divide-mountain-600 md:max-w-[78%]">
                {LEVEL_UP.weekendModules.map((m, i) => (
                  <li
                    key={m}
                    className="flex items-baseline gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <span className="font-display text-dawn-200 text-sm tracking-widest w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xl md:text-2xl text-ivory">
                      {m}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ───────────────────────── in-person meetups ─────────────────────────
            Mirrors the weekend-structure grid above so the two sit visually
            paired: deep-dive (sharpening) + meetups (bonding). Lighter card
            here (ivory on cream) instead of dark, so the eye registers it as
            a softer, more social companion to the focused dark module list.

            Photo reused from the hero up top — re-anchors this section
            with a face-level reminder that the cohort genuinely meets in
            real life. The full "this is a separate gathering" disclaimer
            is already established at the page hero, so the caption here
            stays concise to avoid repeating the same context twice. */}
        <Reveal className="mt-16" delay={0.05}>
          <figure className="relative rounded-3xl overflow-hidden shadow-soft border border-mountain-100 bg-ivory-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/level-up/cohort-group.jpg"
              alt="Past 21-Day Level Up cohort members at one of Savan's Open Mic events in Bangalore"
              loading="lazy"
              className="w-full h-auto aspect-[3/2] md:aspect-[16/9] object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            <figcaption className="absolute bottom-0 inset-x-0 px-5 md:px-7 py-3 md:py-4 bg-gradient-to-t from-mountain-700/85 via-mountain-700/40 to-transparent">
              <p className="text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-ivory/85">
                Past cohort at one of my Open Mics · Bangalore
              </p>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-10 md:mt-14 grid lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-3 text-dawn-500">
              <Users className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {LEVEL_UP.meetupHeading}
              </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight">
              {LEVEL_UP.meetupLead}
            </h3>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.05}>
            <div className="rounded-2xl bg-ivory-50 border border-dawn-200/60 p-8 md:p-10 shadow-soft">
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                Coffee · walks · small outings
              </p>
              <ul className="mt-6 space-y-4">
                {LEVEL_UP.meetupHighlights.map((m) => (
                  <li
                    key={m}
                    className="flex items-start gap-3 text-mountain-700 leading-relaxed"
                  >
                    <CheckCircle2 className="w-5 h-5 text-dawn-500 flex-none mt-1" />
                    <span className="text-base md:text-lg">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ─────────────────────────────── skin in the game ─────────────────────────────── */}
        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3 text-dawn-500">
              <Coins className="w-4 h-4" />
              <p className="text-xs uppercase tracking-[0.24em] font-medium">
                {LEVEL_UP.skinHeading}
              </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight max-w-3xl">
              {LEVEL_UP.skinSub}
            </h3>
          </Reveal>

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {LEVEL_UP.skinTerms.map((t, i) => (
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
              "{LEVEL_UP.skinPunchline}"
            </p>
          </Reveal>
        </div>

        {/* ─────────────────────────────── cohort ─────────────────────────────── */}
        <Reveal>
          <div className="mt-20 rounded-2xl border border-mountain-100 bg-ivory-50 p-8 md:p-10 flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-dawn-100 flex items-center justify-center text-dawn-600 shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-dawn-500 font-medium">
                  {LEVEL_UP.cohortHeading}
                </p>
                <p className="mt-1 font-display text-2xl text-mountain-700">
                  10 spots only
                </p>
              </div>
            </div>
            <p className="md:ml-auto md:max-w-xl text-mountain-600 leading-relaxed">
              {LEVEL_UP.cohortBody}
            </p>
          </div>
        </Reveal>

        {/* ─────────────────────────────── for / not for ─────────────────────────────── */}
        <div className="mt-20 grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-2xl bg-sage-100/60 border border-sage-200 p-8">
              <div className="flex items-center gap-2 text-sage-400">
                <CheckCircle2 className="w-5 h-5" />
                <p className="text-xs uppercase tracking-[0.24em] font-medium">
                  {LEVEL_UP.forHeading}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {LEVEL_UP.forList.map((line) => (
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
                  {LEVEL_UP.notForHeading}
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {LEVEL_UP.notForList.map((line) => (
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
                {LEVEL_UP.nextCohortLabel} · {LEVEL_UP.nextCohortDate}
              </p>
              <h3 className="font-display text-3xl md:text-5xl mt-4 leading-tight">
                {LEVEL_UP.ctaHeading}
              </h3>
              <p className="mt-5 max-w-xl mx-auto text-ivory/80 leading-relaxed">
                {LEVEL_UP.ctaBody}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={LEVEL_UP.ctaPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-dawn-400 hover:bg-dawn-500 text-mountain-800 font-medium shadow-glow transition-all duration-300 hover:-translate-y-0.5"
                >
                  {LEVEL_UP.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={LEVEL_UP.ctaSecondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-ivory/30 hover:border-ivory text-ivory/90 hover:text-ivory transition-colors"
                >
                  {LEVEL_UP.ctaSecondary}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
