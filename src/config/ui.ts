import { site } from './site';
// Interface strings for the shared components, English and Hindi. Page copy lives with the pages.
export type Lang = 'en' | 'hi';
export const langOf = (pathname: string): Lang => (pathname.startsWith('/hi/') || pathname === '/hi' ? 'hi' : 'en');
export const home = (l: Lang) => (l === 'hi' ? '/hi/' : '/');

const en = {
  htmlLang: 'en-IN', ogLocale: 'en_IN', skip: 'Skip to main content',
  nav: { home: 'Home', services: 'Services', work: 'Our work', pricing: 'Pricing', faq: 'FAQ', about: 'About', contact: 'Contact', menu: 'Menu', close: 'Close', whatsapp: 'WhatsApp', other: 'हिन्दी', otherLabel: 'यह पेज हिन्दी में पढ़ें' },
  audit: 'Get a free website audit',
  waText: 'Hi, I would like a free website audit. My website or Google profile link: ',
  hrefs: { services: '/#services', work: '/work/', pricing: '/pricing/', faq: '/faq/', book: '/book/', about: '/about/', contact: '/contact/', audit: '/free-audit/', privacy: '/privacy-policy/', terms: '/terms/', clinics: '/industries/clinics/' },
  crumbHome: 'Home',
  footer: { blurb: 'Websites, web apps, local search and Google Ads for businesses of every kind.', services: 'Services', company: 'Company', talk: 'Talk to us', chat: 'Chat on WhatsApp', book: 'Book a call', waCall: 'Hi, I would like to book a call about my website. A good time for me: ', waLabel: 'WhatsApp', reply: (t: string) => `We reply within ${t}.`, privacy: 'Privacy policy', terms: 'Terms', analytics: 'Analytics choice', websiteDesign: 'Website design', localSeo: 'Local SEO', googleAds: 'Google Ads', clinics: 'For clinics' },
  cta: { title: 'Find out what to fix first', text: (t: string) => `Send us your website and we will reply with the three fixes that matter most within ${t}.`, or: 'or message us on WhatsApp' },
  sticky: { label: 'Quick actions', form: 'Form' },
  faq: { title: 'Questions, answered', lead: 'Straight answers on price, time, ownership and what we can and cannot promise.', more: 'More questions', still: 'Still have a question?', person: 'A founder will follow up.', msg: 'Message us on WhatsApp' },
  consent: { label: 'Analytics choice', text: 'May we use Google Analytics to count visits and button taps? It stays off unless you say yes, and it never sees what you type in a form.', yes: 'Yes, count my visit', no: 'No thanks' },
  form: {
    label: 'Free website audit request', kicker: 'Free website audit', h: "Send us your website. We'll tell you what to fix first.",
    intro: (t: string) => `You get the three fixes that matter most in priority order, from a person. We reply within ${t}.`,
    name: 'Your name', wa: 'WhatsApp number', site: 'Website or Google profile link', siteHint: 'No website yet? Type "no website" and add your Google profile link below.',
    problem: 'What is the biggest problem right now?', problemPh: "For example: not enough calls, people can't find us on Google, the site is slow on phones",
    honeypot: 'Leave this blank', consent: 'I agree that {name} may use these details to reply to my request, as set out in the', privacyLink: 'privacy policy', consentEnd: '. I can withdraw this at any time.',
    privacy: 'We use your details only to reply to this request and delete them after 12 months. Please do not put patient details in the form.',
    sending: 'Sending…', sent: 'Sent. Taking you to the next step…', failed: 'Something went wrong. Your text is still here.', network: 'We could not reach the server. Your text is still here. Please try again.', waLink: 'Message us on WhatsApp', check: 'Please check this field.',
  },
  audit_cta: 'Get a free website audit',
  book: {
    label: 'Book a call', kicker: 'Book a call', h: 'Pick a day and time for a call.', intro: (t: string) => `Tell us when suits you. We confirm the time with you on WhatsApp within ${t}.`,
    topic: 'What is the call about?', topics: { website: 'A new website or redesign', 'local-seo': 'Local SEO and Google Maps', 'google-ads': 'Google Ads', 'not-sure': 'Not sure yet' },
    date: 'Preferred date', slot: 'Preferred time', slots: { morning: 'Morning', afternoon: 'Afternoon', evening: 'Evening' }, siteOpt: 'Website or Google profile link (optional)',
    note: 'Anything we should know? (optional)', notePh: 'For example: I run a shop in Jaipur and want orders on WhatsApp', submit: 'Request this call',
    privacy: 'We use your details only to arrange this call and delete them after 12 months.', hint: 'This is a request. The time is confirmed once we reply on WhatsApp.',
    sentWa: 'Request saved. Opening WhatsApp so you can send us the details…',
    msg: 'Hi, I have just requested a call on the {name} website. Name: {nm}. Date: {date}. Time: {slot}. About: {topic}. Please confirm the time.',
    thanksH: 'Thank you. Your call request is in.', thanksP: 'We confirm the time with you on WhatsApp. If WhatsApp did not open, message us there and mention your name and date.',
  },
};

const hi: typeof en = {
  htmlLang: 'hi-IN', ogLocale: 'hi_IN', skip: 'मुख्य सामग्री पर जाएँ',
  nav: { home: 'होम', services: 'सेवाएँ', work: 'हमारा काम', pricing: 'कीमतें', faq: 'सवाल', about: 'हमारे बारे में', contact: 'संपर्क', menu: 'मेन्यू', close: 'बंद करें', whatsapp: 'WhatsApp', other: 'English', otherLabel: 'Read this page in English' },
  audit: 'मुफ़्त वेबसाइट ऑडिट पाएँ',
  waText: 'नमस्ते, मुझे मुफ़्त वेबसाइट ऑडिट चाहिए। मेरी वेबसाइट या Google प्रोफ़ाइल का लिंक: ',
  hrefs: { services: '/hi/#services', work: '/work/', pricing: '/hi/pricing/', faq: '/hi/faq/', book: '/hi/book/', about: '/about/', contact: '/contact/', audit: '/hi/free-audit/', privacy: '/privacy-policy/', terms: '/terms/', clinics: '/industries/clinics/' },
  crumbHome: 'होम',
  footer: { blurb: 'हर तरह के व्यवसाय के लिए वेबसाइट, वेब ऐप, लोकल सर्च और Google Ads।', services: 'सेवाएँ', company: 'कंपनी', talk: 'हमसे बात करें', chat: 'WhatsApp पर बात करें', book: 'कॉल बुक करें', waCall: 'नमस्ते, मैं अपनी वेबसाइट के बारे में एक कॉल बुक करना चाहता/चाहती हूँ। मेरे लिए सही समय: ', waLabel: 'WhatsApp', reply: (t: string) => `हम ${t} के भीतर जवाब देते हैं।`, privacy: 'प्राइवेसी पॉलिसी (अंग्रेज़ी)', terms: 'शर्तें (अंग्रेज़ी)', analytics: 'एनालिटिक्स विकल्प', websiteDesign: 'वेबसाइट डिज़ाइन', localSeo: 'लोकल SEO', googleAds: 'गूगल विज्ञापन', clinics: 'क्लिनिक के लिए' },
  cta: { title: 'पहले क्या ठीक करना है, जानिए', text: (t: string) => `अपनी वेबसाइट भेजिए। हम ${t} के भीतर सबसे ज़रूरी तीन सुधार बताएँगे।`, or: 'या WhatsApp पर संदेश भेजिए' },
  sticky: { label: 'त्वरित विकल्प', form: 'फ़ॉर्म' },
  faq: { title: 'आपके सवाल, सीधे जवाब', lead: 'कीमत, समय, मालिकाना हक़ और हम क्या वादा कर सकते हैं और क्या नहीं, इन पर सीधे जवाब।', more: 'और सवाल देखें', still: 'कोई और सवाल है?', person: 'एक संस्थापक आपसे बात करेंगे।', msg: 'WhatsApp पर संदेश भेजें' },
  consent: { label: 'एनालिटिक्स विकल्प', text: 'क्या हम विज़िट और बटन टैप गिनने के लिए Google Analytics इस्तेमाल कर सकते हैं? आपकी हाँ के बिना यह बंद रहता है, और फ़ॉर्म में आप जो लिखते हैं वह इसे कभी नहीं दिखता।', yes: 'हाँ, मेरी विज़िट गिनें', no: 'नहीं, धन्यवाद' },
  form: {
    label: 'मुफ़्त वेबसाइट ऑडिट का अनुरोध', kicker: 'मुफ़्त वेबसाइट ऑडिट', h: 'अपनी वेबसाइट भेजिए। हम बताएँगे कि पहले क्या ठीक करें।',
    intro: (t: string) => `आपको प्राथमिकता के क्रम में सबसे ज़रूरी तीन सुधार मिलेंगे, किसी इंसान से। हम ${t} के भीतर जवाब देते हैं।`,
    name: 'आपका नाम', wa: 'WhatsApp नंबर', site: 'वेबसाइट या Google प्रोफ़ाइल का लिंक', siteHint: 'अभी वेबसाइट नहीं है? "no website" लिखिए और नीचे अपना Google प्रोफ़ाइल लिंक जोड़िए।',
    problem: 'अभी सबसे बड़ी समस्या क्या है?', problemPh: 'जैसे: कॉल कम आते हैं, Google पर हम नहीं मिलते, फ़ोन पर साइट धीमी चलती है',
    honeypot: 'इसे खाली छोड़ें', consent: 'मैं सहमत हूँ कि {name} मेरे अनुरोध का जवाब देने के लिए ये जानकारी इस्तेमाल कर सकता है, जैसा', privacyLink: 'प्राइवेसी पॉलिसी (अंग्रेज़ी)', consentEnd: ' में लिखा है। मैं यह सहमति कभी भी वापस ले सकता/सकती हूँ।',
    privacy: 'हम आपकी जानकारी सिर्फ़ इस अनुरोध का जवाब देने के लिए इस्तेमाल करते हैं और 12 महीने बाद मिटा देते हैं। कृपया फ़ॉर्म में मरीज़ों की जानकारी न लिखें।',
    sending: 'भेज रहे हैं…', sent: 'भेज दिया गया। अगले पेज पर ले जा रहे हैं…', failed: 'कुछ गड़बड़ हो गई। आपका लिखा हुआ यहीं है।', network: 'सर्वर तक नहीं पहुँच सके। आपका लिखा हुआ यहीं है। कृपया दोबारा कोशिश करें।', waLink: 'WhatsApp पर संदेश भेजें', check: 'कृपया यह फ़ील्ड जाँचें।',
  },
  audit_cta: 'मुफ़्त वेबसाइट ऑडिट पाएँ',
  book: {
    label: 'कॉल बुक करें', kicker: 'कॉल बुक करें', h: 'कॉल के लिए दिन और समय चुनिए।', intro: (t: string) => `आपको कब सुविधा है, बताइए। हम ${t} के भीतर WhatsApp पर समय पक्का करते हैं।`,
    topic: 'कॉल किस बारे में है?', topics: { website: 'नई वेबसाइट या रीडिज़ाइन', 'local-seo': 'लोकल SEO और गूगल मैप', 'google-ads': 'Google Ads', 'not-sure': 'अभी पक्का नहीं' },
    date: 'पसंदीदा तारीख़', slot: 'पसंदीदा समय', slots: { morning: 'सुबह', afternoon: 'दोपहर', evening: 'शाम' }, siteOpt: 'वेबसाइट या Google प्रोफ़ाइल का लिंक (वैकल्पिक)',
    note: 'कुछ और बताना चाहें तो (वैकल्पिक)', notePh: 'जैसे: मेरी जयपुर में दुकान है और मुझे WhatsApp पर ऑर्डर चाहिए', submit: 'यह कॉल माँगें',
    privacy: 'हम आपकी जानकारी सिर्फ़ इस कॉल का इंतज़ाम करने के लिए इस्तेमाल करते हैं और 12 महीने बाद मिटा देते हैं।', hint: 'यह एक अनुरोध है। समय तब पक्का होता है जब हम WhatsApp पर जवाब दें।',
    sentWa: 'अनुरोध सहेज लिया। WhatsApp खुल रहा है ताकि आप हमें जानकारी भेज सकें…',
    msg: 'नमस्ते, मैंने अभी {name} की वेबसाइट पर कॉल के लिए अनुरोध किया है। नाम: {nm}। तारीख़: {date}। समय: {slot}। विषय: {topic}। कृपया समय पक्का कीजिए।',
    thanksH: 'धन्यवाद। आपका कॉल अनुरोध मिल गया।', thanksP: 'हम WhatsApp पर समय पक्का करेंगे। अगर WhatsApp नहीं खुला, तो वहाँ हमें अपना नाम और तारीख़ बताकर संदेश भेजिए।',
  },
};

export const ui = (l: Lang) => (l === 'hi' ? hi : en);

// What a visitor is likely asking about, by page: [path pattern, English, Hindi]. First match wins.
const topics: [RegExp, string, string][] = [
  [/clinics\/delhi\//, 'a website for my clinic in Delhi', 'दिल्ली में मेरे क्लिनिक की वेबसाइट'],
  [/clinics\/hearing\//, 'a website for my hearing clinic', 'मेरे हियरिंग क्लिनिक की वेबसाइट'],
  [/clinics\/dental\//, 'a website for my dental clinic', 'मेरे डेंटल क्लिनिक की वेबसाइट'],
  [/clinics\/physiotherapy\//, 'a website for my physiotherapy clinic', 'मेरे फ़िज़ियोथेरेपी क्लिनिक की वेबसाइट'],
  [/clinic-website-cost/, 'the cost of a clinic website', 'क्लिनिक वेबसाइट की कीमत'],
  [/not-showing-on-google/, 'my business not showing on Google', 'Google पर मेरा व्यवसाय न दिखने'],
  [/industries\/tourism\//, 'a tourism or travel app', 'एक टूरिज़्म या ट्रैवल ऐप'],
  [/industries\/healthcare\//, 'healthcare software or a clinic website', 'हेल्थकेयर सॉफ़्टवेयर या क्लिनिक वेबसाइट'],
  [/industries\/ecommerce\//, 'an online store or marketplace', 'ऑनलाइन स्टोर या मार्केटप्लेस'],
  [/industries\/logistics\//, 'logistics or fleet software', 'लॉजिस्टिक्स या फ्लीट सॉफ़्टवेयर'],
  [/industries\/hr-payroll\//, 'HR and payroll software', 'HR और पेरोल सॉफ़्टवेयर'],
  [/aesthetic-website-design/, 'an aesthetic website for my business', 'मेरे व्यवसाय की एक सुंदर वेबसाइट'],
  [/website-design-noida/, 'a website for my business in Noida', 'नोएडा में मेरे व्यवसाय की वेबसाइट'],
  [/website-design-delhi/, 'a website for my business in Delhi', 'दिल्ली में मेरे व्यवसाय की वेबसाइट'],
  [/website-design-from-india/, 'a website for my business outside India', 'भारत के बाहर मेरे व्यवसाय की वेबसाइट'],
  [/industries\/clinics\//, 'a website for my clinic', 'मेरे क्लिनिक की वेबसाइट'],
  [/services\/website-design\//, 'website design', 'वेबसाइट डिज़ाइन'],
  [/services\/local-seo\//, 'local SEO and my Google Business Profile', 'लोकल SEO और मेरी Google Business Profile'],
  [/services\/google-ads\//, 'Google Ads', 'Google Ads'],
  [/\/pricing\//, 'your plans and prices', 'आपके प्लान और कीमतें'],
  [/work\/soundrich-hearing\//, 'a clinic website like the Soundrich Hearing one', 'Soundrich Hearing जैसी क्लिनिक वेबसाइट'],
  [/\/work\/./, 'building something like the project on this page', 'इस पेज जैसा प्रोजेक्ट बनवाने'],
  [/\/work\//, 'a project like the ones on your work page', 'आपके काम जैसा प्रोजेक्ट'],
  [/\/book\//, 'booking a call', 'कॉल बुक करने'],
  [/privacy-policy/, 'your privacy policy', 'आपकी प्राइवेसी पॉलिसी'],
  [/\/terms\//, 'your terms', 'आपकी शर्तें'],
];
const topicOf = (path: string, lang: Lang) => topics.find(([re]) => re.test(path))?.[lang === 'hi' ? 2 : 1];

/** WhatsApp link whose first message matches the page, and the FAQ card, it was tapped on. */
export const waHere = (path: string, spot?: 'faq') => {
  const lang = langOf(path), topic = topicOf(path, lang);
  if (path.includes('thank-you')) return site.waLink('Hi, I have just sent a request on your website.');
  if (lang === 'hi') return site.waLink(spot === 'faq' ? `नमस्ते, ${topic ? `${topic} के बारे में ` : ''}मेरा एक सवाल है।` : topic ? `नमस्ते, मुझे ${topic} के बारे में बात करनी है।` : 'नमस्ते, मैंने आपकी वेबसाइट देखी। मुझे अपने व्यवसाय के बारे में बात करनी है।');
  return site.waLink(spot === 'faq' ? `Hi, I have a question${topic ? ` about ${topic}` : ''}.` : topic ? `Hi, I would like to talk about ${topic}.` : 'Hi, I found your website and would like to talk about my business.');
};

/** WhatsApp link that opens with the audit request already typed, naming the page's topic. */
export const auditWa = (lang: Lang, path = '') => {
  const topic = topicOf(path, lang);
  return site.waLink(ui(lang).waText + (topic ? `\n${lang === 'hi' ? 'विषय' : 'About'}: ${topic}` : ''));
};

// Picture and tag for each plan: [illustration, English tag, Hindi tag]. Used by the price cards and the plan pages.
export const planLook = {
  'starter-site': ['website', 'Website', 'वेबसाइट'], 'business-site': ['versus', 'Website', 'वेबसाइट'], 'business-seo': ['found', 'Website + SEO', 'वेबसाइट + SEO'],
  'online-store': ['store', 'Store', 'स्टोर'], 'b2b-catalogue': ['catalogue', 'B2B', 'B2B'], 'web-app': ['webapp', 'Software', 'सॉफ़्टवेयर'],
  'website-care': ['care', 'Care', 'देखभाल'], 'lead-follow-up': ['follow', 'Follow-up', 'फ़ॉलो-अप'], 'local-seo': ['local-seo', 'Search', 'सर्च'],
  'ads-management': ['google-ads', 'Ads', 'विज्ञापन'], 'full-marketing': ['full', 'Marketing', 'मार्केटिंग'],
} as Record<string, [any, string, string]>;
