import { site, abroad, taxNote } from '../config/site';

const { prices, hi } = site;

export const faqsEn = [
  { q: 'How much does a website cost?', a: `Website design starts from ${prices.website.from}, ${taxNote.en}. Bigger plans add payments, full SEO or a backend, and Hindi pages cost extra. You get a written price before we start, and the same pricing is on our pricing page.` },
  { q: 'How long does a project take?', a: `Most five-page sites take ${site.timeline} from the day we receive your content. Delays almost always come from waiting for content, not from the build.` },
  { q: 'Will I own my website?', a: 'Yes. Once you have paid for the work, the website, domain, content and accounts are yours.' },
  { q: 'Do you support the site after launch?', a: 'Yes. For 30 days after launch we fix anything we built that breaks, at no charge. After that you can pay per change or take a monthly care plan.' },
  { q: 'Can you guarantee Google rankings?', a: 'No. Nobody outside Google controls its rankings. We can fix technical problems, improve your pages and profile, and show you what changed.' },
  { q: 'What do I get in the free audit?', a: `the three fixes that matter most for your website or Google profile, in priority order, written by a person. We reply within ${site.replyTime}. There is no charge and no obligation to hire us.` },
  { q: 'How do we talk to each other?', a: 'On WhatsApp. It is our direct line to the founders, not a ticket queue. So you are not left waiting, our AI assistant may greet you first, and a founder takes it from there. Use the WhatsApp button on any page, or send the audit form and we will message you.' },
  { q: abroad ? 'Do the prices include tax?' : 'Is GST added to the prices?', a: `${abroad ? 'No' : 'Yes'}. ${site.priceNote} You see the full amount in writing before you pay anything.` },
  { q: 'Do I pay Google for ads, or you?', a: 'You pay Google directly for ad spend, from your own account. Our fee is a flat monthly amount for setting up, running and reporting on the ads. We never take a cut of your ad spend.' },
  { q: 'I already have a website. Can you improve it?', a: 'Yes. Send it with the audit form and we will tell you what to fix first. Sometimes a few fixes are enough, and we will say so instead of selling you a new site.' },
  { q: 'Do you work with businesses outside my city?', a: `Yes. We work remotely with businesses ${site.area}, so you do not need to be in the same city as us. Everything happens over WhatsApp, calls and shared documents.` },
  { q: 'What do you need from me to start?', a: 'Your website or Google profile link, a short description of the problem you want solved, and a WhatsApp number. For a new website we also ask for your photos, services and contact details, and we help you collect them.' },
  { q: 'What happens to the details I send?', a: 'We use them only to reply to your request. We keep them for up to 12 months and then delete them. Read the privacy policy for the full detail.' },
  { q: 'Which kinds of business do you work with?', a: `Any kind. Shops, clinics, salons, restaurants, coaching centres, service firms and startups ${site.area}. We also build web apps and internal tools, as our work page shows.` },
];

export const faqsHi = [
  { q: 'वेबसाइट की कीमत कितनी है?', a: `वेबसाइट डिज़ाइन ${prices.website.from} से शुरू होता है, ${taxNote.hi}। बड़े प्लान में पेमेंट, पूरा SEO या बैकएंड जुड़ता है, और हिन्दी पेज की कीमत अलग है। काम शुरू करने से पहले आपको लिखित कीमत मिलती है।` },
  { q: 'एक प्रोजेक्ट में कितना समय लगता है?', a: `ज़्यादातर पाँच पेज की साइट में आपकी सामग्री मिलने के दिन से ${hi.timeline} लगते हैं। देरी लगभग हमेशा सामग्री का इंतज़ार करने से होती है, निर्माण से नहीं।` },
  { q: 'क्या वेबसाइट का मालिक मैं रहूँगा?', a: hi.ownership },
  { q: 'लॉन्च के बाद क्या आप सहायता देते हैं?', a: `हाँ। लॉन्च के बाद ${site.supportDays} दिन तक हमारी बनाई कोई भी चीज़ खराब हो तो हम मुफ़्त ठीक करते हैं। उसके बाद आप हर बदलाव के हिसाब से भुगतान कर सकते हैं या मासिक केयर प्लान ले सकते हैं।` },
  { q: 'क्या आप Google रैंकिंग की गारंटी देते हैं?', a: 'नहीं। Google की रैंकिंग पर Google के सिवा किसी का नियंत्रण नहीं है। हम तकनीकी कमियाँ ठीक कर सकते हैं, आपके पेज और प्रोफ़ाइल बेहतर बना सकते हैं और दिखा सकते हैं कि क्या बदला।' },
  { q: 'मुफ़्त ऑडिट में क्या मिलता है?', a: `आपकी वेबसाइट या Google प्रोफ़ाइल के सबसे ज़रूरी तीन सुधार, प्राथमिकता के क्रम में, किसी इंसान के लिखे हुए। हम ${site.replyTimeHi} के भीतर जवाब देते हैं। कोई शुल्क नहीं और हमें चुनना ज़रूरी नहीं।` },
  { q: 'हम बात कैसे करेंगे?', a: 'WhatsApp पर। यह संस्थापकों तक हमारी सीधी लाइन है, टिकट की कतार नहीं। आपको इंतज़ार न करना पड़े, इसलिए पहले हमारा AI सहायक आपका स्वागत कर सकता है, फिर आगे की बात संस्थापक करते हैं। किसी भी पेज पर WhatsApp बटन दबाइए, या ऑडिट फ़ॉर्म भेजिए, हम आपको संदेश करेंगे।' },
  { q: abroad ? 'क्या कीमतों में टैक्स शामिल है?' : 'क्या कीमतों में GST जुड़ता है?', a: `${abroad ? 'नहीं।' : 'हाँ।'} ${hi.priceNote} कुछ भी चुकाने से पहले आपको पूरी रकम लिखित में दिखती है।` },
  { q: 'विज्ञापन का पैसा Google को देना होगा या आपको?', a: 'विज्ञापन का खर्च आप सीधे अपने अकाउंट से Google को देते हैं। हमारी फ़ीस विज्ञापन लगाने, चलाने और रिपोर्ट देने की तय मासिक रकम है। हम आपके विज्ञापन खर्च का कोई हिस्सा नहीं लेते।' },
  { q: 'मेरी वेबसाइट पहले से है। क्या आप उसे सुधार सकते हैं?', a: 'हाँ। ऑडिट फ़ॉर्म के साथ उसे भेजिए, हम बताएँगे कि पहले क्या ठीक करना है। कई बार कुछ सुधार ही काफ़ी होते हैं, और हम नई साइट बेचने के बजाय यही बता देते हैं।' },
  { q: 'क्या आप मेरे शहर के बाहर के व्यवसायों के साथ काम करते हैं?', a: 'हाँ। हम भारत और विदेश के व्यवसायों के साथ दूर से काम करते हैं, इसलिए आपको हमारे शहर में होने की ज़रूरत नहीं। सब कुछ WhatsApp, कॉल और साझा दस्तावेज़ों से होता है।' },
  { q: 'शुरू करने के लिए आपको मुझसे क्या चाहिए?', a: 'आपकी वेबसाइट या Google प्रोफ़ाइल का लिंक, जो समस्या सुलझानी है उसका छोटा विवरण, और एक WhatsApp नंबर। नई वेबसाइट के लिए हम आपकी तस्वीरें, सेवाएँ और संपर्क जानकारी भी माँगते हैं, और इकट्ठा करने में मदद करते हैं।' },
  { q: 'मैं जो जानकारी भेजता हूँ उसका क्या होता है?', a: 'हम उसे सिर्फ़ आपके अनुरोध का जवाब देने के लिए इस्तेमाल करते हैं। उसे 12 महीने तक रखते हैं और फिर मिटा देते हैं। पूरा विवरण प्राइवेसी पॉलिसी (अंग्रेज़ी में) में है।' },
  { q: 'आप किस तरह के व्यवसायों के साथ काम करते हैं?', a: 'हर तरह के। दुकान, क्लिनिक, सैलून, रेस्टोरेंट, कोचिंग सेंटर, सेवा फ़र्म और स्टार्टअप, भारत और विदेश में। हम वेब ऐप और आंतरिक टूल भी बनाते हैं, जैसा हमारा काम पेज दिखाता है।' },
];
