"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { CURRICULUM, SESSION_TIMING } from "@/lib/content";

export default function Curriculum() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="curriculum"
      className="py-24 md:py-32 bg-mountain-700 text-ivory relative overflow-hidden"
    >
      {/* Subtle starscape */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(252, 231, 218, 0.4) 0px, transparent 1px), radial-gradient(circle at 80% 60%, rgba(252, 231, 218, 0.3) 0px, transparent 1px), radial-gradient(circle at 50% 80%, rgba(252, 231, 218, 0.25) 0px, transparent 1px)",
          backgroundSize: "120px 120px, 200px 200px, 90px 90px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs md:text-sm uppercase tracking-[0.28em] text-dawn-300 font-medium">
            The Curriculum
          </p>
          <h2 className="font-display text-4xl md:text-5xl mt-4 max-w-3xl leading-tight">
            Three weeks. Three movements.
            <span className="block italic text-dawn-300 font-normal mt-2">
              One inner vacation.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-[1.4fr,1fr] gap-12">
          <div className="space-y-4">
            {CURRICULUM.map((w, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={w.week} delay={i * 0.05}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className={`w-full text-left rounded-2xl border transition-all duration-500 ${
                      isOpen
                        ? "bg-mountain-600/70 border-dawn-300/50 shadow-soft"
                        : "bg-mountain-700/50 border-mountain-600/60 hover:border-dawn-300/40"
                    }`}
                  >
                    <div className="px-6 md:px-8 py-6 flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <span className="text-xs uppercase tracking-[0.22em] text-dawn-300">
                          {w.week}
                        </span>
                        <h3 className="font-display text-2xl md:text-3xl mt-1 leading-tight">
                          {w.theme}
                        </h3>
                      </div>
                      <div className="ml-auto pt-1">
                        <ChevronDown
                          className={`text-dawn-300 transition-transform duration-500 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          size={22}
                        />
                      </div>
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 md:px-8 pb-8">
                            <p className="text-mountain-100/80 leading-relaxed">
                              {w.blurb}
                            </p>
                            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                              {w.modules.map((m) => (
                                <li
                                  key={m}
                                  className="flex gap-3 items-start text-sm text-ivory/90"
                                >
                                  <Check
                                    size={16}
                                    className="text-dawn-300 mt-0.5 flex-shrink-0"
                                  />
                                  <span>{m}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Daily Schedule */}
          <Reveal delay={0.1}>
            <div className="bg-mountain-600/40 border border-mountain-500/40 rounded-2xl p-7 md:p-9 sticky top-28">
              <p className="text-xs uppercase tracking-[0.22em] text-dawn-300">
                A typical day
              </p>
              <h3 className="font-display text-2xl md:text-3xl mt-2">
                Daily Rhythm
              </h3>
              <ul className="mt-7 divide-y divide-mountain-500/40">
                {SESSION_TIMING.map((s) => (
                  <li
                    key={s.time}
                    className="flex justify-between gap-6 py-3 text-sm"
                  >
                    <span className="text-dawn-200 font-medium tabular-nums tracking-tight">
                      {s.time}
                    </span>
                    <span className="text-ivory/85 text-right">{s.label}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-xs text-mountain-100/70 italic">
                Sundays are completely unstructured — a true day of inner rest.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
