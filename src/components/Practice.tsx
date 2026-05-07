"use client";

import Reveal from "./Reveal";
import { PRACTICE } from "@/lib/content";

export default function Practice() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-gradient-to-b from-ivory to-mountain-50"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <p className="text-xs md:text-sm uppercase tracking-[0.28em] text-dawn-500 font-medium">
            The Practice
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-6xl text-mountain-700 mt-4 leading-tight">
            {PRACTICE.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 space-y-6 text-left md:text-center text-mountain-600 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            {PRACTICE.body
              .split(/\n{2,}/)
              .map((p, i) => (
                <p key={i}>{p}</p>
              ))}
          </div>
        </Reveal>
        <Reveal delay={0.3}>
          <a
            href="#curriculum"
            className="inline-flex mt-12 items-center gap-2 text-sm uppercase tracking-[0.22em] text-mountain-700 border-b border-dawn-400 pb-1 hover:text-dawn-500 hover:border-dawn-600 transition-colors"
          >
            See the curriculum
          </a>
        </Reveal>
      </div>
    </section>
  );
}
