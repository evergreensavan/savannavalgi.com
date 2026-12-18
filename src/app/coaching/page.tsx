import type { Metadata } from "next";
import Header from "@/components/Header";
import ThreeMonthCoaching from "@/components/ThreeMonthCoaching";
import FAQ from "@/components/FAQ";
import ClosingCta from "@/components/ClosingCta";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import { THREE_MONTH } from "@/lib/content";

/**
 * /coaching — dedicated page for 3-Month 1:1 Coaching. No price anywhere,
 * including the meta tags.
 *
 *   Header (back to home via logo)
 *   ThreeMonthCoaching (hero → is this you → how it works → check-ins → outcomes → how it begins)
 *   FAQ (Q1, Q5, Q8, Q9)
 *   ClosingCta
 *   BookingForm (contact block)
 *   Footer
 */

const TITLE =
  "3-Month 1:1 Coaching: a clearer mind and a meditation habit that lasts · Savan Navalgi";
const DESCRIPTION =
  "Three months of 1:1 conversations and daily accountability. Sort out what's on your mind and build a meditation habit you can keep on your own. Begins with a Clarity Call.";
const OG_DESCRIPTION =
  "12 one-to-one sessions · daily accountability · a meditation habit that's yours.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/coaching",
  },
  openGraph: {
    title: TITLE,
    description: OG_DESCRIPTION,
    url: "/coaching",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

export default function CoachingPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <ThreeMonthCoaching />
      <FAQ ids={THREE_MONTH.faqIds} />
      <ClosingCta
        heading={THREE_MONTH.closingHeading}
        primary={{
          label: THREE_MONTH.ctaPrimary,
          href: THREE_MONTH.ctaPrimaryHref,
        }}
        secondary={{
          label: THREE_MONTH.ctaSecondary,
          href: THREE_MONTH.ctaSecondaryHref,
        }}
      />
      <BookingForm />
      <Footer />
    </main>
  );
}
