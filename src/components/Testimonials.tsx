"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const total = TESTIMONIALS.length;
  const t = TESTIMONIALS[idx];

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % total), 7500);
    return () => clearInterval(id);
  }, [total]);

  const go = (n: number) => setIdx(((n % total) + total) % total);

  return (
    <section className="py-24 md:py-32 bg-mountain-700 text-ivory relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 -left-20 w-96 h-96 rounded-full bg-dawn-500/20 blur-[100px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -right-20 w-96 h-96 rounded-full bg-mountain-300/20 blur-[120px]"
      />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-300 font-medium">
            From the people I&apos;ve sat with
          </p>
          <h2 className="font-display text-4xl md:text-5xl mt-4 leading-tight">
            What they say,{" "}
            <span className="italic text-dawn-300 font-normal">in their own words.</span>
          </h2>
        </Reveal>

        <div className="mt-14 relative min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Quote
                className="mx-auto text-dawn-300 mb-6"
                size={36}
              />
              <p className="font-display text-2xl md:text-3xl leading-snug max-w-3xl mx-auto text-ivory/95 italic">
                “{t.quote}”
              </p>
              <div className="mt-8">
                <p className="font-medium tracking-wide">{t.name}</p>
                <p className="text-sm text-mountain-100/70 mt-1">{t.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => go(idx - 1)}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-mountain-500/60 hover:border-dawn-300 hover:text-dawn-300 grid place-items-center transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === idx ? "bg-dawn-300 w-6" : "bg-mountain-400 hover:bg-mountain-300"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(idx + 1)}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-mountain-500/60 hover:border-dawn-300 hover:text-dawn-300 grid place-items-center transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
