"use client";

import {
  Instagram as InstaIcon,
  CheckCircle2,
  ArrowUpRight,
  Circle,
  Play,
} from "lucide-react";
import Reveal from "./Reveal";
import InstagramEmbed from "./InstagramEmbed";
import { INSTAGRAM_POSTS, INSTAGRAM_LIVE_POSTS, SITE } from "@/lib/content";

export default function Instagram() {
  const hasLivePosts = INSTAGRAM_LIVE_POSTS.length > 0;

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
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-mountain-700 border-b border-dawn-400 pb-1 hover:text-dawn-500 transition-colors"
            >
              <InstaIcon size={16} />
              {SITE.instagramHandle}
            </a>
          </div>
        </Reveal>

        {/* Profile preview card */}
        <Reveal delay={0.05}>
          <div className="mt-12 rounded-3xl overflow-hidden border border-mountain-100 bg-gradient-to-br from-ivory-50 via-dawn-50 to-mountain-50 shadow-soft">
            <div className="grid md:grid-cols-[auto,1fr,auto] items-center gap-6 md:gap-8 p-6 md:p-8">
              {/* Avatar with Instagram gradient ring */}
              <div className="flex-shrink-0 mx-auto md:mx-0">
                <div className="relative">
                  <div
                    aria-hidden
                    className="absolute -inset-1 rounded-full"
                    style={{
                      background:
                        "conic-gradient(from 180deg at 50% 50%, #feda75 0deg, #fa7e1e 90deg, #d62976 180deg, #962fbf 270deg, #4f5bd5 360deg)",
                    }}
                  />
                  <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-ivory grid place-items-center overflow-hidden ring-4 ring-ivory">
                    {/* Soft gradient avatar stand-in (replace with real photo if desired) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(135deg, #FCE7DA 0%, #F0A487 50%, #557A95 100%)",
                      }}
                    />
                    <span className="relative font-display text-2xl md:text-3xl text-ivory drop-shadow-sm">
                      sn
                    </span>
                  </div>
                </div>
              </div>

              {/* Handle + bio */}
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <p className="font-display text-2xl md:text-3xl text-mountain-700 leading-tight">
                    {SITE.instagramName ?? SITE.brand}
                  </p>
                  <CheckCircle2
                    size={18}
                    className="text-dawn-500"
                    aria-label="Verified-style accent"
                  />
                </div>
                <p className="text-sm text-mountain-600 mt-1">
                  {SITE.instagramHandle}
                </p>
                {SITE.instagramBio && (
                  <p className="mt-3 text-sm md:text-base text-mountain-600 leading-relaxed whitespace-pre-line max-w-md mx-auto md:mx-0">
                    {SITE.instagramBio}
                  </p>
                )}
              </div>

              {/* Follow CTA with Instagram brand gradient */}
              <div className="flex justify-center md:justify-end">
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm tracking-wide text-ivory shadow-soft transition-transform hover:-translate-y-0.5"
                  style={{
                    background:
                      "linear-gradient(135deg, #feda75 0%, #fa7e1e 25%, #d62976 50%, #962fbf 75%, #4f5bd5 100%)",
                  }}
                >
                  <InstaIcon size={16} />
                  Follow on Instagram
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>

            {/* Stats strip — honest, humble, true */}
            <div className="grid grid-cols-3 border-t border-mountain-100 bg-ivory/50">
              <Stat label="Vipassana practice" value={`${SITE.yearsPractice} yrs`} />
              <Stat label="Being coached" value={`${SITE.yearsCoached} yrs`} />
              <Stat label="Always personal" value="1:1" />
            </div>
          </div>
        </Reveal>

        {/* Practice account: @sitwithsavan — the receipt of the daily sit */}
        <Reveal delay={0.08}>
          <a
            href={SITE.practiceInstagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 block rounded-2xl border border-mountain-100 bg-mountain-700 hover:bg-mountain-600 text-ivory p-5 md:p-6 transition-colors"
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

        {/* LIVE embeds OR curated teaser grid */}
        {hasLivePosts ? (
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 justify-items-center">
            {INSTAGRAM_LIVE_POSTS.slice(0, 6).map((url, i) => (
              <Reveal key={url} delay={i * 0.05}>
                <InstagramEmbed url={url} />
              </Reveal>
            ))}
          </div>
        ) : (
          // 7-card strip — at lg the row holds all seven; below that we
          // wrap to 3 / 2 cols and accept the trailing orphan (still
          // looks like a real curated feed).
          //
          // Image fit: `object-contain` (not `object-cover`) so each
          // photo is shown WHOLE inside its square tile — nothing is
          // cropped off. Tiles use a warm ivory background (`bg-ivory-50`)
          // so any letterbox space around portrait photos reads as a
          // soft polaroid-style frame, not awkward empty space.
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 md:gap-4">
            {INSTAGRAM_POSTS.map((p, i) => (
              <Reveal key={p.src} delay={i * 0.04}>
                <a
                  href={p.href ?? SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open this ${p.kind ?? "post"} on Instagram`}
                  className="group relative block aspect-square overflow-hidden rounded-xl bg-ivory-50 border border-mountain-100"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.src}
                    alt={p.caption}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-mountain-700/0 group-hover:bg-mountain-700/70 transition-colors duration-500 grid place-items-center p-3">
                    <p className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-ivory text-xs md:text-sm text-center italic leading-snug">
                      {p.caption}
                    </p>
                  </div>
                  {/* Reel badge — small play triangle, persistently visible
                      so visitors know it's a video before clicking. */}
                  {p.kind === "reel" && (
                    <div className="absolute top-2 left-2 w-7 h-7 rounded-full bg-mountain-900/55 backdrop-blur-sm grid place-items-center">
                      <Play
                        size={12}
                        className="text-ivory translate-x-[1px]"
                        fill="currentColor"
                      />
                    </div>
                  )}
                  {/* Instagram badge — fades in on hover */}
                  <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-ivory/85 backdrop-blur-sm grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <InstaIcon size={14} className="text-mountain-700" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        )}

        {/* Footer CTA */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <a
              href={SITE.instagramUrl}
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

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-4 py-5 text-center border-r last:border-r-0 border-mountain-100">
      <p className="font-display text-2xl md:text-3xl text-mountain-700">
        {value}
      </p>
      <p className="text-[11px] md:text-xs uppercase tracking-[0.18em] text-mountain-500 mt-1">
        {label}
      </p>
    </div>
  );
}
