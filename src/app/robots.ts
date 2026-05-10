import type { MetadataRoute } from "next";

const SITE_URL = "https://savannavalgi.com";

/**
 * robots — Next.js generates /robots.txt from this. We allow every
 * crawler to index the entire site and point them at the sitemap so
 * they have a complete URL list to walk.
 *
 * The /api/ disallow is defensive — there are no API routes today, but
 * if any are added later (e.g. a contact-form handler) they shouldn't
 * be in search results.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
