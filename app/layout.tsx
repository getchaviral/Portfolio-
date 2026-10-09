import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://aviralshukla.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aviral Shukla — Full Stack Developer",
    template: "%s — Aviral Shukla",
  },
  description:
    "Full stack developer in Noida, India. React, TypeScript, Node.js, Express, MongoDB and Redis. Two internships, three live products, open to software engineering roles in 2026.",
  keywords: [
    "Aviral Shukla",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Software Engineer",
    "Frontend Developer",
    "Noida",
  ],
  authors: [{ name: "Aviral Shukla" }],
  creator: "Aviral Shukla",
  openGraph: {
    title: "Aviral Shukla — Full Stack Developer",
    description:
      "React and Node.js products that are live and shippable. Selected work, experience and résumé.",
    type: "website",
    url: siteUrl,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aviral Shukla — Full Stack Developer",
    description:
      "React and Node.js products that are live and shippable. Selected work, experience and résumé.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f5f0",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${sans.variable} ${display.variable} ${mono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
