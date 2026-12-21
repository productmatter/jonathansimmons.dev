// Design system sheet for direction B. Review material only; not part of the bio page.

const palette = [
  { name: "Hedge", hex: "#1A2B1F", token: "--b-hedge", role: "Page ground. The foliage behind him." },
  { name: "Moss", hex: "#2C4231", token: "--b-moss", role: "Rules and dividers on Hedge." },
  { name: "Skin", hex: "#F2D8C9", token: "--b-skin", role: "Primary ink. 11.0:1 on Hedge, 6.7:1 on Denim." },
  { name: "Flush", hex: "#C9A390", token: "--b-flush", role: "Secondary ink. 6.5:1 on Hedge." },
  { name: "Denim", hex: "#2B4A6E", token: "--b-denim", role: "The reply. Ground for the contact form." },
  { name: "Chambray", hex: "#A9C1DC", token: "--b-chambray", role: "Links, caret and focus. 8.1:1 on Hedge." },
];

const type = [
  {
    family: "Newsreader",
    spec: "Motto, 44–84px, 400, opsz 72, leading 1.02, tracking −2.5%",
    sample: "Products should solve problems.",
    className: "text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.04] tracking-[-0.025em] [font-variation-settings:'opsz'_72]",
    voice: true,
  },
  {
    family: "Newsreader Italic",
    spec: "Greeting, 40–64px, 400, opsz 72, leading 1.05",
    sample: "Hi, I'm Jonathan.",
    className: "text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] tracking-[-0.02em] italic [font-variation-settings:'opsz'_72]",
    voice: true,
  },
  {
    family: "Newsreader",
    spec: "Speech, 22–30px, 400, opsz 24, leading 1.45, measure 23em",
    sample: "The real problem usually hides in the gap between those two rooms.",
    className: "max-w-[23em] text-[clamp(1.375rem,2.1vw,1.875rem)] leading-[1.45] [font-variation-settings:'opsz'_24]",
    voice: true,
  },
  {
    family: "Hanken Grotesk",
    spec: "Interface, 14–16px, 500 and 600, labels, buttons, footer",
    sample: "Your name  Email  Company  Send",
    className: "text-[1rem] font-medium",
    voice: false,
  },
];

const spacing = [4, 8, 16, 24, 32, 56, 80, 128];

const principles = [
  "His face and his voice carry the page; the interface stays out of the way.",
  "Set words at speaking size: large, loose leading, short lines.",
  "Every colour is sampled from the photograph, so the page and the portrait belong together.",
  "Replying should feel like writing back, not filling in a form.",
];

export function SystemSheet() {
  return (
    <aside
      aria-labelledby="b-system"
      className="border-t-[12px] border-(--b-chambray) bg-(--b-skin) px-6 py-20 text-(--b-hedge) font-(family-name:--b-font-ui) sm:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto max-w-[78rem]">
        <header className="grid gap-6 lg:grid-cols-12">
          <h2
            id="b-system"
            className="font-(family-name:--b-font-voice) text-[clamp(2.5rem,4.5vw,4rem)] leading-none tracking-[-0.025em] lg:col-span-6 [font-variation-settings:'opsz'_72]"
          >
            Design system
          </h2>
          <p className="max-w-[34em] text-[1.0625rem] leading-[1.55] text-(--b-sheet-muted) lg:col-span-6 lg:pt-3">
            Direction B, Conversation. Photo-led and intimate: the portrait sits across the table while his words are set
            at the size of speech. Palette sampled from the photograph.
          </p>
        </header>

        <section aria-labelledby="b-sys-colour" className="mt-20">
          <h3 id="b-sys-colour" className="text-[1.125rem] font-semibold">
            Colour
          </h3>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-6">
            {palette.map((c) => (
              <li key={c.name}>
                <div
                  className="aspect-[4/5] rounded-[3px] ring-1 ring-(--b-hedge)/15 ring-inset"
                  style={{ backgroundColor: c.hex }}
                />
                <p className="mt-3 font-(family-name:--b-font-voice) text-[1.375rem] leading-tight">{c.name}</p>
                <p className="mt-1 text-[0.875rem] font-medium tabular-nums">
                  {c.hex} <span className="font-normal text-(--b-sheet-muted)">{c.token}</span>
                </p>
                <p className="mt-2 text-[0.875rem] leading-[1.45] text-(--b-sheet-muted)">{c.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="b-sys-type" className="mt-24">
          <h3 id="b-sys-type" className="text-[1.125rem] font-semibold">
            Type
          </h3>
          <ul className="mt-6 border-t border-(--b-hedge)/20">
            {type.map((t) => (
              <li key={t.spec} className="grid gap-4 border-b border-(--b-hedge)/20 py-8 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <p className="text-[1rem] font-semibold">{t.family}</p>
                  <p className="mt-1 text-[0.875rem] leading-[1.5] text-(--b-sheet-muted)">{t.spec}</p>
                </div>
                <p className={`lg:col-span-8 ${t.voice ? "font-(family-name:--b-font-voice)" : ""} ${t.className}`}>
                  {t.sample}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="b-sys-space" className="mt-24 grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h3 id="b-sys-space" className="text-[1.125rem] font-semibold">
              Spacing
            </h3>
            <p className="mt-2 text-[0.875rem] text-(--b-sheet-muted)">4px base. Sections breathe at 80–144px.</p>
            <ul className="mt-6 space-y-3">
              {spacing.map((s) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="w-12 text-[0.875rem] font-medium tabular-nums">{s}px</span>
                  <span className="block h-3 rounded-[2px] bg-(--b-denim)" style={{ width: s * 2 }} />
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h3 className="text-[1.125rem] font-semibold">Grid</h3>
            <p className="mt-2 text-[0.875rem] text-(--b-sheet-muted)">
              12 columns from 1024px. Portrait 5, voice 7, no gutter between them. Voice padding 80px; 48px tablet; 24px
              phone. Body measure 23em.
            </p>
            <div className="mt-6 grid h-40 grid-cols-12 overflow-hidden rounded-[3px] ring-1 ring-(--b-hedge)/15">
              <div className="col-span-5 flex items-end bg-(--b-hedge) p-3 text-[0.8125rem] font-medium text-(--b-skin)">
                Portrait, sticky, 100svh
              </div>
              <div className="col-span-7 flex flex-col justify-end gap-2 bg-(--b-hedge) px-6 pb-3 text-(--b-skin)">
                <span className="block h-2 w-3/4 rounded-full bg-(--b-skin)/80" />
                <span className="block h-2 w-2/3 rounded-full bg-(--b-skin)/80" />
                <span className="block h-2 w-1/2 rounded-full bg-(--b-skin)/50" />
                <span className="mt-2 text-[0.8125rem] font-medium">Voice, 7 columns, 80px padding</span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="b-sys-principles" className="mt-24">
          <h3 id="b-sys-principles" className="text-[1.125rem] font-semibold">
            Principles
          </h3>
          <ul className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {principles.map((p) => (
              <li
                key={p}
                className="border-l-2 border-(--b-denim) pl-5 font-(family-name:--b-font-voice) text-[1.375rem] leading-[1.35]"
              >
                {p}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  );
}
