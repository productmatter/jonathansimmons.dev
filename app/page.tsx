import Link from "next/link";

// Temporary index while three design directions are under review. Replaced by the chosen direction.
const directions = [
  { href: "/a", name: "A. Engineer's pad", note: "Green computation paper that engineers and accountants both use." },
  { href: "/b", name: "B. Conversation", note: "Portrait-led and personal, like talking across a table." },
  { href: "/c", name: "C. Product Matter cousin", note: "A personal extension of the Product Matter brand." },
];

export default function Directions() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 font-sans text-neutral-900">
      <h1 className="text-3xl font-semibold tracking-tight">jonathansimmons.dev directions</h1>
      <p className="mt-3 text-neutral-600">Same words, three design systems. Each page ends with its design system sheet.</p>
      <ul className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
        {directions.map((d) => (
          <li key={d.href}>
            <Link href={d.href} className="block py-5 hover:bg-neutral-50">
              <span className="text-lg font-medium">{d.name}</span>
              <span className="mt-1 block text-neutral-600">{d.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
