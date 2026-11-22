import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "./providers";

// Self-hosted at build time by next/font: no render-blocking request to Google,
// no layout shift. Exposed as CSS variables used by tailwind's font-heading/body.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Real Connect Church | You Belong Here",
    template: "%s | Real Connect Church",
  },
  description:
    "Real Connect Church is a multicultural Christian church in Jaipur focused on community, belonging, and spiritual growth. Sunday services at 10:00 AM.",
  keywords: [
    "church",
    "Jaipur",
    "Christian",
    "worship",
    "community",
    "sermons",
    "Real Connect",
  ],
  authors: [{ name: "Real Connect Church" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://realconnectchurch.com",
    siteName: "Real Connect Church",
    title: "Real Connect Church | You Belong Here",
    description:
      "A multicultural Christian church focused on community, belonging, and spiritual growth.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Real Connect Church",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Connect Church | You Belong Here",
    description:
      "A multicultural Christian church focused on community, belonging, and spiritual growth.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-primary-600 focus:shadow-lg"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
