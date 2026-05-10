import Header from "@/components/Header";
import Hero from "@/components/Hero";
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
 * Homepage flow — story-first ordering, condensed for scanability.
 *
 *   Header → Hero  (value prop, both CTAs)
 *   MyStory (condensed)  → 3 beats + pull-quote + "Read the full story" CTA
 *                          (full 9-beat arc lives at /story)
 *   Offerings      (what I offer — 3 paths, each card links to its deep-dive)
 *   WhyMe          (why work with me — 4 trust pillars + signature pull-quote)
 *   Voices         (real video testimonials — proof from people I've sat with)
 *   CushionNotes   (texture of the practice — meditation reflections)
 *   Instagram      (visual breath, link out)
 *   FAQ            (answers the held questions)
 *   BookingForm    (final WhatsApp CTA)
 *
 * Dedicated routes (not on homepage):
 *   - Story full arc       → /story
 *   - ClarityCall deep-dive → /clarity-call
 *   - LevelUp deep-dive    → /level-up
 *   - 3-Month deep-dive    → /coaching
 *   - Spaces (community)   → /spaces
 *
 * NotTherapy was deleted as a standalone section — its clarifying line
 * ("Not therapy · Coaching = clarity + action") now lives inline in the
 * Offerings intro.
 */
export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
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
