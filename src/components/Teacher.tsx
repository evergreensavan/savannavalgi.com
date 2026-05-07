"use client";

import Reveal from "./Reveal";
import { TEACHER } from "@/lib/content";

export default function Teacher() {
  return (
    <section
      id="teacher"
      className="py-24 md:py-32 bg-gradient-to-b from-ivory to-dawn-50 relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr,1.4fr] gap-12 lg:gap-20 items-center">
        <Reveal>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-soft">
            {/* Soft gradient portrait stand-in (replace with real image) */}
            <div className="absolute inset-0 bg-gradient-to-br from-mountain-300 via-dawn-200 to-dawn-400" />
            <div
              aria-hidden
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0px, transparent 200px), radial-gradient(circle at 70% 70%, rgba(31,51,68,0.25) 0px, transparent 220px)",
              }}
            />
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 bg-gradient-to-t from-mountain-700/85 via-mountain-700/30 to-transparent">
              <p className="text-ivory text-xs uppercase tracking-[0.24em]">
                Meet your guide
              </p>
              <p className="font-display text-3xl text-ivory mt-1">
                {TEACHER.name}
              </p>
              <p className="text-ivory/85 text-sm mt-1">{TEACHER.title}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-600 font-medium">
            The Teacher
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-3 leading-tight">
            A guide who has{" "}
            <span className="italic text-dawn-500 font-normal">
              walked the silence
            </span>{" "}
            for himself.
          </h2>
          <div className="mt-8 space-y-5 text-mountain-600 text-base md:text-lg leading-relaxed">
            {TEACHER.bio.split(/\n{2,}/).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
