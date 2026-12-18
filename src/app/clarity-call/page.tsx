import type { Metadata } from "next";
import Header from "@/components/Header";
import ClarityCall from "@/components/ClarityCall";
import FAQ from "@/components/FAQ";
import ClosingCta from "@/components/ClosingCta";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import { CLARITY_CALL } from "@/lib/content";

/**
 * /clarity-call — dedicated page for the Clarity Call.
 *
 *   Header (back to home via logo)
 *   ClarityCall (hero → is this you → the hour → outcomes → testimonials → how to book)
 *   FAQ (Q1, Q2, Q3, Q4, Q10)
 *   ClosingCta
 *   BookingForm (contact block)
 *   Footer
 */

const TITLE = "Clarity Call: a 60-minute 1:1 for overthinkers · ₹500 · Savan Navalgi";
const DESCRIPTION =
  "Good job, life looks fine, mind won't stop? A 60-minute 1:1 call where I listen, without judging or advising, until your next step is clear. ₹500. Book on WhatsApp.";
const OG_DESCRIPTION =
  "For when your head is loud and you can't decide. 60 min · 1:1 · ₹500.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/clarity-call",
  },
  openGraph: {
    title: TITLE,
    description: OG_DESCRIPTION,
    url: "/clarity-call",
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

export default function ClarityCallPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <ClarityCall />
      <FAQ ids={CLARITY_CALL.faqIds} />
      <ClosingCta
        heading={CLARITY_CALL.closingHeading}
        body={CLARITY_CALL.closingBody}
        primary={{
          label: CLARITY_CALL.ctaPrimary,
          href: CLARITY_CALL.ctaPrimaryHref,
        }}
        secondary={{
          label: CLARITY_CALL.ctaSecondary,
          href: CLARITY_CALL.ctaSecondaryHref,
        }}
      />
      <BookingForm />
      <Footer />
    </main>
  );
}
