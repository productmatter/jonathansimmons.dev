import Image from "next/image";
import { ProblemBrief } from "./problem-brief";

const revisions = [
  {
    source: "Hivemind Labs, 2010",
    text: "Products should solve problems, design should have a purpose, and the greatest ideas are born from necessity and collaboration.",
  },
  {
    source: "Product Matter",
    text: "Products should solve problems. Not create them.",
  },
];

const current = {
  source: "Today",
  text: "Success is measured by problems eliminated, not features shipped.",
};

const before = [
  { company: "Gateway Church", role: "Executive Director, Digital Products" },
  { company: "Watchman Monitoring", role: "Lead Engineer" },
  { company: "Hivemind Labs", role: "Co-founder, 2010" },
];

const projects = [
  {
    name: "Specline",
    href: "https://specline.dev",
    note: "Product specs that live in the codebase, so an AI agent knows what to build, what is out of scope and when it is done.",
  },
  {
    name: "Git Treeline",
    href: "https://git-treeline.dev",
    note: "An isolated development environment for every git worktree: its own ports, database and config.",
  },
];

const gutter = "px-5 sm:px-10 lg:px-18";
const twoCol = "grid gap-x-14 md:grid-cols-[11rem_minmax(0,1fr)]";
const companyName = "wide inline-block text-[clamp(2rem,4.6vw,4rem)] leading-[1.05] font-extrabold tracking-tight no-underline hover:text-blue";

export default function Home() {
  return (
    <div className="bg-paper font-sans text-[1.0625rem] leading-normal text-ink antialiased">
      <header className={`flex min-h-[min(100svh,60rem)] flex-col justify-between gap-16 bg-blue pt-5 pb-12 text-white sm:pt-8 sm:pb-20 ${gutter}`}>
        <div className="flex items-center justify-between gap-4 font-semibold">
          <div className="flex items-center gap-3">
            <Image src="/jonathan.jpg" alt="" width={56} height={56} priority className="size-11 rounded-full object-cover" />
            <p>Jonathan Simmons</p>
          </div>
          <a href="https://productmatter.co" className="hidden text-blue-soft no-underline hover:text-white sm:block">
            Founder, Product Matter
          </a>
        </div>

        <h1 className="sr-only">Jonathan Simmons. {current.text}</h1>

        <ol className="grid gap-6 md:gap-10" aria-label="How my working motto has changed">
          {revisions.map((r, i) => (
            <li key={r.source} className={`${twoCol} items-baseline gap-y-1`}>
              <span className="text-[0.9375rem] font-medium text-blue-soft">{r.source}</span>
              <p className="max-w-[40ch] text-[clamp(1.25rem,2.4vw,2rem)] leading-tight font-medium text-blue-soft">
                <del
                  className="strike-mark motion-safe:animate-strike"
                  style={{ animationDelay: `${0.5 + i * 0.75}s` }}
                >
                  {r.text}
                </del>
              </p>
            </li>
          ))}
          <li className={`${twoCol} items-baseline gap-y-1`}>
            <span className="text-[0.9375rem] font-medium">{current.source}</span>
            <p className="wide max-w-[17ch] text-[clamp(2.375rem,5.8vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance motion-safe:animate-arrive">
              {current.text}
            </p>
          </li>
        </ol>
      </header>

      <main className={gutter}>
        <section aria-label="About" className="max-w-[58rem] py-16 text-[clamp(1.5rem,2.8vw,2.375rem)] leading-[1.22] font-medium tracking-[-0.01em] sm:py-32">
          <p>
            I run{" "}
            <a href="https://productmatter.co" className="text-blue underline decoration-2 underline-offset-[0.18em]">
              Product Matter
            </a>
            , a product studio. Through it I own and build{" "}
            <a href="https://saltinsure.com" className="text-blue underline decoration-2 underline-offset-[0.18em]">
              SALT
            </a>
            , an insurtech product for independent insurance agents.
          </p>
          <p className="mt-[1em] text-muted">
            My best work happens before anything gets built: inspecting a problem until it is actually understood, then
            laying out what it takes to build the solution and keep it running. Lately that means deploying AI across
            engineering teams, and custom software where nothing off the shelf fits.
          </p>
        </section>

        <Block id="work" title="Work">
          <div>
            <a href="https://productmatter.co" className={companyName}>
              Product Matter
            </a>
            <p className="mt-2 max-w-xl text-lg text-muted">
              Founder. Product strategy, fractional product leadership, and the team to build it.
            </p>
            <div className="mt-8 ml-4 border-l-[3px] border-mark pl-4 sm:ml-12 sm:pl-6">
              <a href="https://saltinsure.com" className={`${companyName} text-[clamp(1.625rem,3.2vw,2.75rem)]`}>
                SALT
              </a>
              <p className="mt-2 max-w-xl text-lg text-muted">
                Built and owned by Product Matter. A custom-branded digital insurance application for independent agents.
              </p>
            </div>
          </div>
          <ul className="mt-12 grid gap-2 text-lg" aria-label="Before">
            {before.map((b) => (
              <li key={b.company} className="flex flex-wrap gap-x-3">
                <span className="font-bold">{b.company}</span>
                <span className="text-muted">{b.role}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="open" title="Open source">
          <ul className="grid gap-x-14 gap-y-10 sm:grid-cols-2">
            {projects.map((p) => (
              <li key={p.name}>
                <a href={p.href} className={companyName}>
                  {p.name}
                </a>
                <p className="mt-2 max-w-xl text-lg text-muted">{p.note}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="life" title="Off the clock">
          <p className="text-[clamp(1.25rem,2vw,1.625rem)] leading-snug font-medium">
            Husband, father, and part of a family that homeschools.
          </p>
        </Block>
      </main>

      <section aria-labelledby="contact" className={`mt-8 bg-blue pt-16 pb-8 text-white sm:mt-16 sm:pt-26 ${gutter}`}>
        <div className="grid gap-x-24 gap-y-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,44rem)]">
          <div>
            <h2 id="contact" className="wide text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance">
              Bring me a problem
            </h2>
            <p className="mt-5 text-lg text-blue-soft">
              A clear description of the problem is the most useful thing you can send. These are the questions I would
              ask first.
            </p>
          </div>
          <ProblemBrief />
        </div>
        <footer className="mt-16 flex flex-wrap gap-x-7 gap-y-2 border-t border-blue-line pt-6 text-[0.9375rem] font-semibold sm:mt-24">
          <a href="https://github.com/jonathansimmons" className="underline decoration-2 underline-offset-[0.18em]">
            GitHub
          </a>
          <a href="https://productmatter.co" className="underline decoration-2 underline-offset-[0.18em]">
            Product Matter
          </a>
          <a href="https://saltinsure.com" className="underline decoration-2 underline-offset-[0.18em]">
            SALT
          </a>
        </footer>
      </section>
    </div>
  );
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className={`${twoCol} border-t-[3px] border-ink py-10 sm:py-16`}>
      <h2 id={id} className="mb-4 text-[0.9375rem] leading-normal font-semibold text-blue md:mb-0 md:leading-[2.4]">
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
