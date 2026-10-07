import type { Metadata } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Fermor — Know where your money stands",
  description:
    "Free personal finance tools built for India. Check your Financial Health Score, run SIP, EMI and tax calculators, and see where your money is heading. No login.",
  openGraph: {
    title: "Fermor — Know where your money stands",
    description: "Check your Financial Health Score in thirty seconds. Free, no login, built for India.",
    siteName: "Fermor",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${plex.variable} ${newsreader.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
