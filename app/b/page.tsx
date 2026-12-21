import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { contact, intro, links, motto, person, projects } from "../content";
import { ReplyForm } from "./reply-form";
import { SystemSheet } from "./system-sheet";

// Logos that already read on a dark ground keep their own colours; the rest are monochromed.
const nativeLogos = new Set(["/logos/git-treeline.svg"]);

export const metadata: Metadata = { title: `${person.name}: direction B` };

const link =
  "underline decoration-1 underline-offset-[0.22em] decoration-(--b-chambray)/50 transition-colors hover:decoration-(--b-chambray) motion-reduce:transition-none";

export default function ConversationPage() {
  return (
    <>
      <div className="bg-(--b-hedge) text-(--b-skin) font-(family-name:--b-font-voice) selection:bg-(--b-chambray) selection:text-(--b-hedge)">
        <div className="lg:grid lg:grid-cols-12">
          {/* The portrait stays across the table from you while you read and reply. */}
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:sticky lg:top-0 lg:col-span-5 lg:aspect-auto lg:h-[min(100svh,60rem)]">
            <Image
              src={person.portrait}
              alt={`Portrait of ${person.name}, smiling`}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="b-arrive object-cover object-[50%_38%]"
            />
          </div>

          <main className="lg:col-span-7">
            <header className="flex flex-col justify-between gap-16 lg:min-h-[min(100svh,56rem)] px-6 pt-10 pb-14 sm:px-12 lg:px-20 lg:pt-14 lg:pb-20">
              <h1 className="text-[1.375rem] leading-none tracking-[-0.01em] [font-variation-settings:'opsz'_36]">
                {person.name}
              </h1>
              <div>
                <p className="max-w-[13em] text-[clamp(2.75rem,5.4vw,5.25rem)] leading-[1.02] tracking-[-0.025em] text-pretty lg:text-balance [font-variation-settings:'opsz'_72]">
                  {motto.text}
                </p>
                <p className="mt-10 font-(family-name:--b-font-ui) text-[0.9375rem] text-(--b-chambray)">
                  <Link href={motto.storyHref} className={link}>
                    {motto.storyLabel}
                  </Link>
                </p>
              </div>
            </header>

            <section aria-labelledby="b-greeting" className="px-6 py-20 sm:px-12 lg:px-20 lg:py-32">
              <h2
                id="b-greeting"
                className="text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.05] tracking-[-0.02em] italic [font-variation-settings:'opsz'_72]"
              >
                {intro.greeting}
              </h2>
              <div className="mt-10 max-w-[23em] space-y-[1.1em] text-[clamp(1.375rem,2.1vw,1.875rem)] leading-[1.45] tracking-[-0.005em] text-pretty [font-variation-settings:'opsz'_24] lg:mt-14">
                {intro.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="b-projects" className="px-6 pb-24 sm:px-12 lg:px-20 lg:pb-36">
              <h2 id="b-projects" className="text-[1.375rem] leading-tight text-(--b-flush) italic">
                {projects.title}
              </h2>
              <ul className="mt-8 max-w-[38rem] border-t border-(--b-moss)">
                {projects.items.map((item) => (
                  <li key={item.name} className="border-b border-(--b-moss) py-8">
                    <a href={item.href} className="group block">
                      <span className="text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight tracking-[-0.015em] underline decoration-transparent decoration-1 underline-offset-[0.2em] transition-colors group-hover:decoration-(--b-chambray) motion-reduce:transition-none">
                        {item.name}
                      </span>
                      <span className="mt-2 block max-w-[30em] text-[1.125rem] leading-[1.5] text-(--b-flush)">{item.note}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="b-contact"
              className="bg-(--b-denim) px-6 py-20 sm:px-12 lg:min-h-[min(100svh,56rem)] lg:px-20 lg:py-28"
            >
              <h2
                id="b-contact"
                className="max-w-[14em] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-balance [font-variation-settings:'opsz'_72]"
              >
                {contact.title}
              </h2>
              <p className="mt-6 max-w-[26em] text-[clamp(1.25rem,1.7vw,1.5rem)] leading-[1.5] text-pretty">{contact.intro}</p>
              <ReplyForm />
            </section>
          </main>
        </div>

        <footer className="border-t border-(--b-moss) px-6 py-14 sm:px-12 lg:px-20">
          <ul className="flex flex-wrap items-center gap-x-12 gap-y-8 font-(family-name:--b-font-ui) text-(--b-skin)">
            {links.map((l) => (
              <li key={l.name}>
                <a
                  href={l.href}
                  className="flex items-center gap-3 text-[0.9375rem] font-medium opacity-80 transition-opacity hover:opacity-100 motion-reduce:transition-none"
                >
                  {!l.logo ? (
                    <span className="font-(family-name:--b-font-voice) text-[1.5rem] leading-none font-medium tracking-[-0.02em] italic">
                      {l.name}
                    </span>
                  ) : (
                    <>
                      {nativeLogos.has(l.logo) ? (
                        <Image src={l.logo} alt="" width={28} height={28} className="size-7" />
                      ) : (
                        <span
                          aria-hidden
                          className="b-mask block size-7"
                          style={{ "--b-logo": `url(${l.logo})` } as React.CSSProperties}
                        />
                      )}
                      {l.name}
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>

      <SystemSheet />
    </>
  );
}
