"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import { WHO_FOR } from "@/lib/content";
import { Check } from "lucide-react";

export default function IsThisYou() {
  return (
    <section id="is-this-you" className="py-16 md:py-24 bg-ivory">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="bg-mountain-50 border border-mountain-100 rounded-3xl p-8 md:p-12">
            <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium">
              Is this you?
            </p>
            <h2 className="font-display text-2xl md:text-4xl text-mountain-700 mt-3 leading-snug">
              When the inside doesn&apos;t match the outside,{" "}
              <span className="italic text-dawn-500">
                and you can&apos;t yet say why.
              </span>
            </h2>
            <ul className="mt-8 space-y-5">
              {WHO_FOR.map((w) => (
                <li key={w} className="flex gap-3 items-start">
                  <Check
                    size={18}
                    className="text-dawn-500 mt-1 flex-shrink-0"
                  />
                  <span className="text-mountain-600 leading-relaxed">{w}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/clarity-call"
              className="mt-9 inline-flex items-center justify-center w-full sm:w-auto rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory px-8 py-3.5 text-sm tracking-wide transition-colors"
            >
              Book a Clarity Call →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
