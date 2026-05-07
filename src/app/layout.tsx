import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clarity with Savan — The Inner Vacation | 21-Day Awareness Immersion",
  description:
    "A Vipassana-rooted, 21-day immersion in the Himalayas to build clarity, lasting habits, and the freedom of an inner vacation — even amidst city life. Guided by Savan with intimate 1:1 coaching.",
  keywords: [
    "Vipassana",
    "meditation retreat",
    "awareness training",
    "clarity coaching",
    "habit building",
    "Himalayan retreat",
    "Savan",
    "1:1 coaching",
    "mindfulness teacher training",
  ],
  openGraph: {
    title: "Clarity with Savan — The Inner Vacation",
    description:
      "21 days in the Himalayas to build awareness, clarity, and the freedom of an inner vacation amidst city life.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clarity with Savan — The Inner Vacation",
    description:
      "A 21-day Vipassana-rooted immersion to build clarity, habits, and inner freedom.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased bg-ivory text-mountain-700">
        {children}
      </body>
    </html>
  );
}
