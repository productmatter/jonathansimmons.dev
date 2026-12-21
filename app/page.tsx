import Image from "next/image";
import type { CSSProperties } from "react";
import { ContactForm } from "./contact/contact-form";
import {
  background,
  contact,
  links,
  person,
  principles,
  projects,
  services,
  work,
  writing,
} from "./content";
import { StructuredData } from "./structured-data";

const wrap = "mx-auto w-full max-w-[75rem] px-6 sm:px-10";
const h2 = "font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.025em] text-balance";
const link =
  "rounded-[2px] underline decoration-(--pm-orange) decoration-2 underline-offset-[0.3em] transition-colors duration-150 hover:text-(--pm-orange-soft) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--pm-orange)";
const quietLink =
  "rounded-[2px] underline decoration-transparent decoration-2 underline-offset-[0.2em] transition-colors duration-150 hover:decoration-(--pm-orange) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--pm-orange)";

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
const readableDate = (iso: string) => dateFormat.format(new Date(`${iso}T00:00:00Z`));
const host = (href: string) => href.replace(/^https?:\/\//, "");

function Node({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`block size-2.5 shrink-0 rounded-full bg-(--pm-orange) ${className}`} />;
}

function Mark({ src, className = "", style }: { src: string; className?: string; style?: CSSProperties }) {
  return (
    <span aria-hidden className={`logo-mask block shrink-0 ${className}`} style={{ "--logo": `url(${src})`, ...style } as CSSProperties} />
  );
}

// Client marks are sized to equal area rather than equal height, so wide wordmarks and compact
// marks carry the same visual weight. Ratios are each file's own width / height.
const clientRatio: Record<string, number> = {
  "/clients/anedot.svg": 420 / 93,
  "/clients/watchman-monitoring.png": 800 / 184,
  "/clients/hillsong.svg": 617.6 / 450.84,
  "/clients/gateway-church.svg": 153.81 / 61.44,
  "/clients/truherd.svg": 165 / 52,
};
const clientArea = 3400; // px²

function ClientLogo({ name, logo }: { name: string; logo: string }) {
  const ratio = clientRatio[logo] ?? 3;
  const height = Math.round(Math.sqrt(clientArea / ratio));
  const size = { height, width: Math.round(height * ratio) };
  // The Watchman mark is a raster with a light lighthouse inside the circle; masking it would flatten
  // the circle to a blob, so it's inverted to grey instead, which keeps the lighthouse readable.
  if (logo.endsWith(".png")) {
    return (
      <Image
        src={logo}
        alt={name}
        {...size}
        className="shrink-0 opacity-75 [filter:grayscale(1)_invert(1)_brightness(1.05)]"
      />
    );
  }
  return (
    <span role="img" aria-label={name} className="block text-(--pm-muted)">
      <Mark src={logo} style={size} />
    </span>
  );
}

// Marks drawn as a filled tile with their own lettering keep their artwork; flat marks are recoloured.
const boxedMarks = new Set(["/logos/git-treeline.svg"]);

export default function Home() {
  const { featured } = work;

  return (
    <>
      <StructuredData />
      <main className="overflow-x-clip">
        {/* Hero: he is the node the line runs into. */}
        <section aria-labelledby="hero-name" className="relative flex flex-col pb-16 lg:min-h-[min(100svh,56rem)] lg:pb-24">
          <div className={`${wrap} relative z-10 flex justify-end pt-8`}>
            <a href="#contact" className={`${link} text-[0.9375rem] text-(--pm-text-2)`}>
              {contact.title}
            </a>
          </div>

          <div className="relative mt-6 flex-1 lg:mt-4 lg:flex lg:min-h-[min(50vw,46rem)] lg:flex-col lg:justify-center">
            <div className="arrive pointer-events-none relative z-[1] ml-auto -mr-[18vw] aspect-square w-[94vw] overflow-hidden rounded-full sm:-mr-[14vw] sm:w-[60vw] lg:absolute lg:top-0 lg:-right-[9rem] lg:mr-0 lg:w-[min(50vw,46rem)]">
              <Image
                src={person.portrait}
                alt={`Portrait of ${person.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 94vw"
                className="object-cover object-[50%_30%] saturate-[0.9]"
              />
              <span aria-hidden className="absolute inset-0 rounded-full ring-1 ring-(--pm-hair-strong) ring-inset" />
            </div>

            <div className={`${wrap} relative z-[2] -mt-[19vw] sm:-mt-[10vw] lg:mt-0`}>
              <h1
                id="hero-name"
                className="font-display max-w-[9ch] text-[clamp(3.5rem,18.5vw,6rem)] leading-[0.9] max-lg:[text-shadow:0_2px_24px_var(--pm-ground)] tracking-[-0.04em] lg:text-[min(8.2vw,7.75rem)]"
              >
                {person.name}
              </h1>
            </div>

            <div aria-hidden className="relative z-0 my-8 flex items-center lg:my-11">
              <div className="w-6 shrink-0 sm:w-10 lg:w-[max(2.5rem,calc((100vw-75rem)/2+2.5rem))]" />
              <Node />
              <span className="draw block h-px flex-1 bg-(--pm-hair-strong)" />
            </div>

            <div className={`${wrap} relative z-[2]`}>
              <div className="max-w-[38rem] space-y-6 lg:max-w-[min(36rem,calc(50vw-7rem))]">
                <p className="text-[1.25rem] leading-[1.6] text-(--pm-text) sm:text-[1.375rem]">{person.statement}</p>
                <p className="text-lg leading-[1.6] text-(--pm-text-2)">{person.voice}</p>
              </div>
            </div>
          </div>
        </section>

        {/* What I do now: a horizontal chain, one node per service. */}
        <section aria-labelledby="services" className={`${wrap} pt-8 pb-16 sm:pb-24 lg:pt-20 lg:pb-28`}>
          <h2 id="services" className={h2}>
            {services.title}
          </h2>
          <ol className="relative mt-10 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-10">
            <span aria-hidden className="absolute top-[4.5px] right-0 left-0 hidden h-px bg-(--pm-hair-strong) md:block" />
            {services.items.map((s) => (
              <li key={s.name} className="group/item relative grid grid-cols-[10px_1fr] gap-x-5 md:block">
                <span
                  aria-hidden
                  className="absolute top-[1.1rem] -bottom-[3.25rem] left-[4.5px] w-px bg-(--pm-hair-strong) group-last/item:hidden md:hidden"
                />
                <Node className="mt-[0.7rem] ring-4 ring-(--pm-ground) md:mt-0" />
                <div>
                  <h3 className="font-display text-[1.625rem] leading-tight tracking-[-0.02em] md:mt-6">{s.name}</h3>
                  <p className="mt-3 max-w-[34ch] text-[1.0625rem] leading-[1.65] text-(--pm-text-2)">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* How I work: heading holds still while the principles scroll past. */}
        <section aria-labelledby="principles" className="border-t border-(--pm-hair)">
          <div className={`${wrap} grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:py-28`}>
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-16">
                <h2 id="principles" className={h2}>
                  {principles.title}
                </h2>
                <p className="mt-6 text-[1.0625rem]">
                  <a href={principles.more.href} className={`${link} text-(--pm-text-2)`}>
                    {principles.more.label}
                  </a>
                </p>
              </div>
            </div>
            <ol className="lg:col-span-7 lg:col-start-6">
              {principles.items.map((p, i) => (
                <li
                  key={p.name}
                  className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-(--pm-hair) py-8 first:pt-0 last:border-b-0 sm:grid-cols-[3.5rem_1fr]"
                >
                  <span aria-hidden className="pt-1.5 text-sm tabular-nums text-(--pm-orange-soft)">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.5rem] leading-tight tracking-[-0.02em]">{p.name}</h3>
                    <p className="mt-3 max-w-[56ch] text-[1.0625rem] leading-[1.65] text-(--pm-text-2)">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Selected work: one case told properly, then the room it sits in. */}
        <section aria-labelledby="work" className="border-t border-(--pm-hair)">
          <div className={`${wrap} py-16 sm:py-24 lg:py-28`}>
            <h2 id="work" className={h2}>
              {work.title}
            </h2>

            <article aria-labelledby="work-featured" className="mt-10 grid gap-10 sm:mt-14 sm:gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h3 id="work-featured">
                  <Image src={featured.logo} alt={featured.name} width={155} height={50} className="h-11 w-auto" />
                </h3>
                <p className="mt-8 max-w-[44ch] text-[1.125rem] leading-[1.65] text-(--pm-text-2)">{featured.summary}</p>
                <p className="mt-8 text-[1.0625rem]">
                  <a href={featured.href} className={link}>
                    {featured.cta}
                  </a>
                </p>
              </div>

              <div className="lg:col-span-6 lg:col-start-7">
                <dl className="grid grid-cols-3 gap-4 border-y sm:gap-6 border-(--pm-hair) py-8">
                  {featured.results.map((r) => (
                    <div key={r.label} className="flex flex-col-reverse justify-end gap-2">
                      <dt className="text-[0.9375rem] leading-snug text-(--pm-muted)">{r.label}</dt>
                      <dd className="font-display text-[clamp(2rem,4.4vw,3.5rem)] leading-none tracking-[-0.03em]">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[0.8125rem] text-(--pm-faint)">{featured.resultsSource}</p>
              </div>
            </article>

            <div className="mt-14 border-t border-(--pm-hair) pt-10 sm:mt-20 lg:mt-28">
              <h3 className="text-[0.9375rem] text-(--pm-muted)">{work.clientsLabel}</h3>
              <ul className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-9 sm:flex sm:flex-wrap sm:gap-x-12 sm:gap-y-10 lg:justify-between">
                {work.clients.map((c) => (
                  <li key={c.name}>
                    <ClientLogo name={c.name} logo={c.logo} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Writing: a dated index. */}
        <section aria-labelledby="writing" className="border-t border-(--pm-hair)">
          <div className={`${wrap} grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:py-28`}>
            <div className="lg:col-span-4">
              <h2 id="writing" className={h2}>
                {writing.title}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <ul>
                {writing.items.map((w) => (
                  <li key={w.href} className="border-b border-(--pm-hair) py-7 first:pt-0 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-x-8">
                    <time dateTime={w.date} className="block pt-1.5 text-[0.9375rem] tabular-nums text-(--pm-muted)">
                      {readableDate(w.date)}
                    </time>
                    <div className="mt-2 sm:mt-0">
                      <h3 className="font-display text-[1.5rem] leading-[1.2] tracking-[-0.02em] text-balance">
                        <a href={w.href} className={quietLink}>
                          {w.title}
                        </a>
                      </h3>
                      <p className="mt-2 max-w-[56ch] text-[1.0625rem] leading-[1.6] text-(--pm-text-2)">{w.summary}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[1.0625rem] sm:pl-[calc(10rem+2rem)]">
                <a href={writing.more.href} className={`${link} text-(--pm-text-2)`}>
                  {writing.more.label}
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Building in the open and Background share a band: two short lists, side by side. */}
        <div className="border-t border-(--pm-hair)">
          <div className={`${wrap} grid gap-16 py-16 sm:gap-20 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28`}>
            <section aria-labelledby="projects" className="lg:col-span-6">
              <h2 id="projects" className={h2}>
                {projects.title}
              </h2>
              <ul className="mt-10 space-y-12 sm:mt-12">
                {projects.items.map((p) => (
                  <li key={p.name} className="group/item relative grid grid-cols-[10px_1fr] gap-x-6">
                    <span
                      aria-hidden
                      className="absolute top-[1.1rem] -bottom-[3.9rem] left-[4.5px] w-px bg-(--pm-hair-strong) group-last/item:hidden"
                    />
                    <Node className="mt-[0.8rem] ring-4 ring-(--pm-ground)" />
                    <div>
                      <h3>
                        <a href={p.href} className="group inline-flex items-center gap-3 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--pm-orange)">
                          {p.logo ? <Image src={p.logo} alt="" width={28} height={28} className="size-7 rounded-[6px]" /> : null}
                          <span className="font-display text-[1.75rem] leading-tight tracking-[-0.02em] underline decoration-transparent decoration-2 underline-offset-[0.2em] transition-colors duration-150 group-hover:decoration-(--pm-orange)">
                            {p.name}
                          </span>
                        </a>
                      </h3>
                      <p className="font-terminal mt-1 text-sm text-(--pm-muted)">{host(p.href)}</p>
                      <p className="mt-4 max-w-[44ch] text-[1.0625rem] leading-[1.6] text-(--pm-text-2)">{p.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="background" className="lg:col-span-5 lg:col-start-8">
              <h2 id="background" className={h2}>
                {background.title}
              </h2>
              <dl className="mt-10 sm:mt-12">
                {background.items.map((b) => (
                  <div key={b.when} className="grid gap-1.5 border-t border-(--pm-hair) py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-x-6 sm:gap-y-0">
                    <dt className="pt-0.5 text-[0.9375rem] tabular-nums text-(--pm-muted)">{b.when}</dt>
                    <dd className="text-[1.0625rem] leading-[1.55] text-(--pm-text-2)">{b.what}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        {/* Contact: the one raised surface on the page. */}
        <section id="contact" aria-labelledby="contact-title" className={`${wrap} pb-16 sm:pb-20 lg:pb-28`}>
          <div className="grid gap-12 -mx-3 rounded-[1.75rem] bg-(--pm-raised) px-5 py-10 sm:mx-0 sm:rounded-[2rem] sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:p-16">
            <div className="lg:col-span-5">
              <h2 id="contact-title" className={h2}>
                {contact.title}
              </h2>
              <p className="mt-6 max-w-[40ch] text-lg leading-[1.6] text-(--pm-text-2)">{contact.fit}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-(--pm-hair)">
        <div className={`${wrap} flex flex-col gap-10 py-12 lg:flex-row lg:items-center lg:justify-between`}>
          <div className="flex items-center gap-4">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full">
              <Image src={person.portrait} alt="" fill sizes="48px" className="object-cover object-[50%_30%]" />
            </span>
            <div>
              <p className="font-display text-lg tracking-[-0.01em]">{person.name}</p>
              <p className="text-sm text-(--pm-muted)">
                © {new Date().getFullYear()} {person.name}. All rights reserved.
              </p>
            </div>
          </div>
          <nav aria-label="Elsewhere">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-5 sm:flex sm:flex-wrap sm:items-center sm:gap-y-6">
              {links.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    className="group flex items-center gap-2.5 rounded-[4px] text-(--pm-muted) transition-colors duration-150 hover:text-(--pm-text) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--pm-orange)"
                  >
                    {l.logo && boxedMarks.has(l.logo) ? (
                      <Image src={l.logo} alt="" width={24} height={24} className="size-6 grayscale transition-[filter] duration-150 group-hover:grayscale-0" />
                    ) : l.logo ? (
                      <Mark src={l.logo} className="size-6" />
                    ) : null}
                    <span className={l.logo ? "font-display text-base tracking-[-0.01em]" : "font-display text-xl tracking-[-0.03em]"}>
                      {l.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </>
  );
}
