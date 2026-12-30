import { site } from '../config/site';
import { services } from '../content/services';
import { topicPages } from '../content/topic-pages';

// A plain-text map of the site for AI assistants (the llms.txt convention). Built from the same config as the pages,
// so prices and facts can never disagree with what visitors see.
const u = (p: string) => `${site.url}${p}`;
const price = (p: { from: string; unit: string }) => `from ${p.from} ${p.unit}`;

export const GET = () => {
  const body = `# ${site.name}

> ${site.name} builds fast, mobile-first websites and sets up local search and Google Ads for businesses of every kind ${site.area}. Founders: ${site.founders.map((f) => f.name).join(', ')}. We reply to every request within ${site.replyTime}.

## Facts
- Services and starting prices, before GST: website design ${price(site.prices.website)}; local SEO ${price(site.prices.localSeo)}; Google Ads management ${price(site.prices.googleAds)} (flat fee, ad spend is paid to Google).
- Websites and software, one-time, starting prices before GST:
${site.websitePlans.map((x) => `  - ${x.name}, from ${x.price}: ${x.en.join('; ')}.`).join('\n')}
- Monthly plans, starting prices before GST:
${site.marketingPlans.map((x) => `  - ${x.name}, from ${x.price} a month${'setup' in x ? ` plus ${x.setup} setup` : ''}: ${x.en.join('; ')}.`).join('\n')}
- Clients outside India are quoted in US dollars: [prices](${u('/pricing/international/')}).
- Payment: ${site.paymentStages}
- Delivery: most five-page sites take ${site.timeline} from the day we receive the content.
- WhatsApp and phone: ${site.whatsapp}
- Email: ${site.email}
- Profiles: ${site.social.map((s) => `[${s.label}](${s.url})`).join(', ')}
- Who we serve: businesses of every kind ${site.area}, remotely: shops, services, startups, clinics and more.
- Free website audit: send a website, get the three fixes that matter most in priority order within ${site.replyTime}.
- Ownership: ${site.ownership}
- What we do not do: promise rankings, leads or patient numbers; write or buy reviews; charge per lead or a share of ad spend.
- Prices last reviewed ${site.reviewed}.

## Pages
- [Website design](${u('/services/website-design/')}): ${services['website-design'].description}
- [Local SEO](${u('/services/local-seo/')}): ${services['local-seo'].description}
- [Google Ads](${u('/services/google-ads/')}): ${services['google-ads'].description}
- [Clinics](${u('/industries/clinics/')}): What a clinic website needs, and a summary of the NMC advertising notice dated 6 October 2026.
- [Clinic websites in ${site.meetCity}](${u('/industries/clinics/delhi/')}): Website design for ${site.meetCity} clinics; the founders meet clients in person there.
- [Clinic website cost](${u('/guides/clinic-website-cost/')}): What each plan includes, what changes the price and the costs people forget.
${topicPages.map((t) => `- [${t.h1}](${u(`/${t.slug}/`)}): ${t.description}`).join('\n')}
- [Pricing](${u('/pricing/')}): Starting prices, other costs and payment terms.
- Plan pages (what is included, what is not, how it runs): ${[...site.websitePlans, ...site.marketingPlans].map((x) => `[${x.name}](${u(`/pricing/${x.slug}/`)})`).join(', ')}.
- Client work: [Soundrich Hearing](${u('/work/soundrich-hearing/')}) (early Google Search Console reading: clicks ${site.client.results.before.clicks} to ${site.client.results.after.clicks}, ${site.client.results.before.dates} against ${site.client.results.after.dates}, with caveats on the page), [Suraj Kumar Waterproofing](${u('/work/suraj-waterproofing/')}), [Scooty Bazaar](${u('/work/scooty-bazaar/')}).
- [Book a call](${u('/book/')}): Request a call with a founder; the time is confirmed on WhatsApp.
- [FAQ](${u('/faq/')}): Short answers on price, time, ownership, local SEO and Google Ads.
- [Our work](${u('/work/')}): Projects built by the three founders, each with a short story of the problem, what was built and where it stands. We show a result only where we have measured it, with its dates and source.
- [Free website audit](${u('/free-audit/')}): Request the audit.
- [About](${u('/about/')}): The founders and how we work.
- [Contact](${u('/contact/')}): How to reach us.
- Hindi (हिन्दी) pages: [Home](${u('/hi/')}), [Website design](${u('/hi/services/website-design/')}), [Local SEO](${u('/hi/services/local-seo/')}), [Google Ads](${u('/hi/services/google-ads/')}), [Pricing](${u('/hi/pricing/')}), [Free audit](${u('/hi/free-audit/')}), [FAQ](${u('/hi/faq/')}). Each plan also has a Hindi page under ${u('/hi/pricing/')}. Same prices and promises as the English pages.
- [Privacy policy](${u('/privacy-policy/')})
- [Terms](${u('/terms/')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
