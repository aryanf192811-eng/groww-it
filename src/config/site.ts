// Every business fact lives here. Change a name, price, phone or link in this file only.
// Missing facts use needed(); `npm run check:launch` fails while any [[NEEDED marker is in the built site.

export const needed = (what: string) => `[[NEEDED: ${what}]]`;
export const isNeeded = (v: string) => v.startsWith('[[NEEDED');

const whatsapp = '+91 93523 98437';
const phone = whatsapp; // calls and WhatsApp use the same number
const email = 'info@groww-it.com';

const digits = (s: string) => s.replace(/\D/g, '');
const withCode = (s: string) => (digits(s).length === 10 ? `91${digits(s)}` : digits(s));

// A second build with CURRENCY=usd renders every page in US dollars (scripts/build-usd.mjs).
// The Worker serves that copy to visitors outside India, at the same address.
export const abroad = typeof process !== 'undefined' && process.env.CURRENCY === 'usd';

export const site = {
  name: 'Groww-It',
  url: 'https://groww-it.com',
  // The legal line is the only fact we can state today. Replace if a registered entity exists.
  legalLine: 'Groww-It, operated by Ganpati Kumar, Naresh Suthar and Sudhanshu Ranjan',
  taglineKeywords: ['Websites', 'Local Search', 'Business Growth'], // the three services, shown boxed beside the logo
  area: 'in India and abroad',
  areaLong: 'We work remotely with businesses in India and abroad.',
  firstClientCity: 'Delhi',
  meetCity: 'Delhi', // where the founders meet clients in person

  phone,
  phoneHref: isNeeded(phone) ? phone : `tel:+${withCode(phone)}`,
  whatsapp,
  whatsappHref: isNeeded(whatsapp) ? whatsapp : `https://wa.me/${withCode(whatsapp)}`,
  turnstileSiteKey: '0x4AAAAAAGnwsg1L8rcFfmgY', // public by design; the secret lives in the Worker
  waLink: (text: string) => `${isNeeded(whatsapp) ? whatsapp : `https://wa.me/${withCode(whatsapp)}`}?text=${encodeURIComponent(text)}`,
  email,
  emailHref: isNeeded(email) ? email : `mailto:${email}`,
  hours: 'Flexible, across time zones',
  replyTime: '2 working days',
  replyTimeHi: '2 कार्य-दिवस',

  // Starting prices, before GST (India) and before taxes (abroad, US dollars). From docs/growth-plan.md section 5.
  prices: {
    website: { from: '₹9,999', unit: 'one-time' }, // the Starter plan
    localSeo: { from: '₹15,000', unit: 'a month' }, // the Local SEO plan
    googleAds: { from: '₹12,000', unit: 'a month, ad spend extra' }, // the Ads management plan
  },
  // The price chart. A plan with no `usd` key is not sold outside India; usd '' means quoted only.
  websitePlans: [
    { name: 'Starter', slug: 'starter-site', hook: { en: 'Be online, properly.', hi: 'सही तरीके से ऑनलाइन आइए।' }, price: '₹9,999', pick: false, quoted: false,
      who: { en: 'A first website for a new or very small business', hi: 'नए या बहुत छोटे व्यवसाय की पहली वेबसाइट' },
      en: ['Ready-made template, up to 5 pages', 'Up to 20 hours of our work', 'Works well on phones', 'On-page SEO', 'Contact form', 'Put live for you'],
      hi: ['तैयार टेम्पलेट, 5 पेज तक', 'हमारा 20 घंटे तक का काम', 'फ़ोन पर अच्छी चलती है', 'ऑन-पेज SEO', 'संपर्क फ़ॉर्म', 'साइट चालू करके देते हैं'] },
    { name: 'Business', slug: 'business-site', hook: { en: 'Look like your business, not a template.', hi: 'टेम्पलेट नहीं, आपका अपना व्यवसाय दिखे।' }, price: '₹24,999', usd: '$750', pick: false, quoted: false,
      who: { en: 'A site designed for your business, with maps and payment links', hi: 'आपके व्यवसाय के लिए डिज़ाइन की गई साइट, Maps और पेमेंट लिंक के साथ' },
      en: ['Our own design, up to 8 pages', 'Animations', 'Google Maps and payment links', 'On-page SEO', 'Contact form', 'Put live for you'],
      hi: ['हमारा अपना डिज़ाइन, 8 पेज तक', 'एनिमेशन', 'Google Maps और पेमेंट लिंक', 'ऑन-पेज SEO', 'संपर्क फ़ॉर्म', 'साइट चालू करके देते हैं'] },
    { name: 'Business + SEO', slug: 'business-seo', hook: { en: 'Built to be found, not only seen.', hi: 'सिर्फ़ दिखने के लिए नहीं, मिलने के लिए बनी।' }, price: '₹39,999', usd: '$1,500', pick: true, quoted: false,
      who: { en: 'Businesses that want to be found on Google', hi: 'जो व्यवसाय Google पर मिलना चाहते हैं' },
      en: ['Everything in Business', 'Full SEO: keywords, technical SEO, indexing, schema', 'Google Business Profile set up and sent for verification, if you qualify'],
      hi: ['Business का सब कुछ', 'पूरा SEO: कीवर्ड, तकनीकी SEO, इंडेक्सिंग, schema', 'पात्र होने पर Google Business Profile सेट करके सत्यापन के लिए भेजी जाती है'] },
    { name: 'Online store', slug: 'online-store', hook: { en: 'Take orders after the shutters close.', hi: 'शटर गिरने के बाद भी ऑर्डर लीजिए।' }, price: '₹39,999', usd: '$1,800', pick: false, quoted: false,
      who: { en: 'Selling your products online', hi: 'अपने उत्पाद ऑनलाइन बेचने के लिए' },
      en: ['Product pages and cart', 'Online payment through a payment gateway', 'See and manage your orders', 'On-page SEO', 'Put live for you'],
      hi: ['प्रोडक्ट पेज और कार्ट', 'पेमेंट गेटवे से ऑनलाइन भुगतान', 'अपने ऑर्डर देखें और सँभालें', 'ऑन-पेज SEO', 'साइट चालू करके देते हैं'] },
    { name: 'B2B catalogue', slug: 'b2b-catalogue', hook: { en: 'Let buyers ask for a quote at any hour.', hi: 'खरीदार किसी भी समय कोटेशन माँग सकें।' }, price: '₹49,999', usd: '$2,000', pick: false, quoted: false,
      who: { en: 'Manufacturers and suppliers who sell through enquiries', hi: 'निर्माता और सप्लायर जो पूछताछ से बेचते हैं' },
      en: ['Product and specification pages', 'Catalogue grouped by category', 'Request-a-quote form', 'On-page SEO', 'Put live for you'],
      hi: ['प्रोडक्ट और स्पेसिफ़िकेशन पेज', 'श्रेणी के अनुसार कैटलॉग', 'कोटेशन माँगने का फ़ॉर्म', 'ऑन-पेज SEO', 'साइट चालू करके देते हैं'] },
    { name: 'Web app', slug: 'web-app', hook: { en: 'Replace the spreadsheet that runs your day.', hi: 'दिन चलाने वाली स्प्रेडशीट को बदलिए।' }, price: '₹75,000', usd: '$3,000', pick: false, quoted: true,
      who: { en: 'Bookings, logins, dashboards or your own system', hi: 'बुकिंग, लॉगिन, डैशबोर्ड या आपका अपना सिस्टम' },
      en: ['Backend and database', 'Admin panel or dashboard', 'User login and APIs', 'Payment integration', 'Scope and price fixed in writing'],
      hi: ['बैकएंड और डेटाबेस', 'एडमिन पैनल या डैशबोर्ड', 'यूज़र लॉगिन और API', 'पेमेंट इंटीग्रेशन', 'काम का दायरा और कीमत लिखित में तय'] },
  ],
  marketingPlans: [
    { name: 'Website care', slug: 'website-care', hook: { en: 'Launched is not the same as looked after.', hi: 'लॉन्च करना और सँभालना अलग बातें हैं।' }, price: '₹2,999', usd: '$75', pick: false, quoted: false,
      who: { en: 'Keeping your site healthy after launch', hi: 'लॉन्च के बाद साइट को दुरुस्त रखना' },
      en: ['Website updates and backups', 'Uptime checks', 'Small edits'],
      hi: ['वेबसाइट अपडेट और बैकअप', 'अपटाइम जाँच', 'छोटे बदलाव'] },
    { name: 'Lead follow-up', slug: 'lead-follow-up', hook: { en: 'No enquiry left waiting.', hi: 'कोई पूछताछ इंतज़ार में न रहे।' }, price: '₹2,999', usd: '$75', setup: '₹15,000', setupUsd: '$400', pick: false, quoted: false,
      who: { en: 'So that no enquiry is forgotten', hi: 'ताकि कोई पूछताछ भूली न जाए' },
      en: ['Enquiries saved in one lead sheet', 'An alert to you for each new enquiry', 'WhatsApp follow-up messages', 'Meta’s message fees are billed to you'],
      hi: ['सारी पूछताछ एक लीड शीट में', 'हर नई पूछताछ की आपको सूचना', 'WhatsApp फ़ॉलो-अप संदेश', 'Meta की संदेश फ़ीस आपको बिल होती है'] },
    { name: 'Local SEO', slug: 'local-seo', hook: { en: 'For the people searching near you.', hi: 'आपके आसपास खोजने वालों के लिए।' }, price: '₹15,000', usd: '$400', pick: true, quoted: false,
      who: { en: 'Getting found for one location', hi: 'एक लोकेशन के लिए Google पर मिलना' },
      en: ['Website care included', 'Monthly SEO and keyword tracking', 'Google Business Profile posts and updates', 'Up to 2 SEO blog posts a month', 'Monthly report and one strategy call'],
      hi: ['वेबसाइट की देखभाल शामिल', 'मासिक SEO और कीवर्ड ट्रैकिंग', 'Google Business Profile पोस्ट और अपडेट', 'हर महीने 2 तक SEO ब्लॉग', 'मासिक रिपोर्ट और एक रणनीति कॉल'] },
    { name: 'Ads management', slug: 'ads-management', hook: { en: 'Your budget, your account, a flat fee.', hi: 'आपका बजट, आपका अकाउंट, तय फ़ीस।' }, price: '₹12,000', usd: '$350', pick: false, quoted: false,
      who: { en: 'Search ads, with your own budget', hi: 'आपके अपने बजट से सर्च विज्ञापन' },
      en: ['Google Ads set up and run in your account', 'Call and WhatsApp tracking', 'Regular changes to search terms and budget', 'Monthly report', 'Ad spend is paid to Google'],
      hi: ['आपके अकाउंट में Google Ads सेट करके चलाना', 'कॉल और WhatsApp ट्रैकिंग', 'सर्च शब्दों और बजट में नियमित बदलाव', 'मासिक रिपोर्ट', 'विज्ञापन खर्च Google को जाता है'] },
    { name: 'Full Marketing', slug: 'full-marketing', hook: { en: 'Search and ads, run as one.', hi: 'सर्च और विज्ञापन, एक साथ।' }, price: '₹35,000', usd: '', pick: false, quoted: true,
      who: { en: 'SEO and ads together, with more content', hi: 'SEO और विज्ञापन साथ, ज़्यादा सामग्री के साथ' },
      en: ['Everything in Local SEO, with more content', 'Google and Meta ads run for you', 'Landing pages and enquiry forms', 'Content calendar and blogs', 'Monthly strategy review'],
      hi: ['Local SEO का सब कुछ, ज़्यादा सामग्री के साथ', 'Google और Meta विज्ञापन हम चलाते हैं', 'लैंडिंग पेज और पूछताछ फ़ॉर्म', 'सामग्री कैलेंडर और ब्लॉग', 'मासिक रणनीति समीक्षा'] },
  ],
  bundle: { websiteOff: '10%', minMonths: 3 },
  priceNote: 'Prices are before GST. GST is added where it applies.',
  // Hindi wording of the same facts, for the /hi/ pages. Numbers stay in prices above.
  hi: {
    priceUnits: { website: 'एकमुश्त', localSeo: 'प्रति माह', googleAds: 'प्रति माह, विज्ञापन खर्च अलग' },
    hours: 'लचीला समय, हर टाइम ज़ोन के लिए',
    priceNote: 'कीमतें GST से पहले की हैं। जहाँ लागू हो, GST जोड़ा जाता है।',
    ownership: 'हाँ। काम का भुगतान होने के बाद वेबसाइट, डोमेन, सामग्री और अकाउंट आपके हो जाते हैं।',
    reviewed: '11 दिसंबर 2026',
    timeline: 'दो से तीन हफ़्ते',
    paymentStages: 'एकमुश्त काम के लिए 50% शुरू करने से पहले और 50% काम पूरा होने के बाद। मासिक प्लान हर महीने चुकाए जाते हैं, पहला महीना अग्रिम।',
  },

  // Assumptions to confirm (see docs/plan.md section 8). Change here and every page follows.
  timeline: 'two to three weeks',
  supportDays: 30,
  paymentStages: 'For one-time work you pay 50% before we start and 50% after the work is done. Monthly plans are paid month by month, with the first month in advance.',
  paymentStagesAbroad: 'For one-time work you pay 50% before we start and 50% before handover. Monthly plans are paid month by month, with the first month in advance.',
  ownership: 'Yes. Once you have paid for the work, the website, domain, content and accounts are yours.',
  reviewed: '11 December 2026', // shown as "Last reviewed" on pricing, clinics and the case study
  legalReview: '', // after a lawyer reviews the legal and clinics pages: 'Reviewed by a lawyer on <date>.'
  legalUpdated: '11 December 2026', // shown on the privacy policy and terms; change it whenever either page changes
  grievanceOfficer: 'Ganpati Kumar',
  jurisdiction: 'Delhi',
  permission: 'Shown with the clinic’s permission.',

  ga4: 'G-KZ11Y2S9E7', // property under info@; loads only after the visitor accepts

  social: [{ label: 'Instagram', url: 'https://www.instagram.com/groww.it/' }, { label: 'LinkedIn', url: 'https://www.linkedin.com/in/groww-it/' }] as { label: string; url: string }[],
  // Founder facts come from each person's own public portfolio and profiles. LinkedIn links are the ones those portfolios publish.
  founders: [
    {
      slug: 'ganpati-kumar', name: 'Ganpati Kumar', short: 'Ganpati', photo: 'ganpati',
      role: 'Full-stack and backend engineering',
      bio: 'Builds web applications and digital products.',
      portfolio: 'https://ganpatikumar.me/',
      linkedin: 'https://www.linkedin.com/in/ganpati-kumar-sde/',
      github: 'https://github.com/aryanf192811-eng',
      tone: 'c',
      story: [
        'Ganpati is a backend-first engineer. He designs the database and the rules first, then builds the screens on top, so the system stays correct when real people start using it.',
        'His work covers schemas, state machines, audit trails, payments and live data, plus client websites. Most of his projects are tested hard before anyone calls them done.',
      ],
      focus: ['Backend architecture', 'Database design', 'Real-time systems', 'Mobile-first apps', 'Client websites'],
      skills: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'Python', 'Socket.IO', 'Prisma', 'Astro', 'Tailwind CSS', 'Git and GitHub Actions'],
      education: 'B.Tech Computer Science, Parul University, Gujarat',
      recognition: [
        'Odoo Hackathon 2026: zonal finalist among 857 teams',
        'Odoo × Parul Hackathon 2026: finalist among 1,300 teams',
        'Parul Environment Hackathon 2026: finalist, round 3',
        'Smart India Hackathon 2026 entrant (Student Innovation, Travel and Tourism)',
      ],
      credentials: ['JavaScript Specialist (Certiport), 2026', 'Red Hat Certified System Administrator (RHCSA), 2026', 'AWS Cloud Foundations (AWS Academy), 2026', 'HTML and CSS Specialist (Certiport), 2026'],
      experience: 'Freelance full-stack web consultant for a hearing clinic in Delhi NCR (March to May 2026): audited the existing site, then designed and built a redesigned enquiry and booking prototype, and handled client communication and delivery.',
    },
    {
      slug: 'naresh-suthar', name: 'Naresh Suthar', short: 'Naresh', photo: 'naresh',
      role: 'Full-stack development',
      bio: 'Works with Node.js, React and MongoDB.',
      portfolio: 'https://nareshsuthar.me/',
      linkedin: 'https://www.linkedin.com/in/naresh-suthar-579b00365/',
      github: 'https://github.com/naresh-sutharr',
      tone: 'y',
      story: [
        'Naresh is a full-stack developer who likes turning a rough idea into something people can open on their phone. He builds the interface, the API behind it and the deployment.',
        'He builds our ready-made templates, such as digital invitations and greeting pages, which we customise and ship within 24 hours, or sooner.',
      ],
      focus: ['Full-stack web apps', 'REST APIs', 'Ready-made templates', 'Responsive interfaces', 'Deployment'],
      skills: ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'JWT authentication', 'Vite', 'Tailwind CSS', 'Firebase', 'Vercel and Netlify'],
      education: 'B.Tech Computer Science, Parul University, Gujarat',
      recognition: ['Hackathon finalist (Odoo × Parul University Hackathon 2026)', 'Technical team member (SIC)', 'Freelance web developer'],
      credentials: [],
      experience: '',
    },
    {
      slug: 'sudhanshu-ranjan', name: 'Sudhanshu Ranjan', short: 'Sudhanshu', photo: 'sudhanshu',
      role: 'Full-stack and backend development',
      bio: 'Builds Django and React applications.',
      portfolio: 'https://modern-portfolio-iota-brown.vercel.app/',
      linkedin: 'https://www.linkedin.com/in/sudhanshu-ranjan-596358350',
      github: 'https://github.com/sudhanshu-0109',
      tone: 't',
      story: [
        'Sudhanshu builds full-stack products with a clean backend and a clear, fast interface. He is comfortable with healthcare workflows, data dashboards and business websites that need to turn visitors into enquiries.',
        'His builds include a healthcare platform, an analytics dashboard and local-business websites.',
      ],
      focus: ['Healthcare software', 'Data dashboards', 'Local business websites', 'Marketplace prototypes', 'Backend architecture'],
      skills: ['Java', 'Python', 'JavaScript', 'React', 'Django', 'FastAPI', 'Node.js', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Git'],
      education: 'B.Tech Computer Science and Engineering, Parul Institute of Technology',
      recognition: [],
      credentials: [],
      experience: '',
    },
  ],

  client: {
    name: 'Soundrich Hearing', url: 'https://soundrichhearing.com/', host: 'soundrichhearing.com',
    // Measured results for the case study. Source: Google Search Console, web search, all countries, read on 30 December 2026.
    // Two equal periods of 13 days. Add nothing here that Search Console or the clinic's own records do not show.
    liveSince: '16 December 2026',
    reviewed: '30 December 2026', reviewedIso: '2026-12-30',
    results: {
      source: 'Google Search Console, web search, all countries',
      read: '30 December 2026',
      before: { dates: '3 to 15 December 2026', short: '3 to 15 Dec 2026', clicks: 38, shown: 7580, ctr: '0.5%', position: '22.4', brandClicks: 'at least 10' },
      after: { dates: '16 to 28 December 2026', short: '16 to 28 Dec 2026', clicks: 208, shown: 17400, ctr: '1.2%', position: '32.1', brandClicks: '58' },
      line: 'Google clicks from 38 to 208, comparing 13 days before and after launch',
      times: { clicks: 'About 5.5 times higher', shown: 'About 2.3 times higher' },
      earlier: { months: 'July and August 2026', clicks: '344 and 388 a month', dec: 250 }, // clicks while its earlier Google ads ran; December up to the 28th, no Google ads
      build: { pages: 298, tests: 523, testsDate: '30 December' }, // sitemap pages (English and Hindi); browser tests passed before the 30 December release
      google: { nov: 18, dec: 55 }, // clicks from Google AI features: November, and December up to the 30 December reading
      bing: { cited: 101, pages: 17, dates: '18 to 28 December 2026' },
    },
  },
};

// The cheapest way in, which differs by market: the Starter template is sold in India only.
export const entry = abroad
  ? { name: 'Business', price: '$750', what: 'a site of our own design, up to eight pages', hi: 'हमारे अपने डिज़ाइन की आठ पेज तक की साइट', label: 'Business site, up to eight pages', labelHi: 'Business साइट, आठ पेज तक' }
  : { name: 'Starter', price: '₹9,999', what: 'a template site of up to five pages', hi: 'पाँच पेज तक की तैयार टेम्पलेट साइट', label: 'Starter template site, up to five pages', labelHi: 'Starter टेम्पलेट साइट, पाँच पेज तक' };
export const taxNote = abroad ? { en: 'before taxes', hi: 'टैक्स से पहले' } : { en: 'before GST', hi: 'GST से पहले' };

if (abroad) {
  const plans: { price: string; usd?: string; setup?: string; setupUsd?: string }[] = [...site.websitePlans, ...site.marketingPlans];
  for (const p of plans) if (p.usd !== undefined) { p.price = p.usd; p.setup = p.setupUsd; }
  const usd = (slug: string) => plans[[...site.websitePlans, ...site.marketingPlans].findIndex((p) => p.slug === slug)].price;
  site.prices.website.from = entry.price;
  site.prices.localSeo.from = usd('local-seo');
  site.prices.googleAds.from = usd('ads-management');
  site.priceNote = 'Prices are in US dollars, before taxes.';
  site.hi.priceNote = 'कीमतें अमेरिकी डॉलर में हैं, टैक्स से पहले।';
  site.paymentStages = site.paymentStagesAbroad;
  site.hi.paymentStages = 'एकमुश्त काम के लिए 50% शुरू करने से पहले और 50% सौंपने से पहले। मासिक प्लान हर महीने चुकाए जाते हैं, पहला महीना अग्रिम।';
}

// Work shown on /work/ lives in ./projects.ts (same rules: facts only, no invented results).
export { projects, type Project } from './projects';

export const logoLetter = site.name.charAt(0).toLowerCase();
export const auditCta = 'Get a free website audit';
