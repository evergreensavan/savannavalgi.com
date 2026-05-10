import type { Metadata } from "next";
import Header from "@/components/Header";
import ClarityCall from "@/components/ClarityCall";
import VideoTestimonials from "@/components/VideoTestimonials";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

/**
 * /clarity-call — dedicated deep-dive page for the Clarity Call offering.
 *
 * Lifted off the homepage (which got too long with both deep-dives in-line)
 * and given its own focused conversion flow:
 *
 *   Header (back to home via logo)
 *   ClarityCall full deep-dive
 *   Voices (real video testimonials — social proof at the moment of decision)
 *   BookingForm (clear "book on WhatsApp" final CTA)
 *   Footer
 *
 * Visitors arrive here from the Offerings card secondary CTA on the
 * homepage, or via direct link share.
 */

export const metadata: Metadata = {
  title: "Clarity Call — 45-min 1:1 Awareness Coaching · ₹500",
  description:
    "A 45-minute 1:1 conversation for when your head is loud and the next step is just out of reach. We talk through it, clear the noise, and find your next clear step — together. ₹500. Book on WhatsApp.",
  alternates: {
    canonical: "/clarity-call",
  },
  openGraph: {
    title: "Clarity Call — 45-min 1:1 with Savan Navalgi",
    description:
      "When your head is loud and the next step is just out of reach. 45 min · 1:1 · ₹500 · honest, unhurried.",
    url: "/clarity-call",
    type: "website",
  },
};

export default function ClarityCallPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <ClarityCall />
      <VideoTestimonials />
      <BookingForm />
      <Footer />
    </main>
  );
}
