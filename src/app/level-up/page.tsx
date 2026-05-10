import type { Metadata } from "next";
import Header from "@/components/Header";
import LevelUp from "@/components/LevelUp";
import VideoTestimonials from "@/components/VideoTestimonials";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

/**
 * /level-up — dedicated deep-dive page for the 21-Day Level Up cohort.
 *
 * Same shape as /clarity-call: focused, conversion-oriented, with the
 * Voices block sitting between the deep-dive content and the final CTA so
 * social proof shows up at the moment of decision.
 *
 *   Header (back to home via logo)
 *   LevelUp full deep-dive (rhythm + weekend + meetups + commitment + cohort + for/not-for)
 *   Voices (social proof)
 *   BookingForm (final CTA)
 *   Footer
 */

export const metadata: Metadata = {
  title: "21-Day Level Up — Habit Cohort with Savan Navalgi · ₹3,000",
  description:
    "A 21-day group cohort to build 1–2 habits that actually stick. 10 people. Daily 9 PM check-ins. Weekend Atomic Habits deep-dives. In-person meetups. Next cohort: June 1. ₹3,000.",
  alternates: {
    canonical: "/level-up",
  },
  openGraph: {
    title: "21-Day Level Up — habit cohort with Savan Navalgi",
    description:
      "10 people. Daily accountability. Atomic Habits–based. Next cohort: June 1.",
    url: "/level-up",
    type: "website",
  },
};

export default function LevelUpPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <LevelUp />
      <VideoTestimonials />
      <BookingForm />
      <Footer />
    </main>
  );
}
