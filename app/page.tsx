import Image from "next/image";
import { ProblemBrief } from "./problem-brief";

type Role = { company: string; role: string; note?: string; href?: string };

const now: Role[] = [
  {
    company: "SALT",
    role: "Founder",
    note: "A custom-branded digital insurance application for independent agents.",
    href: "https://saltinsure.com",
  },
  {
    company: "Product Matter",
    role: "Founder",
    note: "A product studio: strategy, fractional product leadership, and the team to build it.",
    href: "https://productmatter.co",
  },
];

const before: Role[] = [
  { company: "Gateway Church", role: "Executive Director, Digital Products" },
  { company: "Watchman Monitoring", role: "Lead Engineer" },
  { company: "Hivemind Labs", role: "Co-founder", note: "My first company, started in 2010 with Josh Ferrara." },
];

const projects = [
  {
    name: "Specline",
    href: "https://specline.dev",
    note: "A way of writing product specs that live in the codebase, so an AI agent knows what to build, what is out of scope, and when it is done.",
  },
  {
    name: "Git Treeline",
    href: "https://git-treeline.dev",
    note: "Isolated development environments for every git worktree, each with its own ports, database and config.",
  },
];

function RoleList({ roles }: { roles: Role[] }) {
  return (
    <ul className="roles">
      {roles.map((r) => (
        <li key={r.company}>
          <p className="role-head">
            {r.href ? <a href={r.href}>{r.company}</a> : r.company}
            <span className="role-title">{r.role}</span>
          </p>
          {r.note && <p className="role-note">{r.note}</p>}
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main>
      <header className="masthead">
        <Image src="/jonathan.jpg" alt="Jonathan Simmons" width={72} height={72} priority className="portrait" />
        <div>
          <p className="name">Jonathan Simmons</p>
          <p className="byline">Founder of SALT and Product Matter</p>
        </div>
      </header>

      <section className="hero" aria-labelledby="statement">
        <h1 id="statement">
          I find the real problem, then build what eliminates it.
        </h1>
        <p className="lede">
          I have spent fifteen years building and running software companies. Today I run SALT and Product Matter, and
          most of my work is putting AI to work inside engineering teams, or building custom software where nothing off
          the shelf fits.
        </p>
      </section>

      <section className="row" aria-labelledby="how">
        <h2 id="how">How I work</h2>
        <div className="prose">
          <p>
            Requests usually arrive as solutions: a feature, a rewrite, a new tool. I start one step earlier. I inspect
            the system, find what is actually broken and who it hurts, and lay out what it will take to build the fix and
            keep it running.
          </p>
          <p>
            I measure the work by problems eliminated, not features shipped. That means cutting a lot of scope, and doing
            whatever survives the cut properly.
          </p>
          <p>
            With AI, that means finding where agents and models genuinely change how a team builds and ships, and setting
            them up so their work can be trusted, rather than adding them where they only demo well.
          </p>
        </div>
      </section>

      <section className="row" aria-labelledby="work">
        <h2 id="work">Where I have done it</h2>
        <div>
          <h3 className="group">Now</h3>
          <RoleList roles={now} />
          <h3 className="group">Before</h3>
          <RoleList roles={before} />
        </div>
      </section>

      <section className="row" aria-labelledby="open">
        <h2 id="open">Building in the open</h2>
        <ul className="roles">
          {projects.map((p) => (
            <li key={p.name}>
              <p className="role-head">
                <a href={p.href}>{p.name}</a>
              </p>
              <p className="role-note">{p.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="row" aria-labelledby="life">
        <h2 id="life">Off the clock</h2>
        <div className="prose">
          <p>I am a husband and a father, and our family homeschools.</p>
        </div>
      </section>

      <section className="row contact" aria-labelledby="contact">
        <div>
          <h2 id="contact">Bring me a problem</h2>
          <p className="contact-intro">
            A clear description of the problem is the most useful thing you can send. These are the questions I would
            ask first.
          </p>
        </div>
        <ProblemBrief />
      </section>

      <footer className="footer">
        <a href="https://github.com/jonathansimmons">GitHub</a>
        <a href="https://productmatter.co">Product Matter</a>
        <a href="https://saltinsure.com">SALT</a>
      </footer>
    </main>
  );
}
