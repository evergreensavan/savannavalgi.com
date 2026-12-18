import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

type CtaLink = { label: string; href: string };

type Props = {
  heading: string;
  body?: string;
  primary: CtaLink;
  secondary?: CtaLink;
};

function linkProps(href: string) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

export default function ClosingCta({ heading, body, primary, secondary }: Props) {
  return (
    <section className="py-16 md:py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-mountain-700 to-mountain-800 text-ivory p-10 md:p-14 text-center relative overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(240,164,135,0.25),_transparent_60%)]"
            />
            <div className="relative">
              <h3 className="font-display text-3xl md:text-5xl leading-tight max-w-2xl mx-auto">
                {heading}
              </h3>
              {body && (
                <p className="mt-5 text-mountain-100/90 max-w-xl mx-auto leading-relaxed">
                  {body}
                </p>
              )}
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href={primary.href}
                  {...linkProps(primary.href)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-dawn-400 hover:bg-dawn-500 text-mountain-800 font-medium shadow-glow transition-all duration-300 hover:-translate-y-0.5"
                >
                  {primary.label}
                  <ArrowRight className="w-4 h-4" />
                </a>
                {secondary && (
                  <a
                    href={secondary.href}
                    {...linkProps(secondary.href)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-ivory/30 hover:border-ivory text-ivory/90 hover:text-ivory transition-colors"
                  >
                    {secondary.label}
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
