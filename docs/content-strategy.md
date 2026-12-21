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

> Jonathan Simmons is a product entrepreneur, the founder of Product Matter, a product studio, and a co-founder of SALT, an insurtech platform for independent insurance agents. He helps software companies put AI to work inside their engineering teams and leads product strategy as a fractional chief product officer.

Followed by one line of personality, in first person:

> I'm as comfortable wiring up agent infrastructure as I am reading an income statement, and I'll tell you which one your problem actually lives in.

### 2. What I do now, three short blocks, about 90 words

Each block names the problem and who it's for. No feature lists.

- **AI in engineering.** Helping engineering teams adopt agents and AI tooling where it changes how they build and ship, with the guardrails that make the output trustworthy.
- **Product leadership.** Fractional product leadership and strategy for companies that need someone to find the real problem and own the plan.
- **Custom software.** Building with a Product Matter team when nothing off the shelf fits.

### 3. How I work, four principles, about 140 words

This replaces the motto as a slogan. Product Matter already publishes the studio's philosophy (productmatter.co/philosophy: products should solve problems, design should have purpose, ideas from necessity and collaboration), which is the 2010 motto grown up. The personal site doesn't repeat it; it states how Jonathan personally works and links to the studio philosophy and his writing for depth. Each principle states the belief, the default it rejects, and what he does instead.

1. **Problem before solution.** Most requests arrive as a solution in disguise: a feature, a rewrite, a new tool. I start one step earlier, and I measure the work by problems eliminated, not features shipped.
2. **Diagnose before you prescribe.** Understand the system and the root cause before changing it, whether the system is a codebase, a process or a P&L.
3. **Say no to scope, not to craft.** Cut whatever doesn't serve the problem; whatever survives the cut gets built properly.
4. **Honesty over comfort.** A hard trade-off or an honest "I don't know" beats false certainty.

An AI-specific fifth, if he wants one: **Delegate the doing, keep the thinking. Verify before you trust.** It is how he runs agents in his own work, and it answers the question every client asks about AI.

Links to: the longer "How I work" page (secondary page A).

### 4. Selected work, about 120 words

Only what productmatter.co already publishes (Jonathan's rule: anything on the Product Matter site can be used).

- **SALT** (lead entry): from an in-house digital form tool to a SaaS platform for the independent insurance agent market. Engagement: fractional CPO, then a Product Matter product team, from January 2019. SALT reports 350+ agency customers, more than $1M in ARR and $3.2M in venture funding. Links to the case study at productmatter.co/work/salt.
- **Clients**: a quiet logo row of organisations Product Matter has worked with, as listed on productmatter.co/work: SALT, Anedot, Watchman Monitoring, Hillsong, Gateway Church, TruHerd.

### 5. Writing, about 60 words

Jonathan has fourteen bylined posts on the Product Matter blog. Feature three that carry his point of view, linking to productmatter.co (where the canonical copy lives):
- What You Still Own When AI Does Product Work (2026-07-16)
- When Building Gets Cheaper, Check What Is Still Expensive (2026-01-15)
- Why "Starting with the Problem" Isn't What You Think

This is what answer engines cite on topics, and it already exists.

### 6. Building in the open, about 40 words

Specline and Git Treeline, one line each, linked. Strong entity signals and proof he still builds hands-on.

### 7. Background, about 60 words

Factual and dated:
- 2010: co-founded Hivemind Labs
- 2010 to 2016: Watchman Monitoring, lead engineer
- 2016 to 2019: Gateway Church, executive director of digital products
- 2019 to present: Product Matter, founder; SALT, co-founder and former CEO, built through Product Matter

Product Matter's About page also says he "founded and sold donation platforms"; worth one line here if he confirms which.

### 8. Contact, about 50 words plus the form

A line on who it's for, so poor fits filter themselves out:

> I take on a small number of engagements at a time, usually where there's a real problem, a clear owner and a reason to move now.

Form fields (no email address shown anywhere):
- Name, email, company and role
- What kind of help: AI in engineering / Product leadership / Custom software / Something else
- What you're trying to solve (free text)
- Timeline: Exploring / This quarter / Urgent

Behaviour: an automatic confirmation that sets a response-time expectation; Jonathan replies to good fits with his SavvyCal link. Spam: Vercel BotID plus a honeypot field and rate limiting.

### 9. Footer

Logos linking to Product Matter, SALT, Specline, Git Treeline, GitHub and LinkedIn (linkedin.com/in/jonathandsimmons, to verify), plus "© {year} Jonathan Simmons. All rights reserved." The modified date stays in the structured data and sitemap only.

## Secondary pages

- **A. How I work** (`/how-i-work`): the principles above, each expanded into a short essay with a real example. The motto's evolution from 2010 to today lives here, told as how his thinking grew rather than as a timeline of slogans. This is the substance answer engines cite, and it replaces the separate motto page.
- **B. Now** (`/now`): a dated, few-line statement of current focus, updated quarterly. Cheap to keep, human, and a freshness signal.

Skip: a blog that needs a cadence, testimonials he can't source, pricing, a résumé PDF, a skills list, and personal or family details.

## SEO and AEO

### Baseline (searched 2026-12-21)

- "Jonathan Simmons" is a crowded name: a well-known actor, a basketball player, and many others.
- A search for "Jonathan Simmons" together with "Product Matter" returns nothing about him.
- A search for "Jonathan Simmons product entrepreneur founder" surfaces other people, plus one financial-data listing for a "David Jonathan Simmons", founder and CEO of Salt Insure. That is probably him under a different form of his name, and worth confirming.
- Conclusion: today he is close to invisible as an entity, and the work is disambiguation. Every source has to say the same distinguishing thing (product entrepreneur, Product Matter, SALT) so engines can tell him apart from the namesakes.

Disambiguation tactics:
- Use the same descriptor everywhere: "Jonathan Simmons, product entrepreneur and founder of Product Matter".
- Add `alternateName` in the Person data for the name forms in use (for example "Jonathan D. Simmons", and "David Jonathan Simmons" if that is a legal-name form).
- Put `sameAs` links to every profile that is his, and make each of those profiles link back here.
- On productmatter.co, the author and founder data should point to this site as his canonical profile, so the two sites confirm each other.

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

## Decided

- Selected work: anything published on productmatter.co may be used, except the Casey Hege testimonial, which is not genuine (Casey is not a SALT co-founder and didn't make the statement). The SALT figures and Jonathan's SALT title still need his confirmation.
- Principles: Claude proposes, Jonathan reviews.
- Dates: Watchman 2010 to 2016, Gateway Church 2016 to 2019, Product Matter 2019 to present, with SALT within it.
- LinkedIn: likely linkedin.com/in/jonathandsimmons.

## Resolved

1. "David Jonathan Simmons" is his legal name order (middle name used as first). Both it and "Jonathan D. Simmons" are listed as alternate names in the structured data.
2. The donation platform: an early GoFundMe competitor, acquired by Anedot. Built during the Hivemind Labs years; mentioned unnamed on the 2010 Hivemind line in Background.
3. Robots: all crawlers allowed, AI search and training alike. The goal is for models to know who he is, and nothing on the page needs protecting.
