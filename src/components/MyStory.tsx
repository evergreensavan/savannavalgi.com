"use client";

import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import InlineVideo from "./InlineVideo";
import { STORY } from "@/lib/content";
import { trackReadFullStory } from "@/lib/analytics";

/**
 * Indexes (in STORY.beats) used for the condensed homepage view. The full
 * 7-beat arc lives at /story; the homepage shows only:
 *   1 → "Meditation, the door"   (origin)
 *   4 → "Day 100. Day 160. Still running." (visible practice + video)
 *   6 → "Now — practising in public, holding space in private" (landing)
 * Three beats give 80% of the trust signal in 30% of the scroll.
 */
const CONDENSED_BEAT_INDEXES = [1, 4, 6] as const;

/**
 * Pull-quote shown only on the condensed homepage view, between the 2nd
 * and 3rd beat. Lifted from the "Mentors who stayed" beat (which is cut
 * from the homepage condensed view) so its essence is preserved.
 */
const CONDENSED_PULL_QUOTE =
  "The most useful thing one human can give another — unhurried, non-judgmental attention.";

type StoryImage = {
  src: string;
  alt: string;
  caption: string;
  /**
   * Set to `true` while we're waiting on a real photo file. Pending images
   * are filtered out before render, so the beat appears as text + ornament
   * pause (clean, intentional) instead of an ugly gradient placeholder.
   * Once the JPEG lands at `src`, remove this flag and the photo appears.
   */
  pending?: boolean;
};

type StoryVideo = {
  /** Local MP4 path (under /public) — used by the MP4 player path. */
  src?: string;
  /** Instagram iframe embed URL — used when we want the real IG player. */
  embedUrl?: string;
  /** Public path to a still frame from the reel. */
  poster: string;
  /**
   * Canonical IG URL — kept around so the caption can offer an "open on IG"
   * link for visitors who want to leave a comment / like the original post.
   */
  href?: string;
  /** Alt text for the poster image. */
  posterAlt?: string;
  /** Small uppercase caption shown beneath the card. */
  caption: string;
};

/* -------------------------------------------------------------------------- */
/*                          MEDIA RENDERERS                                   */
/* -------------------------------------------------------------------------- */

/**
 * StoryVideoEmbed — polaroid-style card for a story beat that references a
 * reel. The MP4 is hosted by us so playback happens inline on the page.
 *
 * Visual: same rounded/ivory frame and dawn-coral play button as the photo
 * cards, so the timeline reads as one continuous polaroid layout. Tapping
 * the play button swaps the still for a native <video> element with
 * controls — no Instagram chrome, no redirect.
 */
function StoryVideoEmbed({ video }: { video: StoryVideo }) {
  return (
    <figure className="w-full max-w-[280px] mx-auto md:mx-0">
      <InlineVideo
        videoSrc={video.src}
        poster={video.poster}
        posterAlt={video.posterAlt ?? video.caption}
        aspectClass="aspect-[9/16]"
        variant="story"
      />
      <figcaption className="mt-3 px-2 text-[11px] uppercase tracking-[0.2em] text-mountain-500 text-center">
        {video.caption}
        {video.href && (
          <>
            {" · "}
            <a
              href={video.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-dawn-500 transition-colors lowercase tracking-normal"
            >
              view on instagram <span aria-hidden>↗</span>
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * StoryImages — renders the photo side of a story beat.
 *  - 0 images → quiet ornament pause (keeps the timeline rhythm)
 *  - 1 image  → single full-bleed figure
 *  - 2 images → small overlapping collage (slightly tilted, IG-style)
 *  - 3 images → cascading collage (three Polaroids fanned out)
 */
function StoryImages({ images }: { images: StoryImage[] }) {
  if (images.length === 0) {
    return (
      <div className="hidden md:flex w-full max-w-sm items-center justify-center py-12 text-mountain-300">
        <div className="flex items-center gap-3">
          <span className="w-8 h-px bg-mountain-200" />
          <span className="font-display italic text-xl text-dawn-300">·</span>
          <span className="w-8 h-px bg-mountain-200" />
        </div>
      </div>
    );
  }

  if (images.length === 1) {
    const img = images[0];
    return (
      <figure className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-soft border border-mountain-100 bg-ivory-50 group">
        <div className="aspect-[4/5] relative">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, #FCE7DA 0%, #F0A487 50%, #557A95 100%)",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        </div>
        {img.caption && (
          <figcaption className="px-4 py-3 text-[11px] uppercase tracking-[0.2em] text-mountain-500 text-center bg-ivory">
            {img.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (images.length === 2) {
    // 2-up collage (slight overlap + tilt for a Polaroid-on-a-desk feel).
    return (
      <div className="relative w-full max-w-md py-6">
        {images.map((img, idx) => {
          const isFirst = idx === 0;
          return (
            <figure
              key={idx}
              className={`absolute w-[62%] rounded-2xl overflow-hidden shadow-soft border border-mountain-100 bg-ivory-50 group transition-transform duration-500 hover:rotate-0 hover:z-10 ${
                isFirst
                  ? "left-0 top-0 -rotate-3 z-[2]"
                  : "right-0 top-12 rotate-3 z-[1]"
              }`}
            >
              <div className="aspect-[4/5] relative">
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background: isFirst
                      ? "linear-gradient(135deg, #FCE7DA 0%, #F0A487 60%, #557A95 100%)"
                      : "linear-gradient(135deg, #557A95 0%, #F0A487 60%, #FCE7DA 100%)",
                  }}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              {img.caption && (
                <figcaption className="px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-mountain-500 text-center bg-ivory">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          );
        })}
        {/* Spacer that gives the absolute children real height */}
        <div className="aspect-[5/4] w-full invisible" aria-hidden />
      </div>
    );
  }

  // 3+ images → "scattered Polaroids on a desk" layout. Two cards live side
  // by side at the top, the third drops below them and slightly inward.
  // Each is tilted, no card occludes another's caption, and on hover the
  // focused card pops to the front.
  const cascade = images.slice(0, 3);
  const layout: Array<{ pos: string; rot: string; z: string; tint: string }> = [
    {
      pos: "left-0 top-0",
      rot: "-rotate-[5deg]",
      z: "z-[1]",
      tint: "linear-gradient(135deg, #FCE7DA 0%, #F0A487 60%, #557A95 100%)",
    },
    {
      pos: "right-0 top-[6%]",
      rot: "rotate-[4deg]",
      z: "z-[2]",
      tint: "linear-gradient(135deg, #F0A487 0%, #FCE7DA 60%, #557A95 100%)",
    },
    {
      pos: "left-[24%] top-[58%]",
      rot: "-rotate-[2deg]",
      z: "z-[3]",
      tint: "linear-gradient(135deg, #557A95 0%, #F0A487 60%, #FCE7DA 100%)",
    },
  ];

  return (
    <div className="relative w-full max-w-md mx-auto py-6">
      {cascade.map((img, idx) => {
        const slot = layout[idx];
        return (
          <figure
            key={idx}
            className={`absolute w-[48%] rounded-2xl overflow-hidden shadow-soft border border-mountain-100 bg-ivory-50 group transition-transform duration-500 hover:rotate-0 hover:scale-[1.04] hover:z-20 ${slot.pos} ${slot.rot} ${slot.z}`}
          >
            <div className="aspect-[4/5] relative">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: slot.tint }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            {img.caption && (
              <figcaption className="px-2 py-2 text-[9px] uppercase tracking-[0.16em] text-mountain-500 text-center bg-ivory">
                {img.caption}
              </figcaption>
            )}
          </figure>
        );
      })}
      {/* Spacer — third card sits at top-58% + ~70% own height. Reserve
          roughly 1.7× width of vertical space so the trio doesn't collide
          with the next beat below. */}
      <div className="aspect-[1/1.65] w-full invisible" aria-hidden />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              MAIN SECTION                                  */
/* -------------------------------------------------------------------------- */

type StoryBeat = {
  year: string;
  title: string;
  body: string;
  images?: StoryImage[];
  video?: StoryVideo;
};

type MyStoryProps = {
  /**
   * If true, render only the 3 condensed beats + a pull-quote + a "Read the
   * full story" CTA. Used on the homepage. Defaults to false (full arc),
   * which is what /story renders.
   */
  condensed?: boolean;
};

export default function MyStory({ condensed = false }: MyStoryProps) {
  // Pick which beats to render. In condensed mode, also re-stamp the order
  // index so the timeline-flip (left/right alternation) reads naturally
  // even though the original indexes are non-contiguous.
  const beatsToRender: Array<{ beat: StoryBeat; orderIndex: number }> =
    condensed
      ? CONDENSED_BEAT_INDEXES.map((origIdx, orderIndex) => ({
          beat: STORY.beats[origIdx] as StoryBeat,
          orderIndex,
        }))
      : (STORY.beats as StoryBeat[]).map((beat, orderIndex) => ({
          beat,
          orderIndex,
        }));

  return (
    <section
      id="story"
      className="py-16 md:py-28 bg-gradient-to-b from-ivory to-mountain-50"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs md:text-sm uppercase tracking-[0.28em] text-dawn-500 font-medium text-center">
            {STORY.eyebrow}
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight text-center">
            {STORY.heading}{" "}
            <span className="block md:inline italic text-dawn-500 font-normal mt-1 md:mt-0">
              {STORY.accent}
            </span>
          </h2>
        </Reveal>

        <ol className="mt-12 md:mt-16 relative">
          {/* Vertical thread (desktop) */}
          <div
            aria-hidden
            className="hidden md:block absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-px bg-mountain-200"
          />

          {beatsToRender.map(({ beat: b, orderIndex: i }) => {
            const flipped = i % 2 === 1;
            // Drop pending photos before render so the beat doesn't show a
            // raw gradient placeholder card.
            const images = (b.images ?? []).filter((img) => !img.pending);
            // In condensed mode, drop a quiet pull-quote between beat #2
            // and beat #3 so the homepage gets one big-emphasis line that
            // the eye can land on. Rendered as its own <li> sibling (not
            // nested inside the beat's Reveal) to keep the <ol> structure
            // valid.
            const showPullQuote = condensed && i === 1;
            return (
              <Fragment key={b.title}>
                <Reveal delay={i * 0.05}>
                  <li className="relative md:grid md:grid-cols-2 md:gap-12 items-center mb-12 md:mb-24">
                    {/* TEXT side */}
                    <div
                      className={`md:flex ${
                        flipped
                          ? "md:justify-start md:pl-10 md:order-2"
                          : "md:justify-end md:pr-10 md:order-1"
                      }`}
                    >
                      <div
                        className={`max-w-md ${
                          flipped ? "md:text-left" : "md:text-right"
                        }`}
                      >
                        <span className="text-[11px] uppercase tracking-[0.2em] text-mountain-500 mb-2 block">
                          {b.year}
                        </span>
                        <h3 className="font-display text-2xl md:text-3xl text-mountain-700 leading-snug">
                          {b.title}
                        </h3>
                        <p className="mt-4 text-mountain-600 leading-relaxed">
                          {b.body}
                        </p>
                      </div>
                    </div>

                    {/* Dot on the spine */}
                    <span
                      aria-hidden
                      className="hidden md:block absolute top-6 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-dawn-500 ring-4 ring-ivory z-10"
                    />

                    {/* MEDIA side — video if present, else images */}
                    <div
                      className={`mt-6 md:mt-0 ${
                        flipped
                          ? "md:pr-10 md:order-1 md:flex md:justify-end"
                          : "md:pl-10 md:order-2 md:flex md:justify-start"
                      }`}
                    >
                      {b.video ? (
                        <StoryVideoEmbed video={b.video} />
                      ) : (
                        <StoryImages images={images} />
                      )}
                    </div>
                  </li>
                </Reveal>
                {showPullQuote && (
                  <Reveal>
                    <li className="my-12 md:my-20 list-none">
                      <figure className="max-w-3xl mx-auto text-center px-2">
                        <span
                          aria-hidden
                          className="block w-12 h-px bg-dawn-300 mx-auto mb-6"
                        />
                        <blockquote className="font-display text-2xl md:text-4xl text-mountain-700 leading-snug italic">
                          {CONDENSED_PULL_QUOTE}
                        </blockquote>
                        <figcaption className="mt-5 text-[11px] uppercase tracking-[0.22em] text-mountain-500">
                          What my coaches taught me
                        </figcaption>
                      </figure>
                    </li>
                  </Reveal>
                )}
              </Fragment>
            );
          })}
        </ol>

        {condensed && (
          <Reveal>
            <div className="mt-4 md:mt-8 flex justify-center">
              <Link
                href="/story"
                className="group inline-flex items-center gap-2 rounded-full border border-mountain-300 hover:border-dawn-400 hover:text-dawn-500 text-mountain-600 px-6 py-3 text-sm tracking-wide transition-colors"
              >
                Read the full story
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
