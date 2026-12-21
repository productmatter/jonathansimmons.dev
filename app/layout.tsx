import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const description =
  "Founder of Product Matter, and of SALT, the insurtech product we build. I find the real problem in a software product, then build what eliminates it.";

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
  themeColor: "#2121c4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
