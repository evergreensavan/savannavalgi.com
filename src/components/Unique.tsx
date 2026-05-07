"use client";

import { Mountain, Sparkles, Users, Zap } from "lucide-react";
import Reveal from "./Reveal";
import { UNIQUE_PILLARS } from "@/lib/content";

const ICONS = [Mountain, Sparkles, Zap, Users];

export default function Unique() {
  return (
    <section className="py-24 md:py-32 bg-ivory relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs md:text-sm uppercase tracking-[0.28em] text-dawn-500 font-medium">
            What makes this different
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-3 max-w-3xl leading-tight">
            Not another retreat. A reset that{" "}
            <em className="text-dawn-500 not-italic font-normal">survives</em>{" "}
            your return.
          </h2>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {UNIQUE_PILLARS.map((p, i) => {
            const Icon = ICONS[i] ?? Sparkles;
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="h-full bg-ivory-50 border border-mountain-100 rounded-2xl p-7 hover:border-dawn-300 hover:shadow-soft transition-all duration-500 group">
                  <div className="w-12 h-12 rounded-xl bg-dawn-100 text-dawn-600 flex items-center justify-center group-hover:bg-dawn-500 group-hover:text-ivory transition-colors">
                    <Icon size={22} />
                  </div>
                  <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-mountain-500">
                    {p.eyebrow}
                  </p>
                  <h3 className="font-display text-2xl text-mountain-700 mt-2 leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-sm text-mountain-600 leading-relaxed">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
