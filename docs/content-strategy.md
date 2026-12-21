# jonathansimmons.dev: content strategy

Status: draft for Jonathan's review. Design direction C (Product Matter sibling) is chosen; this document decides what the site says before the layout is reworked.

## What the site is for

A lightweight, professional personal landing page that works as a pseudo-portfolio. Nobody browses to it for fun. People arrive because they heard the name, and so do answer engines (ChatGPT, Perplexity, Google AI Overviews, Claude) when asked "who is Jonathan Simmons" or "who helps companies deploy AI in engineering". Everyone who lands should leave knowing four things:

1. Who he is and what he does, in one plain paragraph.
2. How he thinks about product engineering, stated with enough substance to be worth quoting.
3. Proof: work he has done and is doing.
4. How to start a conversation, through a door that filters for fit.

### Audiences and what each needs

| Who | Arrives from | Needs |
|---|---|---|
| Prospective client | An intro, a referral, a Product Matter proposal | Trust: does he understand problems like mine, and has he done it before? |
| Partner, investor, hire | A meeting or a deck | Range and track record, without a résumé |
| Developer | Specline or Git Treeline | Who's behind the tools, and what else he builds |
| Answer engine | A question about him or his specialty | A clear, consistent, citable statement of who he is and what he knows |

## Page model

One server-rendered page of roughly 500 to 700 words, plus two secondary pages. Order and job of each section:

### 1. Who I am (hero), about 50 words

Plain declarative sentences, because this is the text answer engines quote. No slogan.

> Jonathan Simmons is a product entrepreneur and the founder of Product Matter, a product studio. He helps software companies put AI to work inside their engineering teams, leads product strategy as a fractional product executive, and builds SALT, an insurtech platform for independent insurance agents.

Followed by one line of personality, in first person:

> I'm as comfortable wiring up agent infrastructure as I am reading an income statement, and I'll tell you which one your problem actually lives in.

### 2. What I do now, three short blocks, about 90 words

Each block names the problem and who it's for. No feature lists.

- **AI in engineering.** Helping engineering teams adopt agents and AI tooling where it changes how they build and ship, with the guardrails that make the output trustworthy.
- **Product leadership.** Fractional product leadership and strategy for companies that need someone to find the real problem and own the plan.
- **Custom software.** Building with a Product Matter team when nothing off the shelf fits.

### 3. How I work, four principles, about 140 words

This replaces the motto as a slogan. These are Jonathan's own working principles, written for clients: each states the belief, the default it rejects, and what he does instead. "Products should solve problems" leads, as the root the rest grew from.

1. **Problem before solution.** Most requests arrive as a solution in disguise: a feature, a rewrite, a new tool. I start one step earlier, and I measure the work by problems eliminated, not features shipped.
2. **Diagnose before you prescribe.** Understand the system and the root cause before changing it, whether the system is a codebase, a process or a P&L.
3. **Say no to scope, not to craft.** Cut whatever doesn't serve the problem; whatever survives the cut gets built properly.
4. **Honesty over comfort.** A hard trade-off or an honest "I don't know" beats false certainty.

An AI-specific fifth, if he wants one: **Delegate the doing, keep the thinking. Verify before you trust.** It is how he runs agents in his own work, and it answers the question every client asks about AI.

Links to: the longer "How I work" page (secondary page A).

### 4. Selected work, three or four entries, about 150 words

Format per entry: who (named, or described by industry and stage if confidential), the problem, what he did, the outcome he can stand behind. 40 to 60 words each.

Candidates, all needing Jonathan's confirmation and permission:
- **SALT** (named, his own): the insurtech platform, what it does for independent agents, and what building it taught him.
- **A paving contractor's estimating platform** (client, anonymised unless approved).
- **A client intake / RFI platform** (client, anonymised unless approved).
- **AI adoption in an engineering team** (if there's an engagement he can describe).

### 5. Building in the open, about 40 words

Specline and Git Treeline, one line each, linked. Strong entity signals and proof he still builds hands-on.

### 6. Background, about 60 words

Factual and dated: co-founded Hivemind Labs (2010); lead engineer at Watchman Monitoring; executive director of digital products at Gateway Church; founded Product Matter and SALT. Dates to confirm.

### 7. Contact, about 50 words plus the form

A line on who it's for, so poor fits filter themselves out:

> I take on a small number of engagements at a time, usually where there's a real problem, a clear owner and a reason to move now.

Form fields (no email address shown anywhere):
- Name, email, company and role
- What kind of help: AI in engineering / Product leadership / Custom software / Something else
- What you're trying to solve (free text)
- Timeline: Exploring / This quarter / Urgent

Behaviour: an automatic confirmation that sets a response-time expectation; Jonathan replies to good fits with his SavvyCal link. Spam: Vercel BotID plus a honeypot field and rate limiting.

### 8. Footer

Logos linking to Product Matter, SALT, Specline, Git Treeline, GitHub and LinkedIn, plus a "last updated" date.

## Secondary pages

- **A. How I work** (`/how-i-work`): the principles above, each expanded into a short essay with a real example. The motto's evolution from 2010 to today lives here, told as how his thinking grew rather than as a timeline of slogans. This is the substance answer engines cite, and it replaces the separate motto page.
- **B. Now** (`/now`): a dated, few-line statement of current focus, updated quarterly. Cheap to keep, human, and a freshness signal.

Skip: a blog that needs a cadence, testimonials he can't source, pricing, a résumé PDF, a skills list, and personal or family details.

## SEO and AEO

Evidence-backed:
- Server-rendered, indexable HTML (Next.js static rendering does this).
- Title: "Jonathan Simmons, founder of Product Matter". Meta description: the hero's first sentence.
- `ProfilePage` + `Person` JSON-LD: `name`, `url`, `image`, `description`, `jobTitle`, `worksFor` (Product Matter as an `Organization`), `founder` links to Product Matter and SALT, `sameAs` to GitHub, LinkedIn, productmatter.co, saltinsure.com.
- One canonical URL; the redirect domains (jonathansimmons.co, .org, jonathandsimmons.com, thatsimmonsman.com) 301 to it.
- Consistent entity description everywhere: the hero sentence reused, in substance, as the GitHub bio, LinkedIn headline and About section, and the founder line on productmatter.co and saltinsure.com. Answer engines lean heavily on LinkedIn and GitHub, so this matters as much as the site itself.
- Original, specific writing (the How I work page), which is what gets cited.
- Google Search Console and Bing Webmaster Tools with a sitemap.

Commonly recommended:
- Allow AI search crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot) in robots.txt. Whether to allow training crawlers (GPTBot, ClaudeBot, Google-Extended) is a policy choice for Jonathan.
- A visible "last updated" date and the `/now` page for freshness.

Skipped:
- llms.txt. Google states it doesn't use AI text files, and large studies found almost no AI systems request them.
- Keyword-stuffed Q&A blocks and other "GEO" copy tricks.

## What only Jonathan can supply

1. Which work can be named, and the outcomes he'll stand behind.
2. Whether the four principles (and the AI fifth) are how he wants to be known, in these words or his.
3. Background dates.
4. LinkedIn URL.
5. Permission to check what search engines and AI assistants currently say about him, as a before/after baseline.
6. Robots policy for AI training crawlers.
