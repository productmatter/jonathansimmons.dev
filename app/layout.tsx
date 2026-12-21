import type { Metadata } from "next";
import "./globals.css";

const description =
  "Jonathan Simmons runs Product Matter, a product studio, and builds SALT through it. Products should solve problems. The hard part is finding the real one.";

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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
