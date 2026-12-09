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

// Work shown on /work/. Facts come from each founder's own portfolio; no results are claimed.
// kind: 'client' = paid client project, 'build' = founder build. Add a project here and its page appears.
export type Project = {
  slug: string; title: string; kind: 'client' | 'build'; badge: string; founders: string[]; art: string; tone: 'c' | 'y' | 't';
  line: string; problem: string; built: string[]; stack: string[]; status: string; href?: string;
};
export const projects: Project[] = [
  {
    slug: 'soundrich-hearing', title: 'Soundrich Hearing', kind: 'client', badge: 'Client project', founders: ['Ganpati Kumar'], art: 'hearing', tone: 'y',
    line: 'A hearing clinic website, rebuilt around the visitor’s first question.', href: '/work/soundrich-hearing/',
    problem: '', built: [], stack: ['Astro', 'Web design'], status: 'Redesign in progress',
  },
  {
    slug: 'tulsi-interior', title: 'Tulsi Interior', kind: 'build', badge: 'Founder build', founders: ['Naresh Suthar'], art: 'interior', tone: 'c',
    line: 'A fast web app for an interior design service: portfolio, estimates and PDF export.',
    problem: 'Interior design businesses need to show their work and give clients an estimate without a back-and-forth.',
    built: ['An interactive portfolio showcase for completed work.', 'Client estimates that export as a PDF.', 'A Vite and React build tuned for speed.'],
    stack: ['React', 'Vite', 'PDF export'], status: 'Built and deployed by Naresh.',
  },
  {
    slug: 'healthcare-plus', title: 'healthcare+', kind: 'build', badge: 'Founder build', founders: ['Sudhanshu Ranjan'], art: 'clinic', tone: 't',
    line: 'A hospital workflow system for doctors, patients and admin staff.',
    problem: 'In a hospital, patients, doctors and admin staff each need a different view of the same appointments, bills and prescriptions.',
    built: ['Role-based access for doctors, patients and admin staff.', 'Smart appointment booking and digital prescriptions with medicine reminders.', 'Transparent billing and lab testing.', 'Emergency ambulance dispatch using first-come-first-served scheduling.'],
    stack: ['Django REST Framework', 'React', 'SQLite'], status: 'Built by Sudhanshu as a portfolio project.',
  },
  {
    slug: 'levo-fleet', title: 'LEVO', kind: 'build', badge: 'Founder build', founders: ['Ganpati Kumar', 'Naresh Suthar'], art: 'fleet', tone: 'y',
    line: 'A fleet and logistics operations platform with a strict dispatch engine.',
    problem: 'Fleet operations break when two people dispatch the same vehicle or driver at once, or when bad weather is noticed too late.',
    built: ['A nine-rule dispatch engine that checks every trip atomically, so double bookings cannot happen.', 'Weather risk checks on every active trip, by the hour.', 'Maintenance events created automatically when a trip completes.', 'Four user roles and more than 40 endpoints.'],
    stack: ['Node.js', 'Express', 'Prisma', 'React'], status: 'Built by Ganpati and Naresh.',
  },
  {
    slug: 'peoplepay360', title: 'PeoplePay360', kind: 'build', badge: 'Hackathon finalist', founders: ['Ganpati Kumar'], art: 'payroll', tone: 'c',
    line: 'An HR and payroll engine that can explain why a salary changed.',
    problem: 'Employees rarely understand why this month’s payslip differs from last month’s.',
    built: ['Five roles with their own access, from admin to employee.', 'A payslip comparison that answers “why did my salary change?”.', 'A database rule that stops two contracts overlapping for one person.'],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'React'], status: 'Finalist at the Odoo Hackathon 2026.',
  },
  {
    slug: 'office-management', title: 'Office Management System', kind: 'build', badge: 'Founder build', founders: ['Sudhanshu Ranjan'], art: 'office', tone: 't',
    line: 'A web app that automates office administration and employee records.',
    problem: 'Office admin run on spreadsheets and chat messages gets lost and goes out of date.',
    built: ['Secure create, read, update and delete for employee and office records.', 'Relational data handled cleanly in PostgreSQL.', 'Automated business rules, with records that update in real time.'],
    stack: ['Django', 'PostgreSQL', 'Bootstrap'], status: 'Built by Sudhanshu as a portfolio project.',
  },
  {
    slug: 'b-cart-erp', title: 'B-Cart Manufacturing ERP', kind: 'build', badge: 'Founder build', founders: ['Naresh Suthar'], art: 'erp', tone: 'y',
    line: 'A workflow system that follows an order from sale to stock ledger.',
    problem: 'A manufacturer needs to know, at every step, what was sold, what is reserved and what is actually in stock.',
    built: ['The full order path: sales order, inventory reservation, manufacturing order, work orders, then the stock ledger.', 'An immutable stock ledger that records every movement.', 'A 22-table relational model designed before any screen.', 'Login with roles, and moving-average costing.'],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'React'], status: 'Built by Naresh.',
  },
  {
    slug: 'sidcup-golf', title: 'Sidcup Family Golf', kind: 'build', badge: 'Frontend study', founders: ['Sudhanshu Ranjan'], art: 'golf', tone: 'c',
    line: 'An animation-rich frontend rebuilt for phones and desktops.',
    problem: 'A visually rich site is easy to make slow or broken on a phone. This build practises doing both well.',
    built: ['Smooth scroll-triggered animation with GSAP.', 'A responsive layout for desktop and mobile.'],
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'], status: 'A frontend practice rebuild, not a client site.',
  },
];

export const logoLetter = site.name.charAt(0).toLowerCase();
export const auditCta = 'Get a free website audit';
