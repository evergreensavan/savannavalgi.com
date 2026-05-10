import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL = "https://savannavalgi.com";
// Purpose-built 1200x630 social card (portrait + name + tagline) so links
// shared on WhatsApp/Twitter/LinkedIn/etc. render at the platform-expected
// landscape ratio instead of awkwardly cropping the portrait photo.
const OG_IMAGE = "/og-image.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Savan Navalgi — Clarity Calls & 1:1 Awareness Coaching",
    template: "%s · Savan Navalgi",
  },
  description:
    "Savan Navalgi — Vipassana practitioner and 1:1 awareness coach based in Bangalore. I hold space for people who feel stuck or overthinking, and together we find the next clear step. Book a 45-min Clarity Call.",
  keywords: [
    "Savan Navalgi",
    "savannavalgi",
    "clarity coaching",
    "1:1 coaching India",
    "awareness coach Bangalore",
    "Co-Active coaching",
    "Vipassana practitioner",
    "clarity call",
    "life coach Bangalore",
    "mindset coaching India",
  ],
  authors: [{ name: "Savan Navalgi", url: SITE_URL }],
  creator: "Savan Navalgi",
  publisher: "Savan Navalgi",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Savan Navalgi — Clarity Calls & 1:1 Coaching",
    description:
      "I'm not a teacher. I hold space. Vipassana practitioner. 1:1 awareness coach. Book a 45-min Clarity Call to find your next clear step.",
    url: SITE_URL,
    siteName: "Savan Navalgi",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Savan Navalgi — Awareness coach, Vipassana practitioner",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Savan Navalgi — Clarity Calls & 1:1 Coaching",
    description:
      "Vipassana practitioner. 1:1 awareness coach. I hold space for clarity + action.",
    images: [OG_IMAGE],
  },
  // Search engine guidance: index everything, follow links, but ask for
  // larger snippets/previews than the default for richer SERP results.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Google Search Console domain/property ownership verification.
  // Renders as <meta name="google-site-verification" content="..."> in the
  // <head> of every page, which GSC's "HTML tag" verification method
  // checks for. Token issued by GSC for the savannavalgi.com property.
  verification: {
    google: "6x_1laO7aNLo5Fzq0VHJulYccPxr29XrFNvCNsnyvjI",
  },
};

/**
 * Person JSON-LD — tells Google "this site is about Savan Navalgi the
 * person." Critical for branded queries: when someone searches "Savan
 * Navalgi", Google can confidently associate this site with that person
 * and rank it accordingly. Same Person can appear in a Knowledge Panel
 * over time as authority builds.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Savan Navalgi",
  alternateName: "savannavalgi",
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE}`,
  jobTitle: "Awareness Coach",
  description:
    "Vipassana practitioner and 1:1 awareness coach offering Clarity Calls, a 21-Day Level Up Challenge, and 3-month 1:1 coaching from Bangalore. Works from the Co-Active Coaching framework.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/savannavalgi/",
    "https://www.instagram.com/sitwithsavan/",
  ],
  knowsAbout: [
    "Vipassana meditation",
    "Co-Active coaching",
    "Clarity coaching",
    "Mindset coaching",
    "Awareness practice",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Savan Navalgi",
  url: SITE_URL,
  inLanguage: "en",
  publisher: {
    "@type": "Person",
    name: "Savan Navalgi",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        {/* JSON-LD structured data — emitted server-side so Google sees it
            on first crawl. Two blocks: Person (the human) + WebSite (the
            entity Google indexes). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-ivory text-mountain-700">
        {children}
        {/* Vercel-native, privacy-respecting analytics. No cookies, no PII.
            Tracks page views, top pages, referrers, country (aggregated). */}
        <Analytics />
        {/* Real-user Core Web Vitals (LCP, FID, CLS) so we can spot perf
            regressions if any future change makes the page feel slower. */}
        <SpeedInsights />
      </body>
      {/* Google Analytics 4 — gated on env var so we only load gtag.js in
          production where NEXT_PUBLIC_GA_ID is set. Skipped entirely in dev
          and on preview deploys (avoids polluting real-visitor metrics with
          our own page reloads). The official @next/third-parties wrapper
          handles script loading optimally (afterInteractive strategy) so
          GA never blocks first paint. */}
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}

// Read the GA Measurement ID from env. Set NEXT_PUBLIC_GA_ID in Vercel →
// Project Settings → Environment Variables (production scope only) to
// "G-XXXXXXXXXX" from your GA4 property's web data stream.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
