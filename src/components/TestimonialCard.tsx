import { Quote } from "lucide-react";
import { TESTIMONIALS, type TestimonialId } from "@/lib/content";

type Props = {
  id: TestimonialId;
  tone?: "light" | "dark";
};

export default function TestimonialCard({ id, tone = "light" }: Props) {
  const t = TESTIMONIALS[id];
  const dark = tone === "dark";

  return (
    <figure
      className={`h-full rounded-2xl p-6 md:p-7 flex flex-col ${
        dark
          ? "bg-mountain-600/40 border border-mountain-500/50"
          : "bg-ivory-50 border border-mountain-100 shadow-soft"
      }`}
    >
      <Quote
        className={`w-5 h-5 ${dark ? "text-dawn-300" : "text-dawn-400"}`}
        aria-hidden
      />
      <blockquote
        className={`mt-4 font-display text-lg md:text-xl leading-snug ${
          dark ? "text-ivory/95" : "text-mountain-700"
        }`}
      >
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-auto pt-5">
        <p
          className={`text-[10px] uppercase tracking-[0.22em] font-medium ${
            dark ? "text-dawn-300" : "text-dawn-500"
          }`}
        >
          {t.label}
        </p>
        {t.note && (
          <p
            className={`mt-2 text-xs italic leading-relaxed ${
              dark ? "text-mountain-100/70" : "text-mountain-500"
            }`}
          >
            {t.note}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
