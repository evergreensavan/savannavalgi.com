"use client";

import {
  Eye,
  Lightbulb,
  CalendarCheck2,
  Wind,
  Activity,
  HeartHandshake,
} from "lucide-react";
import Reveal from "./Reveal";
import { LEARN, WALK_AWAY } from "@/lib/content";

const ICONS = [Eye, Lightbulb, CalendarCheck2, Wind, Activity, HeartHandshake];

export default function Learn() {
  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
            What you&apos;ll learn
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 max-w-3xl leading-tight">
            The science and the spirit of awareness,{" "}
            <span className="italic text-dawn-500 font-normal">
              taught as one.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEARN.map((l, i) => {
            const Icon = ICONS[i] ?? Lightbulb;
            return (
              <Reveal key={l.title} delay={i * 0.05}>
                <div className="bg-mountain-50/60 rounded-2xl p-7 border border-mountain-100 hover:border-dawn-300 transition-colors h-full">
                  <Icon size={26} className="text-dawn-500" />
                  <h3 className="font-display text-2xl text-mountain-700 mt-5 leading-snug">
                    {l.title}
                  </h3>
                  <p className="mt-3 text-sm text-mountain-600 leading-relaxed">
                    {l.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-28 grid lg:grid-cols-[1fr,2fr] gap-12 lg:gap-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
              What you&apos;ll walk away with
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight">
              Five things you keep,
              <span className="block italic text-dawn-500 font-normal">
                forever.
              </span>
            </h2>
            <p className="mt-6 text-mountain-600 leading-relaxed">
              This is not a 21-day souvenir. It&apos;s a re-architecting of how you
              meet your own life — taught carefully so it travels home with you.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-5">
            {WALK_AWAY.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.05}>
                <div className="bg-ivory border border-mountain-100 rounded-2xl p-6 hover:shadow-soft transition-shadow h-full">
                  <span className="font-display text-3xl text-dawn-400">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-xl text-mountain-700 mt-3 leading-snug">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-sm text-mountain-600 leading-relaxed">
                    {w.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
