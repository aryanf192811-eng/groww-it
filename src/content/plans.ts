// What each plan leaves out, how it runs and what we need, for the plan pages. Prices and inclusions stay in site.ts.
import { site } from '../config/site';
import { services } from './services';

type Step = { t: string; you: string; get: string };
export interface PlanDetail { notIncluded: string[]; steps: Step[]; needs: string[] }

const web = services['website-design'];
const seo = services['local-seo'];
const ads = services['google-ads'];
const siteExtras = ['Domain, hosting and paid tools, billed at actual cost', 'Photography or video shoots', 'Long-form writing. We shape the words you give us.', 'Pages in Hindi or other languages, quoted separately'];
const noRank = 'Any promise of a ranking, or of a number of calls or customers';
const webNeeds = web.needs.map((n) => (n === 'Doctor or team details' ? 'Team details' : n));
const monthly = (start: Step): Step[] => [
  start,
  { t: 'Set up', you: 'Give us the access we ask for.', get: 'Accounts in your name, set up and checked.' },
  { t: 'Every month', you: 'Send changes and answer our questions.', get: 'The work listed above, done and noted.' },
  { t: 'Stop or change', you: 'Tell us in writing.', get: 'Your accounts and files stay with you.' },
];

export const planDetails: Record<string, PlanDetail> = {
  'starter-site': { notIncluded: ['A design made from scratch (see Business)', 'More than five pages', 'Online payments, a store or logins', ...siteExtras], steps: web.steps, needs: webNeeds },
  'business-site': { notIncluded: ['Full SEO and Google Business Profile setup (see Business + SEO)', 'A product cart (see Online store)', 'Logins or a database (see Web app)', ...siteExtras], steps: web.steps, needs: webNeeds },
  'business-seo': { notIncluded: ['Monthly SEO work after launch (see Local SEO)', 'Paid ads', 'A product cart, logins or a database', noRank, ...siteExtras], steps: web.steps, needs: webNeeds },
  'online-store': { notIncluded: ['Payment gateway charges, which the provider bills you', 'Entering a large product list, quoted separately', 'Delivery or courier integrations, quoted separately', 'Paid ads', ...siteExtras], steps: web.steps, needs: ['Your product list with prices', 'Product photos', 'A payment gateway account in your name', 'Delivery and return rules', 'Access to your domain'] },
  'b2b-catalogue': { notIncluded: ['Online payment or a cart (see Online store)', 'Links to your stock or accounting software, quoted separately', 'Entering a large catalogue, quoted separately', ...siteExtras], steps: web.steps, needs: ['Your product list and specifications', 'Product photos or drawings', 'What a quote request must ask', 'Who receives enquiries', 'Access to your domain'] },
  'web-app': { notIncluded: ['Anything outside the written scope, which we quote first', 'Hosting, database and third-party service charges', 'Mobile apps in the app stores, quoted separately', 'Ongoing changes after the free fix period (see Website care)'],
    steps: [
      { t: 'Scope', you: 'Walk us through the work the app should do.', get: 'A written scope, price and dates.' },
      { t: 'Screens and data', you: 'Check the screens and the rules behind them.', get: 'An agreed plan before building.' },
      { t: 'Build in parts', you: 'Try each part and tell us what is wrong.', get: 'Working versions you can open.' },
      { t: 'Launch and hand over', you: 'Give us access where it will run.', get: `The app live, a handover session and ${site.supportDays} days of free fixes.` },
    ], needs: ['One person who can decide', 'The steps your team follows today', 'Sample data', 'Who may see and change what'] },
  'website-care': { notIncluded: ['New pages or features, quoted first', 'A redesign', 'SEO work (see Local SEO)', 'Hosting and domain charges'], steps: monthly({ t: 'Check', you: 'Share your site and logins.', get: 'A note of anything that needs fixing first.' }), needs: ['Access to your website and hosting', 'Who can ask for changes'] },
  'lead-follow-up': { notIncluded: ['Meta’s WhatsApp message fees, billed to you', 'Fees of any messaging provider', 'Buying contact lists or messaging people who did not ask', 'A full CRM (see Web app)'], steps: monthly({ t: 'Plan the messages', you: 'Tell us how you follow up today.', get: 'The messages and timing, for your approval.' }), needs: ['A WhatsApp number for the business', 'A Meta business account in your name', 'The messages you want to send', 'Who should get alerts'] },
  'local-seo': { notIncluded: seo.notIncluded, steps: seo.steps, needs: seo.needs },
  'ads-management': { notIncluded: ads.notIncluded, steps: ads.steps, needs: ads.needs },
  'full-marketing': { notIncluded: ['Ad spend, paid directly to Google and Meta', 'Social media management', 'Video shoots', noRank], steps: monthly({ t: 'Audit and plan', you: 'Tell us your goal and budget.', get: 'A written plan and a quote.' }), needs: ['A monthly ad budget', 'Access to your website and profiles', 'Your services and the areas you serve', 'What a good enquiry looks like'] },
};
