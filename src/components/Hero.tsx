"use client";

import { motion } from "framer-motion";
import { ArrowRight, Instagram } from "lucide-react";
import { SITE, HERO_BULLETS, IMAGES } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden grain min-h-[100svh] flex items-center"
    >
      {/* Background art */}
      <div aria-hidden className="absolute inset-0 bg-dawn-gradient" />

      {/* Mountain silhouette layers */}
      <svg
        aria-hidden
        viewBox="0 0 1440 320"
        className="absolute bottom-0 inset-x-0 w-full text-mountain-300/55"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,224 L120,200 L260,260 L380,180 L520,240 L640,150 L760,210 L880,140 L1020,220 L1160,170 L1290,230 L1440,180 L1440,320 L0,320 Z"
        />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 1440 320"
        className="absolute bottom-0 inset-x-0 w-full text-mountain-500/70"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,260 L160,230 L320,280 L480,220 L640,270 L800,210 L960,260 L1120,200 L1280,250 L1440,220 L1440,320 L0,320 Z"
        />
      </svg>

      {/* Floating sun */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute right-10 md:right-24 top-28 md:top-36 w-40 md:w-64 aspect-square rounded-full bg-gradient-to-br from-dawn-200 via-dawn-300 to-dawn-400 shadow-glow animate-float"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 md:pt-32 pb-20 w-full grid lg:grid-cols-[1.4fr,1fr] gap-12 lg:gap-16 items-center">
        {/* Left: copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="uppercase tracking-[0.28em] text-xs md:text-sm text-dawn-600 font-medium"
          >
            {SITE.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[80px] leading-[1.02] text-mountain-700 mt-5 max-w-3xl"
          >
            {SITE.hero}
            <span className="block text-dawn-500 italic font-normal mt-2">
              {SITE.heroAccent}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-7 max-w-xl text-base md:text-lg text-mountain-600 leading-relaxed"
          >
            {SITE.subtitle}
          </motion.p>

          {/* CTA pair — primary (Clarity Call) is the loud dark button.
              Secondary (IG DM) is a quieter outlined chip so the visual
              hierarchy reads "do this first; this if you'd rather DM." */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <a
              href="/clarity-call"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory px-7 py-4 text-sm md:text-base tracking-wide transition-colors shadow-soft"
            >
              Book a Clarity Call
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={SITE.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-sm text-mountain-600 hover:text-dawn-500 transition-colors"
            >
              <Instagram size={14} />
              <span>or DM &quot;{SITE.dmKeyword}&quot; on Instagram</span>
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-14 md:mt-20 grid grid-cols-3 max-w-xl gap-6"
          >
            {HERO_BULLETS.map((b) => (
              <div key={b.label} className="border-l border-mountain-300/60 pl-4">
                <dt className="font-display text-3xl md:text-4xl text-mountain-700">
                  {b.value}
                </dt>
                <dd className="text-xs md:text-sm text-mountain-600 mt-1 leading-tight">
                  {b.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right: portrait — uses real photo when /public/photos/savan-portrait.jpg exists,
            otherwise falls back to a soft gradient. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: "easeOut" }}
          className="hidden lg:block relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-soft"
        >
          {/* Gradient fallback (always present underneath) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, #FCE7DA 0%, #F0A487 35%, #557A95 75%, #2A4459 100%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0px, transparent 200px), radial-gradient(circle at 70% 70%, rgba(31,51,68,0.25) 0px, transparent 220px)",
            }}
          />

          {/* Real photo (silently hides if file missing — gradient stays visible) */}
          {IMAGES.heroPortrait && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={IMAGES.heroPortrait}
              alt={IMAGES.heroPortraitAlt}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          )}

          {/* Bottom plaque */}
          <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 bg-gradient-to-t from-mountain-700/90 via-mountain-700/30 to-transparent">
            <p className="text-ivory text-xs uppercase tracking-[0.24em]">
              Hi, I&apos;m
            </p>
            <p className="font-display text-4xl text-ivory mt-1">
              {SITE.brand}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
