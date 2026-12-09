// Ad landing pages. One goal per page: send the free-audit form. Facts and prices come from site.ts.
import { site } from '../config/site';
const { prices, hi } = site;
type Lp = {
  slug: string; lang: 'en' | 'hi'; art: 'website' | 'local-seo' | 'google-ads'; kicker: string; h1: string; lede: string; cta: string;
  price: { from: string; unit: string }; priceLabel: string;
  gets: { icon: string; t: string; d: string }[]; steps: { t: string; d: string }[]; stepsTitle: string; getsTitle: string;
  proof: string[]; faqs: { q: string; a: string }[]; title: string; description: string; note: string; formAnchor: string;
};

export const landing: Lp[] = [
  {
    slug: 'business-website', lang: 'en', art: 'website',
    title: `Website design for any business, from ${prices.website.from} | ${site.name}`,
    description: 'A fast, clear website with call and WhatsApp buttons on every page, for shops, services, startups and local businesses. Free audit, fixed price in writing.',
    kicker: 'Website for any business',
    h1: 'A website that makes contacting you the easy next step',
    lede: 'Shop, service, school, startup or practice: most people look you up on a phone first. We build a fast, clear site that turns a visit into a call or a message, and you own it.',
    cta: 'Get a free website audit', price: prices.website, priceLabel: 'Website design, up to five pages',
    getsTitle: 'What you get', stepsTitle: 'How it works',
    gets: [
      { icon: 'phone', t: 'Built for the phone', d: 'Large buttons, readable text and pages that open quickly on a normal connection.' },
      { icon: 'chat', t: 'Call and WhatsApp on every page', d: 'A customer never has to hunt for how to reach you.' },
      { icon: 'search', t: 'Basic SEO included', d: 'Page titles, headings, sitemap and Google Search Console set up.' },
      { icon: 'lock', t: 'You own everything', d: 'Website, domain, content and accounts are yours once paid for.' },
    ],
    steps: [
      { t: 'Send your site or idea', d: 'Use the form. A founder reads it.' },
      { t: 'Get three fixes and a price', d: `In ${site.replyTime}, in writing. No charge.` },
      { t: 'Decide', d: 'Say yes, or keep the fixes and go it alone.' },
    ],
    proof: ['Three founders you can name and message', 'Fixed price in writing before you pay', `${site.supportDays} days of free fixes after launch`, 'No rankings promised, no per-lead fees'],
    faqs: [
      { q: 'How much does a business website cost?', a: `Website design starts from ${prices.website.from} before GST, for up to five pages. You get a fixed price in writing before you pay anything.` },
      { q: 'How long does it take?', a: `Most five-page sites take ${site.timeline} from the day we have your content.` },
      { q: 'Can you promise more customers?', a: 'No. We make it easy to find and contact you, and we report what happened. We never promise rankings or customer numbers.' },
    ],
    note: 'We keep the wording factual and you approve it before launch.', formAnchor: 'audit',
  },
  {
    slug: 'clinic-website', lang: 'en', art: 'website',
    title: `Clinic website design, from ${prices.website.from} | ${site.name}`,
    description: 'A fast clinic website with call and WhatsApp buttons on every page. Free audit, fixed price in writing, you own it.',
    kicker: 'Website for clinics and doctors',
    h1: 'A clinic website that makes calling you the easy next step',
    lede: 'Most patients look you up on a phone. We build a fast, clear site with call and WhatsApp buttons on every page, and you own it.',
    cta: 'Get a free website audit', price: prices.website, priceLabel: 'Website design, up to five pages',
    getsTitle: 'What you get', stepsTitle: 'How it works',
    gets: [
      { icon: 'phone', t: 'Built for the phone', d: 'Large buttons, readable text and pages that open quickly on a normal connection.' },
      { icon: 'chat', t: 'Call and WhatsApp on every page', d: 'A patient never has to hunt for how to reach you.' },
      { icon: 'search', t: 'Basic SEO included', d: 'Page titles, headings, sitemap and Google Search Console set up.' },
      { icon: 'lock', t: 'You own everything', d: 'Website, domain, content and accounts are yours once paid for.' },
    ],
    steps: [
      { t: 'Send your site', d: 'Use the form. A founder reads it.' },
      { t: 'Get three fixes and a price', d: `In ${site.replyTime}, in writing. No charge.` },
      { t: 'Decide', d: 'Say yes, or keep the fixes and go it alone.' },
    ],
    proof: ['Three founders you can name and message', 'Fixed price in writing before you pay', `${site.supportDays} days of free fixes after launch`, 'No rankings promised, no per-patient fees'],
    faqs: [
      { q: 'How much does a clinic website cost?', a: `Website design starts from ${prices.website.from} before GST, for up to five pages. You get a fixed price in writing before you pay anything.` },
      { q: 'How long does it take?', a: `Most five-page sites take ${site.timeline} from the day we have your content.` },
      { q: 'Can you promise more patients?', a: 'No. We make it easy to find and contact you, and we report what happened. We never promise rankings or patient numbers.' },
    ],
    note: 'We keep clinic pages factual: no guaranteed results and no before-and-after claims. You check the final wording.', formAnchor: 'audit',
  },
  {
    slug: 'google-business-profile', lang: 'en', art: 'local-seo',
    title: `Google Business Profile and local SEO, from ${prices.localSeo.from} a month | ${site.name}`,
    description: 'Fix your Google Business Profile, local pages and listings so nearby people can find you. Free audit first.',
    kicker: 'Local SEO',
    h1: 'Be easy to find when someone nearby searches',
    lede: 'We complete your Google Business Profile, build a clear page for each service and make your details match everywhere. You get a short monthly report.',
    cta: 'Get a free website audit', price: prices.localSeo, priceLabel: 'Local SEO, one location, three-month minimum',
    getsTitle: 'What we fix', stepsTitle: 'How it works',
    gets: [
      { icon: 'pin', t: 'A complete Google profile', d: 'Categories, services, hours, photos and description, correct and current.' },
      { icon: 'file', t: 'A page for each service', d: 'Google and visitors see exactly what you offer.' },
      { icon: 'tag', t: 'Matching details everywhere', d: 'The same name, address and phone number across listings.' },
      { icon: 'chart', t: 'A monthly report', d: 'Profile views, calls, direction requests and website visits.' },
    ],
    steps: [
      { t: 'Send your profile or site', d: 'Use the form. A founder reads it.' },
      { t: 'Get the top three fixes', d: `In ${site.replyTime}, in writing. No charge.` },
      { t: 'Decide', d: 'Hire us, or use the fixes yourself.' },
    ],
    proof: ['Three founders you can name and message', 'Flat monthly fee, never a share of ad spend', 'We never write or buy reviews', 'No map position promised'],
    faqs: [
      { q: 'How long until I see a difference?', a: 'Some profile fixes show within weeks. Real movement often takes a few months, and we cannot give a date. The monthly report shows what changed.' },
      { q: 'Do I need a website first?', a: 'It helps, because Google reads your site to understand what you do. If you have none, we suggest starting there.' },
      { q: 'Can you guarantee a top Maps position?', a: 'No, and be careful of anyone who does. We improve what we can control and report honestly.' },
    ],
    note: 'Review rules differ by profession. We make it easy for real customers to leave a review. We never write them or ask on your behalf.', formAnchor: 'audit',
  },
  {
    slug: 'google-ads-for-local-business', lang: 'en', art: 'google-ads',
    title: `Google Ads for local businesses, from ${prices.googleAds.from} a month | ${site.name}`,
    description: 'Search ads in your own account with call and WhatsApp tracking and a monthly report. Flat fee, ad spend goes to Google.',
    kicker: 'Google Ads',
    h1: 'Ads you own, and a report you can read',
    lede: 'We run search ads for people looking for what you offer right now, and show you what each rupee did. The account is yours.',
    cta: 'Get a free website audit', price: prices.googleAds, priceLabel: 'Google Ads management, ad spend extra',
    getsTitle: 'What you get', stepsTitle: 'How it works',
    gets: [
      { icon: 'target', t: 'Search ads in your account', d: 'Built around what people actually type. If you leave, the account stays with you.' },
      { icon: 'phone', t: 'Call and WhatsApp tracking', d: 'See which ads led to contact.' },
      { icon: 'file', t: 'A landing page check', d: 'Advice on what to change so visitors know what to do.' },
      { icon: 'eye', t: 'A plain monthly report', d: 'What you spent, what came in and what we change next.' },
    ],
    steps: [
      { t: 'Tell us your goal and budget', d: 'Use the form. A founder reads it.' },
      { t: 'Get a plan and a price', d: `In ${site.replyTime}, in writing. No charge.` },
      { t: 'Decide', d: 'Go ahead, or keep the plan.' },
    ],
    proof: ['Flat monthly fee, never a share of ad spend', 'You pay Google directly for ad spend', 'The ad account is yours', 'No calls or leads promised'],
    faqs: [
      { q: 'How much should I spend on ads?', a: 'It depends on your area and service. We suggest a starting budget after the audit and adjust once real data comes in. Ad spend is paid to Google, not to us.' },
      { q: 'Will I get a set number of calls?', a: 'We cannot promise a number. Results depend on your area, competition, page and offer. We report what happened.' },
      { q: 'Why a flat fee?', a: 'A percentage rewards spending more. A flat fee lets us give advice that costs you less when that is the right answer.' },
    ],
    note: 'Some businesses, including healthcare, have rules on what ads may say. We follow platform policy and ask you to check your professional body’s rules.', formAnchor: 'audit',
  },
  {
    slug: 'business-website', lang: 'hi', art: 'website',
    title: `किसी भी व्यवसाय की वेबसाइट, ${prices.website.from} से | ${site.name}`,
    description: 'दुकान, सेवा, स्टार्टअप और स्थानीय व्यवसाय के लिए हर पेज पर कॉल और WhatsApp बटन वाली तेज़ वेबसाइट। मुफ़्त ऑडिट, लिखित तय कीमत।',
    kicker: 'हर तरह के व्यवसाय के लिए वेबसाइट',
    h1: 'ऐसी वेबसाइट जो आपसे संपर्क करना आसान बना दे',
    lede: 'दुकान, सेवा, स्कूल, स्टार्टअप या प्रैक्टिस: ज़्यादातर लोग पहले फ़ोन पर आपको खोजते हैं। हम तेज़, साफ़ साइट बनाते हैं जो विज़िट को कॉल या संदेश में बदले, और मालिक आप रहते हैं।',
    cta: 'मुफ़्त वेबसाइट ऑडिट पाएँ', price: prices.website, priceLabel: 'वेबसाइट डिज़ाइन, पाँच पेज तक',
    getsTitle: 'आपको क्या मिलता है', stepsTitle: 'यह कैसे काम करता है',
    gets: [
      { icon: 'phone', t: 'फ़ोन के लिए बनी', d: 'बड़े बटन, पढ़ने लायक अक्षर और ऐसे पेज जो सामान्य कनेक्शन पर जल्दी खुलें।' },
      { icon: 'chat', t: 'हर पेज पर कॉल और WhatsApp', d: 'ग्राहक को संपर्क का तरीका ढूँढना नहीं पड़ता।' },
      { icon: 'search', t: 'बुनियादी SEO शामिल', d: 'पेज शीर्षक, हेडिंग, साइटमैप और Google Search Console सेट।' },
      { icon: 'lock', t: 'सब कुछ आपका', d: 'भुगतान के बाद वेबसाइट, डोमेन, सामग्री और अकाउंट आपके हैं।' },
    ],
    steps: [
      { t: 'अपनी साइट या आइडिया भेजिए', d: 'फ़ॉर्म भरिए। एक संस्थापक पढ़ता है।' },
      { t: 'तीन सुधार और कीमत पाइए', d: `${site.replyTimeHi} में, लिखित में। कोई शुल्क नहीं।` },
      { t: 'फ़ैसला कीजिए', d: 'हाँ कहिए, या सुधार रखकर खुद कीजिए।' },
    ],
    proof: ['तीन संस्थापक जिन्हें आप नाम से जानकर संदेश कर सकते हैं', 'भुगतान से पहले लिखित तय कीमत', `लॉन्च के बाद ${site.supportDays} दिन मुफ़्त सुधार`, 'रैंकिंग का कोई वादा नहीं, प्रति लीड कोई फ़ीस नहीं'],
    faqs: [
      { q: 'किसी व्यवसाय की वेबसाइट की कीमत कितनी है?', a: `वेबसाइट डिज़ाइन ${prices.website.from} से शुरू होता है, GST से पहले, पाँच पेज तक। भुगतान से पहले आपको लिखित तय कीमत मिलती है।` },
      { q: 'इसमें कितना समय लगता है?', a: `ज़्यादातर पाँच पेज की साइट में आपकी सामग्री मिलने के दिन से ${hi.timeline} लगते हैं।` },
      { q: 'क्या आप ज़्यादा ग्राहकों का वादा करते हैं?', a: 'नहीं। हम आपको खोजना और संपर्क करना आसान बनाते हैं और बताते हैं कि क्या हुआ। रैंकिंग या ग्राहकों की संख्या का वादा हम कभी नहीं करते।' },
    ],
    note: 'शब्द तथ्यों पर रखे जाते हैं और लॉन्च से पहले आप उन्हें मंज़ूर करते हैं।', formAnchor: 'audit',
  },
  {
    slug: 'clinic-website', lang: 'hi', art: 'website',
    title: `क्लिनिक की वेबसाइट, ${prices.website.from} से | ${site.name}`,
    description: 'हर पेज पर कॉल और WhatsApp बटन वाली तेज़ क्लिनिक वेबसाइट। मुफ़्त ऑडिट, लिखित तय कीमत, मालिक आप।',
    kicker: 'क्लिनिक और डॉक्टर के लिए वेबसाइट',
    h1: 'ऐसी क्लिनिक वेबसाइट जो आपको कॉल करना आसान बना दे',
    lede: 'ज़्यादातर मरीज़ फ़ोन पर आपको खोजते हैं। हम तेज़, साफ़ साइट बनाते हैं जिसके हर पेज पर कॉल और WhatsApp बटन हों, और मालिक आप रहते हैं।',
    cta: 'मुफ़्त वेबसाइट ऑडिट पाएँ', price: prices.website, priceLabel: 'वेबसाइट डिज़ाइन, पाँच पेज तक',
    getsTitle: 'आपको क्या मिलता है', stepsTitle: 'यह कैसे काम करता है',
    gets: [
      { icon: 'phone', t: 'फ़ोन के लिए बनी', d: 'बड़े बटन, पढ़ने लायक अक्षर और ऐसे पेज जो सामान्य कनेक्शन पर जल्दी खुलें।' },
      { icon: 'chat', t: 'हर पेज पर कॉल और WhatsApp', d: 'मरीज़ को संपर्क का तरीका ढूँढना नहीं पड़ता।' },
      { icon: 'search', t: 'बुनियादी SEO शामिल', d: 'पेज शीर्षक, हेडिंग, साइटमैप और Google Search Console सेट।' },
      { icon: 'lock', t: 'सब कुछ आपका', d: 'भुगतान के बाद वेबसाइट, डोमेन, सामग्री और अकाउंट आपके हैं।' },
    ],
    steps: [
      { t: 'अपनी साइट भेजिए', d: 'फ़ॉर्म भरिए। एक संस्थापक पढ़ता है।' },
      { t: 'तीन सुधार और कीमत पाइए', d: `${site.replyTimeHi} में, लिखित में। कोई शुल्क नहीं।` },
      { t: 'फ़ैसला कीजिए', d: 'हाँ कहिए, या सुधार रखकर खुद कीजिए।' },
    ],
    proof: ['तीन संस्थापक जिन्हें आप नाम से जानकर संदेश कर सकते हैं', 'भुगतान से पहले लिखित तय कीमत', `लॉन्च के बाद ${site.supportDays} दिन मुफ़्त सुधार`, 'रैंकिंग का वादा नहीं, प्रति मरीज़ फ़ीस नहीं'],
    faqs: [
      { q: 'क्लिनिक की वेबसाइट की कीमत कितनी है?', a: `वेबसाइट डिज़ाइन ${prices.website.from} से शुरू होता है, GST से पहले, पाँच पेज तक। कुछ भी चुकाने से पहले आपको लिखित में तय कीमत मिलती है।` },
      { q: 'इसमें कितना समय लगता है?', a: `ज़्यादातर पाँच पेज की साइट में आपकी सामग्री मिलने के दिन से ${hi.timeline} लगते हैं।` },
      { q: 'क्या आप ज़्यादा मरीज़ों का वादा करते हैं?', a: 'नहीं। हम आपको खोजना और संपर्क करना आसान बनाते हैं और जो हुआ उसकी रिपोर्ट देते हैं। हम रैंकिंग या मरीज़ों की संख्या का वादा कभी नहीं करते।' },
    ],
    note: 'हम क्लिनिक के पेज तथ्यों पर रखते हैं: कोई गारंटी वाला नतीजा नहीं और पहले-बाद के दावे नहीं। अंतिम शब्दों की जाँच आप करते हैं।', formAnchor: 'audit',
  },
];
export const lpPath = (p: Lp) => `${p.lang === 'hi' ? '/hi' : ''}/lp/${p.slug}/`;
