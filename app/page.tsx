import Image from "next/image";
import type { CSSProperties } from "react";
import { ContactForm } from "./contact/contact-form";
import { Field } from "./fx/field";
import {
  background,
  contact,
  links,
  person,
  principles,
  projects,
  record,
  services,
  updated,
  work,
  writing,
} from "./content";
import { StructuredData } from "./structured-data";

const section = "px-pad py-[clamp(5rem,10vw,9.5rem)]";
const label = "label-mono flex items-center gap-3.5 text-(--js-muted) before:block before:h-px before:w-9 before:bg-current";
const bigH2 = "text-[clamp(2.5rem,5.6vw,5.5rem)] font-bold leading-[0.92] tracking-[-0.055em]";
const textLink =
  "group rounded-[2px] underline decoration-(--js-red) decoration-1 underline-offset-[0.3em] transition-colors duration-150 hover:decoration-2";

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
const readableDate = (iso: string) => dateFormat.format(new Date(`${iso}T00:00:00Z`));
const host = (href: string) => href.replace(/^https?:\/\//, "");

// Profiles that are his, marked rel="me" so engines and other sites can verify the link.
const ownProfiles = new Set(["GitHub", "LinkedIn", "Product Matter"]);

function Marked({ before, mark, after }: { before: string; mark: string; after: string }) {
  return (
    <>
      {before}
      <span className="mark-red">{mark}</span>
      {after}
    </>
  );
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
  // the circle to a blob, so it stays an image, greyed to match the recoloured marks.
  if (logo.endsWith(".png")) {
    return <Image src={logo} alt={name} {...size} className="shrink-0 opacity-70 grayscale" />;
  }
  return (
    <span role="img" aria-label={name} className="block text-(--js-ink) opacity-65">
      <Mark src={logo} style={size} />
    </span>
  );
}

function Arrow() {
  return (
    <span aria-hidden className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">
      →
    </span>
  );
}

// A rule that draws across when it scrolls into view.
function Rule({ className = "" }: { className?: string }) {
  return <span aria-hidden data-rule className={`block h-px origin-left bg-(--js-ink) ${className}`} />;
}

function Cta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a
      href="#contact"
      className={`group label-mono inline-flex items-center gap-2.5 rounded-full bg-(--js-red) px-5 py-3 text-white transition-colors duration-150 hover:bg-(--js-red-deep) ${className}`}
    >
      {children}
    </a>
  );
}

export default function Home() {
  const { featured } = work;

  return (
    <>
      <StructuredData />
      <a href="#main" className="label-mono absolute -left-[999px] z-50 bg-(--js-paper) px-3 py-2 focus:top-3 focus:left-3">
        Skip to content
      </a>

      <header className="px-pad flex items-center justify-between gap-6 bg-(--js-field) py-5 text-(--js-on-field)">
        <a href="/" className="flex items-center gap-3 text-base font-semibold tracking-[-0.02em]">
          <Image src={person.avatar} alt="" width={36} height={36} className="size-9 rounded-full bg-[#f3f3f3]" />
          {person.name}
        </a>
        <nav aria-label="Primary" className="label-mono hidden md:block">
          <ul className="flex gap-7">
            {[
              ["Practice", "#practice"],
              ["Work", "#work"],
              ["Writing", "#writing"],
              ["Background", "#background"],
            ].map(([name, href]) => (
              <li key={href}>
                <a href={href} className="opacity-80 transition-opacity duration-150 hover:opacity-100">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Cta>
          <span className="sm:hidden">Contact</span>
          <span className="max-sm:hidden">{contact.title}</span>
          <Arrow />
        </Cta>
      </header>

      <main id="main" className="overflow-x-clip">
        {/* Hero and record share one living cobalt field, faded in under the header. */}
        <div className="relative isolate bg-(--js-field) text-(--js-on-field)">
          <Field className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(transparent,black_10rem)]" />
          {/* Hero: the name is the entity; the headline is how he works. */}
          <section aria-labelledby="name" className="px-pad pt-[clamp(1.5rem,4vw,3.5rem)]">
            <p data-load className="label-mono opacity-75">{person.jobTitles.join(" · ")}</p>
            <h1
              id="name"
              data-split
              className="mt-4 -ml-[0.05em] text-[19.5vw] leading-[0.82] font-bold tracking-[-0.065em] md:text-[11.9vw] md:leading-[0.8] md:whitespace-nowrap"
            >
              {person.name}
            </h1>
            <p data-load className="mt-[clamp(1.75rem,3.4vw,3.25rem)] max-w-[17em] text-[clamp(1.875rem,4.3vw,4.25rem)] leading-[1.04] font-medium tracking-[-0.045em] text-balance">
              <Marked {...person.headline} />
            </p>
            <figure data-expand className="relative mt-[clamp(2.25rem,4.5vw,4rem)] aspect-[4/5] overflow-hidden md:aspect-[16/7]">
              <Image
                src={person.portrait}
                alt={`${person.name}, smiling, in a cream hoodie and a red plaid cap, against a concrete wall`}
                fill
                priority
                sizes="(min-width: 768px) 94vw, 100vw"
                className="object-cover object-[50%_32%]"
              />
            </figure>
          </section>

          {/* Currently / previously: the short record, read at a glance. */}
          <section
            aria-label="Currently and previously"
            className="px-pad label-mono grid gap-6 pt-6 pb-8 md:grid-cols-[1fr_1.4fr_1fr] md:gap-(--js-pad)"
          >
            <div>
              <p className="mb-1.5 opacity-60">Currently</p>
              <ul>
                {record.currently.map((r) => (
                  <li key={r.text}>{r.href ? <a href={r.href} className="hover:underline">{r.text}</a> : r.text}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-1.5 opacity-60">Previously</p>
              <ul>
                {record.previously.map((r) => (
                  <li key={r.text}>{r.text}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-1.5 opacity-60">Availability</p>
              <p>
                <span aria-hidden className="pulse mr-2 inline-block size-2 rounded-full bg-(--js-red) align-[1px] ring-3 ring-(--js-on-field)" />
                {record.availability}
              </p>
            </div>
          </section>
        </div>

        {/* What I do now: first person, the offer in full. */}
        <section id="practice" aria-labelledby="practice-h" className={`${section} dots`}>
          <h2 id="practice-h" className={label}>
            {services.title}
          </h2>
          <p data-scrub className="mt-9 max-w-[24em] text-[clamp(1.625rem,3.1vw,3rem)] leading-[1.1] font-medium tracking-[-0.035em] text-balance">
            <Marked {...person.intro} />
          </p>
          <Rule className="mt-[clamp(4rem,8vw,7.5rem)]" />
          <ol>
            {services.items.map((s, i) => (
              <li
                key={s.name}
                data-reveal
                className="grid items-baseline gap-2 border-b border-(--js-rule) pt-7 pb-8 md:grid-cols-[4.5rem_1.1fr_1fr] md:gap-(--js-pad)"
              >
                <span aria-hidden className="label-mono text-(--js-red-deep)">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[clamp(1.75rem,3.1vw,2.875rem)] leading-none font-semibold tracking-[-0.045em]">{s.name}</h3>
                <p className="max-w-[42ch] text-(--js-muted)">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* How I work: heading holds still while the principles scroll past. */}
        <section aria-labelledby="principles-h" className={`${section} dots pt-0!`}>
          <div className="grid gap-10 md:grid-cols-[5fr_7fr] md:gap-(--js-pad)">
            <div>
              <div className="md:sticky md:top-12">
                <h2 id="principles-h" className={bigH2}>
                  {principles.title}
                </h2>
                <p className="mt-5">
                  <a href={principles.more.href} className={textLink}>
                    {principles.more.label} <Arrow />
                  </a>
                </p>
              </div>
            </div>
            <ol>
              {principles.items.map((p, i) => (
                <li key={p.name} data-reveal className="grid grid-cols-[3rem_1fr] border-t border-(--js-rule) py-5.5">
                  <span aria-hidden className="label-mono pt-1.5 text-(--js-red-deep)">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[1.375rem] font-semibold tracking-[-0.025em]">{p.name}</h3>
                    <p className="mt-1 max-w-[52ch] text-(--js-muted)">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Selected work: SALT told once at normal weight, then the room it sits in. */}
        <section id="work" aria-labelledby="work-h" className={`${section} dots bg-(--js-paper-2)`}>
          <h2 id="work-h" className={label}>
            {work.title}
          </h2>
          <Rule className="mt-9" />
          <article data-reveal aria-labelledby="work-featured" className="grid gap-8 pt-8 md:grid-cols-[5fr_7fr] md:gap-(--js-pad)">
            <div>
              <h3 id="work-featured" className="text-[clamp(2.25rem,4vw,3.75rem)] leading-[0.95] font-bold tracking-[-0.055em]">
                {featured.name}
              </h3>
              <p className="label-mono mt-3 text-(--js-muted)">{featured.role}</p>
            </div>
            <div>
              <p className="max-w-[46ch] text-[1.1875rem] leading-[1.45]">{featured.summary}</p>
              <dl className="mt-7 grid grid-cols-2 gap-x-12 gap-y-5 sm:flex sm:flex-wrap">
                {featured.results.map((r) => (
                  <div key={r.label} className="flex flex-col-reverse gap-1.5">
                    <dt className="label-mono text-(--js-muted)">{r.label}</dt>
                    <dd data-count className="text-[2.125rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="label-mono mt-4 text-(--js-muted)">{featured.resultsSource}</p>
              <p className="mt-5">
                <a href={featured.href} className={textLink}>
                  {featured.cta} <Arrow />
                </a>
              </p>
            </div>
          </article>
          <div data-reveal className="mt-[4.5rem] flex flex-wrap items-center gap-x-[clamp(1.75rem,4vw,4rem)] gap-y-8 border-t border-(--js-rule) pt-7">
            <h3 className="label-mono text-(--js-muted)">{work.clientsLabel}</h3>
            <ul className="contents">
              {work.clients.map((c) => (
                <li key={c.name}>
                  <ClientLogo name={c.name} logo={c.logo} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Building in the open: the dark band goes to what he's making now. */}
        <div className="bg-(--js-paper-2)">
          <section data-open aria-labelledby="projects-h" className={`${section} bg-(--js-ink) text-(--js-paper)`}>
            <h2 id="projects-h" className={`${label} text-[rgba(241,237,228,0.55)]!`}>
              {projects.title}
            </h2>
            <ul className="mt-14 grid gap-(--js-pad) md:grid-cols-2">
              {projects.items.map((p) => (
                <li key={p.name} data-reveal className="border-t border-(--js-on-field-rule) pt-6.5">
                  <h3 className="text-[clamp(2.25rem,4.6vw,4.5rem)] leading-[0.95] font-bold tracking-[-0.055em]">{p.name}</h3>
                  <p className="mt-4 max-w-[40ch] opacity-75">{p.note}</p>
                  <a href={p.href} className={`label-mono mt-5 inline-block ${textLink}`}>
                    {host(p.href)} <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Writing: a dated index. */}
        <section id="writing" aria-labelledby="writing-h" className={`${section} dots`}>
          <h2 id="writing-h" className={bigH2}>
            {writing.title}
          </h2>
          <Rule className="mt-12" />
          <ol>
            {writing.items.map((w) => (
              <li key={w.href} data-reveal className="border-b border-(--js-rule)">
                <article className="grid gap-1.5 py-6.5 md:grid-cols-[11rem_1fr] md:gap-(--js-pad)">
                  <time dateTime={w.date} className="label-mono pt-2 text-(--js-muted)">
                    {readableDate(w.date)}
                  </time>
                  <a href={w.href} className="group">
                    <h3 className="text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance transition-colors duration-150 group-hover:text-(--js-field)">
                      {w.title}
                    </h3>
                    <p className="mt-1.5 text-(--js-muted)">{w.summary}</p>
                  </a>
                </article>
              </li>
            ))}
          </ol>
          <p className="mt-7">
            <a href={writing.more.href} className={textLink}>
              {writing.more.label} <Arrow />
            </a>
          </p>
        </section>

        {/* Background: the long record, dated. */}
        <section id="background" aria-labelledby="background-h" className={`${section} dots pt-0!`}>
          <h2 id="background-h" className={bigH2}>
            {background.title}
          </h2>
          <Rule className="mt-10 max-w-[56rem]" />
          <dl className="max-w-[56rem]">
            {background.items.map((b) => (
              <div key={b.when} data-reveal className="grid gap-1 border-b border-(--js-rule) py-4.5 sm:grid-cols-[9rem_1fr] sm:gap-5">
                <dt className="label-mono pt-0.5 text-(--js-muted)">{b.when}</dt>
                <dd>{b.what}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Contact: the page ends back on the cobalt it started with. */}
        <section
          id="contact"
          data-open
          aria-labelledby="contact-h"
          className={`${section} relative isolate bg-(--js-field) text-(--js-on-field)`}
        >
          <Field className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(black_70%,transparent)]" />
          <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-(--js-pad)">
            <div>
              <h2 id="contact-h" className="max-w-[8ch] text-[clamp(3.5rem,8vw,8rem)] leading-[0.85] font-bold tracking-[-0.065em]">
                {contact.title}
              </h2>
              <p className="mt-8 max-w-[34ch] text-[clamp(1.1875rem,1.6vw,1.5rem)] leading-[1.35]">{contact.fit}</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="px-pad label-mono flex flex-col gap-6 border-t border-(--js-on-field-rule) bg-(--js-field) pt-6 pb-7 text-(--js-on-field) md:flex-row md:items-center md:justify-between">
        <nav aria-label="Elsewhere">
          <ul className="flex flex-wrap gap-x-5.5 gap-y-3">
            {links.map((l) => (
              <li key={l.name}>
                <a href={l.href} rel={ownProfiles.has(l.name) ? "me" : undefined} className="opacity-80 transition-opacity duration-150 hover:opacity-100">
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="opacity-60">
          © {new Date().getFullYear()} {person.name} · Updated <time dateTime={updated}>{readableDate(updated)}</time>
        </p>
      </footer>
    </>
  );
}
