"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { VENUE_IMAGES, SITE } from "@/lib/content";

export default function Venue() {
  const [idx, setIdx] = useState(0);
  const total = VENUE_IMAGES.length;

  const go = (next: number) => setIdx(((next % total) + total) % total);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 5500);
    return () => clearInterval(t);
  }, [total]);

  return (
    <section
      id="venue"
      className="py-24 md:py-32 bg-gradient-to-b from-dawn-50 to-ivory"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr,1.3fr] gap-12 lg:gap-16 items-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-600 font-medium">
            Where it happens
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight">
            A small Himalayan village,
            <span className="block italic text-dawn-500 font-normal">
              far from anything that buzzes.
            </span>
          </h2>
          <div className="mt-8 space-y-4 text-mountain-600 leading-relaxed">
            <p>
              We hold the immersion in a quiet stone village above Dharamshala,
              tucked into the lower Dhauladhar ranges. Rooms are simple, warm and
              built with respect for the local architecture — not against it.
            </p>
            <p>
              The neighbours are a few cows, free-roaming dogs, the occasional
              horse, and a sky that goes from indigo to apricot every dawn.
              You&apos;ll have everything you need, and almost nothing you don&apos;t.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mountain-700">
            <span className="inline-flex items-center gap-2">
              <Calendar size={16} className="text-dawn-500" />
              {SITE.dates}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-dawn-500" />
              {SITE.location}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-soft bg-mountain-100">
            <AnimatePresence mode="wait">
              <motion.img
                key={idx}
                src={VENUE_IMAGES[idx].src}
                alt={VENUE_IMAGES[idx].alt}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Caption */}
            <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 bg-gradient-to-t from-mountain-700/80 to-transparent">
              <p className="text-ivory text-sm">{VENUE_IMAGES[idx].alt}</p>
            </div>

            {/* Controls */}
            <button
              onClick={() => go(idx - 1)}
              aria-label="Previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ivory/85 hover:bg-ivory text-mountain-700 grid place-items-center backdrop-blur-sm transition-colors shadow-soft"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(idx + 1)}
              aria-label="Next"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-ivory/85 hover:bg-ivory text-mountain-700 grid place-items-center backdrop-blur-sm transition-colors shadow-soft"
            >
              <ChevronRight size={18} />
            </button>

            {/* Dots */}
            <div className="absolute top-4 right-4 flex gap-1.5">
              {VENUE_IMAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === idx ? "bg-ivory w-6" : "bg-ivory/50 hover:bg-ivory/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
