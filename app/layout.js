
import localFont from "next/font/local";
import { Pinyon_Script } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { business } from "@/lib/business";

// Configure Rhiffiral Serif (for logo and headers)
const rhiffiralSerif = localFont({
  src: [
    {
      path: "./fonts/RhiffiralRegular.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-rhiffiral",
  display: "swap",
});

// TEMPORARY: Pinyon Script for the "Ma Hair" wordmark until the real logo arrives
const pinyonScript = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pinyon",
  display: "swap",
});

// Configure Helvetica Now Display (for body text)
const helveticaNow = localFont({
  src: [
    {
      path: "./fonts/HelveticaNowDisplayThin.otf",
      weight: "100",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNowDisplayLight.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNowDisplay.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNowDisplayMedium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/HelveticaNowDisplayBold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-helvetica",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(business.domain),
  title: {
    default: `${business.name} — Luxury Human Hair in Addis Ababa`,
    template: `%s | ${business.name}`,
  },
  description:
    "Ma Hair: luxury human hair wigs, bundles and extensions, ordered personally on Telegram or WhatsApp. Visit us at South Gate Plaza, Bole, Addis Ababa.",
  // Concept site, not the official one: keep it out of search results
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    // data-scroll-behavior: Next.js turns CSS smooth scrolling off during
    // route changes, so it can't fight the scroll reset
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${rhiffiralSerif.variable} ${helveticaNow.variable} ${pinyonScript.variable}`}>
        <ScrollToTop />
        <Navigation/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
