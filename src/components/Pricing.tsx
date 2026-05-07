"use client";

import { Check, Sparkles, Users, Tag } from "lucide-react";
import Reveal from "./Reveal";
import { PRICING } from "@/lib/content";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 md:py-32 bg-ivory relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium text-center">
            Investment
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight text-center max-w-3xl mx-auto">
            Three paths.
            <span className="italic text-dawn-500 font-normal"> One immersion.</span>
          </h2>
          <p className="mt-5 text-mountain-600 text-center max-w-2xl mx-auto leading-relaxed">
            Choose the level of stay that fits your rhythm. The training, daily 1:1
            coaching with Savan, and certification are identical across all paths.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {PRICING.map((p, i) => (
            <Reveal key={p.tier} delay={i * 0.08}>
              <div
                className={`relative h-full rounded-3xl p-8 md:p-9 transition-all duration-500 ${
                  p.highlighted
                    ? "bg-mountain-700 text-ivory shadow-soft md:scale-[1.03] border border-dawn-300/30"
                    : "bg-ivory-50 border border-mountain-100 text-mountain-700 hover:border-dawn-300"
                }`}
              >
                {p.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-dawn-500 text-ivory text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-full">
                    <Sparkles size={12} />
                    Most chosen
                  </span>
                )}
                <p
                  className={`text-xs uppercase tracking-[0.22em] ${
                    p.highlighted ? "text-dawn-200" : "text-dawn-500"
                  }`}
                >
                  {p.tier}
                </p>
                <p className="font-display text-4xl md:text-5xl mt-3">
                  {p.price}
                </p>
                <p
                  className={`text-sm mt-2 ${
                    p.highlighted ? "text-mountain-100/80" : "text-mountain-500"
                  }`}
                >
                  {p.duration} · {p.description}
                </p>

                <div
                  className={`my-7 h-px ${
                    p.highlighted ? "bg-mountain-500/50" : "bg-mountain-200/70"
                  }`}
                />

                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 items-start text-sm">
                      <Check
                        size={16}
                        className={`mt-0.5 flex-shrink-0 ${
                          p.highlighted ? "text-dawn-300" : "text-dawn-500"
                        }`}
                      />
                      <span
                        className={
                          p.highlighted ? "text-ivory/90" : "text-mountain-600"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#register"
                  className={`mt-9 inline-flex w-full justify-center items-center gap-2 rounded-full px-6 py-3.5 text-sm tracking-wide transition-colors ${
                    p.highlighted
                      ? "bg-dawn-500 hover:bg-dawn-400 text-ivory"
                      : "bg-mountain-700 hover:bg-mountain-600 text-ivory"
                  }`}
                >
                  Reserve this path
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Offers */}
        <div className="mt-16 grid md:grid-cols-3 gap-5">
          <Reveal>
            <div className="rounded-2xl border border-dawn-300/60 bg-dawn-100/40 p-6 flex gap-4 items-start">
              <Tag className="text-dawn-600 flex-shrink-0 mt-0.5" size={22} />
              <div>
                <p className="font-display text-xl text-mountain-700">
                  Early reservation
                </p>
                <p className="text-sm text-mountain-600 mt-1">
                  Register within 7 days of inquiry and receive ₹10,000 off your
                  total fee.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-dawn-300/60 bg-dawn-100/40 p-6 flex gap-4 items-start">
              <Users className="text-dawn-600 flex-shrink-0 mt-0.5" size={22} />
              <div>
                <p className="font-display text-xl text-mountain-700">
                  Bring a friend
                </p>
                <p className="text-sm text-mountain-600 mt-1">
                  Invite a friend who joins, and receive an additional 5% off your
                  fee.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-dawn-300/60 bg-dawn-100/40 p-6 flex gap-4 items-start">
              <Sparkles className="text-dawn-600 flex-shrink-0 mt-0.5" size={22} />
              <div>
                <p className="font-display text-xl text-mountain-700">
                  Flexible payment
                </p>
                <p className="text-sm text-mountain-600 mt-1">
                  Reserve with ₹60,000 today; spread the rest across two simple
                  installments before your start date.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-10 text-center text-sm text-mountain-500 italic">
          Only 14 seats per cohort · all prices in INR · seats fill quickly
        </p>
      </div>
    </section>
  );
}
