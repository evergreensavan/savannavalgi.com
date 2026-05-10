"use client";

import { useState, useRef, useEffect } from "react";

export type InlineVideoProps = {
  /** Poster still shown before playback starts. */
  poster: string;
  /** Alt text for the poster image (used while paused). */
  posterAlt: string;
  /** Tailwind aspect class — defaults to "aspect-[4/5]". Pass "aspect-[9/16]" for reels. */
  aspectClass?: string;
  /** Extra classes for the outer wrapper (e.g. max-width). */
  wrapperClassName?: string;
  /**
   * Round-corner style. "story" mirrors story photo cards; "voice" is a touch
   * larger to read against the dark Voices section background.
   */
  variant?: "story" | "voice";
  /** Local MP4 path under /public, e.g. "/videos/voice-xxx.mp4". */
  videoSrc?: string;
  /**
   * Instagram embed URL (e.g. https://www.instagram.com/p/xxx/embed/).
   * If set, takes precedence over `videoSrc` and renders the real IG iframe
   * inside our polaroid frame on click — preserves the IG player and the
   * like/comment chrome, just visually wrapped in our card style.
   */
  embedUrl?: string;
};

/**
 * InlineVideo — polaroid-style video card that plays inline on the page.
 *
 * Before play: polaroid frame (rounded ivory card, soft shadow, dawn-coral
 * play button overlay) — same visual language as the story photo cards.
 *
 * On play, swaps to one of:
 *   - Instagram iframe (if `embedUrl` is provided) — keeps the real IG
 *     player and engagement, contained inside our polaroid frame.
 *   - Native <video> element (if `videoSrc` is provided) — cleanest look,
 *     no IG branding, file is hosted by us.
 *
 * Either way, the player isn't requested until the user actually clicks
 * play, so the page stays light on first paint.
 */
export default function InlineVideo({
  poster,
  posterAlt,
  aspectClass = "aspect-[4/5]",
  wrapperClassName = "",
  variant = "story",
  videoSrc,
  embedUrl,
}: InlineVideoProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // For the MP4 path: once the <video> is mounted after a user gesture,
  // kick playback automatically. The click counts as the gesture so
  // browsers allow sound-on autoplay.
  useEffect(() => {
    if (playing && !embedUrl && videoRef.current) {
      videoRef.current.play().catch(() => {
        // If autoplay-with-sound is blocked for any reason, the native
        // controls UI still lets the user start playback.
      });
    }
  }, [playing, embedUrl]);

  const cardClasses =
    "relative rounded-2xl overflow-hidden shadow-soft border border-mountain-100 bg-ivory-50";

  // The poster card is a fixed aspect ratio (matches the rest of the polaroid
  // photos). Once the user hits play and we're in iframe mode, IG's embed
  // needs more vertical room than our aspect-ratio-locked frame allows
  // (their iframe = profile header + the video + likes/comments row). We
  // pick a height that gives IG enough space without scrollbars at our
  // typical card width — narrower for the 9:16 reel, taller for the 4:5
  // post embeds (which add a longer caption / comments preview).
  const iframeHeight = aspectClass.includes("9/16") ? 720 : 760;

  return (
    <div className={`${cardClasses} ${wrapperClassName}`}>
      {!playing ? (
        <div className={`relative ${aspectClass}`}>
          {/* Soft dawn fallback if the poster fails to load */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, #FCE7DA 0%, #F0A487 50%, #557A95 100%)",
            }}
          />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dawn-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory cursor-pointer"
            aria-label={`Play video: ${posterAlt}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={poster}
              alt={posterAlt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
            {/* Subtle bottom vignette so the play button always reads */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-mountain-900/30"
            />
            {/* Play disc — soft ivory background, dawn-coral triangle */}
            <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="relative flex items-center justify-center w-16 h-16 rounded-full bg-ivory/90 backdrop-blur-sm shadow-lg ring-1 ring-mountain-200 transition-transform duration-300 group-hover:scale-110">
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 translate-x-[2px] text-dawn-500"
                  aria-hidden
                >
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </span>
            </span>
          </button>
        </div>
      ) : embedUrl ? (
        // Instagram iframe — real IG player + engagement, contained inside
        // our polaroid frame. We let the card grow to the iframe's natural
        // height so IG's embed (header + video + comments row) renders
        // without scrollbars or squishing.
        <iframe
          src={embedUrl}
          title={posterAlt}
          scrolling="no"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write"
          allowFullScreen
          loading="lazy"
          className="block w-full bg-ivory border-0"
          style={{ height: `${iframeHeight}px` }}
        />
      ) : videoSrc ? (
        <div className={`relative ${aspectClass}`}>
          <video
            ref={videoRef}
            src={videoSrc}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full bg-mountain-900 object-cover"
          >
            Sorry, your browser doesn&apos;t support inline video.
          </video>
        </div>
      ) : null}
    </div>
  );
}
