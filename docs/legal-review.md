# Legal review of Groww-It (written for the three founders)

**Date:** 9 December 2026 · **Read this first:** I am an AI assistant, not a licensed advocate. This is a careful, plain-language review built on the Indian statutes and public guidance as I know them, and I checked the DPDP timeline against current sources. It is a strong draft that gets you most of the way, not legal advice you can rely on in court. Section 9 shows how to spend a few hours of a real lawyer's time, instead of paying for a full engagement.

Priority key: **A** = fix before you take paid work · **B** = before launch · **C** = within the first months.

---

## 1. The biggest risk: the legal shape of "Groww-It" (A)

Today the site says "Groww-It, operated by Ganpati Kumar, Naresh Suthar and Sudhanshu Ranjan". Three people running a business for profit together is, in law, a **partnership** (Indian Partnership Act, 1932), whether or not you ever signed anything. That has three consequences:

1. **Unlimited personal liability.** Each of you is personally liable, jointly and separately, for the firm's debts and for a client's claim. A student's savings, parents' guarantees and later income are all exposed.
2. **An unregistered firm cannot sue.** Section 69 stops an unregistered firm from suing a client to recover money or enforce a contract. If a client does not pay, your main legal tool is blocked until you register.
3. **No clear ownership.** Without a written deal, nobody can say who owns the code, the brand or the client list, what happens if one of you leaves, or how profit is split.

**What to do, cheapest first**
- **Now (about the cost of stamp paper):** sign a **partnership deed** on stamp paper (stamp duty is state-specific and small). Include: profit share, who can sign and spend, bank account rules, that **all agency work and IP is owned by the firm**, what happens on exit, how to settle disputes, and that decisions on price, refunds and liability need all three. **Register the firm** with the state Registrar of Firms so section 69 does not bite.
- **When revenue is real (recommended):** convert to an **LLP** (Limited Liability Partnership Act, 2008). Liability is limited to what you put in, it is cheap to form and run compared with a company, and it looks credible to bigger clients. It has yearly filings, so budget a small annual fee for a CA.
- **Do not** run it as one founder's sole proprietorship "for now". The other two would have no legal protection, and the income is taxed in one person's hands.
- Contracts: the first-ever agreement should be between **you three**. Nothing else matters if you fall out without one. A post-exit "do not compete" clause is mostly void in India (Contract Act, section 27), so protect the firm with IP assignment and confidentiality instead.

When the entity exists, change `legalLine` in `src/config/site.ts` to its exact name and registration number, and put the GSTIN in the footer once you have one.

## 2. Being students (A)

- **Age and capacity:** a contract with a minor is void. Confirm all three of you are 18 or over (you almost certainly are).
- **University rules:** read the Parul University student handbook for rules on outside commercial work, use of university labs and software, and who owns what students build with university resources. Some institutions claim a share. If there is an incubator or startup cell, ask whether it offers free legal help and a registration route.
- **Hackathon projects:** Smart India Hackathon and the Odoo hackathons have their own rules on IP and publicity. Re-read them before presenting those projects as your own portfolio. The pages say "finalist" and nothing more, which is safe.

## 3. Tax and registrations (A/B)

I will not give you rates or section numbers, because India's Income-tax Act was replaced from 1 April 2026 and numbering and details changed. Ask a CA (one short call) about these:

- **PAN** for the firm and each partner, and a **current bank account** in the firm's name.
- **Udyam registration:** free, online, and useful. Registered micro and small suppliers get statutory protection on late payments from buyers (the MSMED Act), but only if registered before the supply.
- **GST:** a service business must register once turnover passes the threshold (₹20 lakh for most states, ₹10 lakh for special-category states, per my understanding; confirm the current figure). Below it you may stay unregistered for local and inter-state services, and you must **not** charge GST until you are registered. Our terms already say "plus GST if we are registered". Check this before your first invoice, and especially if you take clients abroad.
- **Invoices:** every invoice should carry the firm's name, address, date, a number, description, amount and, once registered, the GSTIN.
- **TDS:** business clients may deduct tax at source from your fees. Ask the CA how to claim credit.
- **Shops and establishments / professional tax:** state-specific. Ask whether a home-based online service needs it in your state.

## 4. The name "Groww-It" (A)

Groww is a well-known stockbroker and investment platform with registered trademarks. Your name is different ("Groww-It", web and local-search services), but a close spelling in a nearby field is the classic trigger for a **passing-off or infringement** letter. You would have to rename after spending on a logo, domain and listings.
1. Search IP India's free public trademark search for "GROWW" and "GROWWIT" in classes 35 and 42 (and 9, 36).
2. If anything close is registered in those classes, **rename now**. It costs one edit in `site.ts`, plus the logo wordmark.
3. If it is clear, **file your own trademark** online (class 35 and 42). The government fee for an individual, startup or small enterprise is lower than for others (about ₹4,500 per class at the time of writing; check the current schedule).

## 5. Personal data: the DPDP Act (A/B)

This is the area where the law has changed most, and where a small site can get caught.

**Where the law stands (as of today).** The Digital Personal Data Protection Act, 2023 has been in the statute book since 2023. The DPDP Rules, 2025 were notified on 13 November 2025. The operative duties (notice, consent, security, breach notice) are scheduled for **13 May 2027**, and the government has consulted on shortening that for some organisations, so I treat the law as already in force and have built the site to comply now. Check the Gazette or MeitY site for any final change.

**What it asks of you, and what is now in the repo**

| Duty | What we did |
|---|---|
| Clear notice of what, why, who, how long, and how to complain | Rewritten privacy policy with a plain-language summary and numbered sections |
| Free, specific, informed consent by a clear action | A required tick-box on the audit form, saying what you agree to, with a link to the policy |
| Be able to prove consent | The server refuses a request without it and writes `consent: yes` plus a timestamp in the sheet (new "Consent" column, A to G) |
| Use data only for the stated purpose; collect only what you need | Form asks four things, none sensitive; policy bans use for unrelated marketing |
| Delete when the purpose is over | Existing daily job deletes requests older than 12 months |
| Reasonable security safeguards | HTTPS, private sheet, secrets as encrypted settings, rate limit. **You must add 2-step sign-in on every account** (see checklist) |
| Breach: tell the Data Protection Board and affected people, with a detailed report within 72 hours | Policy promises it. **You need a one-page incident plan** (below) |
| Rights: access, correct, erase, withdraw, nominate, grievance | In the policy, with a 30-day target |
| Publish contact of the person who answers questions | `grievanceOfficer` field (you must name them) |
| Children (under 18): verifiable parental consent | The site is for business owners; policy says do not use if under 18 |
| Processors | You are the fiduciary for form data. Google, Cloudflare and Meta are processors. For clients' customer data you are the processor, and the terms say so |

Penalties in the Act go up to ₹250 crore for failing to keep reasonable security and ₹200 crore for failing to report a breach. Those are caps for large cases, not what a small agency would face, but they show the weight the law gives to security and breach reporting.

**Cheap one-page incident plan (write it, keep it in the repo):** who decides it is a breach (the privacy contact), who contacts the Board and the people affected, what to switch off (revoke keys, change passwords, delete the exposed sheet), a log of what happened and when. Run through it once.

**IT Act, 2000 section 43A and the SPDI Rules, 2011** still apply alongside the DPDP Act for now. Health information is "sensitive personal data" under those Rules, which is why we tell people never to put patient details in the form and why the terms keep patient records out of your hands.

## 6. Advertising law for your clients, mostly clinics (B)

Your service touches regulated advertising. The risk is mostly the client's, but you can be pulled in if you publish what they ask for.
- **Doctors and clinics:** the National Medical Commission's professional-conduct rules and its advertising notice restrict advertising by registered doctors. The clinics page summarises the notice you found. Your terms make the client responsible for their claims and let you refuse or remove anything unlawful. Keep refusing before-and-after claims, "best", "guaranteed cure", fake reviews and patient photos without written consent.
- **All advertisers:** Consumer Protection Act, 2019 (penalties for misleading ads and for endorsers, and the Central Consumer Protection Authority's misleading-ad guidelines), the ASCI advertising code, and the Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 for health claims.
- **Reviews:** never write or buy fake reviews for a client. India has a standard (BIS IS 19000) and consumer-protection enforcement on fake reviews.
- **Your own site:** the guidelines on "dark patterns" (2023) matter to you. The cookie choice gives "Yes" and "No" equal weight, there are no fake countdowns, and the form is honest, so you are on the right side.

## 7. Contracts and paper trail (B)

- Use a **written quote for every paid job** (template in `docs/quote-template.md`). Acceptance by email or WhatsApp is a valid contract under the IT Act, section 10A, and the terms say so.
- **Stamp duty:** some states require stamping on agreements. For low-value quotes the risk is small, but an unstamped agreement can be refused in court until duty and penalty are paid. For jobs above a few lakh rupees, use an **e-stamp** and an e-signature (Aadhaar eSign).
- **IP assignment:** the Copyright Act, 1957 makes the person who writes the code the first owner. A transfer must be **in writing**. The accepted quote plus the terms are your written assignment to the client, effective on full payment. Keep both.
- **Disputes:** the terms say "talk first, then the courts at your chosen city". I left out arbitration on purpose, because arbitrator fees can exceed the value of a small web project. Choose the city (`jurisdiction` in `site.ts`).
- **Late payment and refunds:** drafted fairly (stage payments, 1% a month interest, work-done refunds) so they are easier to enforce.

## 8. Things to store and things to fix on the site (B)

- **Client and portfolio permissions:** you told me every client has agreed. Make it a *record*. Keep the WhatsApp or email message or a signed line in one folder, with the date and what was agreed (name, screens, link). Use the wording at the end of `docs/quote-template.md` for future clients.
- **Wedding, proposal and birthday demos:** the couples agreed, but the live pages also show **parents', grandparents' and guests' names, a venue address and phone details**. Those people did not agree to be public. For the demos you link on `/work/`, I recommend replacing real names with sample names, or removing them from search with `noindex`, and not linking the originals once the template is public. It is a small change that removes a real DPDP risk.
- **Soundrich screens:** they show the clinic's phone numbers and hours. Confirm they are current and that the clinic is happy for them to appear (you said yes; keep the record).
- **Fonts and code:** Anek Latin is under the SIL Open Font License, so self-hosting is fine. Astro and the other tools are open-source (MIT and similar) and need no notice on the site.
- **Founder photos:** they are on the bio pages with the founders' own consent. Keep it that way.
- **Accessibility:** the Rights of Persons with Disabilities Act and government guidelines push for accessible sites. Yours passes automated WCAG checks on every page.

## 9. Spend a lawyer's time well (this is how to save money)

Do the free parts yourself (sections 1 to 8), then book **one 2 to 3 hour fixed-fee session** with a lawyer who does startup or IT work. Cheaper routes: your university's law-school clinic, an incubator's legal desk, the Startup India legal help, or your state legal services authority. Send them this file, the live privacy policy and terms, and the quote template, and ask only these questions:

1. Which entity (registered partnership or LLP) and what must be in the deed so the firm owns the IP?
2. Is the liability cap and the refund wording enforceable for a small business client? Anything to add for jobs above ₹1 lakh?
3. Do we need stamp duty on our quotes in our state?
4. Is the DPDP privacy policy and the consent tick-box enough for the form, and do we need a separate data-processing agreement template for clinic clients?
5. Is "Groww-It" safe to use, or should we rename before launch?
6. Are the clinics-page summary of the NMC advertising rules and the review wording on the Local SEO page accurate?
7. Which courts' jurisdiction should we choose?

After that review, fill in `legalReview` in `site.ts` with the date, and the page shows the real "reviewed" line instead of the placeholder.

## 10. What I changed in the repo

- Rewrote `privacy-policy` and `terms`, and redesigned both pages (sticky contents, numbered section cards, at-a-glance tiles, swipe contents on phones, a WhatsApp help card).
- Added a required, plain-language **consent tick-box** to the audit form, a server check, a new "Consent" column, and tests for both.
- Added `legalUpdated`, `grievanceOfficer` and `jurisdiction` to `src/config/site.ts`. The last two are `[[NEEDED]]` until you choose them.
- Added `docs/quote-template.md`, and updated `docs/launch-checklist.md`.
- Soundrich is now allowed everywhere except the homepage (your decision), and `CLAUDE.md` and the tests reflect it.

## 11. Limits of this review

- I cannot see your actual agreements, bank, tax status or university rules, so those parts are checklists.
- Statutes change. Check anything with a date against the Gazette, MeitY and the Income Tax and GST portals before relying on it.
- Courts decide cases on facts. Good paper reduces risk and cost, but it never removes risk.
