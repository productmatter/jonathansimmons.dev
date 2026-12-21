import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { person, siteUrl } from "./content";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--pm-font-display",
  display: "swap",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--pm-font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--pm-font-mono",
  display: "swap",
});

const title = "Jonathan Simmons, founder of Product Matter";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: person.statement,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title,
    description: person.statement,
    url: siteUrl,
    images: [{ url: person.portrait, width: 3000, height: 3000, alt: person.name }],
  },
  twitter: { card: "summary", title, description: person.statement },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="site antialiased">{children}</body>
    </html>
  );
}
