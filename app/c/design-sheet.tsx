// Design system sheet for direction C. Set on Product Matter's own paper theme, so it reads as a document.

const swatches = [
  { name: "Ocean deep", hex: "#1C2029", role: "Page ground", dark: true },
  { name: "Ocean 00", hex: "#2B303B", role: "Raised surface, ink on paper", dark: true },
  { name: "Ocean 01", hex: "#343D46", role: "Input wells", dark: true },
  { name: "Ocean 07", hex: "#EFF1F5", role: "Primary text" },
  { name: "Ocean 05", hex: "#C0C5CE", role: "Body text" },
  { name: "Ocean 04", hex: "#A7ADBA", role: "Muted, meta" },
  { name: "Orange", hex: "#F97316", role: "Nodes, the one button" },
  { name: "Orange soft", hex: "#FDBA74", role: "Orange as text on dark" },
];

const type = [
  {
    family: "Bricolage Grotesque",
    role: "Display. 600, opsz 96, tracking −0.035em at hero size",
    sizes: "100 / 48 / 36 / 18",
    sample: "Products should solve problems.",
    cls: "c-display text-[clamp(2rem,4vw,3.5rem)] leading-[1] tracking-[-0.035em]",
  },
  {
    family: "IBM Plex Sans",
    role: "Body. 400 and 500, 18/30 and 22/34 for the lead",
    sizes: "22 / 18 / 15",
    sample: "The real problem usually hides in the gap between those two rooms.",
    cls: "text-[1.375rem] leading-[1.55]",
  },
  {
    family: "IBM Plex Mono",
    role: "Terminal voice. 400, for domains and what people type",
    sizes: "15 / 14",
    sample: "git-treeline.dev",
    cls: "font-(family-name:--c-font-mono) text-[1.125rem]",
  },
];

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];

const principles = [
  "He is the node. The portrait is the circle every line on the page runs into.",
  "One orange, rationed: nodes, link underlines and a single button.",
  "Two voices. Bricolage speaks at the table, Plex Mono types in the terminal.",
  "One raised surface per screen. Everything else sits on the ground.",
];

const label = "text-sm font-medium text-(--c-ink-2)";

export function DesignSheet() {
  return (
    <section aria-label="Design system" className="bg-(--c-paper) text-(--c-ink)">
      <div className="mx-auto w-full max-w-[75rem] px-6 py-20 sm:px-10 lg:py-28">
        <div className="flex flex-col gap-4 border-b border-(--c-ink-hair) pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className={label}>Direction C</p>
            <h2 className="c-display mt-2 text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1] tracking-[-0.03em]">
              Product Matter cousin
            </h2>
          </div>
          <p className="max-w-[46ch] text-base leading-[1.6] text-(--c-ink-2)">
            Same family as productmatter.co: Ocean ground, one orange, Bricolage and Plex. The studio draws a molecule;
            the person page makes him the node in it.
          </p>
        </div>

        {/* Palette */}
        <div className="grid gap-10 border-b border-(--c-ink-hair) py-12 lg:grid-cols-12">
          <h3 className="c-display text-2xl tracking-[-0.02em] lg:col-span-3">Palette</h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-9">
            {swatches.map((s) => (
              <li key={s.hex}>
                <span
                  className="block aspect-square w-full max-w-28 rounded-full ring-1 ring-(--c-ink-hair) ring-inset"
                  style={{ background: s.hex }}
                />
                <p className="mt-3 font-medium">{s.name}</p>
                <p className="font-(family-name:--c-font-mono) text-sm text-(--c-ink-2)">{s.hex}</p>
                <p className="mt-1 text-sm leading-snug text-(--c-ink-2)">{s.role}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Type */}
        <div className="grid gap-10 border-b border-(--c-ink-hair) py-12 lg:grid-cols-12">
          <h3 className="c-display text-2xl tracking-[-0.02em] lg:col-span-3">Type</h3>
          <div className="divide-y divide-(--c-ink-hair) lg:col-span-9">
            {type.map((t) => (
              <div key={t.family} className="grid gap-4 py-8 first:pt-0 last:pb-0 md:grid-cols-[14rem_1fr] md:gap-8">
                <div>
                  <p className="font-medium">{t.family}</p>
                  <p className="mt-1 text-sm leading-snug text-(--c-ink-2)">{t.role}</p>
                  <p className="mt-2 font-(family-name:--c-font-mono) text-sm text-(--c-ink-2)">{t.sizes} px</p>
                </div>
                <p className={`${t.cls} text-balance`}>{t.sample}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Spacing and grid */}
        <div className="grid gap-10 border-b border-(--c-ink-hair) py-12 lg:grid-cols-12">
          <h3 className="c-display text-2xl tracking-[-0.02em] lg:col-span-3">Space and grid</h3>
          <div className="space-y-10 lg:col-span-9">
            <div>
              <p className={label}>4px base, PM scale</p>
              <ul className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-4">
                {spacing.map((s) => (
                  <li key={s} className="flex flex-col items-start gap-2">
                    <span className="block rounded-[2px] bg-(--c-ink)" style={{ width: s, height: s }} />
                    <span className="font-(family-name:--c-font-mono) text-xs text-(--c-ink-2)">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={label}>12 columns, 1200 max, 40px gutters, 24px margins on mobile</p>
              <div className="mt-4 grid h-16 grid-cols-12 gap-2.5">
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i} className={`rounded-[4px] ${i < 4 ? "bg-(--c-ink)" : i === 4 ? "bg-(--c-paper-2)" : "bg-(--c-ink-2)/40"}`} />
                ))}
              </div>
              <p className="mt-3 text-sm text-(--c-ink-2)">Headings take columns 1 to 4, prose 6 to 12 at a 64ch measure.</p>
            </div>
            <div>
              <p className={label}>Radius</p>
              <div className="mt-4 flex flex-wrap items-end gap-6">
                {[
                  ["6", "Project marks", "rounded-[6px] size-10"],
                  ["12", "Inputs", "rounded-xl size-14"],
                  ["32", "The raised panel", "rounded-[2rem] size-20"],
                  ["Full", "Portrait, nodes, button", "rounded-full size-20"],
                ].map(([r, use, cls]) => (
                  <div key={r} className="flex items-end gap-3">
                    <span className={`block bg-(--c-ink) ${cls}`} />
                    <span className="text-sm leading-snug">
                      <span className="block font-(family-name:--c-font-mono)">{r}</span>
                      <span className="text-(--c-ink-2)">{use}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Principles */}
        <div className="grid gap-10 py-12 lg:grid-cols-12">
          <h3 className="c-display text-2xl tracking-[-0.02em] lg:col-span-3">Principles</h3>
          <ul className="space-y-5 lg:col-span-9">
            {principles.map((p) => (
              <li key={p} className="flex gap-4 text-lg leading-[1.5]">
                <span aria-hidden className="mt-[0.6rem] block size-2.5 shrink-0 rounded-full bg-(--c-orange)" />
                {p}
              </li>
            ))}
            <li className="flex gap-4 border-t border-(--c-ink-hair) pt-6 text-base leading-[1.6] text-(--c-ink-2)">
              <span aria-hidden className="mt-[0.5rem] block size-2.5 shrink-0 rounded-full ring-2 ring-(--c-orange) ring-inset" />
              Relation to Product Matter: every token is PM&rsquo;s own. What changes is posture: a person instead of a
              mark, full-colour portrait instead of grayscale photography, no uppercase eyebrows, and the node rule
              ends in a face.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
