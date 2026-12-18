import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IsThisYou from "@/components/IsThisYou";
import Day202Reel from "@/components/Day202Reel";
import Offerings from "@/components/Offerings";
import VideoTestimonials from "@/components/VideoTestimonials";
import WhyMe from "@/components/WhyMe";
import MyStory from "@/components/MyStory";
import CushionNotes from "@/components/CushionNotes";
import Instagram from "@/components/Instagram";
import FAQ from "@/components/FAQ";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

/**
 * Homepage flow:
 *
 *   Header → Hero  (value prop, both CTAs)
 *   IsThisYou      ("Is this you?" → Book a Clarity Call)
 *   Day202Reel     (pinned Day 202 Reel from @sitwithsavan)
 *   MyStory (condensed)  → 3 beats + pull-quote + "Read the full story" CTA
 *   Offerings      (Clarity Call + 3-Month, each card links to its page)
 *   WhyMe          (trust pillars + signature pull-quote)
 *   Voices         (written testimonials, then the 2020 video reflections)
 *   CushionNotes   (texture of the practice — meditation reflections)
 *   Instagram      (@sitwithsavan card + Day 19 tile)
 *   FAQ            (Q1–Q12 + reschedule policy)
 *   BookingForm    (final WhatsApp CTA)
 *
 * Dedicated routes: /story, /clarity-call, /coaching, and the unlinked
 * /level-up archive.
 */
export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <IsThisYou />
      <Day202Reel />
      <MyStory condensed />
      <Offerings />
      <WhyMe />
      <VideoTestimonials />
      <CushionNotes />
      <Instagram />
      <FAQ />
      <BookingForm />
      <Footer />
    </main>
  );
}
