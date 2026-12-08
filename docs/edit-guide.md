# How to change things (plain language)

Everything you may want to change is in a few places. After any change run `npm run build` and look at the result with `npm run preview`.

| I want to change… | Edit this | Notes |
|---|---|---|
| Name, phone, WhatsApp, email, hours, prices, founders, social links | `src/config/site.ts` | Every page reads it, so one edit updates the whole site |
| A service page's words | `src/content/services.ts` | Each service has its signs, what is included, price changes, steps and FAQs |
| Homepage words | `src/pages/index.astro` | Top of the file holds the lists (services, steps, FAQ) |
| Pricing, About, Contact, Clinics, Free audit pages | `src/pages/<name>.astro` | |
| The case study | `src/pages/work/soundrich-hearing.astro` and `src/content/soundrich.ts` (the screens) | |
| Colours, spacing | `src/styles/tokens.css` | |
| Add a new page | copy a page in `src/pages/`, change the text, add it to the footer in `src/components/Footer.astro` | New pages appear in the sitemap automatically |
| Social images | `npm run build && node scripts/og.mjs`, then commit `public/og/` | Run again when a page's main heading changes |

Rules to keep (they are the brief's): never invent a client, result, review or statistic; never promise a ranking; never call the agency "best", "leading", "No. 1" or "top". A missing fact stays as a `[[NEEDED: …]]` marker so `npm run check:launch` catches it.
