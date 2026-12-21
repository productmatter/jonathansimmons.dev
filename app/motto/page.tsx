import Link from "next/link";
import { mottoHistory } from "../content";

// Interim. The creative version of this page comes after a direction is chosen.
export default function Motto() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 text-neutral-900">
      <Link href="/" className="text-sm text-neutral-600 underline underline-offset-4">
        Jonathan Simmons
      </Link>
      <h1 className="mt-8 text-3xl font-semibold tracking-tight">Where that line came from</h1>
      <ol className="mt-10 space-y-10">
        {mottoHistory.map((m) => (
          <li key={m.when}>
            <p className="text-sm text-neutral-500">{m.when}</p>
            <p className="mt-2 text-xl leading-snug">{m.text}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
