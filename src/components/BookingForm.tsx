"use client";

import {
  MessageCircle,
  Instagram,
  ArrowUpRight,
  Sparkles,
  Mountain,
} from "lucide-react";
import Reveal from "./Reveal";
import { SITE } from "@/lib/content";
import {
  trackWhatsappClick,
  trackInstagramClick,
  type OfferingKey,
} from "@/lib/analytics";

/**
 * Direct-contact section. No form. No "send into the void."
 * Visitors land on WhatsApp (or Instagram) where Savan actually replies.
 */
export default function BookingForm() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-gradient-to-b from-mountain-50 to-ivory"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium text-center">
            Let&apos;s talk
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight text-center max-w-3xl mx-auto">
            The fastest way to reach me
            <span className="block italic text-dawn-500 font-normal mt-1">
              is on WhatsApp.
            </span>
          </h2>
          <p className="mt-5 text-mountain-600 text-center max-w-2xl mx-auto leading-relaxed">
            Send me a message — even one line. Tell me what&apos;s pulling you here, and I&apos;ll personally reply with the next step (usually a couple of Clarity Call slots).
          </p>
        </Reveal>

        {/* Primary WhatsApp card */}
        <Reveal delay={0.05}>
          <div className="mt-12 rounded-3xl bg-mountain-700 text-ivory p-8 md:p-12 shadow-soft relative overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,197,94,0.18),_transparent_60%)]"
            />
            <div className="relative flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-[#25D366] grid place-items-center mb-5 shadow-glow">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <p className="text-xs uppercase tracking-[0.24em] text-dawn-200 font-medium">
                WhatsApp
              </p>
              <h3 className="font-display text-3xl md:text-4xl mt-3 leading-tight max-w-xl">
                Send me a message — I read every one.
              </h3>
              <a
                href={SITE.whatsappUrlGeneral}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsappClick({
                    location: "booking_form",
                    offering: "general",
                  })
                }
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white px-8 py-4 text-base tracking-wide transition-all duration-300 hover:-translate-y-0.5 shadow-soft"
              >
                <MessageCircle className="w-5 h-5" />
                Message me on WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="mt-4 text-xs text-ivory/60 italic">
                Reply usually within 24 hours · India time zone
              </p>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackInstagramClick({
                    location: "booking_form",
                    account: "sitwithsavan",
                  })
                }
                className="mt-5 text-sm text-ivory/85 hover:text-dawn-200 underline underline-offset-4 decoration-ivory/30 transition-colors"
              >
                Not ready to talk yet? Follow the daily sit on {SITE.instagramHandle}.
              </a>
            </div>
          </div>
        </Reveal>

        {/* Intent shortcuts */}
        <Reveal delay={0.12}>
          <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <IntentCard
              icon={<Sparkles className="w-4 h-4" />}
              tag="Clarity Call"
              text="Book a 1:1"
              href={SITE.whatsappUrlClarity}
              offering="clarity_call"
            />
            <IntentCard
              icon={<Mountain className="w-4 h-4" />}
              tag="3-Month 1:1"
              text="Starts with a Clarity Call"
              href="/clarity-call"
              offering="coaching"
            />
          </div>
        </Reveal>

        {/* Instagram fallback */}
        <Reveal delay={0.18}>
          <div className="mt-10 text-center">
            <a
              href={SITE.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackInstagramClick({
                  location: "booking_form",
                  account: "sitwithsavan",
                })
              }
              className="inline-flex items-center gap-2 text-mountain-700 hover:text-dawn-500 transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Or DM &ldquo;CLARITY&rdquo; on Instagram · {SITE.instagramHandle}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function IntentCard({
  icon,
  tag,
  text,
  href,
  offering,
}: {
  icon: React.ReactNode;
  tag: string;
  text: string;
  href: string;
  offering: OfferingKey;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={
        external
          ? () => trackWhatsappClick({ location: "booking_form", offering })
          : undefined
      }
      className="group rounded-2xl bg-ivory border border-mountain-100 hover:border-dawn-300 p-5 flex flex-col gap-2 transition-all duration-300 hover:shadow-soft"
    >
      <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-dawn-500 font-medium">
        {icon}
        {tag}
      </span>
      <span className="font-display text-lg text-mountain-700 leading-snug">
        {text}
      </span>
      <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-mountain-500 group-hover:text-dawn-500 transition-colors">
        {external ? "Open WhatsApp" : "See the Clarity Call"}
        <ArrowUpRight className="w-3 h-3" />
      </span>
    </a>
  );
}
