import type { Metadata } from "next";
import Header from "@/components/Header";
import ThreeMonthCoaching from "@/components/ThreeMonthCoaching";
import VideoTestimonials from "@/components/VideoTestimonials";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

/**
 * /coaching — dedicated deep-dive page for 3-Month 1:1 Coaching.
 *
 * Same shape as /clarity-call, /level-up, and /spaces — focused,
 * conversion-oriented, with Voices between the deep-dive content and
 * the final CTA so social proof shows up at the moment of decision.
 *
 *   Header (back to home via logo)
 *   ThreeMonthCoaching (full deep-dive incl. discovery-call section)
 *   Voices (real video testimonials)
 *   BookingForm (final WhatsApp CTA)
 *   Footer
 *
 * Visitors arrive here via the "What I offer" header dropdown, the
 * Offerings card secondary CTA on the homepage, or direct link share.
 */

export const metadata: Metadata = {
  title:
    "3-Month 1:1 Coaching — Awareness-led, weekly with Savan Navalgi",
  description:
    "A 12-week 1:1 awareness coaching container for honest mind-set and lifestyle change. Weekly 60-min sessions, WhatsApp support between, begins with a free 30-min discovery call. By application.",
  alternates: {
    canonical: "/coaching",
  },
  openGraph: {
    title: "3-Month 1:1 Coaching with Savan Navalgi",
    description:
      "12 weeks · weekly 1:1 · By application. Begins with a free 30-min discovery call. Real change, real rhythm, real you.",
    url: "/coaching",
    type: "website",
  },
};

export default function CoachingPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <ThreeMonthCoaching />
      <VideoTestimonials />
      <BookingForm />
      <Footer />
    </main>
  );
}
