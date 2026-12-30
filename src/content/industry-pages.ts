// Category pages (tourism, healthcare, e-commerce, logistics, HR). Each is told from the project records in
// src/config/projects.ts, so work facts live in one place. Rendered by src/pages/[...slug].astro.
import { site, entry } from '../config/site';
import { projects } from '../config/projects';
import type { TopicPage } from './topic-pages';

const [, , , store, , app] = site.websitePlans;
const proj = (slug: string) => projects.find((p) => p.slug === slug)!;
const story = (slug: string, icon: string) => { const p = proj(slug); return { icon, t: `${p.title}: ${p.category}`, d: `${p.line} ${p.state}` }; };
const link = (slug: string, d: string) => ({ href: `/work/${slug}/`, t: proj(slug).title, d });
const softwarePrice = `Web apps and dashboards start from ${app.price} and are quoted after we hear what the work involves. ${site.priceNote}`;
const websitePrice = `Our website plans start from ${entry.price}, one-time. ${site.priceNote}`;
const honest = 'Most of the work on this page is founder, hackathon or prototype work, not paid client projects, and the cards say which. We claim no results we have not measured, and we do not promise rankings.';
const how = 'How we would work with you';
const talk = { q: 'Will I talk to the people who build it?', a: 'Yes. The founders you talk to are the people who write the code, so there is no hand-off to a separate team.' };

type Page = Pick<TopicPage, 'slug' | 'kicker' | 'h1' | 'lede' | 'description' | 'cardsTitle' | 'cards' | 'list' | 'faqs' | 'related' | 'link'> & { noteTitle?: string; note?: string };
const page = (o: Page): TopicPage => ({ kind: 'Service', scene: 'work', crumbs: [{ name: o.h1, href: `/${o.slug}/` }], listTitle: how, noteTitle: 'What this work is', note: honest, ...o });

export const industryPages: TopicPage[] = [
  page({
    slug: 'industries/tourism', kicker: 'For tourism and travel', h1: 'Tourism and travel app development',
    lede: 'Travellers plan across many tools and lose signal in the places they most want to visit. We have built a travel planner and a safety platform for exactly that.',
    description: `Tourism and travel app development in India: trip planners, offline-first safety and local directories, with two built examples. Web apps from ${app.price}.`,
    cardsTitle: 'Tourism work we have built',
    cards: [story('aaraksha', 'pin'), story('traveloop', 'chat'), { icon: 'users', t: 'For a homestay or tour operator', d: `A homestay, guide or tour company needs something simpler: a fast site with your rooms or tours, prices, photos and a WhatsApp button. ${websitePrice}` }],
    listTitle: 'Engineering choices we made',
    list: [
      { t: 'Safety that assumes no signal', d: 'Aaraksha sends its SOS over plain SMS, because the moment help is needed is when mobile data fails.' },
      { t: 'A trained model, not a prompt', d: 'Its risk prediction comes from a trained machine-learning model with explainable scores, not an LLM prompt.' },
      { t: 'The AI does not invent numbers', d: 'The assistant narrates results from real data; it does not make up costs or distances.' },
      { t: 'The whole trip in one flow', d: 'Traveloop connects the itinerary, budget, packing list and PDF invoice instead of leaving them in separate tools.' },
      { t: 'Prices', d: softwarePrice },
    ],
    link: { href: '/work/aaraksha/', text: 'Read the Aaraksha story' },
    faqs: [
      { q: 'Have you built a tourism or travel app?', a: 'Yes, two. Aaraksha is a smart-tourism and safety platform for Northeast India built for Smart India Hackathon 2026. Traveloop is an AI trip planner that reached the finals of a 2026 hackathon, built in 36 hours. Neither is a paid client project.' },
      { q: 'Can an app work without internet?', a: 'Parts of it can. Aaraksha installs like an app and sends its emergency call by SMS when there is no data. We tell you plainly what will and will not work offline.' },
      { q: 'I run a homestay or a small tour company. Do I need an app?', a: `Usually not. A fast mobile website with your rooms or tours, prices and a WhatsApp button does most of the work. ${websitePrice}` },
      talk,
    ],
    related: [link('aaraksha', 'Smart tourism and safety'), link('traveloop', 'An AI trip planner'), { href: '/pricing/web-app/', t: 'Web app plan', d: 'How a quote works' }],
  }),
  page({
    slug: 'industries/healthcare', kicker: 'For healthcare', h1: 'Healthcare website and software development',
    lede: 'A clinic needs a site that answers a worried visitor in one tap. A hospital group needs software that connects booking, labs and pharmacy. We have built both.',
    description: `Healthcare website and software development in India: a live hearing clinic site and a full health platform. Clinic sites from ${entry.price}.`,
    cardsTitle: 'Healthcare work we have built',
    cards: [story('soundrich-hearing', 'eye'), story('healthcare-plus', 'shield'), { icon: 'phone', t: 'For a clinic, dentist or physiotherapist', d: `A clinic site with who-it-is-for, prices explained, a page per centre and call and WhatsApp within reach. ${websitePrice}` }],
    listTitle: 'Engineering choices we made',
    list: [
      { t: 'Ask the visitor one question first', d: 'The Soundrich Hearing home page asks who the visitor is helping, then sends them to the right page in one tap.' },
      { t: 'One connected record', d: 'Healthcare+ links booking, consultation, lab results, pharmacy and emergency dispatch in a single record, with each hospital\'s data kept separate.' },
      { t: 'Eight roles, each with its own dashboard', d: 'Healthcare+ gives each of its eight roles a dashboard of its own, so people see the screens that fit their job.' },
      { t: 'Careful wording', d: 'Clinic pages avoid claims we cannot back up and point to the council advertising rules.' },
      { t: 'Prices', d: `${websitePrice} ${softwarePrice}` },
    ],
    link: { href: '/industries/clinics/', text: 'See our clinic website pages' },
    faqs: [
      { q: 'Have you built a website for a clinic?', a: 'Yes. We redesigned the website of Soundrich Hearing, a hearing aid clinic in Delhi NCR. It is live at ' + site.client.host + '. The case study shows the screens, the decisions and an early Google Search Console reading: clicks from ' + site.client.results.before.clicks + ' to ' + site.client.results.after.clicks + ', comparing 13 days before and after launch (' + site.client.results.before.dates + ' and ' + site.client.results.after.dates + '), with what else was going on.' },
      { q: 'Can you build software for hospitals?', a: 'We built Healthcare+, a full-stack platform covering appointments, labs, pharmacy, billing and emergency dispatch. It is a founder build, not a hospital deployment, and we say so.' },
      { q: 'Is patient data safe?', a: 'Healthcare+ keeps each hospital\'s data separate and gives each role its own access. Handling real patient data also depends on your legal and hosting choices, which we would go through with you.' },
      talk,
    ],
    related: [link('soundrich-hearing', 'A hearing clinic redesign'), link('healthcare-plus', 'A connected health platform'), { href: '/industries/clinics/', t: 'Clinic websites', d: 'Dental, hearing, physiotherapy' }],
  }),
  page({
    slug: 'industries/ecommerce', kicker: 'For online selling', h1: 'E-commerce and marketplace development',
    lede: 'Selling online means showing products clearly, pricing honestly and never losing track of stock. We have built a marketplace, a trust network for produce and an inventory ledger.',
    description: `E-commerce and marketplace development in India: an online store from ${store.price}, plus a marketplace prototype and an inventory ERP we built.`,
    cardsTitle: 'E-commerce work we have built',
    cards: [story('scooty-bazaar', 'tag'), story('bharatpure', 'growth'), story('b-cart-erp', 'layers')],
    listTitle: 'Engineering choices we made',
    list: [
      { t: 'Discovery, price and finance in one place', d: 'Scooty Bazaar brings comparison, price breakup and an EMI calculator into one flow that ends in a booking.' },
      { t: 'Stock is a ledger, not a number', d: 'B-Cart ERP records inventory as unchangeable ledger entries and wraps checkouts in database transactions, so no sale leaves an orphaned record.' },
      { t: 'Payment held until delivery', d: 'BharatPure holds payment in escrow until the goods arrive and gives every batch an append-only identity record.' },
      { t: 'Meet buyers where they are', d: 'Its farmers can list a batch by WhatsApp in Hindi, Hinglish or English.' },
      { t: 'Prices', d: `Our online store plan starts from ${store.price}. ${softwarePrice}` },
    ],
    link: { href: '/pricing/online-store/', text: 'See the online store plan' },
    faqs: [
      { q: 'Have you built an online store or marketplace?', a: 'We built Scooty Bazaar, a scooter marketplace prototype made for client review, plus BharatPure and B-Cart ERP as founder and hackathon builds. The cards say which is which.' },
      { q: 'How much does an online store cost?', a: `${store.name} starts from ${store.price}, one-time. ${site.priceNote}` },
      { q: 'Can you connect stock, orders and payments?', a: 'Yes. B-Cart ERP shows how we handle stock, purchase orders and sales together. For a store we confirm exactly which tools you already use before we quote.' },
      talk,
    ],
    related: [link('scooty-bazaar', 'A scooter marketplace prototype'), link('bharatpure', 'A farm-to-market network'), link('b-cart-erp', 'Stock as a ledger')],
  }),
  page({
    slug: 'industries/logistics', kicker: 'For logistics and delivery', h1: 'Logistics, fleet and delivery software',
    lede: 'Dispatch breaks when two people book the same vehicle, and delivery data hides where the delay is. We built a dispatch engine and an analytics dashboard for these two problems.',
    description: `Logistics, fleet and delivery software development in India: a dispatch engine with nine checks and a delivery dashboard. Apps from ${app.price}.`,
    cardsTitle: 'Logistics work we have built',
    cards: [story('levo-fleet', 'clock'), story('deliveriq', 'chart'), { icon: 'phone', t: 'For a small transport or courier business', d: `Often a site with your routes, rates and a quote button is the first step. A custom tool comes later if a spreadsheet stops being enough. ${websitePrice}` }],
    listTitle: 'Engineering choices we made',
    list: [
      { t: 'A vehicle cannot be double-booked', d: 'LEVO checks nine business rules inside one database transaction before every dispatch, and treats each trip as a strict state machine.' },
      { t: 'An event trail that cannot be edited', d: 'LEVO keeps an unchangeable record of events, so a trip\'s history cannot be quietly rewritten.' },
      { t: 'Weather and licence checks', d: 'It checks weather risk before and during trips and runs scheduled daily licence checks.' },
      { t: 'Answer the question, not the spreadsheet', d: 'DeliverIQ shows which regions are slowest and what each order earns, with filters that recompute every chart.' },
      { t: 'Prices', d: softwarePrice },
    ],
    link: { href: '/work/levo-fleet/', text: 'Read the LEVO story' },
    faqs: [
      { q: 'Have you built fleet or delivery software?', a: 'Yes. LEVO is a fleet and logistics platform built by two of our founders, and DeliverIQ is a food-delivery analytics dashboard. Both are founder builds, not paid client projects.' },
      { q: 'Can software prevent dispatch mistakes?', a: 'It can stop the common ones. LEVO refuses a dispatch that breaks any of nine rules, such as a vehicle or driver already on another trip.' },
      { q: 'How much does custom software cost?', a: softwarePrice },
      talk,
    ],
    related: [link('levo-fleet', 'A dispatch engine'), link('deliveriq', 'A delivery analytics dashboard'), { href: '/pricing/web-app/', t: 'Web app plan', d: 'How a quote works' }],
  }),
  page({
    slug: 'industries/hr-payroll', kicker: 'For HR and payroll', h1: 'HR and payroll software development',
    lede: 'Payroll only works when employee, attendance, leave and salary records agree. We built a payroll engine and an HR dashboard around that.',
    description: `HR and payroll software development in India: a payroll engine that explains salary changes and a clean HR dashboard. Web apps from ${app.price}.`,
    cardsTitle: 'HR work we have built',
    cards: [story('peoplepay360', 'users'), story('hrms-dashboard', 'eye'), { icon: 'file', t: 'For a growing team', d: `If a spreadsheet runs your attendance and leave, a small web app can replace it. ${softwarePrice}` }],
    listTitle: 'Engineering choices we made',
    list: [
      { t: 'The employee record is the hub', d: 'PeoplePay360 keeps contracts period-scoped and never edits them in place, so contracts cannot overlap.' },
      { t: 'Warn before finalising', d: 'A payrun wizard flags problems before any payslip is finalised.' },
      { t: 'Every change on a timeline', d: 'An audit timeline shows who changed what, which helps explain why a salary changed.' },
      { t: 'Five roles, separate access', d: 'Each role sees only what it needs.' },
      { t: 'Interface first', d: 'Dayflow HRMS turns a Figma design into a fast React app, so an HR team can review how it feels before the backend exists.' },
    ],
    link: { href: '/work/peoplepay360/', text: 'Read the PeoplePay360 story' },
    faqs: [
      { q: 'Have you built HR or payroll software?', a: 'Yes. PeoplePay360 reached the zonal finalists of the Odoo Hackathon 2026 among 857 teams. Dayflow HRMS is an interface build on sample data. Neither is a paid client project.' },
      { q: 'Can the software calculate salary rules?', a: 'PeoplePay360 has a configurable salary structure and rule engine. Your own rules, such as tax or local law, are something we would go through with you and your accountant.' },
      { q: 'How much does it cost?', a: softwarePrice },
      talk,
    ],
    related: [link('peoplepay360', 'A payroll engine'), link('hrms-dashboard', 'An HR dashboard'), { href: '/pricing/web-app/', t: 'Web app plan', d: 'How a quote works' }],
  }),
];
