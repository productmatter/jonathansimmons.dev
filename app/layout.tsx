import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  display: "swap",
});

const description =
  "Product entrepreneur and founder of SALT and Product Matter. I find the real problem in a software product, then build what eliminates it.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jonathansimmons.dev"),
  title: "Jonathan Simmons",
  description,
  openGraph: {
    title: "Jonathan Simmons",
    description,
    url: "https://jonathansimmons.dev",
    images: [{ url: "/jonathan.jpg", width: 3000, height: 3000 }],
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: "#E9EDE9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
