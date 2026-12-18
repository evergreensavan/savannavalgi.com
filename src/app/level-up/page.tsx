import type { Metadata } from "next";
import Header from "@/components/Header";
import LevelUp from "@/components/LevelUp";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

/**
 * /level-up — past-tense archive of the 21-Day Level Up cohort. Not an
 * offer: no price, dates or booking buttons, and not linked from the nav
 * or sitemap.
 */

export const metadata: Metadata = {
  title: "The 21-Day Level Up (a cohort I ran once)",
  description:
    "An archive of a 21-day habit cohort Savan ran once: daily 9 PM check-ins, weekend Atomic Habits deep-dives and in-person meetups. It isn't open right now.",
  alternates: {
    canonical: "/level-up",
  },
  openGraph: {
    title: "The 21-Day Level Up (a cohort I ran once) · Savan Navalgi",
    description:
      "An archive of a habit cohort I ran once. It isn't open right now.",
    url: "/level-up",
    type: "website",
  },
};

export default function LevelUpPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <LevelUp />
      <BookingForm />
      <Footer />
    </main>
  );
}
