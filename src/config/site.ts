// Every business fact lives here. Change a name, price, phone or link in this file only.
// Missing facts use needed(); `npm run check:launch` fails while any [[NEEDED marker is in the built site.

export const needed = (what: string) => `[[NEEDED: ${what}]]`;
export const isNeeded = (v: string) => v.startsWith('[[NEEDED');

const phone = needed('business phone number');
const whatsapp = needed('business WhatsApp number');
const email = needed('public business email');

const digits = (s: string) => s.replace(/\D/g, '');
const withCode = (s: string) => (digits(s).length === 10 ? `91${digits(s)}` : digits(s));

export const site = {
  name: 'Groww-It',
  url: 'https://groww-it.com',
  // The legal line is the only fact we can state today. Replace if a registered entity exists.
  legalLine: 'Groww-It, operated by Ganpati Kumar and Naresh Suthar',
  taglineKeywords: ['Websites', 'Local Search', 'Business Growth'], // the three services, shown boxed beside the logo
  area: 'across India',
  areaLong: 'We work with businesses across India, remotely.',
  firstClientCity: 'Delhi',

  phone,
  phoneHref: isNeeded(phone) ? phone : `tel:+${withCode(phone)}`,
  whatsapp,
  whatsappHref: isNeeded(whatsapp) ? whatsapp : `https://wa.me/${withCode(whatsapp)}`,
  email,
  emailHref: isNeeded(email) ? email : `mailto:${email}`,
  hours: needed('working hours'),
  replyTime: '2 working days',

  // Starting prices, before GST. Proposed from competitor research, see docs/plan.md section 1.1.
  prices: {
    website: { from: '₹39,999', unit: 'one-time' },
    localSeo: { from: '₹12,999', unit: 'a month' },
    googleAds: { from: '₹14,999', unit: 'a month, ad spend extra' },
  },
  priceNote: 'Prices are before GST. GST is added where it applies.',

  // Assumptions to confirm (see docs/plan.md section 8). Change here and every page follows.
  timeline: 'three to four weeks',
  supportDays: 30,
  paymentStages: needed('payment stages, for example half to start and half before launch'),
  ownership: 'Yes. Once you have paid for the work, the website, domain, content and accounts are yours.',
  reviewed: '8 December 2026', // shown as "Last reviewed" on pricing, clinics and the case study
  legalReview: needed('lawyer review of this page before launch'),
  permission: needed('Soundrich Hearing written permission, stored'),

  ga4: needed('Google Analytics 4 measurement ID (G-XXXXXXXXXX)'),

  social: [] as { label: string; url: string }[], // add Instagram / LinkedIn here when supplied
  socialMissing: needed('official Instagram and LinkedIn links'),

  founders: [
    {
      name: 'Ganpati Kumar',
      role: 'Full-stack and backend engineering',
      bio: 'Builds web applications and digital products.',
      portfolio: 'https://ganpatikumar.me/',
      photoMissing: needed('founder photo: Ganpati Kumar'),
    },
    {
      name: 'Naresh Suthar',
      role: 'Full-stack development',
      bio: 'Works with Node.js, React and MongoDB.',
      portfolio: 'https://nareshsuthar.me/',
      photoMissing: needed('founder photo: Naresh Suthar'),
    },
    {
      name: 'Sudhanshu Ranjan',
      role: 'Full-stack and backend development',
      bio: 'Builds Django and React applications.',
      portfolio: 'https://modern-portfolio-iota-brown.vercel.app/',
      photoMissing: needed('founder photo: Sudhanshu Ranjan'),
    },
  ],

  client: { name: 'Soundrich Hearing', demoUrl: 'https://soundrichhearingdemo.vercel.app' },
};

// Work shown on /work/ lives in ./projects.ts (same rules: facts only, no invented results).
export { projects, type Project } from './projects';

export const logoLetter = site.name.charAt(0).toLowerCase();
export const auditCta = 'Get a free website audit';
