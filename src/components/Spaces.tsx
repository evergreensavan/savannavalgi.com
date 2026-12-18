"use client";

import Reveal from "./Reveal";
import { SPACES, IMAGES } from "@/lib/content";
import { trackWhatsappClick, trackInstagramClick } from "@/lib/analytics";
import {
  Mic,
  Users,
  Mountain,
  ArrowUpRight,
  MapPin,
  MessageCircle,
} from "lucide-react";

const ICONS = {
  "open-mic": Mic,
  "human-connections": Users,
  "trek-connect": Mountain,
} as const;

// Soft on-brand fallback gradients per card so the layout breathes even
// before real photos are dropped into /public/photos/spaces/.
const FALLBACK_GRADIENTS: Record<string, string> = {
  "open-mic":
    "linear-gradient(135deg, #FCE7DA 0%, #F0A487 45%, #B0533F 100%)",
  "human-connections":
    "linear-gradient(135deg, #E5EDE3 0%, #C8D6C4 45%, #557A95 100%)",
  "trek-connect":
    "linear-gradient(135deg, #D7E2EC 0%, #7E9DB6 45%, #1F3344 100%)",
};

export default function Spaces() {
  return (
    <section id="spaces" className="relative py-20 md:py-28 bg-ivory-50 overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 left-1/3 h-[24rem] w-[24rem] rounded-full bg-sage-100/60 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* ─────────────── header ─────────────── */}
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
            {SPACES.eyebrow}
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-mountain-700 mt-4 leading-[1.05] max-w-4xl">
            {SPACES.heading}
          </h2>
          <p className="font-display text-xl md:text-2xl text-mountain-400 mt-3 italic">
            {SPACES.accent}
          </p>
          <p className="mt-6 text-mountain-600 leading-relaxed max-w-3xl">
            {SPACES.body}
          </p>
        </Reveal>

        {/* ─────────────── cards ─────────────── */}
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPACES.items.map((s, i) => {
            const Icon = ICONS[s.id as keyof typeof ICONS];
            const imgSrc = IMAGES.spaces[s.imageKey];
            const fallback = FALLBACK_GRADIENTS[s.id] ?? FALLBACK_GRADIENTS["open-mic"];

            return (
              <Reveal key={s.id} delay={i * 0.07}>
                <article className="group h-full flex flex-col rounded-3xl bg-ivory border border-mountain-100 overflow-hidden hover:border-dawn-300 hover:shadow-soft transition-all duration-500">
                  {/* Image area (with graceful gradient fallback) */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div
                      className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]"
                      style={{ background: fallback }}
                      aria-hidden
                    />
                    {imgSrc && (
                      // The img will silently 404 until the user drops the file
                      // in. The gradient sits underneath so the card never looks
                      // broken.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imgSrc}
                        alt={s.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display =
                            "none";
                        }}
                      />
                    )}

                    {/* Bottom shade for legibility */}
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-mountain-700/55 via-mountain-700/0 to-transparent"
                    />

                    {/* Tag chip */}
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] bg-ivory/90 backdrop-blur-sm text-mountain-700 px-3 py-1.5 rounded-full">
                      <MapPin size={12} className="text-dawn-500" />
                      {s.tag}
                    </span>

                    {/* Icon disc */}
                    <span
                      aria-hidden
                      className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-ivory/90 backdrop-blur-sm grid place-items-center text-mountain-700"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex-1 flex flex-col p-7">
                    <h3 className="font-display text-2xl md:text-3xl text-mountain-700 leading-tight">
                      {s.title}
                    </h3>
                    <p className="mt-2 italic text-dawn-600 leading-snug">
                      {s.tagline}
                    </p>
                    <p className="mt-4 text-mountain-600 leading-relaxed">
                      {s.body}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {s.details.map((d) => (
                        <li
                          key={d}
                          className="flex gap-3 text-sm text-mountain-500 leading-relaxed"
                        >
                          <span className="mt-2 w-1 h-1 rounded-full bg-dawn-400 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-auto pt-6 text-xs uppercase tracking-[0.2em] text-mountain-400">
                      {s.meta}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* ─────────────── footer note + CTAs ───────────────
            Two channels stacked vertically on the right — WhatsApp community
            as the primary (filled button) since that's where event details
            actually drop first, and Instagram DM as a smaller secondary link
            for people who'd rather not join a group chat. */}
        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-2xl bg-ivory border border-mountain-100 p-7">
            <p className="text-mountain-600 leading-relaxed max-w-2xl">
              {SPACES.notice}
            </p>
            <div className="flex flex-col items-stretch md:items-end gap-2 shrink-0">
              <a
                href={SPACES.communityHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory px-6 py-3 text-sm tracking-wide transition-colors whitespace-nowrap"
              >
                <MessageCircle size={16} className="flex-none" />
                {SPACES.communityLabel}
                <ArrowUpRight size={14} className="flex-none" />
              </a>
              <a
                href={SPACES.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.2em] text-mountain-500 hover:text-dawn-500 transition-colors px-2 py-1"
              >
                or {SPACES.ctaLabel.toLowerCase()}
                <ArrowUpRight size={12} className="flex-none" aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
