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
  legalLine: 'Groww-It, operated by Ganpati Kumar, Naresh Suthar and Sudhanshu Ranjan',
  taglineKeywords: ['Websites', 'Local Search', 'Business Growth'], // the three services, shown boxed beside the logo
  area: 'across India',
  areaLong: 'We work with businesses across India, remotely.',
  firstClientCity: 'Delhi',

  phone,
  phoneHref: isNeeded(phone) ? phone : `tel:+${withCode(phone)}`,
  whatsapp,
  whatsappHref: isNeeded(whatsapp) ? whatsapp : `https://wa.me/${withCode(whatsapp)}`,
  turnstileSiteKey: '0x4AAAAAAGnwsg1L8rcFfmgY', // public by design; the secret lives in the Worker
  waLink: (text: string) => `${isNeeded(whatsapp) ? whatsapp : `https://wa.me/${withCode(whatsapp)}`}?text=${encodeURIComponent(text)}`,
  email,
  emailHref: isNeeded(email) ? email : `mailto:${email}`,
  hours: needed('working hours'),
  replyTime: '2 working days',
  replyTimeHi: '2 कार्य-दिवस',

  // Starting prices, before GST. Proposed from competitor research, see docs/plan.md section 1.1.
  prices: {
    website: { from: '₹39,999', unit: 'one-time' },
    localSeo: { from: '₹12,999', unit: 'a month' },
    googleAds: { from: '₹14,999', unit: 'a month, ad spend extra' },
  },
  priceNote: 'Prices are before GST. GST is added where it applies.',
  // Hindi wording of the same facts, for the /hi/ pages. Numbers stay in prices above.
  hi: {
    priceUnits: { website: 'एकमुश्त', localSeo: 'प्रति माह', googleAds: 'प्रति माह, विज्ञापन खर्च अलग' },
    priceNote: 'कीमतें GST से पहले की हैं। जहाँ लागू हो, GST जोड़ा जाता है।',
    ownership: 'हाँ। काम का भुगतान होने के बाद वेबसाइट, डोमेन, सामग्री और अकाउंट आपके हो जाते हैं।',
    reviewed: '8 दिसंबर 2026',
    timeline: 'तीन से चार हफ़्ते',
  },

  // Assumptions to confirm (see docs/plan.md section 8). Change here and every page follows.
  timeline: 'three to four weeks',
  supportDays: 30,
  paymentStages: needed('payment stages, for example half to start and half before launch'),
  ownership: 'Yes. Once you have paid for the work, the website, domain, content and accounts are yours.',
  reviewed: '8 December 2026', // shown as "Last reviewed" on pricing, clinics and the case study
  legalReview: needed('lawyer review of this page before launch'),
  legalUpdated: '9 December 2026', // shown on the privacy policy and terms; change it whenever either page changes
  grievanceOfficer: needed('name of the founder who handles privacy and complaint requests'),
  jurisdiction: needed('city whose courts will hear disputes, for example the founders’ home city'),
  permission: 'Shown with the clinic’s permission.',

  ga4: needed('Google Analytics 4 measurement ID (G-XXXXXXXXXX)'),

  social: [] as { label: string; url: string }[], // add Instagram / LinkedIn here when supplied
  socialMissing: needed('official Instagram and LinkedIn links'),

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
