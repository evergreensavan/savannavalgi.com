"use client";

import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { EXPERIENCE, WHO_FOR } from "@/lib/content";

export default function Experience() {
  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 lg:gap-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
            What you&apos;ll experience
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight">
            What changes,
            <span className="block italic text-dawn-500 font-normal">
              quietly and forever.
            </span>
          </h2>
          <ul className="mt-10 space-y-4">
            {EXPERIENCE.map((e) => (
              <li key={e} className="flex gap-3 items-start">
                <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-dawn-500" />
                <span className="text-mountain-600 leading-relaxed">{e}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="bg-mountain-50 border border-mountain-100 rounded-3xl p-8 md:p-10 lg:sticky lg:top-28">
            <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
              Who is this for?
            </p>
            <h3 className="font-display text-3xl md:text-4xl text-mountain-700 mt-3 leading-tight">
              You, if any of these are true.
            </h3>
            <ul className="mt-8 space-y-5">
              {WHO_FOR.map((w) => (
                <li key={w} className="flex gap-3 items-start">
                  <Check
                    size={18}
                    className="text-dawn-500 mt-1 flex-shrink-0"
                  />
                  <span className="text-mountain-600 leading-relaxed">{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
