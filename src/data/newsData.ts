import { NewsItem, Category } from '@/types';

// Categories for LiveHindustan clone
export const categories: Category[] = [
  { id: '1', name: 'देश', slug: 'desh', color: '#dc2626' },
  { id: '2', name: 'विदेश', slug: 'videsh', color: '#2563eb' },
  { id: '3', name: 'उत्तर प्रदेश', slug: 'uttar-pradesh', color: '#059669' },
  { id: '4', name: 'बिहार', slug: 'bihar', color: '#d97706' },
  { id: '5', name: 'क्रिकेट', slug: 'cricket', color: '#7c3aed' },
  { id: '6', name: 'बॉलीवुड', slug: 'bollywood', color: '#db2777' },
  { id: '7', name: 'बिज़नेस', slug: 'business', color: '#0891b2' },
  { id: '8', name: 'टेक्नोलॉजी', slug: 'technology', color: '#4f46e5' },
];

// Hindi mock news data
export const newsItems: NewsItem[] = [
  {
    id: 'news-001',
    title: 'संसद का शीतकालीन सत्र: विपक्ष ने किया जोरदार हंगामा, कार्यवाही दो बार स्थगित',
    summary: 'संसद के शीतकालीन सत्र में विपक्ष ने अडानी मुद्दे पर जोरदार हंगामा किया। लोकसभा और राज्यसभा दोनों की कार्यवाही दो-दो बार स्थगित करनी पड़ी।',
    body: 'नई दिल्ली: संसद का शीतकालीन सत्र पहले दिन से ही हंगामेदार रहा। विपक्षी दलों ने अडानी समूह से जुड़े आरोपों पर सरकार को घेरा और जोरदार नारेबाजी की।\n\nलोकसभा में कार्यवाही शुरू होते ही विपक्षी सांसद वेल में आ गए और नारेबाजी शुरू कर दी। स्पीकर ओम बिरला ने कई बार शांति की अपील की लेकिन सांसद नहीं माने।\n\nराज्यसभा में भी यही स्थिति रही। विपक्षी नेताओं ने कहा कि जब तक सरकार इस मुद्दे पर चर्चा नहीं करती, वे संसद नहीं चलने देंगे।\n\nसरकार की ओर से संसदीय कार्य मंत्री ने कहा कि विपक्ष संसद की गरिमा को ठेस पहुंचा रहा है और उन्हें लोकतांत्रिक तरीके से अपनी बात रखनी चाहिए।',
    thumbnail: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80',
    category: 'देश',
    categorySlug: 'desh',
    author: 'राजेश शर्मा',
    publishedAt: '2025-11-29T08:30:00Z',
    readTime: 4,
    slug: 'parliament-winter-session-opposition-uproar',
    featured: true,
    breaking: true,
  },
  {
    id: 'news-002',
    title: 'टीम इंडिया ने ऑस्ट्रेलिया को दी करारी शिकस्त, विराट कोहली का शानदार शतक',
    summary: 'बॉर्डर-गावस्कर ट्रॉफी में भारत ने ऑस्ट्रेलिया को 150 रनों से हराया। विराट कोहली ने 143 गेंदों में 127 रन बनाए।',
    body: 'एडिलेड: टीम इंडिया ने बॉर्डर-गावस्कर ट्रॉफी के दूसरे टेस्ट मैच में ऑस्ट्रेलिया को 150 रनों से हराकर सीरीज में 2-0 की बढ़त बना ली है।\n\nविराट कोहली ने इस मैच में शानदार प्रदर्शन करते हुए 143 गेंदों में 127 रन बनाए। उन्होंने 14 चौके और 2 छक्के लगाए। यह टेस्ट क्रिकेट में उनका 30वां शतक है।\n\nजसप्रीत बुमराह ने भी गेंदबाजी में कमाल किया और दोनों पारियों में मिलाकर 9 विकेट लिए। उन्हें मैन ऑफ द मैच चुना गया।\n\nकप्तान रोहित शर्मा ने कहा कि टीम का प्रदर्शन शानदार रहा और हर खिलाड़ी ने अपना योगदान दिया।',
    thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
    category: 'क्रिकेट',
    categorySlug: 'cricket',
    author: 'सुनील गावस्कर',
    publishedAt: '2025-11-29T06:15:00Z',
    readTime: 3,
    slug: 'india-beats-australia-virat-kohli-century',
    featured: true,
    breaking: false,
  },
  {
    id: 'news-003',
    title: 'शेयर बाजार में भारी गिरावट, सेंसेक्स 800 अंक टूटा',
    summary: 'वैश्विक बाजारों में कमजोरी के बीच भारतीय शेयर बाजार में भारी गिरावट देखने को मिली। निवेशकों के 4 लाख करोड़ डूबे।',
    body: 'मुंबई: भारतीय शेयर बाजार में आज भारी गिरावट देखने को मिली। बीएसई सेंसेक्स 800 अंक से ज्यादा टूटकर 79,500 के स्तर पर बंद हुआ।\n\nनिफ्टी 50 भी 250 अंक गिरकर 24,000 के नीचे चला गया। इस गिरावट से निवेशकों की संपत्ति में करीब 4 लाख करोड़ रुपये का नुकसान हुआ।\n\nबाजार विशेषज्ञों का कहना है कि अमेरिकी फेड रिजर्व की ब्याज दरों को लेकर अनिश्चितता और विदेशी निवेशकों की बिकवाली इस गिरावट की मुख्य वजह है।\n\nबैंकिंग और आईटी सेक्टर में सबसे ज्यादा गिरावट देखने को मिली।',
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    category: 'बिज़नेस',
    categorySlug: 'business',
    author: 'अमित वर्मा',
    publishedAt: '2025-11-29T10:45:00Z',
    readTime: 3,
    slug: 'stock-market-crash-sensex-falls-800-points',
    featured: false,
    breaking: true,
  },
  {
    id: 'news-004',
    title: 'शाहरुख खान की अगली फिल्म का ऐलान, राजकुमार हिरानी करेंगे निर्देशन',
    summary: 'बॉलीवुड के किंग शाहरुख खान ने अपनी अगली फिल्म का ऐलान किया है। फिल्म का निर्देशन राजकुमार हिरानी करेंगे।',
    body: 'मुंबई: बॉलीवुड सुपरस्टार शाहरुख खान ने अपने प्रशंसकों को बड़ा तोहफा दिया है। उन्होंने अपनी अगली फिल्म का ऐलान किया है जिसका निर्देशन राजकुमार हिरानी करेंगे।\n\nयह पहली बार है जब शाहरुख और हिरानी साथ काम करेंगे। फिल्म की कहानी को लेकर अभी कोई जानकारी नहीं दी गई है लेकिन सूत्रों के मुताबिक यह एक कॉमेडी-ड्रामा होगी।\n\nशाहरुख खान ने सोशल मीडिया पर लिखा - "कुछ सपने पूरे होने में वक्त लगता है। हिरानी साहब के साथ काम करना मेरा पुराना सपना था।"\n\nफिल्म की शूटिंग अगले साल शुरू होगी।',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80',
    category: 'बॉलीवुड',
    categorySlug: 'bollywood',
    author: 'प्रिया सिंह',
    publishedAt: '2025-11-29T09:00:00Z',
    readTime: 2,
    slug: 'shahrukh-khan-next-film-rajkumar-hirani',
    featured: true,
    breaking: false,
  },
  {
    id: 'news-005',
    title: 'यूपी में भारी ठंड का अलर्ट, दिल्ली-NCR में पारा 5 डिग्री तक गिरा',
    summary: 'उत्तर भारत में कड़ाके की ठंड पड़ रही है। मौसम विभाग ने अगले 48 घंटों में और ठंड बढ़ने की चेतावनी दी है।',
    body: 'लखनऊ/नई दिल्ली: उत्तर भारत में कड़ाके की ठंड ने लोगों का जीना मुश्किल कर दिया है। दिल्ली-NCR में पारा 5 डिग्री तक गिर गया है जबकि उत्तर प्रदेश के कई जिलों में तापमान 2-3 डिग्री तक पहुंच गया है।\n\nमौसम विभाग ने अगले 48 घंटों में और ठंड बढ़ने की चेतावनी जारी की है। पहाड़ी इलाकों में बर्फबारी की संभावना है।\n\nठंड से बचाव के लिए सरकार ने रैन बसेरों की व्यवस्था की है। बेघर लोगों को कंबल और गर्म कपड़े बांटे जा रहे हैं।\n\nस्कूलों में सर्दी की छुट्टियां बढ़ाने पर विचार किया जा रहा है।',
    thumbnail: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80',
    category: 'उत्तर प्रदेश',
    categorySlug: 'uttar-pradesh',
    author: 'विकास यादव',
    publishedAt: '2025-11-29T07:30:00Z',
    readTime: 3,
    slug: 'up-cold-wave-alert-delhi-ncr-temperature-drops',
    featured: false,
    breaking: false,
  },
  {
    id: 'news-006',
    title: 'iPhone 17 की पहली झलक सामने आई, ये होंगे नए फीचर्स',
    summary: 'Apple के अगले फ्लैगशिप फोन iPhone 17 की लीक तस्वीरें सामने आई हैं। फोन में कई बड़े बदलाव देखने को मिलेंगे।',
    body: 'सैन फ्रांसिस्को: Apple के अगले फ्लैगशिप स्मार्टफोन iPhone 17 की लीक तस्वीरें सामने आ गई हैं। रिपोर्ट्स के मुताबिक इस बार Apple बड़े बदलाव करने जा रहा है।\n\nलीक के अनुसार iPhone 17 में पूरी तरह से नया डिजाइन होगा। फोन में टाइटेनियम फ्रेम और सिरेमिक बैक मिलेगा। कैमरा सेटअप भी पूरी तरह से बदला हुआ होगा।\n\nप्रोसेसर की बात करें तो A19 Bionic चिप दी जाएगी जो 3nm प्रोसेस पर बनी होगी। बैटरी भी पहले से बड़ी होगी।\n\nफोन सितंबर 2025 में लॉन्च हो सकता है।',
    thumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80',
    category: 'टेक्नोलॉजी',
    categorySlug: 'technology',
    author: 'टेक डेस्क',
    publishedAt: '2025-11-29T11:00:00Z',
    readTime: 4,
    slug: 'iphone-17-first-look-new-features',
    featured: false,
    breaking: false,
  },
  {
    id: 'news-007',
    title: 'बिहार में शराब के धंधे पर बड़ी कार्रवाई, 50 से ज्यादा गिरफ्तार',
    summary: 'बिहार पुलिस ने शराब तस्करी के खिलाफ बड़ी कार्रवाई करते हुए 50 से ज्यादा लोगों को गिरफ्तार किया है।',
    body: 'पटना: बिहार में शराबबंदी कानून के तहत पुलिस ने बड़ी कार्रवाई की है। राज्य के विभिन्न जिलों में एक साथ छापेमारी कर 50 से ज्यादा लोगों को गिरफ्तार किया गया है।\n\nपुलिस ने इस दौरान हजारों लीटर अवैध शराब भी जब्त की है। कार्रवाई में कई बड़े तस्कर भी पकड़े गए हैं।\n\nडीजीपी ने बताया कि शराब माफिया के खिलाफ यह अभियान जारी रहेगा। किसी को भी बख्शा नहीं जाएगा।\n\nबिहार में 2016 से शराबबंदी लागू है।',
    thumbnail: 'https://images.unsplash.com/photo-1453873531674-2151bcd01707?w=800&q=80',
    category: 'बिहार',
    categorySlug: 'bihar',
    author: 'अजय कुमार',
    publishedAt: '2025-11-29T08:00:00Z',
    readTime: 2,
    slug: 'bihar-liquor-raid-50-arrested',
    featured: false,
    breaking: false,
  },
  {
    id: 'news-008',
    title: 'अमेरिका में भारतीय छात्रों के लिए खुशखबरी, H1B वीजा नियमों में बदलाव',
    summary: 'अमेरिकी सरकार ने H1B वीजा नियमों में बड़ा बदलाव किया है जिससे भारतीय छात्रों और पेशेवरों को फायदा होगा।',
    body: 'वॉशिंगटन: अमेरिकी सरकार ने H1B वीजा नियमों में महत्वपूर्ण बदलाव की घोषणा की है। इस बदलाव से भारतीय छात्रों और IT पेशेवरों को बड़ा फायदा होगा।\n\nनए नियमों के तहत H1B वीजा की अवधि बढ़ाई जाएगी और प्रोसेसिंग समय कम किया जाएगा। इसके अलावा स्पाउस वीजा धारकों को भी काम करने की अनुमति मिलेगी।\n\nभारतीय दूतावास ने इस फैसले का स्वागत किया है। हर साल लाखों भारतीय H1B वीजा पर अमेरिका जाते हैं।\n\nनए नियम अगले साल से लागू होंगे।',
    thumbnail: 'https://images.unsplash.com/photo-1422360902398-0a91ff2c1a1f?w=800&q=80',
    category: 'विदेश',
    categorySlug: 'videsh',
    author: 'अंतर्राष्ट्रीय डेस्क',
    publishedAt: '2025-11-29T05:30:00Z',
    readTime: 3,
    slug: 'h1b-visa-rules-change-good-news-indian-students',
    featured: false,
    breaking: false,
  },
  {
    id: 'news-009',
    title: 'कैटरीना कैफ और विक्की कौशल की शादी की तीसरी सालगिरह, देखें खास तस्वीरें',
    summary: 'बॉलीवुड की पावर कपल कैटरीना कैफ और विक्की कौशल ने शादी की तीसरी सालगिरह मनाई। दोनों ने सोशल मीडिया पर तस्वीरें शेयर कीं।',
    body: 'मुंबई: बॉलीवुड एक्ट्रेस कैटरीना कैफ और एक्टर विक्की कौशल ने अपनी शादी की तीसरी सालगिरह मनाई। दोनों ने सोशल मीडिया पर एक-दूसरे के लिए प्यारे मैसेज लिखे।\n\nकैटरीना ने इंस्टाग्राम पर लिखा - "तीन साल, हजारों यादें और अनगिनत प्यार के पल। तुम मेरी जिंदगी की सबसे खूबसूरत चीज हो।"\n\nविक्की ने भी जवाब में लिखा - "हर दिन तुम्हारे साथ एक नया एडवेंचर है। लव यू फॉरएवर।"\n\nदोनों की शादी 2021 में राजस्थान के एक रॉयल फोर्ट में हुई थी।',
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    category: 'बॉलीवुड',
    categorySlug: 'bollywood',
    author: 'मनोरंजन डेस्क',
    publishedAt: '2025-11-29T09:30:00Z',
    readTime: 2,
    slug: 'katrina-vicky-third-wedding-anniversary',
    featured: false,
    breaking: false,
  },
  {
    id: 'news-010',
    title: 'ISRO का बड़ा मिशन: अगले महीने लॉन्च होगा नया सैटेलाइट',
    summary: 'भारतीय अंतरिक्ष अनुसंधान संगठन (ISRO) अगले महीने एक महत्वपूर्ण संचार उपग्रह लॉन्च करेगा।',
    body: 'बेंगलुरु: इसरो ने घोषणा की है कि वह अगले महीने एक नया संचार उपग्रह GSAT-25 लॉन्च करेगा। यह उपग्रह भारत की संचार क्षमता को और मजबूत करेगा।\n\nइसरो प्रमुख ने बताया कि यह उपग्रह GSLV Mk III रॉकेट से श्रीहरिकोटा से लॉन्च किया जाएगा। उपग्रह का वजन करीब 4,500 किलोग्राम है।\n\nयह उपग्रह दूरदराज के इलाकों में बेहतर इंटरनेट और टीवी सेवाएं प्रदान करेगा। इसके अलावा यह आपदा प्रबंधन में भी मदद करेगा।\n\nभारत ने पिछले साल चंद्रयान-3 की सफल लैंडिंग के बाद अंतरिक्ष क्षेत्र में बड़ी छलांग लगाई है।',
    thumbnail: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800&q=80',
    category: 'टेक्नोलॉजी',
    categorySlug: 'technology',
    author: 'साइंस डेस्क',
    publishedAt: '2025-11-29T10:00:00Z',
    readTime: 3,
    slug: 'isro-new-satellite-launch-next-month',
    featured: false,
    breaking: false,
  },
  {
    id: 'news-011',
    title: 'लखनऊ में मेट्रो का नया रूट शुरू, CM योगी ने किया उद्घाटन',
    summary: 'लखनऊ मेट्रो का नया रूट शुरू हो गया है। मुख्यमंत्री योगी आदित्यनाथ ने इसका उद्घाटन किया।',
    body: 'लखनऊ: उत्तर प्रदेश के मुख्यमंत्री योगी आदित्यनाथ ने लखनऊ मेट्रो के नए रूट का उद्घाटन किया। यह रूट चारबाग से गोमतीनगर तक है।\n\nनए रूट की लंबाई करीब 12 किलोमीटर है और इसमें 10 स्टेशन हैं। इससे शहर के पूर्वी हिस्से के लोगों को बहुत सुविधा होगी।\n\nसीएम ने कहा कि सरकार का लक्ष्य लखनऊ को वर्ल्ड क्लास सिटी बनाना है। मेट्रो का विस्तार इसी दिशा में एक कदम है।\n\nपहले दिन यात्रा मुफ्त रहेगी।',
    thumbnail: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80',
    category: 'उत्तर प्रदेश',
    categorySlug: 'uttar-pradesh',
    author: 'लखनऊ ब्यूरो',
    publishedAt: '2025-11-29T11:30:00Z',
    readTime: 2,
    slug: 'lucknow-metro-new-route-cm-yogi-inauguration',
    featured: false,
    breaking: false,
  },
  {
    id: 'news-012',
    title: 'रोहित शर्मा ने तोड़ा सचिन का रिकॉर्ड, बने सबसे ज्यादा छक्के लगाने वाले भारतीय',
    summary: 'कप्तान रोहित शर्मा ने टेस्ट क्रिकेट में सबसे ज्यादा छक्के लगाने का नया रिकॉर्ड बनाया।',
    body: 'एडिलेड: भारतीय कप्तान रोहित शर्मा ने ऑस्ट्रेलिया के खिलाफ टेस्ट मैच में एक बड़ा रिकॉर्ड अपने नाम किया। उन्होंने टेस्ट क्रिकेट में सबसे ज्यादा छक्के लगाने वाले भारतीय बल्लेबाज बन गए।\n\nरोहित ने सचिन तेंदुलकर के 69 छक्कों का रिकॉर्ड तोड़ा। अब उनके नाम 72 छक्के हो गए हैं।\n\nरोहित ने मैच के बाद कहा - "सचिन पाजी के रिकॉर्ड को तोड़ना खास है। वे मेरे आदर्श हैं।"\n\nसचिन ने भी ट्विटर पर रोहित को बधाई दी।',
    thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80',
    category: 'क्रिकेट',
    categorySlug: 'cricket',
    author: 'खेल डेस्क',
    publishedAt: '2025-11-29T07:00:00Z',
    readTime: 2,
    slug: 'rohit-sharma-breaks-sachin-record-most-sixes',
    featured: false,
    breaking: false,
  },
];

// Helper functions
export function getFeaturedNews(): NewsItem[] {
  return newsItems.filter(item => item.featured);
}

export function getBreakingNews(): NewsItem[] {
  return newsItems.filter(item => item.breaking);
}

export function getNewsByCategory(categorySlug: string): NewsItem[] {
  return newsItems.filter(item => item.categorySlug === categorySlug);
}

export function getNewsById(id: string): NewsItem | undefined {
  return newsItems.find(item => item.id === id);
}

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return newsItems.find(item => item.slug === slug);
}

export function getLatestNews(count: number = 10): NewsItem[] {
  return [...newsItems]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, count);
}

export function searchNews(query: string): NewsItem[] {
  const q = query.toLowerCase();
  return newsItems.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.summary.toLowerCase().includes(q) ||
    item.category.toLowerCase().includes(q)
  );
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(cat => cat.slug === slug);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getAllNews(): NewsItem[] {
  return newsItems;
}

export function getRelatedNews(categorySlug: string, excludeId: string, count: number = 4): NewsItem[] {
  return newsItems
    .filter(item => item.categorySlug === categorySlug && item.id !== excludeId)
    .slice(0, count);
}
