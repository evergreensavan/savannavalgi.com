import type { MetadataRoute } from "next";

const SITE_URL = "https://savannavalgi.com";

/**
 * sitemap — Next.js generates /sitemap.xml from this. We submit this URL
 * to Google Search Console so Google knows what to crawl.
 *
 * Mix of:
 *  - The apex (homepage) and dedicated routes (/clarity-call, /level-up)
 *    — these are real pages and the highest-priority targets for SEO.
 *  - In-page anchors on the homepage (#story, #offerings, etc.) so search
 *    results can deep-link into specific sections of the long-scroll
 *    homepage.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const sections = [
    // Real pages — highest priority for crawl + ranking.
    { path: "", priority: 1.0 },
    { path: "clarity-call", priority: 0.95 },
    { path: "level-up", priority: 0.9 },
    { path: "coaching", priority: 0.95 },
    { path: "story", priority: 0.85 },
    { path: "spaces", priority: 0.75 },
    // Homepage anchors — let search results deep-link into sections.
    { path: "#offerings", priority: 0.9 },
    { path: "#testimonials", priority: 0.85 },
    { path: "#notes", priority: 0.7 },
    { path: "#faq", priority: 0.75 },
    { path: "#contact", priority: 0.8 },
  ];

  return sections.map(({ path, priority }) => ({
    url: `${SITE_URL}/${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));
}
