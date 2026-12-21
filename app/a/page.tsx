import Image from "next/image";
import Link from "next/link";
import { contact, intro, links, motto, person, projects } from "../content";
import { ContactForm } from "./contact-form";
import { DesignSheet } from "./design-sheet";
import { Tick } from "./tick";

const redLink =
  "text-(--a-red) underline decoration-(--a-red) decoration-[1.5px] underline-offset-4 hover:decoration-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--a-red)";
const h2 = "text-balance text-[26px] leading-12 font-bold tracking-[-0.01em] text-(--a-graphite) sm:text-[32px]";
const body = "text-[17px] leading-6 text-(--a-graphite)";

const sections = [
  { href: "#intro", label: intro.greeting },
  { href: "#projects", label: projects.title },
  { href: "#contact", label: contact.title },
];

function TitleBlock() {
  return (
    <header className="pt-12">
      <div className="grid shadow-[inset_0_0_0_1.5px_var(--a-print)] md:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
        <h1 className="flex min-h-18 items-center px-6 text-[24px] leading-6 font-extrabold tracking-[-0.01em] text-(--a-graphite) sm:text-[28px]">
          {person.name}
        </h1>
        <nav aria-label="Sections" className="contents">
          <ul className="grid sm:grid-cols-3 md:contents">
            {sections.map((s, i) => (
              <li
                key={s.href}
                className={`flex shadow-[inset_0_1.5px_0_var(--a-print)] md:shadow-[inset_1.5px_0_0_var(--a-print)] ${i > 0 ? "sm:max-md:shadow-[inset_1.5px_1.5px_0_var(--a-print)]" : ""}`}
              >
                <a
                  href={s.href}
                  className="flex min-h-12 w-full items-center px-3 py-0 text-[14px] leading-6 text-(--a-graphite-soft) hover:text-(--a-red) focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--a-red) sm:px-6 sm:text-[15px] md:min-h-18"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Total() {
  const lines = motto.text.split(/(?<=\.)\s+/);
  return (
    <section aria-label="Motto" className="pt-18 pb-12 sm:pt-30">
      <div className="relative w-fit max-w-full">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-(--a-graphite)" />
        <p className="text-[32px] leading-12 font-bold tracking-[-0.025em] text-balance text-(--a-graphite) sm:text-[44px] sm:leading-18 lg:text-[60px]">
          {lines.map((line, i) => (
            <span key={i} className="lg:block">
              {line}
              {i < lines.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
        <span aria-hidden="true" className="relative block h-6">
          <span className="a-rule-draw absolute inset-x-0 top-0 h-0.5 bg-(--a-graphite)" />
          <span className="a-rule-draw a-draw-2 absolute inset-x-0 top-2 h-0.5 bg-(--a-graphite)" />
        </span>
        <Tick animate className="absolute bottom-0 -left-6 h-6 w-6 text-(--a-red) sm:-left-9 sm:h-9 sm:w-9" />
      </div>
      <p className="mt-6">
        <Link href={motto.storyHref} className={`${redLink} text-[17px] leading-6 font-semibold`}>
          {motto.storyLabel}
        </Link>
      </p>
    </section>
  );
}

function Intro() {
  return (
    <section id="intro" className="grid scroll-mt-6 gap-x-12 gap-y-6 pt-12 md:grid-cols-[15rem_minmax(0,39rem)]">
      <Image
        src={person.portrait}
        alt={person.name}
        width={480}
        height={480}
        sizes="(min-width: 768px) 240px, 192px"
        className="h-48 w-48 object-cover outline-[1.5px] -outline-offset-[1.5px] outline-(--a-graphite) md:h-60 md:w-60"
        priority
      />
      <div>
        <h2 className={h2}>{intro.greeting}</h2>
        {intro.paragraphs.map((p) => (
          <p key={p} className={`${body} mt-6`}>
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="a-projects" className="scroll-mt-6 pt-24">
      <h2 id="a-projects" className={h2}>
        {projects.title}
      </h2>
      <ul className="a-rule-t mt-6">
        {projects.items.map((item) => (
          <li
            key={item.name}
            className="a-rule-b grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-3 gap-y-0 py-6 md:grid-cols-[1.5rem_13.5rem_minmax(0,39rem)] md:gap-x-6"
          >
            <span className="flex h-6 items-center">
              {item.logo ? <img src={item.logo} alt="" width={24} height={24} className="h-6 w-6" /> : null}
            </span>
            <a href={item.href} className={`${redLink} w-fit text-[20px] leading-6 font-bold`}>
              {item.name}
            </a>
            <p className={`${body} col-start-2 text-(--a-graphite-soft) md:col-start-3 md:row-start-1`}>{item.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="a-contact" className="grid scroll-mt-6 gap-x-12 gap-y-6 pt-24 md:grid-cols-[minmax(0,21rem)_minmax(0,1fr)]">
      <div>
        <h2 id="a-contact" className={h2}>
          {contact.title}
        </h2>
        <p className={`${body} mt-6 text-(--a-graphite-soft)`}>{contact.intro}</p>
      </div>
      <div className="md:pt-12">
        <ContactForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pt-24 pb-12">
      <ul className="grid grid-cols-2 shadow-[inset_0_0_0_1.5px_var(--a-print)] sm:grid-cols-3 lg:grid-cols-5">
        {links.map((l) => (
          <li key={l.name} className="flex shadow-[inset_0.75px_0.75px_0_var(--a-print),inset_-0.75px_-0.75px_0_var(--a-print)]">
            <a
              href={l.href}
              className="group flex min-h-18 w-full items-center gap-3 px-6 text-(--a-graphite) focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--a-red)"
            >
              {l.logo ? (
                <>
                  <img src={l.logo} alt="" width={24} height={24} className="h-6 w-6 shrink-0 object-contain" />
                  <span className="text-[15px] leading-6 group-hover:text-(--a-red) group-hover:underline group-hover:underline-offset-4">
                    {l.name}
                  </span>
                </>
              ) : (
                <span className="text-[19px] leading-6 font-black tracking-[-0.04em] group-hover:text-(--a-red)">{l.name}</span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

export default function DirectionA() {
  return (
    <div className="a-paper min-h-svh font-(family-name:--a-font) text-(--a-graphite) selection:bg-(--a-red) selection:text-(--a-paper)">
      <div className="a-sheet">
        <TitleBlock />
        <main>
          <Total />
          <Intro />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
      <DesignSheet />
    </div>
  );
}
