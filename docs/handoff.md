# Handoff: goals for the Groww-It website

Written for: the project owners, and any Claude session that picks this up. Read with `BUILD-PROMPT.md`. If the two disagree on content, accessibility or behaviour, the brief wins.

## The ambition

Groww-It should become the agency people in India find first when they search for clinic and local-business websites and local search work. We want to be the reference in this field, not one more agency in a list.

**What we can control and will build to:**
- A score of 100 in Lighthouse Performance, Accessibility, Best Practices and SEO on **every indexable page**, measured on a simulated mid-range phone and on desktop.
- Technical SEO with no errors: valid sitemap, canonicals, metadata, structured data and internal links.
- AEO (answer-engine optimisation): pages that search assistants and AI answer tools can quote correctly.
- Content that is clearer, more honest and more specific than the competitors we read (see `docs/research.md`, section 3).

**What nobody can control, so we do not promise it, anywhere:**
- A ranking. Google decides rankings and nobody outside it can guarantee one. The brief forbids promising rankings and forbids calling ourselves "best", "leading", "No. 1" or "top". The site, the pitch and the FAQ keep saying so, because that honesty is part of how we win trust. "Number 1" is the goal we work toward privately, and it never appears in copy.
- Lighthouse is a lab test. A perfect score does not cause a ranking, and it does not prove real-user speed. We report it for what it is.

## Design direction: visual first

The audience scans on a phone, so the site shows before it tells. Rules for every page:
- **A picture or diagram per idea, then at most two short lines.** Sections that were paragraphs become illustrations, real screens or simple diagrams.
- **Real evidence over stock.** Real Soundrich screens, side by side at the same size. No stock photos, no fake dashboards, no invented results.
- **Own illustrations in the brand palette.** Flat marigold, maroon, sand and paper only. Illustrations are decorative (hidden from screen readers) and carry no text smaller than 14px, so they use shapes, not tiny labels.
- **Content that must be read stays text**: prices, what is included, FAQs, legal. Visuals support it, never replace it.
- **Every visual earns its bytes.** AVIF/WebP, explicit sizes, lazy-load below the fold. The homepage is 131 KB on first load today against a 500 KB budget.

## Scoreboard (how we will know)

| Measure | Target | When measured |
|---|---|---|
| Lighthouse Performance / Accessibility / Best Practices / SEO | 100 each, mobile and desktop, every indexable page | Phase 6, median of 3 runs per page, on a build without the preview `noindex` header (that header makes the SEO audit fail by design) |
| Field Core Web Vitals (real users) | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile | After launch, once enough traffic exists. Not testable before. |
| Our stricter lab bar | LCP < 2.0s, CLS < 0.05, TBT < 100ms, homepage under 500 KB first load | Phase 6 |
| axe accessibility | 0 violations on every page, plus a keyboard pass | Phase 6 |
| Structured data | Valid in Google's Rich Results Test and Schema.org validator, and only for facts visible on the page | Phase 6 |
| Crawl health | Sitemap lists every indexable page, no orphans, no broken links or redirect chains | Phase 6 |
| Search Console, after launch | Impressions, clicks, queries and indexed pages tracked monthly | From launch |

## SEO plan (what we do, in order of effect)

1. **One page, one job, one search intent.** The 13 pages in the brief, no thin city pages and no bulk pages (Google's spam policy names doorway pages and scaled content abuse).
2. **Crawlable static HTML.** Astro static output, real headings, descriptive links, a unique title, description, H1 and self-referencing canonical on every page.
3. **Speed by construction.** No client framework, a few KB of JavaScript, AVIF/WebP with explicit sizes, one self-hosted subset WOFF2 family. GA4 loads only after consent, so it cannot lower the lab score.
4. **Own the topics with real substance.** The pricing page (real starting prices), the Soundrich case study (a real project explained), the clinics page (NMC rules read from the official PDF) are things competitors do not have.
5. **Earn links and mentions honestly.** Founder portfolios, the client's own site, local business directories and genuine writing worth citing. No bought links, no fake reviews.
6. **Measure and improve after launch.** Search Console queries drive what we add next. Nothing gets added to chase volume we have not seen.

## AEO plan (answer engines and AI assistants)

Nobody publishes how these tools pick sources, so this is good practice, not a guarantee.
- **Answer first.** Under each question heading, the direct answer in the first sentence or two, then the detail. Every service page and the FAQ follow this.
- **Visible, specific facts.** Prices, what is included, what is not, timelines, ownership and who we serve are plain text in HTML, not images or scripts.
- **Named people.** Both founders named on the pages they wrote or reviewed, linked to their portfolios and, once supplied, their profiles via `sameAs`.
- **Dates.** A visible "last reviewed" date on pricing, clinics and the case study, and an honest "checked on" date next to any rule we cite.
- **Consistent facts.** One config file feeds every page, so the name, prices, area and contact details never disagree.
- **Structured data that matches the page.** Organization, WebSite, Service and BreadcrumbList. No rating or review markup. No street address unless supplied.
- **Crawler access.** `robots.txt` allows ordinary search and AI crawlers. Blocking them would defeat the goal. We can revisit if you object.
- **No gimmicks.** No hidden text, no machine-written pages, no keyword blocks. `llms.txt` has no confirmed effect, so we skip it unless that changes.

## Rules that stay fixed

Taken from the brief: no invented clients, results, reviews, statistics or awards. No promised rankings, leads or revenue. No "best / leading / No. 1 / top". Soundrich is "Redesign in progress" with no results until measured data exists. Written permission from Soundrich is **not yet confirmed** and blocks launch. Missing facts stay as `[[NEEDED: …]]` and `npm run check:launch` fails until none remain.

## Where things stand (8 December 2026)

- Phase 1 research: done, in `docs/research.md`.
- Phase 2 plan: in `docs/plan.md`.
- **Next: Gate 1.** You approve the plan, answer the decisions, and send the missing facts. No site code until then.
- Then Phase 3 (foundation and homepage), Gate 2 (phone and desktop screenshots, plus the two font options), Phases 4 to 7.

## Open items that most affect the "100 everywhere" goal

- Founder photos and the Naresh Suthar bio (needed for the founder section and for trust).
- Soundrich written permission and a launch status.
- Real prices (the pricing page is our strongest differentiator and it cannot launch with a marker).
- A street address, only if you want a local-business subtype in structured data.
- Lawyer review of the privacy policy, terms and the clinics-page review wording.
