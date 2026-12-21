import { Overpass } from "next/font/google";
import "./a.css";

const overpass = Overpass({ subsets: ["latin"], variable: "--a-font", display: "swap" });

export default function DirectionALayout({ children }: { children: React.ReactNode }) {
  return <div className={`dir-a ${overpass.variable}`}>{children}</div>;
}
