// All site copy. Structure and wording follow docs/content-strategy.md.

export const siteUrl = "https://jonathansimmons.dev";

export const person = {
  name: "Jonathan Simmons",
  alternateNames: ["David Jonathan Simmons", "Jonathan D. Simmons"],
  portrait: "/jonathan-2024.jpg",
  avatar: "/avatar.svg",
  jobTitles: ["Founder, Product Matter", "Co-founder and CEO, SALT"],
  // The entity statement: plain, third person, reused across profiles so answer engines can tell him apart.
  statement:
    "Jonathan Simmons is a product entrepreneur, the founder of Product Matter, a product studio, and the co-founder and CEO of SALT, an insurtech platform for independent insurance agents. He helps software companies put AI to work inside their engineering teams and leads product strategy as a fractional chief product officer.",
  // Short form of the statement for the meta description and search snippets (under 160 characters).
  summary:
    "Jonathan Simmons is a product entrepreneur: founder of Product Matter, co-founder and CEO of SALT. AI in engineering and fractional product leadership.",
  // Visible copy is first person. `mark` is the phrase underlined in red.
  headline: {
    before: "Together, we look at a product from every angle until we find ",
    mark: "what everyone missed",
    after: ". Then we build it.",
  },
  intro: {
    before:
      "I'm a product entrepreneur, the founder of Product Matter, a product studio, and the co-founder and CEO of SALT. I help software companies ",
    mark: "put AI to work",
    after: " inside their engineering teams, and lead product strategy as a fractional chief product officer.",
  },
};

export const record = {
  currently: [
    { text: "Founder, Product Matter", href: "https://productmatter.co" },
    { text: "Co-founder and CEO, SALT", href: "https://saltinsure.com" },
    { text: "Fractional chief product officer" },
  ],
  previously: [
    { text: "Executive Director of Digital Products, Gateway Church" },
    { text: "Lead Engineer, Watchman Monitoring" },
    { text: "Co-founder, Hivemind Labs" },
  ],
  availability: "A small number of engagements",
};

export const services = {
  title: "What I do now",
  items: [
    {
      name: "AI in engineering",
      body: "Putting agents and AI tooling to work inside engineering teams, where they change how the team builds and ships, with the review and guardrails that make the output trustworthy.",
    },
    {
      name: "Product leadership",
      body: "Fractional chief product officer and strategy work for companies that need someone to find the real problem and own the plan.",
    },
    {
      name: "Custom software",
      body: "Building it with a Product Matter team when nothing off the shelf fits.",
    },
  ],
};

export const principles = {
  title: "How I work",
  items: [
    {
      name: "Problem before solution",
      body: "Most requests arrive as a solution in disguise: a feature, a rewrite, a new tool. I start one step earlier, and I measure the work by problems eliminated, not features shipped.",
    },
    {
      name: "Diagnose before prescribing",
      body: "I want to understand a system before I change it, whether that system is a codebase, a sales process or a P&L.",
    },
    {
      name: "Say no to scope, not to craft",
      body: "Cut whatever doesn't serve the problem. Whatever survives the cut gets built properly.",
    },
    {
      name: "Honesty over comfort",
      body: "You'll get the hard trade-off or an honest \"I don't know\" before you get false certainty.",
    },
    {
      name: "Let AI do the doing, keep the thinking",
      body: "Agents can write the code and draft the analysis. People still own the judgment, and nothing ships until it's been verified.",
    },
  ],
  more: { label: "The Product Matter philosophy", href: "https://productmatter.co/philosophy" },
};

export const work = {
  title: "Selected work",
  featured: {
    name: "SALT",
    href: "https://productmatter.co/work/salt",
    logo: "/clients/salt.svg",
    role: "Fractional CPO from January 2019, now co-founder and CEO",
    summary:
      "From an in-house digital form tool to a SaaS platform for the independent insurance agent market. I led it as fractional chief product officer from January 2019, then with a Product Matter product team.",
    results: [
      { value: "350+", label: "agency customers" },
      { value: "$1M+", label: "annual recurring revenue" },
      { value: "$3.2M", label: "venture funding raised" },
    ],
    resultsSource: "As reported by SALT",
    cta: "Read the SALT case study",
  },
  clientsLabel: "Also worked with",
  clients: [
    { name: "TruHerd", logo: "/clients/truherd.svg" },
    { name: "Gateway Church", logo: "/clients/gateway-church.svg" },
    { name: "Hillsong", logo: "/clients/hillsong.svg" },
    { name: "Watchman Monitoring", logo: "/clients/watchman-monitoring.png" },
    { name: "Anedot", logo: "/clients/anedot.svg" },
  ],
};

export const writing = {
  title: "Writing",
  items: [
    {
      title: "What You Still Own When AI Does Product Work",
      href: "https://productmatter.co/blog/why-ai-cant-be-your-product-owner",
      date: "2026-07-16",
      summary: "AI can investigate a problem and recommend what to build. Here's what you remain responsible for.",
    },
    {
      title: "When Building Gets Cheaper, Check What Is Still Expensive",
      href: "https://productmatter.co/blog/the-constraint-was-never-capacity",
      date: "2026-01-15",
      summary: "How to tell whether you need more capacity, better evidence, or a decision.",
    },
    {
      title: "Why \"Starting with the Problem\" Isn't What You Think",
      href: "https://productmatter.co/blog/starting-with-the-problem",
      date: "2025-11-07",
      summary: "Most teams start with the solution and call it problem-solving. Here's the difference.",
    },
  ],
  more: { label: "More on the Product Matter blog", href: "https://productmatter.co/blog" },
};

export const projects = {
  title: "Building in the open",
  items: [
    {
      name: "Specline",
      href: "https://specline.dev",
      note: "Product specs that live in the codebase, so an AI agent knows what to build, what's out of scope and when it's done.",
    },
    {
      name: "Git Treeline",
      href: "https://git-treeline.dev",
      logo: "/logos/git-treeline.svg",
      note: "An isolated development environment for every git worktree: its own ports, database and config.",
    },
  ],
};

export const background = {
  title: "Background",
  items: [
    { when: "2019 to now", what: "Founder, Product Matter. Co-founder and CEO of SALT, built through Product Matter." },
    { when: "2016 to 2019", what: "Executive Director of Digital Products, Gateway Church." },
    { when: "2010 to 2016", what: "Lead Engineer, Watchman Monitoring." },
    {
      when: "2010",
      what: "Co-founded Hivemind Labs, where we built an early crowdfunding platform, a GoFundMe competitor later acquired by Anedot.",
    },
  ],
};

export const contact = {
  title: "Start a conversation",
  fit: "I take on a small number of engagements at a time, usually where there's a real problem, a clear owner and a reason to move now.",
  fields: {
    name: "Your name",
    email: "Email",
    company: "Company and role",
    help: "What kind of help?",
    helpOptions: ["AI in engineering", "Product leadership", "Custom software", "Something else"],
    message: "What are you trying to solve?",
    messageHint: "What's not working, and who it affects.",
    timeline: "Timeline",
    timelineOptions: ["Exploring", "This quarter", "Urgent"],
  },
  submit: "Send",
  sending: "Sending",
  sent: "Thanks. Your note is in my inbox. If it's a fit, I'll reply with a time to talk.",
  errors: {
    invalid: "Add your name, a valid email and a few words about what you're trying to solve.",
    failed: "That didn't send. Try again in a minute.",
  },
};

export const links = [
  { name: "Product Matter", href: "https://productmatter.co", logo: "/logos/product-matter.svg" },
  { name: "SALT", href: "https://saltinsure.com", logo: "/logos/salt.svg" },
  { name: "Specline", href: "https://specline.dev" },
  { name: "Git Treeline", href: "https://git-treeline.dev", logo: "/logos/git-treeline.svg" },
  { name: "GitHub", href: "https://github.com/jonathansimmons", logo: "/logos/github.svg" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/jonathandsimmons", logo: "/logos/linkedin.svg" },
];

export const updated = "2026-12-23";
