// Every business fact lives here. Change a name, price, phone or link in this file only.
// Missing facts use needed(); `npm run check:launch` fails while any [[NEEDED marker is in the built site.

export const needed = (what: string) => `[[NEEDED: ${what}]]`;
export const isNeeded = (v: string) => v.startsWith('[[NEEDED');

const whatsapp = '+91 93523 98437';
const phone = whatsapp; // calls and WhatsApp use the same number
const email = 'info@groww-it.com';

const digits = (s: string) => s.replace(/\D/g, '');
const withCode = (s: string) => (digits(s).length === 10 ? `91${digits(s)}` : digits(s));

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

  // Starting prices, before GST. Proposed from competitor research, see docs/plan.md section 1.1.
  prices: {
    website: { from: '₹4,999', unit: 'one-time' }, // the Basic plan
    localSeo: { from: '₹15,000', unit: 'a month' }, // the Growth plan
    googleAds: { from: '₹30,000', unit: 'a month, ad spend extra' }, // the Full Marketing plan
  },
  // The client price chart. All are starting prices. `bundle` applies when a website plan and a marketing plan are booked together.
  websitePlans: [
    { name: 'Basic', price: '₹4,999', bundle: '', pick: false,
      who: { en: 'A first website for a new or very small business', hi: 'नए या बहुत छोटे व्यवसाय की पहली वेबसाइट' },
      en: ['Fixed-content site, about 5 pages', 'Works well on phones', 'On-page SEO', 'Contact form', 'Put live for you'],
      hi: ['तय सामग्री वाली साइट, लगभग 5 पेज', 'फ़ोन पर अच्छी चलती है', 'ऑन-पेज SEO', 'संपर्क फ़ॉर्म', 'साइट चालू करके देते हैं'] },
    { name: 'Standard', price: '₹14,999', bundle: '₹13,499', pick: false,
      who: { en: 'Shops and services that want maps and payment links', hi: 'जिन दुकानों और सेवाओं को Maps और पेमेंट लिंक चाहिए' },
      en: ['Interactive site, about 8 to 10 pages', 'Animations', 'Google Maps', 'Payment links', 'On-page SEO'],
      hi: ['इंटरैक्टिव साइट, लगभग 8 से 10 पेज', 'एनिमेशन', 'Google Maps', 'पेमेंट लिंक', 'ऑन-पेज SEO'] },
    { name: 'Plus', price: '₹24,999', bundle: '₹22,499', pick: true,
      who: { en: 'Local businesses that want to be found on Google', hi: 'जो स्थानीय व्यवसाय Google पर मिलना चाहते हैं' },
      en: ['Everything in Standard', 'Full SEO: keywords, technical SEO, indexing, schema', 'Google Business Profile set up and sent for verification'],
      hi: ['Standard का सब कुछ', 'पूरा SEO: कीवर्ड, तकनीकी SEO, इंडेक्सिंग, schema', 'Google Business Profile सेट करके सत्यापन के लिए भेजी जाती है'] },
    { name: 'Pro', price: '₹29,999', bundle: '₹26,999', pick: false,
      who: { en: 'Bookings, logins or your own dashboard', hi: 'बुकिंग, लॉगिन या अपना डैशबोर्ड' },
      en: ['Backend and database', 'Admin panel or dashboard', 'User login and APIs', 'Payment integration', 'On-page SEO'],
      hi: ['बैकएंड और डेटाबेस', 'एडमिन पैनल या डैशबोर्ड', 'यूज़र लॉगिन और API', 'पेमेंट इंटीग्रेशन', 'ऑन-पेज SEO'] },
    { name: 'Premium', price: '₹44,999', bundle: '₹40,499', pick: false,
      who: { en: 'A full system that also has to be found on Google', hi: 'पूरा सिस्टम जिसे Google पर भी मिलना है' },
      en: ['Everything in Pro', 'Full SEO', 'Google Business Profile set up and sent for verification'],
      hi: ['Pro का सब कुछ', 'पूरा SEO', 'Google Business Profile सेट करके सत्यापन के लिए भेजी जाती है'] },
  ],
  marketingPlans: [
    { name: 'Growth', price: '₹15,000', bundle: '₹12,999', pick: false,
      who: { en: 'Keeping your site healthy and getting found', hi: 'साइट को दुरुस्त रखना और Google पर मिलना' },
      en: ['Website updates, backups, uptime checks and small edits', 'Monthly SEO and keyword tracking', 'Google Business Profile posts and updates', 'Up to 2 SEO blog posts a month', 'Monthly report and one strategy call'],
      hi: ['वेबसाइट अपडेट, बैकअप, अपटाइम जाँच और छोटे बदलाव', 'मासिक SEO और कीवर्ड ट्रैकिंग', 'Google Business Profile पोस्ट और अपडेट', 'हर महीने 2 तक SEO ब्लॉग', 'मासिक रिपोर्ट और एक रणनीति कॉल'] },
    { name: 'Full Marketing', price: '₹30,000', bundle: '₹19,999', pick: true,
      who: { en: 'When you also want ads and a steady flow of enquiries', hi: 'जब विज्ञापन और लगातार पूछताछ भी चाहिए' },
      en: ['Everything in Growth, with more content', 'Google and Meta ads run for you', 'Landing pages, enquiry forms, call and WhatsApp tracking', 'Content calendar, blogs and social posts', 'Faster replies and a monthly strategy review'],
      hi: ['Growth का सब कुछ, ज़्यादा सामग्री के साथ', 'Google और Meta विज्ञापन हम चलाते हैं', 'लैंडिंग पेज, पूछताछ फ़ॉर्म, कॉल और WhatsApp ट्रैकिंग', 'सामग्री कैलेंडर, ब्लॉग और सोशल पोस्ट', 'तेज़ जवाब और मासिक रणनीति समीक्षा'] },
  ],
  bundle: { websiteOff: '10%', months: 12, minMonths: 3 },
  priceNote: 'Prices are before GST. GST is added where it applies.',
  // Hindi wording of the same facts, for the /hi/ pages. Numbers stay in prices above.
  hi: {
    priceUnits: { website: 'एकमुश्त', localSeo: 'प्रति माह', googleAds: 'प्रति माह, विज्ञापन खर्च अलग' },
    hours: 'लचीला समय, हर टाइम ज़ोन के लिए',
    priceNote: 'कीमतें GST से पहले की हैं। जहाँ लागू हो, GST जोड़ा जाता है।',
    ownership: 'हाँ। काम का भुगतान होने के बाद वेबसाइट, डोमेन, सामग्री और अकाउंट आपके हो जाते हैं।',
    reviewed: '10 दिसंबर 2026',
    timeline: 'दो से तीन हफ़्ते',
    paymentStages: 'एकमुश्त काम के लिए 50% शुरू करने से पहले और 50% काम पूरा होने के बाद। मासिक प्लान हर महीने चुकाए जाते हैं, पहला महीना अग्रिम।',
  },

  // Assumptions to confirm (see docs/plan.md section 8). Change here and every page follows.
  timeline: 'two to three weeks',
  supportDays: 30,
  paymentStages: 'For one-time work you pay 50% before we start and 50% after the work is done. Monthly plans are paid month by month, with the first month in advance.',
  ownership: 'Yes. Once you have paid for the work, the website, domain, content and accounts are yours.',
  reviewed: '10 December 2026', // shown as "Last reviewed" on pricing, clinics and the case study
  legalReview: '', // after a lawyer reviews the legal and clinics pages: 'Reviewed by a lawyer on <date>.'
  legalUpdated: '10 December 2026', // shown on the privacy policy and terms; change it whenever either page changes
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
      education: 'B.Tech Computer Science, Parul University, Gujarat (2025 to 2029)',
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
      education: 'B.Tech Computer Science, Parul University, Gujarat (2025 to 2029)',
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
      education: 'B.Tech Computer Science and Engineering, Parul Institute of Technology (2024 to 2028)',
      recognition: [],
      credentials: [],
      experience: '',
    },
  ],

  client: { name: 'Soundrich Hearing', demoUrl: 'https://soundrichhearingdemo.vercel.app' },
};

// Work shown on /work/ lives in ./projects.ts (same rules: facts only, no invented results).
export { projects, type Project } from './projects';

export const logoLetter = site.name.charAt(0).toLowerCase();
export const auditCta = 'Get a free website audit';
