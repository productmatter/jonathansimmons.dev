import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { contact, intro, links, motto, person, projects } from "../content";
import { ContactForm } from "./contact-form";
import { DesignSheet } from "./design-sheet";

const wrap = "mx-auto w-full max-w-[75rem] px-6 sm:px-10";
const link =
  "underline decoration-(--c-orange) decoration-2 underline-offset-[0.3em] transition-colors duration-150 hover:text-(--c-orange-soft) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--c-orange) rounded-[2px]";

function Node({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`block size-2.5 shrink-0 rounded-full bg-(--c-orange) ${className}`} />;
}

// Marks drawn as a filled tile with their own lettering keep their artwork; flat marks are recoloured.
const boxedMarks = new Set(["/logos/git-treeline.svg"]);

function Logo({ src, className = "" }: { src: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={`c-mask block shrink-0 ${className}`}
      style={{ "--c-logo": `url(${src})` } as CSSProperties}
    />
  );
}

export default function DirectionC() {
  return (
    <>
      <main className="overflow-x-clip">
        {/* Hero: he is the node the line runs into. */}
        <section className="relative pb-20 lg:pb-28">
          <header className={`${wrap} relative z-10 flex items-center gap-3 pt-8`}>
            <Node />
            <span className="c-display text-lg tracking-[-0.01em]">{person.name}</span>
          </header>

          {/* On large screens this box is exactly the portrait's height, so the motto and the rule
              can be placed against the circle: the rule enters it at 70% of its height. */}
          <div className="relative mt-8 lg:mt-10 lg:h-[min(50vw,46rem)]">
            <div className="c-arrive pointer-events-none relative z-[1] ml-auto -mr-[22vw] aspect-square w-[80vw] overflow-hidden rounded-full sm:-mr-[14vw] sm:w-[60vw] lg:absolute lg:top-0 lg:-right-[9rem] lg:mr-0 lg:w-[min(50vw,46rem)]">
              <Image
                src={person.portrait}
                alt={`Portrait of ${person.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 80vw"
                className="object-cover object-[50%_30%] saturate-[0.9]"
              />
              <span aria-hidden className="absolute inset-0 rounded-full ring-1 ring-(--c-hair-strong) ring-inset" />
            </div>

            <div className={`${wrap} relative z-[2] mt-10 lg:absolute lg:inset-x-0 lg:bottom-[36%] lg:mt-0`}>
              <h1 className="c-display max-w-[13ch] text-[clamp(2.75rem,10.5vw,4.5rem)] leading-[0.98] tracking-[-0.035em] text-balance lg:max-w-[min(52vw,12.5ch)] lg:text-[min(6.4vw,5.5rem)]">
                {motto.text}
              </h1>
            </div>

            <div className="relative z-0 mt-10 flex items-center lg:absolute lg:inset-x-0 lg:top-[70%] lg:mt-0">
              <div className="w-6 shrink-0 sm:w-10 lg:w-[max(2.5rem,calc((100vw-75rem)/2+2.5rem))]" />
              <Link href={motto.storyHref} className={`${link} shrink-0 text-base text-(--c-text-2) sm:text-lg`}>
                {motto.storyLabel}
              </Link>
              <Node className="ml-5" />
              <span aria-hidden className="c-draw block h-px flex-1 bg-(--c-hair-strong)" />
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className={`${wrap} grid gap-8 pt-4 pb-20 lg:grid-cols-12 lg:gap-10 lg:pt-12 lg:pb-32`}>
          <h2 className="c-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.025em] lg:col-span-4">
            {intro.greeting}
          </h2>
          <div className="max-w-[64ch] space-y-6 text-lg leading-[1.65] text-(--c-text-2) lg:col-span-7 lg:col-start-6">
            {intro.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[1.375rem] leading-[1.55] text-(--c-text)" : ""}>
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Building in the open: a chain of nodes. */}
        <section className={`${wrap} grid gap-10 pb-20 lg:grid-cols-12 lg:gap-10 lg:pb-32`}>
          <h2 className="c-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.025em] text-balance lg:col-span-4">
            {projects.title}
          </h2>
          <ul className="relative space-y-14 lg:col-span-7 lg:col-start-6">
            {projects.items.map((p) => (
              <li key={p.name} className="group/item relative grid grid-cols-[10px_1fr] gap-x-6">
                <span aria-hidden className="absolute top-[1.2rem] -bottom-[4.7rem] left-[4.5px] w-px bg-(--c-hair-strong) group-last/item:hidden" />
                <Node className="mt-[0.9rem] ring-4 ring-(--c-ground)" />
                <div>
                  <a href={p.href} className="group inline-flex items-center gap-3 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--c-orange)">
                    {p.logo ? (
                      <Image src={p.logo} alt="" width={32} height={32} className="size-8 rounded-[6px]" />
                    ) : null}
                    <span className="c-display text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight tracking-[-0.02em] underline decoration-transparent decoration-2 underline-offset-[0.2em] transition-colors duration-150 group-hover:decoration-(--c-orange)">
                      {p.name}
                    </span>
                  </a>
                  <p className="mt-1 font-(family-name:--c-font-mono) text-sm text-(--c-muted)">
                    {p.href.replace(/^https?:\/\//, "")}
                  </p>
                  <p className="mt-4 max-w-[52ch] text-lg leading-[1.6] text-(--c-text-2)">{p.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact: the one raised surface on the page. */}
        <section id="contact" className={`${wrap} pb-20 lg:pb-28`}>
          <div className="grid gap-12 rounded-[2rem] bg-(--c-raised) px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:p-16">
            <div className="lg:col-span-5">
              <h2 className="c-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.025em] text-balance">
                {contact.title}
              </h2>
              <p className="mt-6 max-w-[40ch] text-lg leading-[1.6] text-(--c-text-2)">{contact.intro}</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-(--c-hair)">
        <div className={`${wrap} flex flex-col gap-10 py-12 lg:flex-row lg:items-center lg:justify-between`}>
          <div className="flex items-center gap-4">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full">
              <Image src={person.portrait} alt="" fill sizes="48px" className="object-cover object-[50%_30%]" />
            </span>
            <span className="c-display text-lg tracking-[-0.01em]">{person.name}</span>
          </div>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-6">
            {links.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  className="group flex items-center gap-2.5 rounded-[4px] text-(--c-muted) transition-colors duration-150 hover:text-(--c-text) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--c-orange)"
                >
                  {l.logo && boxedMarks.has(l.logo) ? (
                    <Image src={l.logo} alt="" width={24} height={24} className="size-6 grayscale transition-[filter] duration-150 group-hover:grayscale-0" />
                  ) : l.logo ? (
                    <Logo src={l.logo} className="size-6" />
                  ) : null}
                  <span className={l.logo ? "c-display text-base tracking-[-0.01em]" : "c-display text-xl tracking-[-0.03em]"}>
                    {l.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <DesignSheet />
    </>
  );
}
