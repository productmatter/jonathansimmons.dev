import type { Metadata } from "next";
import { Geist_Mono, Inter_Tight } from "next/font/google";
import { person, siteUrl } from "./content";
import "./globals.css";

const display = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--js-font-display",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--js-font-mono",
  display: "swap",
});

const title = "Jonathan Simmons, founder of Product Matter and CEO of SALT";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: person.summary,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: "Jonathan",
    lastName: "Simmons",
    title,
    description: person.summary,
    url: siteUrl,
    images: [{ url: person.portrait, width: 1800, height: 1800, alt: person.name }],
  },
  twitter: { card: "summary_large_image", title, description: person.summary },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body className="site antialiased">{children}</body>
    </html>
  );
}
