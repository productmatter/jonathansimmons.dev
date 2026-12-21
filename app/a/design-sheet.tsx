import { intro, motto } from "../content";

// Evaluation sheet for this direction. Not part of the final page.
const palette = [
  { name: "Paper", hex: "#E5EED6", v: "--a-paper", role: "Ground" },
  { name: "Grid", hex: "#C9DCB4", v: "--a-grid", role: "Fine grid, every square" },
  { name: "Fifth line", hex: "#A5C590", v: "--a-grid-major", role: "Heavier grid, every fifth square" },
  { name: "Printed green", hex: "#2E6A3A", v: "--a-print", role: "What the pad came with: title block, rules, labels" },
  { name: "Graphite", hex: "#33383B", v: "--a-graphite", role: "Everything written: headings, body, the total" },
  { name: "Soft graphite", hex: "#555C5F", v: "--a-graphite-soft", role: "Secondary writing, hints" },
  { name: "Red pencil", hex: "#B3261E", v: "--a-red", role: "Links, ticks, focus, errors. Never decoration" },
];

const type = [
  { spec: "Overpass 700, 60/72, tracking −2.5%", note: "The total. 44/72 tablet, 32/48 phone", sample: motto.text.split(". ")[0] + ".", cls: "text-[32px] leading-12 sm:text-[44px] sm:leading-18 lg:text-[60px] font-bold tracking-[-0.025em]" },
  { spec: "Overpass 800, 28/24", note: "Name in the title block", sample: "Jonathan Simmons", cls: "text-[28px] leading-6 font-extrabold tracking-[-0.01em]" },
  { spec: "Overpass 700, 32/48", note: "Section headings. 26/48 phone", sample: intro.greeting, cls: "text-[32px] leading-12 font-bold tracking-[-0.01em]" },
  { spec: "Overpass 400, 17/24", note: "Body. One line per square", sample: intro.paragraphs[2], cls: "text-[17px] leading-6 max-w-[39rem]" },
  { spec: "Overpass 600, 14/24", note: "Printed labels, in printed green", sample: "Your name", cls: "text-[14px] leading-6 font-semibold text-(--a-print)" },
];

const specs = [
  ["Square", "24px (1.5rem). Every line-height, gap, height and padding is a whole number of squares"],
  ["Fifth line", "120px. Grid is centred on the viewport so the sheet's edges land on lines"],
  ["Sheet", "50 squares (1200px) max; narrower screens round down to an even number of squares"],
  ["Printed rules", "1.5px printed green, drawn as inset shadows so they never add height"],
  ["The total", "2px graphite: one rule above, two below, 6px apart, then a red tick"],
  ["Inputs", "Transparent on the grid, 2px graphite baseline; 3px red when focused"],
];

const principles = [
  "Everything sits on the grid. If it doesn't land on a line, it's wrong.",
  "Three inks, three jobs: printed green structures, graphite writes, red pencil marks.",
  "One total per page. Only the motto gets the double rule.",
  "Nothing the pad wouldn't have: no cards, no shadows, no gradients.",
];

const h3 = "text-[20px] leading-6 font-bold text-(--a-graphite)";
const small = "text-[14px] leading-6 text-(--a-graphite-soft)";

export function DesignSheet() {
  return (
    <aside aria-labelledby="a-ds" className="pb-24">
      <div className="a-perf h-12 bg-(--a-print)" />
      <div className="a-sheet">
        <div className="mt-12 grid shadow-[inset_0_0_0_1.5px_var(--a-print)] md:grid-cols-[minmax(0,1fr)_auto]">
          <h2 id="a-ds" className="flex min-h-18 items-center px-6 text-[24px] leading-6 font-extrabold text-(--a-graphite) sm:text-[28px]">
            Design system
          </h2>
          <p className="flex min-h-12 items-center px-6 text-[15px] leading-6 text-(--a-graphite-soft) shadow-[inset_0_1.5px_0_var(--a-print)] md:min-h-18 md:shadow-[inset_1.5px_0_0_var(--a-print)]">
            Direction A, Engineer&rsquo;s pad
          </p>
        </div>

        <section className="pt-12">
          <h3 className={h3}>Palette</h3>
          <ul className="a-rule-t mt-6">
            {palette.map((c) => (
              <li key={c.hex} className="a-rule-b grid grid-cols-[3rem_minmax(0,1fr)] gap-x-6 py-3 md:grid-cols-[3rem_12rem_7.5rem_minmax(0,1fr)] md:items-center">
                <span
                  className="row-span-3 h-12 w-12 outline-[1.5px] -outline-offset-[1.5px] outline-(--a-graphite) md:row-span-1"
                  style={{ background: `var(${c.v})` }}
                />
                <span className="text-[17px] leading-6 font-bold">{c.name}</span>
                <span className="text-[17px] leading-6 tabular-nums">{c.hex}</span>
                <span className={small}>{c.role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-12">
          <h3 className={h3}>Type</h3>
          <p className={`${small} mt-0`}>One family, Overpass. Highway-sign gothic with the even stroke of technical lettering; legible at 14px, steady at 60px.</p>
          <ul className="a-rule-t mt-6">
            {type.map((t) => (
              <li key={t.spec} className="a-rule-b grid gap-x-6 py-6 md:grid-cols-[16.5rem_minmax(0,1fr)]">
                <div>
                  <p className="text-[15px] leading-6 font-semibold">{t.spec}</p>
                  <p className={small}>{t.note}</p>
                </div>
                <p className={`${t.cls} mt-6 md:mt-0`}>{t.sample}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-x-12 pt-12 md:grid-cols-2">
          <div>
            <h3 className={h3}>Grid and rules</h3>
            <dl className="a-rule-t mt-6">
              {specs.map(([k, v]) => (
                <div key={k} className="a-rule-b grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-6 py-3">
                  <dt className="text-[15px] leading-6 font-semibold">{k}</dt>
                  <dd className={small}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="pt-12 md:pt-0">
            <h3 className={h3}>Principles</h3>
            <ol className="a-rule-t mt-6">
              {principles.map((p, i) => (
                <li key={p} className="a-rule-b grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 py-3 text-[17px] leading-6">
                  <span className="font-bold text-(--a-red) tabular-nums">{i + 1}</span>
                  {p}
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </aside>
  );
}
