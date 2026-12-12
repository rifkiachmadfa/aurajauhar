import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Amiri, Cormorant_Garamond, Nunito } from "next/font/google";
import { cn } from "@/lib/utils";
import { weddingData } from "@/config/weddingData";

// Elegant display serif for names, headings and accents — replaces the
// earlier casual "Caveat" handwriting font, which read as a whiteboard
// doodle rather than the refined Luxury 2 reference. Kept on the same
// --font-display variable so every section (they all already reference
// var(--font-display)) upgrades from one place.
const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});

// Used for the Arabic ayat in QuotesSection (previously fell back to a
// generic system serif since --font-amiri was never defined anywhere).
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  variable: "--font-amiri",
  weight: ["400", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

const { bride, groom, pengajian } = weddingData;
const coupleName = `${bride.name} & ${groom.name}`;
const siteTitle = `Undangan ${pengajian.name} ${coupleName}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Undangan",
  },
  description: `Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Anda untuk hadir di acara ${pengajian.name} ${coupleName}.`,
  keywords: ["undangan pengajian pra nikah", "undangan pernikahan", bride.name, groom.name],
  authors: [{ name: coupleName }],
  category: "wedding invitation",
  robots: { index: false, follow: false },
  openGraph: {
    title: siteTitle,
    description: `${pengajian.day}, ${pengajian.date} — Bandung, Jawa Barat`,
    url: siteUrl,
    siteName: siteTitle,
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f3e9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={cn(displayFont.variable, nunito.variable, amiri.variable)}>
      <body className="font-body">{children}</body>
    </html>
  );
}