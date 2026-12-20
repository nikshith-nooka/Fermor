import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { SITE } from "@/lib/pages";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  // Body text swaps in when ready; only the serif headline font is preloaded (it is the LCP element).
  preload: false,
});

// Newsreader (SIL OFL 1.1, src/fonts/OFL.txt), cut down for speed: only the characters this site uses
// (Google Fonts `text=` subset), normal limited to weights 400-600 and italic fixed at 400 with fontTools'
// instancer. ~38 KB instead of ~185 KB. Add characters to the subset if new copy needs them.
const newsreader = localFont({
  variable: "--font-newsreader",
  src: [
    { path: "../fonts/newsreader-normal.woff2", weight: "400 600", style: "normal" },
    { path: "../fonts/newsreader-italic.woff2", weight: "400", style: "italic" },
  ],
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  // Assignment project: keep it out of search results so it is never mistaken for Fermor's own site.
  robots: { index: false },
  openGraph: {
    title: "Fermor — Know where your money stands",
    description: "A Financial Health Score in thirty seconds. Runs in your browser, no login. An assignment project.",
    siteName: "Fermor homepage concept",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${plex.variable} ${newsreader.variable} antialiased`}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
