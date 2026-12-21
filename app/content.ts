// Shared copy for every design direction. Directions change presentation, never these words.

export const person = {
  name: "Jonathan Simmons",
  firstName: "Jonathan",
  portrait: "/jonathan.jpg",
};

export const motto = {
  text: "Products should solve problems. The hard part is finding the real one.",
  storyLabel: "Where that line came from",
  storyHref: "/motto",
};

export const intro = {
  greeting: "Hi, I'm Jonathan.",
  paragraphs: [
    "I've spent fifteen years building software companies. Today I run Product Matter, a product studio, and through it we build SALT, an insurtech product for independent insurance agents.",
    "I'm as at home in a terminal wiring up agentic infrastructure as I am at a leadership table reading an income statement. The real problem usually hides in the gap between those two rooms. Finding it, saying it plainly, and laying out what it takes to fix it is the part of the work I love.",
    "Right now that mostly means helping engineering teams put AI to work where it earns its keep, and building custom software where nothing off the shelf fits.",
  ],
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

export const contact = {
  title: "Tell me what you're working on",
  intro:
    "A few lines is plenty. I read every note myself, and if it's something I can help with, I'll reply with a time to talk.",
  fields: {
    name: "Your name",
    email: "Email",
    company: "Company",
    companyHint: "Optional",
    message: "What's going on?",
    messageHint: "What's not working, and who it affects.",
  },
  submit: "Send",
  sending: "Sending",
  sent: "Thanks. Your note is in my inbox, and I'll be in touch.",
  errors: {
    invalid: "Add your name, a valid email and a few words about what's going on.",
    failed: "That didn't send. Try again in a minute.",
  },
};

export const links = [
  { name: "Product Matter", href: "https://productmatter.co", logo: "/logos/product-matter.svg" },
  { name: "SALT", href: "https://saltinsure.com", logo: "/logos/salt.svg" },
  { name: "Specline", href: "https://specline.dev" },
  { name: "Git Treeline", href: "https://git-treeline.dev", logo: "/logos/git-treeline.svg" },
  { name: "GitHub", href: "https://github.com/jonathansimmons", logo: "/logos/github.svg" },
];

export const mottoHistory = [
  {
    when: "2010, Hivemind Labs",
    text: "Products should solve problems, design should have a purpose, and the greatest ideas are born from necessity and collaboration.",
  },
  { when: "Product Matter", text: "Products should solve problems. Not create them." },
  { when: "Today", text: motto.text },
];
