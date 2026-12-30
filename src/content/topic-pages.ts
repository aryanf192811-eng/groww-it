// Search topic pages, rendered by src/pages/[...slug].astro. Each answers one need and says only what we can back up.
import { site, abroad, entry } from '../config/site';
import { industryPages } from './industry-pages';

const [starter, business, businessSeo, store, , app] = site.websitePlans;
const [care] = site.marketingPlans;
const city = site.meetCity;
const from = `Our website plans start from ${entry.price}, one-time. ${site.priceNote}`;
const delivery = `Most five-page sites take ${site.timeline} from the day we receive the content.`;
const councils = 'The National Medical Commission’s advertising notice covers registered medical practitioners and hospitals. Other professions may fall under a different council with its own rules, so check with yours. We write to the stricter standard: no before-and-after photos, no testimonials we arrange and no claims of being better than other clinics.';

type Pair = { t: string; d: string };
export interface TopicPage {
  slug: string; kicker: string; h1: string; lede: string; description: string; scene: 'clinics' | 'pricing' | 'audit' | 'about' | 'work';
  crumbs: { name: string; href: string }[]; kind: 'Service' | 'Article';
  cardsTitle: string; cards: (Pair & { icon: string })[];
  listTitle: string; list: Pair[];
  noteTitle: string; note: string; link?: { href: string; text: string };
  faqs: { q: string; a: string }[];
  related: { href: string; t: string; d: string }[];
}

const clinics = { name: 'Clinics', href: '/industries/clinics/' };
const rules = { href: '/industries/clinics/#advertising-rules', text: 'Read the summary of the rules' };
const cost = { href: '/guides/clinic-website-cost/', t: 'Clinic website cost', d: 'What each plan includes' };
const delhiClinics = { href: '/industries/clinics/delhi/', t: `Clinics in ${city}`, d: 'We meet in person' };
const soundrich = { href: '/work/soundrich-hearing/', t: 'Soundrich Hearing', d: 'A hearing clinic redesign, step by step' };

export const topicPages: TopicPage[] = [
  {
    slug: 'industries/clinics/hearing', kind: 'Service', scene: 'clinics', kicker: 'For hearing clinics',
    h1: 'Hearing clinic website design',
    lede: 'People often arrive unsure whether the problem is theirs or a parent’s, and what a hearing aid costs. A good site answers that first.',
    description: `Website design for hearing aid and audiology clinics, from ${entry.price}: prices per ear, an online self-check and call or WhatsApp. See a live clinic site.`,
    crumbs: [clinics, { name: 'Hearing', href: '/industries/clinics/hearing/' }],
    cardsTitle: 'What a hearing clinic site can answer',
    cards: [
      { icon: 'users', t: 'Who is it for?', d: 'Start by asking whether the visitor needs help for themselves, a parent or a child, then show what fits.' },
      { icon: 'tag', t: 'Prices explained', d: 'A starting price, ranges shown per ear and per pair, and what each range includes.' },
      { icon: 'search', t: 'A short self-check', d: 'A few questions that help someone decide to book a proper test. It is not a diagnosis, and the page should say so.' },
      { icon: 'pin', t: 'A page for each centre', d: 'Photo, address, opening days and directions for every location.' },
      { icon: 'eye', t: 'Large and clear', d: 'Many visitors are older, so text is large, contrast is strong and buttons are big.' },
      { icon: 'phone', t: 'Call and WhatsApp', d: 'Some visitors find a phone call hard. Offer a message option beside it.' },
    ],
    listTitle: 'What we ask you for',
    list: [
      { t: 'Services and ranges', d: 'What you test, what you fit and the price ranges you are willing to publish.' },
      { t: 'Centres', d: 'Addresses, days, hours and a photo of each one.' },
      { t: 'Questions you hear', d: 'The ones your front desk answers every day become the page headings.' },
      { t: 'Time and cost', d: `${delivery} ${from}` },
    ],
    noteTitle: 'Wording that stays careful', note: councils, link: rules,
    faqs: [
      { q: 'Have you built a hearing clinic website?', a: `Yes. We redesigned the website of Soundrich Hearing, a hearing aid clinic in ${site.firstClientCity}. It is live at ${site.client.host}. The case study shows the screens, the decisions and an early Google Search Console reading: clicks from ${site.client.results.before.clicks} to ${site.client.results.after.clicks}, comparing 13 days before and after launch (${site.client.results.before.dates} and ${site.client.results.after.dates}), with what else was going on.` },
      { q: 'What should a hearing aid clinic website include?', a: 'Who the help is for, hearing aid prices explained per ear and per pair, a short self-check that leads to a proper hearing test, a page for each centre, and call and WhatsApp buttons within reach on a phone.' },
      { q: 'How much does a hearing clinic website cost?', a: `${from}` },
      { q: 'Can the site show hearing aid prices?', a: 'Yes, if you want it to. We lay out the figures you give us; you decide what to publish.' },
      { q: 'Can visitors take a hearing test online?', a: 'We can add a short self-check that leads to booking a proper test. It does not replace a test by a professional.' },
    ],
    related: [soundrich, cost, delhiClinics],
  },
  {
    slug: 'industries/clinics/dental', kind: 'Service', scene: 'clinics', kicker: 'For dental clinics',
    h1: 'Dental clinic website design',
    lede: 'Someone with a toothache wants to know if you treat it, whether you are open and how to reach you. Everything else comes after.',
    description: `Dental clinic websites with treatment pages, appointment and WhatsApp buttons, and Google Maps setup. Written prices from ${entry.price}.`,
    crumbs: [clinics, { name: 'Dental', href: '/industries/clinics/dental/' }],
    cardsTitle: 'What a dental patient looks for',
    cards: [
      { icon: 'search', t: 'A page for each treatment', d: 'Root canal, cleaning, braces, implants: what it is, how many visits it usually takes at your clinic and how to book.' },
      { icon: 'phone', t: 'Help for urgent pain', d: 'A call button at the top and a plain line on what to do outside opening hours.' },
      { icon: 'pin', t: 'Hours and directions', d: 'Correct timings, map, landmark and parking, matching your Google profile.' },
      { icon: 'users', t: 'The dentists', d: 'Names, qualifications and registration, written plainly.' },
      { icon: 'eye', t: 'Calm, not frightening', d: 'No close-up clinical photos or fear-based lines. Nervous patients leave pages like that.' },
      { icon: 'lock', t: 'Short forms', d: 'Ask only for what you need to call back. No medical history on a web form.' },
    ],
    listTitle: 'What we ask you for',
    list: [
      { t: 'Treatments', d: 'The ones you offer, in the words patients use.' },
      { t: 'Your team and clinic', d: 'Qualifications and your own photos of the place.' },
      { t: 'Booking habit', d: 'Whether you confirm by phone, WhatsApp or a slot system. Stored online bookings need a backend.' },
      { t: 'Time and cost', d: `${delivery} ${from} Plans with a backend and logins start from ${app.price}.` },
    ],
    noteTitle: 'Dental advertising rules', note: councils, link: rules,
    faqs: [
      { q: 'Can patients book a time online?', a: `A booking request that you confirm is simple. Live slots and stored records need a backend, which starts with the ${app.name} plan from ${app.price}.` },
      { q: 'Can you show before-and-after photos?', a: 'We leave them out. Medical advertising rules prohibit them for registered medical practitioners, and dentists should check their own council’s rules.' },
      { q: 'Will my clinic show on Google Maps?', a: `We can set up your Google Business Profile and send it for verification, included in the ${businessSeo.name} plan. Google decides where it appears.` },
    ],
    related: [cost, delhiClinics, { href: '/services/local-seo/', t: 'Local SEO', d: 'Google profile and local pages' }],
  },
  {
    slug: 'industries/clinics/physiotherapy', kind: 'Service', scene: 'clinics', kicker: 'For physiotherapy clinics',
    h1: 'Physiotherapy clinic website design',
    lede: 'Patients usually search with the problem, not the treatment: back pain, a frozen shoulder, recovery after surgery. Your pages should start there.',
    description: 'Websites for physiotherapy clinics organised by the problem a patient has, with home-visit details, timings and easy booking requests.',
    crumbs: [clinics, { name: 'Physiotherapy', href: '/industries/clinics/physiotherapy/' }],
    cardsTitle: 'How a physiotherapy site should be organised',
    cards: [
      { icon: 'search', t: 'By problem', d: 'A page for each complaint you treat, in everyday words, with what a first visit involves.' },
      { icon: 'pin', t: 'Clinic or home visit', d: 'Say clearly which you offer, the areas you cover and how visits are arranged.' },
      { icon: 'users', t: 'Who will treat them', d: 'Names and qualifications of the physiotherapists.' },
      { icon: 'tag', t: 'Sessions and fees', d: 'How long a session is and, if you choose, what it costs.' },
      { icon: 'language', t: 'Hindi where it helps', d: 'A native reader checks it before launch.' },
      { icon: 'phone', t: 'One-tap contact', d: 'Call and WhatsApp on every page.' },
    ],
    listTitle: 'What we ask you for',
    list: [
      { t: 'Conditions you treat', d: 'The list becomes your pages. We do not promise cures or recovery times in the wording.' },
      { t: 'Visit details', d: 'Clinic timings, home-visit areas and how you confirm an appointment.' },
      { t: 'Photos', d: 'Your own clinic and team. We do not use stock pictures of patients.' },
      { t: 'Time and cost', d: `${delivery} ${from}` },
    ],
    noteTitle: 'Careful health wording', note: councils, link: rules,
    faqs: [
      { q: 'Do I need a page for every condition?', a: 'Only for the ones you really treat and can describe properly. A few full pages are more useful than many thin ones.' },
      { q: 'Can you add patient stories?', a: 'We do not write or arrange them. Check your professional body’s rules before publishing anything about a patient.' },
      { q: 'What does it cost?', a: from },
    ],
    related: [cost, delhiClinics, { href: '/services/website-design/', t: 'Website design', d: 'What every site includes' }],
  },
  {
    slug: 'website-design-noida', kind: 'Service', scene: 'work', kicker: 'For businesses in Noida',
    h1: 'Website design in Noida',
    lede: 'Websites for local service businesses in Noida that need a customer to call, message or book an inspection in one tap. Our Noida work is the Suraj Kumar Waterproofing site.',
    description: `Website design in Noida for service businesses: one-tap call and WhatsApp, clear service pages and a fast mobile site. From ${entry.price}. You own it.`,
    crumbs: [{ name: 'Website design in Noida', href: '/website-design-noida/' }],
    cardsTitle: 'What we built for a Noida contractor',
    cards: [
      { icon: 'eye', t: 'Explain the problem first', d: 'The Suraj Kumar Waterproofing site opens with a visual explanation of how slab seepage happens, so a worried owner understands before they call.' },
      { icon: 'search', t: 'Services sorted by part of the building', d: 'Roof, bathroom, basement, tank and commercial work are separated, so a visitor finds their own case quickly.' },
      { icon: 'chat', t: 'One-tap enquiry', d: 'WhatsApp, call, SMS and email buttons carry a pre-filled message in English or Hinglish.' },
      { icon: 'pin', t: 'Service area stated plainly', d: 'The areas served and the working radius are written on the page, so nobody has to ask whether you cover them.' },
      { icon: 'phone', t: 'Built for the phone', d: 'Pages are prerendered, so the first screen opens fast on mobile data.' },
      { icon: 'lock', t: 'Yours', d: site.ownership },
    ],
    listTitle: 'Starting prices',
    list: [
      ...(abroad ? [] : [{ t: `${starter.name}, from ${starter.price}`, d: starter.who.en }]),
      { t: `${business.name}, from ${business.price}`, d: business.who.en },
      { t: `${businessSeo.name}, from ${businessSeo.price}`, d: businessSeo.who.en },
    ],
    noteTitle: 'Before you choose a designer', note: 'Ask to see a real site they built, whose name the domain is in and what you pay every year after launch. Be wary of anyone who promises a ranking.',
    link: { href: '/work/suraj-waterproofing/', text: 'See the Suraj Kumar Waterproofing case study' },
    faqs: [
      { q: 'Have you built a website for a business in Noida?', a: 'Yes. We built a lead-focused website for a waterproofing contractor in Noida. The case study shows the screens and how a visitor becomes an enquiry, and it claims no results we have not measured.' },
      { q: 'Do you work with businesses in Noida remotely?', a: 'Yes. We work by phone and WhatsApp with businesses across India. Ask us if you would like to meet in person.' },
      { q: 'How long does a website take?', a: delivery },
      { q: 'How do I pay?', a: site.paymentStages },
    ],
    related: [{ href: '/work/suraj-waterproofing/', t: 'Suraj Kumar Waterproofing', d: 'A Noida contractor site' }, { href: '/pricing/', t: 'All prices', d: 'Website and monthly plans' }, { href: '/services/local-seo/', t: 'Local SEO', d: 'Google profile and local pages' }],
  },
  {
    slug: 'website-design-delhi', kind: 'Service', scene: 'about', kicker: `For businesses in ${city}`,
    h1: `Website design in ${city}`,
    lede: `Websites for shops, services, startups and clinics in ${city}. We can meet in person, and you own what we build.`,
    description: `Website design in ${city} NCR, Noida and Gurgaon: mobile-first sites with call, WhatsApp and map paths. You own the site.`,
    crumbs: [{ name: `Website design in ${city}`, href: '/website-design-delhi/' }],
    cardsTitle: 'What you get',
    cards: [
      { icon: 'phone', t: 'Built for the phone', d: 'Fast to open on mobile data, with text you can read without zooming.' },
      { icon: 'pin', t: 'Easy to find you', d: 'Map, landmark and timings where a customer looks for them.' },
      { icon: 'search', t: 'Search basics done', d: 'Clear titles, page structure and a sitemap, so Google can read the site.' },
      { icon: 'users', t: 'Face to face if you like', d: `We meet clients in person in ${city}, and work by phone and WhatsApp between visits.` },
      { icon: 'lock', t: 'Yours', d: site.ownership },
      { icon: 'language', t: 'English, Hindi or both', d: 'Hindi pages are checked by a native reader before launch.' },
    ],
    listTitle: 'Starting prices',
    list: [
      ...(abroad ? [] : [{ t: `${starter.name}, from ${starter.price}`, d: starter.who.en }]),
      { t: `${business.name}, from ${business.price}`, d: business.who.en },
      { t: `${businessSeo.name}, from ${businessSeo.price}`, d: businessSeo.who.en },
      { t: `${store.name}, from ${store.price}`, d: store.who.en },
    ],
    noteTitle: 'Before you choose a designer', note: 'Ask whose name the domain is in, what you pay every year after launch and what happens if you stop working together. Be wary of anyone who promises a ranking.',
    faqs: [
      { q: `Do you meet clients in ${city}?`, a: `Yes. We meet clients in person in ${city}.` },
      { q: 'Do you work with businesses in Noida and Gurgaon?', a: `Yes, across ${city} NCR. We work by phone and WhatsApp, and meet in person in ${city}.` },
      { q: 'How long does a website take?', a: delivery },
      { q: 'How do I pay?', a: site.paymentStages },
    ],
    related: [{ href: '/pricing/', t: 'All prices', d: 'Website and monthly plans' }, { href: '/work/', t: 'Our work', d: 'Projects, told as stories' }, delhiClinics],
  },
  {
    slug: 'guides/business-not-showing-on-google', kind: 'Article', scene: 'audit', kicker: 'Guide',
    h1: 'Why is my business not showing on Google Maps?',
    lede: 'Usually it is one of a few things you can check yourself in ten minutes. Work down the list in order.',
    description: 'The common reasons a business does not appear on Google Search or Maps, and how to fix each one. Ask us for a free check of your listing.',
    crumbs: [{ name: 'Not showing on Google', href: '/guides/business-not-showing-on-google/' }],
    cardsTitle: 'Check these first',
    cards: [
      { icon: 'shield', t: 'Is your profile verified?', d: 'An unverified or suspended Google Business Profile may not appear. Open it and look for a warning.' },
      { icon: 'search', t: 'Is your site indexed?', d: 'Search Google for site: followed by your domain. If nothing shows, add the site to Search Console and submit a sitemap.' },
      { icon: 'eye', t: 'Is the page blocked?', d: 'A “noindex” tag or a robots.txt rule, often left over from building the site, keeps pages out of search.' },
      { icon: 'clock', t: 'Is it very new?', d: 'Google says crawling can take from a few days to a few weeks. Being indexed is not guaranteed.' },
      { icon: 'pin', t: 'Do the details match?', d: 'Use the same name, address, phone and hours on your website, profile and listings.' },
      { icon: 'users', t: 'Are you eligible?', d: 'A Business Profile is for businesses that meet customers in person. Online-only businesses do not qualify.' },
    ],
    listTitle: 'What affects your place in local results',
    list: [
      { t: 'Relevance', d: 'How well your profile matches what was searched. Fill in the category and services accurately.' },
      { t: 'Distance', d: 'How far you are from the person searching. This is not something you can change.' },
      { t: 'Prominence', d: 'How well known the business is, including links, mentions and genuine reviews.' },
      { t: 'What does not work', d: 'Buying reviews, stuffing keywords into the business name or listing an address you do not use can get a profile suspended.' },
    ],
    noteTitle: 'Google’s own advice', note: 'Relevance, distance and prominence are the factors Google names for local results. Nobody can pay Google for a better organic local position.',
    link: { href: 'https://support.google.com/business/answer/7091', text: 'Google: improve your local ranking' },
    faqs: [
      { q: 'Why is my business not showing on Google Maps?', a: 'Check that your Business Profile is verified and not suspended, that the address and category are right, and that you qualify. Distance from the person searching also counts, and you cannot change that.' },
      { q: 'How long until a new business shows up?', a: 'Verification and indexing can take from days to weeks. Appearing for general searches usually takes longer, and nobody can promise it.' },
      { q: 'Why do I appear for my name but not my service?', a: 'Your name is easy to match. For a service search, other businesses may be closer, better described or better known.' },
      { q: 'Can you check mine?', a: `Yes. Send your website for a free audit and we reply with the three fixes that matter most within ${site.replyTime}.` },
    ],
    related: [{ href: '/services/local-seo/', t: 'Local SEO', d: 'Google profile and local pages' }, { href: '/free-audit/', t: 'Free website audit', d: 'Three fixes that matter most' }, { href: '/pricing/', t: 'Pricing', d: `Monthly care from ${care.price}` }],
  },
  {
    slug: 'aesthetic-website-design', kind: 'Service', scene: 'work', kicker: 'Design-led websites',
    h1: 'Aesthetic website design',
    lede: 'Websites with a clear look and a point of view: a wedding invitation that opens like an envelope, a clinic site that asks the visitor one question first, a dark concept site for a music act. This page shows our own designs.',
    description: `Aesthetic, minimal and design-led website design from ${entry.price}: wedding invitation pages, clinic sites and concept sites, with live examples you can open.`,
    crumbs: [{ name: 'Aesthetic website design', href: '/aesthetic-website-design/' }],
    cardsTitle: 'Designs we have made',
    cards: [
      { icon: 'mail', t: 'Digital wedding invitation', d: 'An animated invitation that opens like an envelope, reveals the date and lists every ceremony. Made by Naresh Suthar as a ready-made template.' },
      { icon: 'heart', t: 'Proposal reveal page', d: 'A surprise page that builds anticipation and then reveals a personal message. Made by Naresh Suthar.' },
      { icon: 'clock', t: 'Birthday wish page', d: 'A scrolling page with a gallery, a wall of pet names and a message written for one person. Made by Naresh Suthar.' },
      { icon: 'eye', t: 'Soundrich Hearing', d: 'A clinic website for a hearing aid clinic in Delhi NCR, rebuilt so the first thing a visitor sees is one clear question. Client work, live.' },
      { icon: 'target', t: 'Seedhe Maut concept', d: 'A dark, cinematic concept site for a hip-hop duo, made by Ganpati Kumar as a design exercise. It is our concept and not their official site.' },
    ],
    listTitle: 'What makes a site feel aesthetic',
    list: [
      { t: 'Few colours, used on purpose', d: 'A small palette, such as dark or light minimal with one accent colour for the thing you want the visitor to do next.' },
      { t: 'Space and one idea per screen', d: 'Generous spacing, large type and a single message at a time, so nothing competes.' },
      { t: 'Our own drawings and real screens', d: 'Flat illustrations and real screenshots, not stock photos.' },
      { t: 'Beauty that still loads fast', d: 'Pages open quickly on a phone and work without JavaScript, because a slow site is not a nice one.' },
      { t: 'Starting prices', d: `${from}` },
    ],
    noteTitle: 'About the Seedhe Maut concept', note: 'It is a design concept made by one of our founders. It is not affiliated with, made for, or endorsed by Seedhe Maut or their team, and it is not shown as client work.',
    link: { href: 'https://seedhemaut-smx.netlify.app/', text: 'Open the Seedhe Maut concept site' },
    faqs: [
      { q: 'What is an aesthetic website?', a: 'A site with a deliberate look: a limited colour palette, plenty of space, strong typography and our own illustrations or real screens. It looks good and it still tells the visitor what to do next.' },
      { q: 'Can I see examples before I decide?', a: 'Yes. The wedding invitation, proposal and birthday pages, the Soundrich Hearing clinic site and the Seedhe Maut concept all have live links on our work pages.' },
      { q: 'Can you make a minimal website for my business?', a: `Yes. Tell us what you do and who your visitors are, and we design around that. ${from}` },
      { q: 'Does a beautiful design help my Google ranking?', a: 'Not by itself. Google reads the words, the page speed and the links. We make the page look good and also make it fast, clear and easy to read, which helps visitors and search. We do not promise any ranking.' },
      { q: 'What is minimal website design?', a: 'Minimal website design removes everything that does not help the visitor: a short menu, one message per screen, a restrained colour palette, large readable type and one clear button. It loads faster and is easier to use on a phone.' },
      { q: 'Can you make a dark theme or luxury-style website?', a: 'Yes. Dark backgrounds with one accent colour suit music, events, fashion, jewellery and premium services. We check text contrast so it stays readable, and we show you the design before we build all the pages.' },
      { q: 'Can I get a digital wedding invitation website?', a: 'Yes. Our wedding invitation page opens like an envelope, shows the families, the date and every ceremony with its venue, and is shared as one link on WhatsApp. We customise a ready-made template for you.' },
      { q: 'Do you make aesthetic portfolio websites?', a: 'Yes. For designers, photographers, artists and freelancers we build a clean portfolio site where the work comes first, with a contact button that stays in reach on a phone.' },
      { q: 'Do you design websites for businesses in Delhi, Noida and Vadodara?', a: 'Yes. We work by phone and WhatsApp with businesses across India, and we can meet in person if you ask.' },
      { q: 'How long does a website take?', a: delivery },
    ],
    related: [{ href: '/work/wedding-invitation/', t: 'Wedding invitation', d: 'An envelope that opens' }, { href: '/work/soundrich-hearing/', t: 'Soundrich Hearing', d: 'A clinic site, step by step' }, { href: '/pricing/', t: 'All prices', d: 'Website and monthly plans' }],
  },
  {
    slug: 'website-design-from-india', kind: 'Service', scene: 'work', kicker: 'For clients outside India',
    h1: 'Website design from India for your business',
    lede: 'You work directly with the three founders, remotely, at hours that suit your time zone. The website, domain and accounts are yours.',
    description: 'Small business website design from an India-based team: work directly with the founders, flexible hours and full ownership of the site.',
    crumbs: [{ name: 'Clients outside India', href: '/website-design-from-india/' }],
    cardsTitle: 'How working remotely goes',
    cards: [
      { icon: 'users', t: 'Founders, not account managers', d: 'The people you speak to are the people building your site.' },
      { icon: 'clock', t: 'Your time zone', d: 'Our hours are flexible, so we can arrange calls when you are awake.' },
      { icon: 'phone', t: 'WhatsApp, email or a call', d: 'Pick one. You get a link to review the work as it takes shape.' },
      { icon: 'lock', t: 'Ownership', d: site.ownership },
      { icon: 'shield', t: 'Fixed scope first', d: 'We agree the pages, price and payment method in writing before any work starts.' },
      { icon: 'search', t: 'Search basics included', d: 'Titles, structure and sitemap, so search engines can read your site.' },
    ],
    listTitle: 'Prices and timing',
    list: [
      { t: 'Starting prices', d: `Designed websites start from ${business.usd} for clients outside India, quoted in US dollars, before taxes.` },
      { t: 'Payment', d: site.paymentStagesAbroad },
      { t: 'Timing', d: delivery },
      { t: 'Your local rules', d: 'Tell us the privacy, accessibility or industry rules that apply where you are. Confirm them with your own adviser; we do not give legal advice.' },
    ],
    noteTitle: 'See before you decide', note: 'Look through the projects we have built, then send your current website for a free audit. There is no obligation.', link: { href: '/work/', text: 'See our work' },
    faqs: [
      { q: 'Which language do you work in?', a: 'English or Hindi.' },
      { q: 'Do I need to visit India?', a: 'No. Everything is done remotely.' },
      { q: 'Who owns the website?', a: site.ownership },
    ],
    related: [{ href: '/pricing/international/', t: 'Pricing', d: 'Prices in US dollars' }, { href: '/about/', t: 'About the founders', d: 'Who you would work with' }, { href: '/free-audit/', t: 'Free website audit', d: 'Three fixes that matter most' }],
  },
  ...industryPages,
];
