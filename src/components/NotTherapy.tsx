"use client";

import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { NOT_THERAPY } from "@/lib/content";

export default function NotTherapy() {
  return (
    <section className="py-20 md:py-28 bg-dawn-100/60 grain relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <p className="text-xs md:text-sm uppercase tracking-[0.28em] text-dawn-600 font-medium">
            {NOT_THERAPY.eyebrow}
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-mountain-700 mt-4 leading-tight">
            {NOT_THERAPY.heading}
          </h2>
          <p className="mt-6 text-mountain-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            {NOT_THERAPY.body}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
            {NOT_THERAPY.pills.map((p) => (
              <div
                key={p.left}
                className="inline-flex items-center gap-3 bg-ivory rounded-full px-5 py-3 border border-mountain-200/70 shadow-soft"
              >
                <span className="text-sm font-medium text-mountain-700">
                  {p.left}
                </span>
                <ArrowRight size={14} className="text-dawn-500" />
                <span className="text-sm text-mountain-600 italic">
                  {p.right}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
