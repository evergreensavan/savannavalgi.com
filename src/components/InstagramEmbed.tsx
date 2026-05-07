"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: {
      Embeds: { process: () => void };
    };
  }
}

/**
 * Renders a single Instagram post via Instagram's official embed.
 * Loads embed.js once and re-processes whenever new posts are mounted.
 */
export default function InstagramEmbed({ url }: { url: string }) {
  useEffect(() => {
    const SCRIPT_ID = "instagram-embed-script";

    const process = () => {
      if (typeof window !== "undefined" && window.instgrm?.Embeds) {
        window.instgrm.Embeds.process();
      }
    };

    if (!document.getElementById(SCRIPT_ID)) {
      const s = document.createElement("script");
      s.id = SCRIPT_ID;
      s.async = true;
      s.src = "https://www.instagram.com/embed.js";
      s.onload = process;
      document.body.appendChild(s);
    } else {
      // Allow Instagram to (re)render newly added blockquotes
      setTimeout(process, 50);
    }
  }, [url]);

  return (
    <blockquote
      className="instagram-media w-full"
      data-instgrm-permalink={url}
      data-instgrm-version="14"
      style={{
        background: "#FFF",
        border: 0,
        borderRadius: 16,
        boxShadow: "0 10px 30px -12px rgba(31, 51, 68, 0.18)",
        margin: 0,
        maxWidth: 540,
        minWidth: 280,
        padding: 0,
        width: "100%",
      }}
    >
      <a href={url} target="_blank" rel="noopener noreferrer">
        View this post on Instagram
      </a>
    </blockquote>
  );
}
