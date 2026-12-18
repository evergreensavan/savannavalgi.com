import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import MyStory from "@/components/MyStory";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

/**
 * /story — the full 7-beat arc.
 *
 * The homepage shows a condensed 3-beat version (origin → visible practice →
 * now) so it stays scannable. People who want the long-form, photo-rich
 * arc arrive here from the "Read the full story" CTA at the bottom of the
 * condensed version on the homepage.
 *
 *   Header
 *   MyStory (full arc — all beats, photo collages, video)
 *   Closing line + "Book a Clarity Call"
 *   BookingForm (contact block)
 *   Footer
 */

export const metadata: Metadata = {
  title: "My Story — How I got here, and why I sit with people now",
  description:
    "An engineer who looked fine, eight years of Vipassana, the mentors who stayed, a running streak and open mics — the honest arc behind the Clarity Calls.",
  alternates: {
    canonical: "/story",
  },
  openGraph: {
    title: "My Story — Savan Navalgi",
    description:
      "How I got here, and why I sit with people now. The long-form, honest arc — engineer to clarity coach, with the practice in between.",
    url: "/story",
    type: "website",
  },
};

export default function StoryPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <MyStory />
      <section className="bg-ivory pt-6 pb-12 md:pt-10 md:pb-20">
        <div className="max-w-2xl mx-auto px-6 lg:px-10 text-center">
          <p className="font-display italic text-xl md:text-2xl text-mountain-600 leading-snug">
            Thank you for sitting with that.
          </p>
          <Link
            href="/clarity-call"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-mountain-700 hover:bg-mountain-600 text-ivory font-medium shadow-soft transition-all duration-300 hover:-translate-y-0.5"
          >
            Book a Clarity Call
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
      <BookingForm />
      <Footer />
    </main>
  );
}
