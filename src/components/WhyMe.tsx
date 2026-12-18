"use client";

import Reveal from "./Reveal";
import { WHY_ME } from "@/lib/content";

export default function WhyMe() {
  return (
    <section id="why" className="py-16 md:py-28 bg-ivory">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
            {WHY_ME.eyebrow}
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight">
            {WHY_ME.heading}{" "}
            <span className="block italic text-dawn-500 font-normal mt-1">
              {WHY_ME.accent}
            </span>
          </h2>
          <p className="mt-6 text-mountain-600 leading-relaxed max-w-prose">
            {WHY_ME.body}
          </p>

          {/* Signature pull-quote — three crisp lines lifted from WHY_ME.body
              and given big-emphasis treatment so the eye has somewhere to
              land in this dense section. The same idea is in the body
              copy above, but here it gets the visual weight it deserves. */}
          <figure className="mt-10 border-l-2 border-dawn-400 pl-6 max-w-xl">
            <blockquote className="font-display text-2xl md:text-[28px] text-mountain-700 leading-snug">
              <span className="block">Listening without fixing.</span>
              <span className="block">Holding without rushing.</span>
              <span className="block italic text-dawn-500">
                Asking the question you&apos;ve been avoiding.
              </span>
            </blockquote>
          </figure>

          <div className="mt-12 grid md:grid-cols-2 gap-5">
            {WHY_ME.pillars.map((p) => (
              <div
                key={p.title}
                className="bg-mountain-50 border border-mountain-100 rounded-2xl p-6 hover:border-dawn-300 transition-colors"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-2xl text-dawn-500 leading-none whitespace-nowrap">
                    {p.stat}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl text-mountain-700 leading-snug">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-mountain-600 leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
