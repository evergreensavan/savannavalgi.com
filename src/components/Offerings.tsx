"use client";

import { Check, Sparkles, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { OFFERINGS } from "@/lib/content";

export default function Offerings() {
  return (
    <section
      id="offerings"
      className="py-16 md:py-28 bg-gradient-to-b from-ivory to-mountain-50"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium text-center">
            What I offer
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 max-w-3xl mx-auto text-center leading-tight">
            Start with
            <span className="italic text-dawn-500 font-normal"> one conversation.</span>
          </h2>
          <p className="mt-5 text-mountain-600 max-w-2xl mx-auto text-center leading-relaxed">
            Everyone starts with a Clarity Call. If it helps and you want to go further, there&apos;s a three-month option.
          </p>
          {/* Tiny clarification chip — replaces the standalone NotTherapy
              section. Visitors who came worried "is this therapy?" get the
              answer here without an extra scroll-screen for it. */}
          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-mountain-400 text-center">
            Not therapy · Coaching = clarity + action
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {OFFERINGS.map((o, i) => (
            <Reveal key={o.id} delay={i * 0.08}>
              <div
                className={`relative h-full rounded-3xl p-8 md:p-9 transition-all duration-500 flex flex-col ${
                  o.highlighted
                    ? "bg-mountain-700 text-ivory shadow-soft md:scale-[1.03] border border-dawn-300/30"
                    : "bg-ivory-50 border border-mountain-100 text-mountain-700 hover:border-dawn-300"
                } ${o.status === "coming_soon" ? "opacity-95" : ""}`}
              >
                {o.badge && (
                  <span
                    className={`absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-full ${
                      o.highlighted
                        ? "bg-dawn-500 text-ivory"
                        : "bg-mountain-700 text-ivory"
                    }`}
                  >
                    {o.highlighted && <Sparkles size={12} />}
                    {o.badge}
                  </span>
                )}

                <p
                  className={`text-xs uppercase tracking-[0.22em] ${
                    o.highlighted ? "text-dawn-200" : "text-dawn-500"
                  }`}
                >
                  {o.duration}
                </p>
                <h3 className="font-display text-3xl mt-3 leading-tight">
                  {o.name}
                </h3>
                <p
                  className={`mt-2 text-sm italic ${
                    o.highlighted ? "text-mountain-100/90" : "text-mountain-500"
                  }`}
                >
                  {o.tagline}
                </p>

                <div
                  className={`mt-6 ${
                    o.status === "coming_soon" ? "opacity-90" : ""
                  }`}
                >
                  <p className="font-display text-3xl">{o.price}</p>
                  <p
                    className={`text-xs mt-1 ${
                      o.highlighted
                        ? "text-mountain-100/70"
                        : "text-mountain-500"
                    }`}
                  >
                    {o.priceSub}
                  </p>
                </div>

                {/* "Ideal for" line — single-sentence "for whom". The
                    eyebrow + leading-tight-italic combination makes it scan
                    instantly without reading the longer description below. */}
                {o.idealFor && (
                  <div className="mt-5">
                    <p
                      className={`text-[10px] uppercase tracking-[0.22em] mb-1.5 ${
                        o.highlighted ? "text-dawn-200" : "text-dawn-500"
                      }`}
                    >
                      Ideal for
                    </p>
                    <p
                      className={`text-sm leading-snug italic ${
                        o.highlighted ? "text-ivory/95" : "text-mountain-700"
                      }`}
                    >
                      {o.idealFor}
                    </p>
                  </div>
                )}

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    o.highlighted ? "text-ivory/90" : "text-mountain-600"
                  }`}
                >
                  {o.description}
                </p>

                <div
                  className={`my-6 h-px ${
                    o.highlighted ? "bg-mountain-500/50" : "bg-mountain-200/70"
                  }`}
                />

                {o.availability && (
                  <p
                    className={`text-[11px] uppercase tracking-[0.2em] mb-3 ${
                      o.highlighted ? "text-dawn-200" : "text-dawn-500"
                    }`}
                  >
                    {o.availability}
                  </p>
                )}

                <ul className="space-y-2.5 flex-1">
                  {o.features.map((f) => (
                    <li key={f} className="flex gap-3 items-start text-sm">
                      <Check
                        size={15}
                        className={`mt-0.5 flex-shrink-0 ${
                          o.highlighted ? "text-dawn-300" : "text-dawn-500"
                        }`}
                      />
                      <span
                        className={
                          o.highlighted
                            ? "text-ivory/90"
                            : "text-mountain-600"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-2">
                  <a
                    href={o.ctaHref}
                    target={o.ctaHref.startsWith("http") ? "_blank" : undefined}
                    rel={o.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm tracking-wide transition-colors ${
                      o.highlighted
                        ? "bg-dawn-500 hover:bg-dawn-400 text-ivory"
                        : "bg-mountain-700 hover:bg-mountain-600 text-ivory"
                    }`}
                  >
                    {o.ctaLabel}
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                  {o.instagramCtaHref && o.instagramCtaLabel && (
                    <a
                      href={o.instagramCtaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-center text-sm underline-offset-4 hover:underline ${
                        o.highlighted ? "text-ivory/90" : "text-mountain-600"
                      }`}
                    >
                      {o.instagramCtaLabel}
                    </a>
                  )}
                  {o.secondaryCtaHref && o.secondaryCtaLabel && (
                    <a
                      href={o.secondaryCtaHref}
                      target={o.secondaryCtaHref.startsWith("http") ? "_blank" : undefined}
                      rel={o.secondaryCtaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`text-center text-xs underline-offset-4 hover:underline ${
                        o.highlighted ? "text-dawn-200" : "text-mountain-500"
                      }`}
                    >
                      {o.secondaryCtaLabel}
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
