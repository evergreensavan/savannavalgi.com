"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { SITE, HERO_BULLETS } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden grain min-h-[100svh] flex items-center"
    >
      {/* Background art */}
      <div
        aria-hidden
        className="absolute inset-0 bg-dawn-gradient"
      />
      {/* Mountain silhouette */}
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

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 md:pt-32 pb-20 w-full">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="uppercase tracking-[0.28em] text-xs md:text-sm text-dawn-600 font-medium"
        >
          A 21-Day Awareness Immersion · Himachal · India
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[1.02] text-mountain-700 mt-5 max-w-4xl"
        >
          {SITE.course}
          <span className="block text-dawn-500 italic font-normal mt-2 text-3xl sm:text-4xl md:text-5xl">
            for the city-tired soul.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-7 max-w-2xl text-base md:text-lg text-mountain-600 leading-relaxed"
        >
          A Vipassana-rooted immersion to build clarity, lasting habits, and the
          freedom of an inner vacation — one you can carry back into your inbox,
          your relationships, your Tuesday. Held in the Himalayas. Guided by{" "}
          <span className="text-mountain-700 font-medium">Savan</span> with
          intimate 1:1 coaching.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-mountain-600"
        >
          <span className="inline-flex items-center gap-2">
            <Calendar size={16} className="text-dawn-500" />
            {SITE.dates}
          </span>
          <span className="hidden sm:inline text-mountain-300">·</span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} className="text-dawn-500" />
            {SITE.location}
          </span>
          <span className="hidden sm:inline text-mountain-300">·</span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-dawn-500" />
            14 seats only
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#register"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory px-7 py-4 text-sm md:text-base tracking-wide transition-colors"
          >
            Reserve your seat
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href={SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-mountain-700/30 hover:border-mountain-700 text-mountain-700 px-7 py-4 text-sm md:text-base tracking-wide transition-colors backdrop-blur-sm bg-ivory/40"
          >
            Book a 15-min free call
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
    </section>
  );
}
