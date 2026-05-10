import type { Metadata } from "next";
import Header from "@/components/Header";
import MyStory from "@/components/MyStory";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

/**
 * /story — the full 9-beat self-discovery arc.
 *
 * The homepage shows a condensed 3-beat version (origin → visible practice →
 * now) so it stays scannable. People who want the long-form, photo-rich
 * arc — engineer life, edges, comedy, mentors, running streak, open mics —
 * arrive here from the "Read the full story" CTA at the bottom of the
 * condensed version on the homepage.
 *
 *   Header
 *   MyStory (full arc — all 9 beats, photo collages, video)
 *   BookingForm (gentle close after a long, personal read)
 *   Footer
 *
 * Voice rule: this page is *quiet*. No upsell sections, no "what I offer"
 * grid. The story is the work; the booking form at the end is just a soft
 * door for anyone the story moved.
 */

export const metadata: Metadata = {
  title: "My Story — How I got here, and why I sit with people now",
  description:
    "Vipassana, solo travel, kung fu, comedy, running streak, mentors, open mics — the full nine-beat arc behind the coach. Honest, personal, unhurried.",
  alternates: {
    canonical: "/story",
  },
  openGraph: {
    title: "My Story — Savan Navalgi",
    description:
      "How I got here, and why I sit with people now. The long-form, honest arc — engineer to awareness coach, with the practice in between.",
    url: "/story",
    type: "website",
  },
};

export default function StoryPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <MyStory />
      {/* Quiet closing — rewards the reader who got through the long arc
          and softens the transition from personal narrative into the
          generic BookingForm. No eyebrow, no button, just one line. */}
      <section className="bg-ivory pt-6 pb-12 md:pt-10 md:pb-20">
        <div className="max-w-2xl mx-auto px-6 lg:px-10 text-center">
          <p className="font-display italic text-xl md:text-2xl text-mountain-600 leading-snug">
            Thank you for sitting with that.
          </p>
        </div>
      </section>
      <BookingForm />
      <Footer />
    </main>
  );
}
