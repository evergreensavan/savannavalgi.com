"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { FAQ as FAQS } from "@/lib/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32 bg-mountain-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium text-center">
            Frequently asked
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight text-center">
            Honest answers,
            <span className="italic text-dawn-500 font-normal"> no marketing.</span>
          </h2>
        </Reveal>

        <div className="mt-14 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.03}>
                <div
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "bg-ivory border-dawn-300 shadow-soft"
                      : "bg-ivory/60 border-mountain-100 hover:border-dawn-300/60"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full text-left px-6 md:px-7 py-5 flex items-start gap-4"
                  >
                    <span className="font-display text-lg md:text-xl text-mountain-700 flex-1 leading-snug">
                      {f.q}
                    </span>
                    <span
                      className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full grid place-items-center transition-all ${
                        isOpen
                          ? "bg-dawn-500 text-ivory rotate-45"
                          : "bg-dawn-100 text-dawn-600"
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 md:px-7 pb-6 text-mountain-600 leading-relaxed">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
