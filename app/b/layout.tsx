import { Hanken_Grotesk, Newsreader } from "next/font/google";
import "./b.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--b-newsreader",
});

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--b-hanken" });

export default function DirectionB({ children }: { children: React.ReactNode }) {
  return <div className={`dir-b ${newsreader.variable} ${hanken.variable}`}>{children}</div>;
}
