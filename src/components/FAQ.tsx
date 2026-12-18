"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { FAQ as FAQS, SITE } from "@/lib/content";

/**
 * Render a string with any embedded http(s) URLs converted into clickable
 * anchor tags. Keeps content as plain strings in `content.ts` (no JSX), but
 * still gives visitors a clickable link when an answer references a URL.
 *
 * Trailing punctuation that often gets glued to URLs in prose ('.', ',',
 * ')' etc.) is split off so the link doesn't capture it.
 */
function linkify(text: string): ReactNode[] {
  const pattern = /https?:\/\/[^\s<>"]+/g;
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    let url = m[0];
    let trail = "";
    while (/[.,);!?]$/.test(url)) {
      trail = url.slice(-1) + trail;
      url = url.slice(0, -1);
    }
    out.push(
      <a
        key={`url-${key++}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-dawn-500 hover:text-dawn-600 underline underline-offset-4 decoration-dawn-300/60 hover:decoration-dawn-500 transition-colors break-all"
      >
        {url}
      </a>,
    );
    if (trail) out.push(trail);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function FAQ({ ids }: { ids?: readonly string[] } = {}) {
  const [open, setOpen] = useState<number | null>(0);
  const items = ids
    ? ids.flatMap((id) => FAQS.filter((f) => f.id === id))
    : FAQS;

  return (
    <section id="faq" className="py-20 md:py-28 bg-mountain-50">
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
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.id} delay={i * 0.03}>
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
                          {linkify(f.a)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Quiet tail softener — bridges the abrupt FAQ end into the
            BookingForm. No button, no card; just a sentence with the
            WhatsApp link inline. */}
        <Reveal delay={0.1}>
          <p className="mt-12 text-center text-mountain-500 italic max-w-xl mx-auto leading-relaxed">
            Still wondering? The simplest path is{" "}
            <a
              href={SITE.whatsappUrlGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dawn-500 hover:text-dawn-600 underline underline-offset-4 decoration-dawn-300/50 hover:decoration-dawn-500 transition-colors not-italic"
            >
              a one-line message
            </a>
            {" "}— often where the clearest first conversation begins.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
