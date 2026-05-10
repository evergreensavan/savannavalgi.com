import type { Metadata } from "next";
import Header from "@/components/Header";
import Spaces from "@/components/Spaces";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

/**
 * /spaces — dedicated page for the small ticketed gatherings Savan
 * curates outside of coaching: Open Mic Bangalore, Human Connections,
 * Trek & Connect.
 *
 * Lifted off the homepage to its own route (alongside /clarity-call and
 * /level-up) so the homepage stays scannable and visitors who want to
 * know about events get a focused page they can also link-share.
 *
 *   Header (back to home via logo)
 *   Spaces full section (3 cards + WhatsApp community CTA)
 *   BookingForm (so they can still reach out about anything)
 *   Footer
 */

export const metadata: Metadata = {
  title: "Spaces — Open Mic, Human Connections, Trek & Connect",
  description:
    "Small ticketed gatherings I curate in Bangalore: Open Mic at Servira, Human Connections evenings, and Trek & Connect weekends. Join the WhatsApp community for next-event updates.",
  alternates: {
    canonical: "/spaces",
  },
  openGraph: {
    title: "Spaces — Gatherings curated by Savan Navalgi",
    description:
      "Open Mic, Human Connections, Trek & Connect. Small rooms, real conversation, in Bangalore.",
    url: "/spaces",
    type: "website",
  },
};

export default function SpacesPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Spaces />
      <BookingForm />
      <Footer />
    </main>
  );
}
