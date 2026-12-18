"use client";

import {
  Instagram as InstaIcon,
  ArrowUpRight,
  Circle,
} from "lucide-react";
import Reveal from "./Reveal";
import { SITE } from "@/lib/content";

export default function Instagram() {
  return (
    <section className="py-20 md:py-28 bg-ivory relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
                On Instagram
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight">
                Reflections from the road,
                <span className="block italic text-dawn-500 font-normal">
                  one frame at a time.
                </span>
              </h2>
            </div>
            <a
              href={SITE.practiceInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-mountain-700 border-b border-dawn-400 pb-1 hover:text-dawn-500 transition-colors"
            >
              <InstaIcon size={16} />
              {SITE.practiceInstagramHandle}
            </a>
          </div>
        </Reveal>

        {/* Practice account: @sitwithsavan — the receipt of the daily sit */}
        <Reveal delay={0.08}>
          <a
            href={SITE.practiceInstagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 block rounded-2xl border border-mountain-100 bg-mountain-700 hover:bg-mountain-600 text-ivory p-5 md:p-6 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-5">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div
                    aria-hidden
                    className="absolute -inset-0.5 rounded-full"
                    style={{
                      background:
                        "conic-gradient(from 180deg at 50% 50%, #feda75 0deg, #fa7e1e 90deg, #d62976 180deg, #962fbf 270deg, #4f5bd5 360deg)",
                    }}
                  />
                  <div className="relative w-12 h-12 rounded-full bg-mountain-800 grid place-items-center ring-2 ring-mountain-700">
                    <Circle size={14} className="text-dawn-300" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-display text-lg md:text-xl text-ivory leading-tight">
                      {SITE.practiceInstagramName}
                    </p>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-dawn-200 px-2 py-0.5 rounded-full border border-dawn-300/40">
                      Practice
                    </span>
                  </div>
                  <p className="text-sm text-ivory/70 mt-0.5">
                    {SITE.practiceInstagramHandle}
                  </p>
                </div>
              </div>
              <p className="md:ml-2 text-sm md:text-[15px] text-ivory/80 leading-relaxed md:max-w-md whitespace-pre-line">
                {SITE.practiceInstagramBio}
              </p>
              <span className="md:ml-auto inline-flex items-center gap-2 text-sm text-dawn-200 group-hover:text-ivory transition-colors">
                Watch the sits
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </a>
        </Reveal>

        {/* Footer CTA */}
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <a
              href={SITE.practiceInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-mountain-700 hover:text-dawn-500 transition-colors"
            >
              See more on Instagram
              <ArrowUpRight size={14} />
            </a>
            <span className="hidden sm:inline text-mountain-300">·</span>
            <span className="text-mountain-500 italic">
              New reflections shared weekly.
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
