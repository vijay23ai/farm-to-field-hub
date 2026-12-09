export interface CommunityLocaleData {
  ui: {
    backToHome: string;
    pageTitle: string;
    pageSubtitle: string;
    tabs: {
      forum: string;
      schemes: string;
      guides: string;
      help: string;
      complaints: string;
    };
    joinTitle: string;
    joinDesc: string;
    signInBtn: string;
    askTitle: string;
    titlePlaceholder: string;
    bodyPlaceholder: string;
    postingIn: string;
    changeLangHint: string;
    postBtn: string;
    loadError: string;
    tryAgain: string;
    noPosts: string;
    repliesWord: string;
    replyPlaceholder: string;
    helplinesTitle: string;
    updatesTitle: string;
    weatherHint: string;
  };
  schemes: Array<{ title: string; description: string; link: string }>;
  guides: Array<{ title: string; description: string }>;
  helplines: Array<{ name: string; number: string; note: string }>;
  updates: Array<{ title: string; date: string; description: string }>;
}

const SCHEME_LINKS = [
  "https://pmkisan.gov.in",
  "https://pmfby.gov.in",
  "https://www.india.gov.in/spotlight/kisan-credit-card-kcc-scheme",
  "https://soilhealth.dac.gov.in",
  "https://pmksy.gov.in",
  "https://enam.gov.in",
];

export const COMMUNITY_LOCALE: Record<string, CommunityLocaleData> = {
  en: {
    ui: {
      backToHome: "Back to Home",
      pageTitle: "Farmer Community",
      pageSubtitle: "Ask questions, share experience, and access government schemes",
      tabs: { forum: "Forum", schemes: "Schemes", guides: "Guides", help: "Helpline", complaints: "Complaints" },
      joinTitle: "Join the conversation",
      joinDesc: "Sign in to read and post questions in the farmer forum.",
      signInBtn: "Sign In to Continue",
      askTitle: "Ask the Community",
      titlePlaceholder: "Title — e.g. Best fertilizer for cotton in black soil?",
      bodyPlaceholder: "Describe your question or share your experience...",
      postingIn: "Posting in",
      changeLangHint: "change language from the header",
      postBtn: "Post",
      loadError: "The forum could not be loaded.",
      tryAgain: "Try again",
      noPosts: "No questions yet — be the first to ask!",
      repliesWord: "Replies",
      replyPlaceholder: "Write a helpful reply...",
      helplinesTitle: "Expert Helplines",
      updatesTitle: "Latest Updates",
      weatherHint: "For weather-based crop advice, ask the AgriPath AI assistant or the Robo on the home page.",
    },
    schemes: [
      { title: "PM-KISAN Samman Nidhi", description: "₹6,000 per year direct income support to farmer families, paid in 3 installments of ₹2,000.", link: SCHEME_LINKS[0] },
      { title: "PM Fasal Bima Yojana (PMFBY)", description: "Crop insurance covering losses from drought, flood, pests and disease at very low premium.", link: SCHEME_LINKS[1] },
      { title: "Kisan Credit Card (KCC)", description: "Low-interest crop loans up to ₹3 lakh at 4% effective interest with timely repayment.", link: SCHEME_LINKS[2] },
      { title: "Soil Health Card Scheme", description: "Free soil testing and a card with crop-wise fertilizer recommendations for your land.", link: SCHEME_LINKS[3] },
      { title: "PM Krishi Sinchayee Yojana", description: "Subsidies for drip and sprinkler irrigation — 'Har Khet Ko Pani, Per Drop More Crop'.", link: SCHEME_LINKS[4] },
      { title: "e-NAM (National Agriculture Market)", description: "Sell your produce online across mandis in India and get better prices.", link: SCHEME_LINKS[5] },
    ],
    guides: [
      { title: "Kharif Season Sowing Guide", description: "Best sowing times for paddy, cotton, maize and soybean after monsoon onset. Prepare land with the first rains and use certified seeds." },
      { title: "Rabi Season Crop Planning", description: "Wheat, chickpea and mustard perform best when sown by mid-November. Ensure residual moisture or one light irrigation at sowing." },
      { title: "Drip Irrigation Basics", description: "Save 40–60% water with drip systems. Government subsidy covers up to 90% for small farmers under PMKSY." },
      { title: "Natural Pest Management", description: "Neem oil spray, pheromone traps and yellow sticky traps reduce chemical costs and protect beneficial insects." },
      { title: "Post-Harvest Storage", description: "Dry grains to below 12% moisture, use hermetic bags or metal bins, and treat storage areas to avoid weevil losses." },
      { title: "Soil Testing & Fertilizer Balance", description: "Test soil every 2 years. Balanced NPK based on the Soil Health Card cuts fertilizer cost and improves yield." },
    ],
    helplines: [
      { name: "Kisan Call Center (All India)", number: "1800-180-1551", note: "Free, 24/7, in 22 languages" },
      { name: "PM-KISAN Helpline", number: "155261 / 011-24300606", note: "Installment & registration queries" },
      { name: "PMFBY Crop Insurance", number: "14447", note: "Claim and enrollment support" },
      { name: "Kisan Credit Card Info", number: "1800-180-1111", note: "Banking & loan assistance" },
    ],
    updates: [
      { title: "PM-KISAN Installment Schedule", date: "Sep 2026", description: "Next ₹2,000 installment expected soon. Complete e-KYC at pmkisan.gov.in to avoid delays." },
      { title: "Monsoon Advisory", date: "Sep 2026", description: "IMD forecasts normal rainfall for the retreating monsoon. Plan Rabi land preparation and seed purchase early." },
      { title: "PMFBY Enrollment Open", date: "Sep 2026", description: "Enroll Rabi crops for insurance before the season cutoff at your nearest bank or CSC center." },
    ],
  },
  te: {
    ui: {
      backToHome: "హోమ్‌కు తిరిగి వెళ్ళండి",
      pageTitle: "రైతు సమాజం",
      pageSubtitle: "ప్రశ్నలు అడగండి, అనుభవాలు పంచుకోండి మరియు ప్రభుత్వ పథకాలను తెలుసుకోండి",
      tabs: { forum: "చర్చా వేదిక", schemes: "పథకాలు", guides: "మార్గదర్శకాలు", help: "హెల్ప్‌లైన్", complaints: "ఫిర్యాదులు" },
      joinTitle: "చర్చలో చేరండి",
      joinDesc: "రైతు ఫోరమ్‌లో ప్రశ్నలు చదవడానికి మరియు అడగడానికి సైన్ ఇన్ చేయండి.",
      signInBtn: "కొనసాగించడానికి సైన్ ఇన్ చేయండి",
      askTitle: "సమాజాన్ని అడగండి",
      titlePlaceholder: "శీర్షిక — ఉదా. నల్ల నేలలో పత్తికి ఉత్తమ ఎరువు ఏది?",
      bodyPlaceholder: "మీ ప్రశ్నను వివరించండి లేదా మీ అనుభవాన్ని పంచుకోండి...",
      postingIn: "పోస్ట్ చేస్తున్న భాష",
      changeLangHint: "హెడర్ నుండి భాషను మార్చవచ్చు",
      postBtn: "పోస్ట్ చేయండి",
      loadError: "ఫోరమ్ లోడ్ కాలేదు.",
      tryAgain: "మళ్ళీ ప్రయత్నించండి",
      noPosts: "ఇంకా ప్రశ్నలు లేవు — మొదటి ప్రశ్న మీరే అడగండి!",
      repliesWord: "సమాధానాలు",
      replyPlaceholder: "ఉపయోగకరమైన సమాధానం రాయండి...",
      helplinesTitle: "నిపుణుల హెల్ప్‌లైన్లు",
      updatesTitle: "తాజా సమాచారం",
      weatherHint: "వాతావరణ ఆధారిత పంట సలహా కోసం AgriPath AI లేదా హోమ్ పేజీలోని Robo ను అడగండి.",
    },
    schemes: [
      { title: "PM-కిసాన్ సమ్మాన్ నిధి", description: "రైతు కుటుంబాలకు ఏడాదికి ₹6,000 నేరుగా బ్యాంక్ ఖాతాలో (మూడు ₹2,000 వాయిదాలుగా).", link: SCHEME_LINKS[0] },
      { title: "PM ఫసల్ బీమా యోజన (PMFBY)", description: "కరువు, వరదలు, పురుగులు మరియు తెగుళ్ల నష్టాలకు అతి తక్కువ ప్రీమియంతో పంట బీమా.", link: SCHEME_LINKS[1] },
      { title: "కిసాన్ క్రెడిట్ కార్డ్ (KCC)", description: "సకాలంలో చెల్లిస్తే 4% వడ్డీతో ₹3 లక్షల వరకు తక్కువ వడ్డీ పంట రుణాలు.", link: SCHEME_LINKS[2] },
      { title: "నేల ఆరోగ్య కార్డు పథకం", description: "ఉచిత మట్టి పరీక్ష మరియు మీ భూమికి తగిన ఎరువుల సిఫార్సు కార్డు.", link: SCHEME_LINKS[3] },
      { title: "PM కృషి సించాయీ యోజన", description: "బిందు మరియు తుంపర సేద్యం పరికరాలపై ప్రభుత్వ సబ్సిడీ ('ప్రతి చుక్కకు అధిక పంట').", link: SCHEME_LINKS[4] },
      { title: "e-NAM (జాతీయ వ్యవసాయ మార్కెట్)", description: "దేశవ్యాప్తంగా మండీలలో ఆన్‌లైన్‌లో పంట అమ్మి మంచి ధర పొందండి.", link: SCHEME_LINKS[5] },
    ],
    guides: [
      { title: "ఖరీఫ్ సీజన్ విత్తన మార్గదర్శి", description: "వర్షాకాలం ప్రారంభంలో వరి, పత్తి, మొక్కజొన్న మరియు సోయాబీన్ విత్తడానికి సరైన సమయం. ధృవీకరించిన విత్తనాలు వాడండి." },
      { title: "రబీ సీజన్ పంట ప్రణాళిక", description: "నవంబర్ మధ్య నాటికి గోధుమ, శనగలు మరియు ఆవాలు విత్తితే మంచి దిగుబడి వస్తుంది." },
      { title: "బిందు సేద్యం (డ్రిప్) ప్రాథమికాలు", description: "డ్రిప్ ద్వారా 40–60% నీరు ఆదా చేయండి. చిన్న రైతులకు PMKSY కింద సబ్సిడీ లభిస్తుంది." },
      { title: "సహజ పురుగు నియంత్రణ", description: "వేప నూనె పిచికారీ, లింగాకర్షక బుట్టలు మరియు పసుపు జిగురు అట్టలు రసాయన ఖర్చును తగ్గిస్తాయి." },
      { title: "పంట కోత తర్వాత నిల్వ", description: "ధాన్యాలను 12% లోపు తేమకు ఎండబెట్టి గాలి చొరబడని సంచులు లేదా డబ్బాలలో నిల్వ చేయండి." },
      { title: "మట్టి పరీక్ష & ఎరువుల సమతుల్యత", description: "ప్రతి 2 ఏళ్లకు ఒకసారి మట్టి పరీక్ష చేయించి, సిఫార్సు ప్రకారం NPK వాడితే ఖర్చు తగ్గి దిగుబడి పెరుగుతుంది." },
    ],
    helplines: [
      { name: "కిసాన్ కాల్ సెంటర్ (అఖిల భారత)", number: "1800-180-1551", note: "ఉచితం, 22 భాషలలో సహాయం" },
      { name: "PM-కిసాన్ హెల్ప్‌లైన్", number: "155261 / 011-24300606", note: "వాయిదా & నమోదు సందేహాలు" },
      { name: "PMFBY పంట బీమా", number: "14447", note: "క్లెయిమ్ & నమోదు సహాయం" },
      { name: "కిసాన్ క్రెడిట్ కార్డ్ సమాచారం", number: "1800-180-1111", note: "బ్యాంకింగ్ & రుణ సహాయం" },
    ],
    updates: [
      { title: "PM-కిసాన్ వాయిదా షెడ్యూల్", date: "సెప్టెంబర్ 2026", description: "తదుపరి ₹2,000 వాయిదా త్వరలో విడుదల కానుంది. ఆలస్యం కాకుండా pmkisan.gov.in లో e-KYC పూర్తి చేయండి." },
      { title: "వర్షాకాల సలహా", date: "సెప్టెంబర్ 2026", description: "IMD సాధారణ వర్షపాతాన్ని అంచనా వేసింది. రబీ భూమి తయారీ మరియు విత్తన కొనుగోలును ముందుగానే ప్లాన్ చేయండి." },
      { title: "PMFBY నమోదు ప్రారంభం", date: "సెప్టెంబర్ 2026", description: "గడువు తేదీకి ముందే మీ సమీప బ్యాంకు లేదా CSC కేంద్రంలో రబీ పంటల బీమా చేయించుకోండి." },
    ],
  },
  hi: {
    ui: {
      backToHome: "होम पर वापस जाएं",
      pageTitle: "किसान समुदाय",
      pageSubtitle: "सवाल पूछें, अनुभव साझा करें और सरकारी योजनाओं की जानकारी पाएं",
      tabs: { forum: "मंच (फोरम)", schemes: "योजनाएं", guides: "मार्गदर्शिका", help: "हेल्पलाइन", complaints: "शिकायतें" },
      joinTitle: "चर्चा में शामिल हों",
      joinDesc: "किसान फोरम में सवाल पढ़ने और पूछने के लिए साइन इन करें।",
      signInBtn: "जारी रखने के लिए साइन इन करें",
      askTitle: "समुदाय से पूछें",
      titlePlaceholder: "शीर्षक — जैसे: काली मिट्टी में कपास के लिए सबसे अच्छी खाद?",
      bodyPlaceholder: "अपना सवाल लिखें या खेती का अनुभव साझा करें...",
      postingIn: "पोस्ट की भाषा",
      changeLangHint: "हेडर से भाषा बदल सकते हैं",
      postBtn: "पोस्ट करें",
      loadError: "फोरम लोड नहीं हो सका।",
      tryAgain: "फिर से प्रयास करें",
      noPosts: "अभी कोई सवाल नहीं है — पहला सवाल आप पूछें!",
      repliesWord: "जवाब",
      replyPlaceholder: "मददगार जवाब लिखें...",
      helplinesTitle: "विशेषज्ञ हेल्पलाइन",
      updatesTitle: "ताज़ा अपडेट",
      weatherHint: "मौसम आधारित फसल सलाह के लिए AgriPath AI या होम पेज पर Robo से पूछें।",
    },
    schemes: [
      { title: "पीएम-किसान सम्मान निधि", description: "पात्र किसान परिवारों को ₹6,000 प्रति वर्ष (₹2,000 की 3 किस्तों में) सीधी सहायता।", link: SCHEME_LINKS[0] },
      { title: "पीएम फसल बीमा योजना (PMFBY)", description: "सूखा, बाढ़, कीट व रोग से होने वाले नुकसान के लिए बहुत कम प्रीमियम पर फसल बीमा।", link: SCHEME_LINKS[1] },
      { title: "किसान क्रेडिट कार्ड (KCC)", description: "समय पर भुगतान करने पर 4% प्रभावी ब्याज दर पर ₹3 लाख तक का सस्ता कृषि ऋण।", link: SCHEME_LINKS[2] },
      { title: "मृदा स्वास्थ्य कार्ड योजना", description: "खेत की मिट्टी की मुफ्त जांच और फसल-अनुसार संतुलित खाद की सिफारिश।", link: SCHEME_LINKS[3] },
      { title: "पीएम कृषि सिंचाई योजना", description: "ड्रिप और स्प्रिंकलर सिंचाई पर सरकारी सब्सिडी ('हर खेत को पानी, प्रति बूंद अधिक फसल')।", link: SCHEME_LINKS[4] },
      { title: "ई-नाम (राष्ट्रीय कृषि बाज़ार)", description: "देश की मंडियों में अपनी उपज ऑनलाइन बेचकर बेहतर दाम पाएं।", link: SCHEME_LINKS[5] },
    ],
    guides: [
      { title: "खरीफ बुवाई मार्गदर्शिका", description: "मानसून शुरू होते ही धान, कपास, मक्का और सोयाबीन की बुवाई करें। प्रमाणित बीज का उपयोग करें।" },
      { title: "रबी फसल योजना", description: "गेहूं, चना और सरसों की बुवाई मध्य नवंबर तक करने पर बेहतरीन उपज मिलती है।" },
      { title: "ड्रिप सिंचाई की जानकारी", description: "ड्रिप सिंचाई से 40–60% पानी बचाएं। PMKSY के तहत छोटे किसानों को भारी सब्सिडी मिलती है।" },
      { title: "जैविक कीट नियंत्रण", description: "नीम तेल, फेरोमोन ट्रैप और पीले स्टिकी ट्रैप से दवा का खर्च घटता है और मित्र कीट बचते हैं।" },
      { title: "कटाई के बाद अनाज भंडारण", description: "अनाज को 12% से कम नमी तक सुखाकर हर्मेटिक बैग या धातु की कोठी में सुरक्षित रखें।" },
      { title: "मिट्टी जांच और संतुलित खाद", description: "हर 2 साल में मिट्टी जांच कराएं और मृदा स्वास्थ्य कार्ड के अनुसार NPK खाद दें।" },
    ],
    helplines: [
      { name: "किसान कॉल सेंटर (अखिल भारतीय)", number: "1800-180-1551", note: "मुफ्त, 22 भाषाओं में सहायता" },
      { name: "पीएम-किसान हेल्पलाइन", number: "155261 / 011-24300606", note: "किस्त और पंजीकरण सहायता" },
      { name: "PMFBY फसल बीमा", number: "14447", note: "बीमा दावा व नामांकन सहायता" },
      { name: "किसान क्रेडिट कार्ड जानकारी", number: "1800-180-1111", note: "बैंक व ऋण सहायता" },
    ],
    updates: [
      { title: "पीएम-किसान किस्त अपडेट", date: "सितंबर 2026", description: "अगली ₹2,000 की किस्त जल्द जारी होगी। देरी से बचने के लिए pmkisan.gov.in पर e-KYC पूरा करें।" },
      { title: "मानसून सलाह", date: "सितंबर 2026", description: "IMD के अनुसार सामान्य वर्षा के बाद रबी की तैयारी और उन्नत बीजों की व्यवस्था पहले ही करें।" },
      { title: "PMFBY नामांकन खुला है", date: "सितंबर 2026", description: "अंतिम तिथि से पहले नज़दीकी बैंक या CSC केंद्र पर अपनी रबी फसलों का बीमा कराएं।" },
    ],
  },
  ta: {
    ui: {
      backToHome: "முகப்புக்குத் திரும்பு",
      pageTitle: "விவசாயி சமூகம்",
      pageSubtitle: "கேள்விகள் கேளுங்கள், அனுபவங்களைப் பகிருங்கள் மற்றும் அரசு திட்டங்களை அறியுங்கள்",
      tabs: { forum: "கலந்துரையாடல்", schemes: "திட்டங்கள்", guides: "வழிகாட்டிகள்", help: "உதவி எண்", complaints: "புகார்கள்" },
      joinTitle: "உரையாடலில் இணையுங்கள்",
      joinDesc: "விவசாயி மன்றத்தில் கேள்விகளைப் படிக்கவும் பதிவிடவும் உள்நுழையவும்.",
      signInBtn: "தொடர உள்நுழையவும்",
      askTitle: "சமூகத்திடம் கேளுங்கள்",
      titlePlaceholder: "தலைப்பு — எ.கா. கரிசல் மண்ணில் பருத்திக்கு சிறந்த உரம் எது?",
      bodyPlaceholder: "உங்கள் கேள்வியை விவரியுங்கள் அல்லது அனுபவத்தைப் பகிருங்கள்...",
      postingIn: "பதிவிடும் மொழி",
      changeLangHint: "மேலே உள்ள மெனுவில் மொழியை மாற்றலாம்",
      postBtn: "பதிவிடு",
      loadError: "மன்றத்தை ஏற்ற முடியவில்லை.",
      tryAgain: "மீண்டும் முயற்சிக்கவும்",
      noPosts: "இதுவரை கேள்விகள் இல்லை — முதல் கேள்வியைக் கேளுங்கள்!",
      repliesWord: "பதில்கள்",
      replyPlaceholder: "பயனுள்ள பதிலை எழுதுங்கள்...",
      helplinesTitle: "நிபுணர் உதவி எண்கள்",
      updatesTitle: "சமீபத்திய தகவல்கள்",
      weatherHint: "வானிலை அடிப்படையிலான பயிர் ஆலோசனைக்கு AgriPath AI அல்லது Robo-விடம் கேளுங்கள்.",
    },
    schemes: [
      { title: "PM-கிசான் சம்மான் நிதி", description: "விவசாயக் குடும்பங்களுக்கு ஆண்டுக்கு ₹6,000 (மூன்று ₹2,000 தவணைகளாக) நேரடி நிதி உதவி.", link: SCHEME_LINKS[0] },
      { title: "PM பயிர்க் காப்பீட்டுத் திட்டம் (PMFBY)", description: "வறட்சி, வெள்ளம், பூச்சி மற்றும் நோய் இழப்புகளுக்கு குறைந்த பிரீமியத்தில் பயிர்க் காப்பீடு.", link: SCHEME_LINKS[1] },
      { title: "கிசான் கிரெடிட் கார்டு (KCC)", description: "நேரத்திற்குத் திருப்பிச் செலுத்தினால் 4% வட்டியில் ₹3 லட்சம் வரை குறைந்த வட்டி பயிர்க்கடன்.", link: SCHEME_LINKS[2] },
      { title: "மண் வள அட்டைத் திட்டம்", description: "இலவச மண் பரிசோதனை மற்றும் பயிர் வாரியான உரப் பரிந்துரை அட்டை.", link: SCHEME_LINKS[3] },
      { title: "PM கிருஷி சிஞ்சாயி யோஜனா", description: "சொட்டு நீர் மற்றும் தெளிப்பு நீர்ப்பாசனத்திற்கு அரசு மானியம்.", link: SCHEME_LINKS[4] },
      { title: "e-NAM (தேசிய வேளாண் சந்தை)", description: "இந்தியா முழுவதும் மண்டிகளில் ஆன்லைனில் விற்பனை செய்து நல்ல விலை பெறுங்கள்.", link: SCHEME_LINKS[5] },
    ],
    guides: [
      { title: "கரீப் பருவ விதைப்பு வழிகாட்டி", description: "பருவமழை தொடங்கியதும் நெல், பருத்தி, மக்காச்சோளம் மற்றும் சோயாபீன் விதைப்பதற்கான சிறந்த நேரம்." },
      { title: "ரபி பருவ பயிர் திட்டமிடல்", description: "நவம்பர் நடுப்பகுதிக்குள் கோதுமை, கொண்டைக்கடலை மற்றும் கடுகு விதைத்தால் அதிக மகசூல் கிடைக்கும்." },
      { title: "சொட்டு நீர்ப்பாசன அடிப்படைகள்", description: "சொட்டு நீர்ப்பாசனம் மூலம் 40–60% தண்ணீரைச் சேமிக்கலாம்; PMKSY கீழ் அரசு மானியம் உண்டு." },
      { title: "இயற்கை பூச்சி மேலாண்மை", description: "வேப்பெண்ணெய், இனக்கவர்ச்சிப் பொறி மற்றும் மஞ்சள் ஒட்டும் பொறிகள் செலவைக் குறைக்கும்." },
      { title: "அறுவடைக்குப் பிந்தைய சேமிப்பு", description: "தானியங்களை 12% ஈரப்பதத்திற்குக் கீழ் காயவைத்து காற்றுப்புகாத பைகளில் சேமிக்கவும்." },
      { title: "மண் பரிசோதனை & உர சமநிலை", description: "2 ஆண்டுகளுக்கு ஒருமுறை மண் பரிசோதனை செய்து சமநிலையான NPK உரம் இடவும்." },
    ],
    helplines: [
      { name: "கிசான் கால் சென்டர் (அகில இந்திய)", number: "1800-180-1551", note: "இலவசம், 22 மொழிகளில் உதவி" },
      { name: "PM-கிசான் உதவி எண்", number: "155261 / 011-24300606", note: "தவணை & பதிவு விவரங்கள்" },
      { name: "PMFBY பயிர்க் காப்பீடு", number: "14447", note: "இழப்பீடு & பதிவு உதவி" },
      { name: "கிசான் கிரெடிட் கார்டு தகவல்", number: "1800-180-1111", note: "வங்கி & கடன் உதவி" },
    ],
    updates: [
      { title: "PM-கிசான் தவணை தகவல்", date: "செப் 2026", description: "அடுத்த ₹2,000 தவணை விரைவில் எதிர்பார்க்கப்படுகிறது. pmkisan.gov.in-ல் e-KYC முடிக்கவும்." },
      { title: "பருவமழை ஆலோசனை", date: "செப் 2026", description: "IMD சராசரி மழையைக் கணித்துள்ளது. ரபி நிலத் தயாரிப்பை முன்கூட்டியே திட்டமிடுங்கள்." },
      { title: "PMFBY பதிவு திறந்துள்ளது", date: "செப் 2026", description: "கடைசி தேதிக்கு முன் அருகிலுள்ள வங்கி அல்லது CSC மையத்தில் ரபி பயிர் காப்பீடு செய்யவும்." },
    ],
  },
  kn: {
    ui: {
      backToHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
      pageTitle: "ರೈತ ಸಮುದಾಯ",
      pageSubtitle: "ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ, ಅನುಭವ ಹಂಚಿಕೊಳ್ಳಿ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿ ಪಡೆಯಿರಿ",
      tabs: { forum: "ವೇದಿಕೆ", schemes: "ಯೋಜನೆಗಳು", guides: "ಮಾರ್ಗದರ್ಶಿಗಳು", help: "ಸಹಾಯವಾಣಿ", complaints: "ದೂರುಗಳು" },
      joinTitle: "ಚರ್ಚೆಯಲ್ಲಿ ಸೇರಿ",
      joinDesc: "ರೈತ ವೇದಿಕೆಯಲ್ಲಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಓದಲು ಮತ್ತು ಕೇಳಲು ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      signInBtn: "ಮುಂದುವರಿಯಲು ಸೈನ್ ಇನ್ ಮಾಡಿ",
      askTitle: "ಸಮುದಾಯವನ್ನು ಕೇಳಿ",
      titlePlaceholder: "ಶೀರ್ಷಿಕೆ — ಉದಾ. ಕಪ್ಪು ಮಣ್ಣಿನಲ್ಲಿ ಹತ್ತಿಗೆ ಉತ್ತಮ ಗೊಬ್ಬರ ಯಾವುದು?",
      bodyPlaceholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ವಿವರಿಸಿ ಅಥವಾ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ...",
      postingIn: "ಪೋಸ್ಟ್ ಮಾಡುತ್ತಿರುವ ಭಾಷೆ",
      changeLangHint: "ಹೆಡರ್‌ನಿಂದ ಭಾಷೆ ಬದಲಾಯಿಸಬಹುದು",
      postBtn: "ಪೋಸ್ಟ್ ಮಾಡಿ",
      loadError: "ವೇದಿಕೆಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
      tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      noPosts: "ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳಿಲ್ಲ — ನೀವೇ ಮೊದಲು ಕೇಳಿ!",
      repliesWord: "ಉತ್ತರಗಳು",
      replyPlaceholder: "ಸಹಾಯಕ ಉತ್ತರ ಬರೆಯಿರಿ...",
      helplinesTitle: "ತಜ್ಞರ ಸಹಾಯವಾಣಿಗಳು",
      updatesTitle: "ಇತ್ತೀಚಿನ ಮಾಹಿತಿ",
      weatherHint: "ಹವಾಮಾನ ಆಧಾರಿತ ಬೆಳೆ ಸಲಹೆಗಾಗಿ AgriPath AI ಅಥವಾ Robo ಅನ್ನು ಕೇಳಿ.",
    },
    schemes: [
      { title: "PM-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ", description: "ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 (₹2,000 ರ 3 ಕಂತುಗಳಲ್ಲಿ) ನೇರ ಆದಾಯ ಬೆಂಬಲ.", link: SCHEME_LINKS[0] },
      { title: "PM ಫಸಲ್ ಬೀಮಾ ಯೋಜನೆ (PMFBY)", description: "ಬರ, ಪ್ರವಾಹ, ಕೀಟ ಮತ್ತು ರೋಗ ನಷ್ಟಕ್ಕೆ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂನಲ್ಲಿ ಬೆಳೆ ವಿಮೆ.", link: SCHEME_LINKS[1] },
      { title: "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)", description: "ಸಕಾಲದಲ್ಲಿ ಮರುಪಾವತಿ ಮಾಡಿದರೆ 4% ಬಡ್ಡಿಯಲ್ಲಿ ₹3 ಲಕ್ಷದವರೆಗೆ ಕೃಷಿ ಸಾಲ.", link: SCHEME_LINKS[2] },
      { title: "ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಯೋಜನೆ", description: "ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಬೆಳೆಗೆ ತಕ್ಕ ರಸಗೊಬ್ಬರ ಶಿಫಾರಸು ಕಾರ್ಡ್.", link: SCHEME_LINKS[3] },
      { title: "PM ಕೃಷಿ ಸಿಂಚಾಯಿ ಯೋಜನೆ", description: "ಹನಿ ಮತ್ತು ತುಂತುರು ನೀರಾವರಿಗೆ ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ ('ಪ್ರತಿ ಹನಿಗೆ ಹೆಚ್ಚು ಬೆಳೆ').", link: SCHEME_LINKS[4] },
      { title: "e-NAM (ರಾಷ್ಟ್ರೀಯ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ)", description: "ಭಾರತದ ಮಂಡಿಗಳಲ್ಲಿ ಆನ್‌ಲೈನ್ ಮೂಲಕ ಬೆಳೆ ಮಾರಿ ಉತ್ತಮ ಬೆಲೆ ಪಡೆಯಿರಿ.", link: SCHEME_LINKS[5] },
    ],
    guides: [
      { title: "ಮುಂಗಾರು ಬಿತ್ತನೆ ಮಾರ್ಗದರ್ಶಿ", description: "ಮುಂಗಾರು ಮಳೆ ಆರಂಭವಾದ ತಕ್ಷಣ ಭತ್ತ, ಹತ್ತಿ, ಮೆಕ್ಕೆಜೋಳ ಮತ್ತು ಸೋಯಾಬೀನ್ ಬಿತ್ತನೆ ಮಾಡಿ; ಪ್ರಮಾಣೀಕೃತ ಬೀಜ ಬಳಸಿ." },
      { title: "ಹಿಂಗಾರು ಬೆಳೆ ಯೋಜನೆ", description: "ನವೆಂಬರ್ ಮಧ್ಯದೊಳಗೆ ಗೋಧಿ, ಕಡಲೆ ಮತ್ತು ಸಾಸಿವೆ ಬಿತ್ತನೆ ಮಾಡಿದರೆ ಉತ್ತಮ ಇಳುವರಿ ಸಿಗುತ್ತದೆ." },
      { title: "ಹನಿ ನೀರಾವರಿ ಮೂಲಗಳು", description: "ಹನಿ ನೀರಾವರಿಯಿಂದ 40–60% ನೀರು ಉಳಿಸಿ; PMKSY ಅಡಿಯಲ್ಲಿ ಸಣ್ಣ ರೈತರಿಗೆ ಸಹಾಯಧನ ಲಭ್ಯವಿದೆ." },
      { title: "ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣ", description: "ಬೇವಿನ ಎಣ್ಣೆ, ಫೆರೋಮೋನ್ ಬಲೆ ಮತ್ತು ಹಳದಿ ಅಂಟು ಬಲೆಗಳು ರಾಸಾಯನಿಕ ವೆಚ್ಚವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ." },
      { title: "ಕೊಯ್ಲಿನ ನಂತರದ ಸಂಗ್ರಹಣೆ", description: "ಧಾನ್ಯಗಳನ್ನು 12% ಕ್ಕಿಂತ ಕಡಿಮೆ ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ ಗಾಳಿಯಾಡದ ಚೀಲಗಳಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ." },
      { title: "ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಗೊಬ್ಬರ ಸಮತೋಲನ", description: "ಪ್ರತಿ 2 ವರ್ಷಕ್ಕೊಮ್ಮೆ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಪ್ರಕಾರ NPK ಬಳಸಿ." },
    ],
    helplines: [
      { name: "ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ (ಅಖಿಲ ಭಾರತ)", number: "1800-180-1551", note: "ಉಚಿತ, 22 ಭಾಷೆಗಳಲ್ಲಿ ನೆರವು" },
      { name: "PM-ಕಿಸಾನ್ ಸಹಾಯವಾಣಿ", number: "155261 / 011-24300606", note: "ಕಂತು ಮತ್ತು ನೋಂದಣಿ ಮಾಹಿತಿ" },
      { name: "PMFBY ಬೆಳೆ ವಿಮೆ", number: "14447", note: "ವಿಮೆ ಕ್ಲೇಮ್ ಮತ್ತು ನೋಂದಣಿ ನೆರವು" },
      { name: "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಮಾಹಿತಿ", number: "1800-180-1111", note: "ಬ್ಯಾಂಕ್ ಮತ್ತು ಸಾಲ ನೆರವು" },
    ],
    updates: [
      { title: "PM-ಕಿಸಾನ್ ಕಂತು ಮಾಹಿತಿ", date: "ಸೆಪ್ಟೆಂ 2026", description: "ಮುಂದಿನ ₹2,000 ಕಂತು ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ. ವಿಳಂಬ ತಪ್ಪಿಸಲು pmkisan.gov.in ನಲ್ಲಿ e-KYC ಪೂರ್ಣಗೊಳಿಸಿ." },
      { title: "ಮಳೆಗಾಲದ ಸಲಹೆ", date: "ಸೆಪ್ಟೆಂ 2026", description: "IMD ಸಾಮಾನ್ಯ ಮಳೆ ಮುನ್ಸೂಚನೆ ನೀಡಿದೆ. ಹಿಂಗಾರು ಭೂಮಿ ಸಿದ್ಧತೆ ಮತ್ತು ಬೀಜ ಖರೀದಿಯನ್ನು ಮುಂಚಿತವಾಗಿ ಯೋಜಿಸಿ." },
      { title: "PMFBY ನೋಂದಣಿ ಆರಂಭ", date: "ಸೆಪ್ಟೆಂ 2026", description: "ಕೊನೆಯ ದಿನಾಂಕದ ಮೊದಲು ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಅಥವಾ CSC ಕೇಂದ್ರದಲ್ಲಿ ಹಿಂಗಾರು ಬೆಳೆ ವಿಮೆ ಮಾಡಿಸಿ." },
    ],
  },
  mr: {
    ui: {
      backToHome: "मुख्यपृष्ठावर परत जा",
      pageTitle: "शेतकरी समुदाय",
      pageSubtitle: "प्रश्न विचारा, अनुभव शेअर करा आणि सरकारी योजनांची माहिती मिळवा",
      tabs: { forum: "चर्चा मंच", schemes: "योजना", guides: "मार्गदर्शक", help: "हेल्पलाइन", complaints: "तक्रारी" },
      joinTitle: "चर्चेत सहभागी व्हा",
      joinDesc: "शेतकरी मंचावर प्रश्न वाचण्यासाठी आणि विचारण्यासाठी साइन इन करा.",
      signInBtn: "पुढे जाण्यासाठी साइन इन करा",
      askTitle: "समुदायाला विचारा",
      titlePlaceholder: "विषय — उदा. काळ्या मातीत कापसासाठी उत्तम खत कोणते?",
      bodyPlaceholder: "तुमचा प्रश्न लिहा किंवा शेतीचा अनुभव शेअर करा...",
      postingIn: "पोस्टची भाषा",
      changeLangHint: "हेडरमधून भाषा बदलू शकता",
      postBtn: "पोस्ट करा",
      loadError: "मंच लोड होऊ शकला नाही.",
      tryAgain: "पुन्हा प्रयत्न करा",
      noPosts: "अजून कोणतेही प्रश्न नाहीत — पहिला प्रश्न तुम्ही विचारा!",
      repliesWord: "उत्तरे",
      replyPlaceholder: "उपयुक्त उत्तर लिहा...",
      helplinesTitle: "तज्ज्ञ हेल्पलाइन",
      updatesTitle: "ताज्या बातम्या",
      weatherHint: "हवामानानुसार पीक सल्ल्यासाठी AgriPath AI किंवा मुख्यपृष्ठावरील Robo ला विचारा.",
    },
    schemes: [
      { title: "पीएम-किसान सन्मान निधी", description: "शेतकरी कुटुंबांना वर्षाला ₹6,000 (तीन ₹2,000 हप्त्यांत) थेट आर्थिक मदत.", link: SCHEME_LINKS[0] },
      { title: "पीएम पीक विमा योजना (PMFBY)", description: "दुष्काळ, पूर, कीड आणि रोगांच्या नुकसानीसाठी कमी हप्त्यात पीक विमा संरक्षण.", link: SCHEME_LINKS[1] },
      { title: "किसान क्रेडिट कार्ड (KCC)", description: "वेळेवर परतफेड केल्यास 4% व्याजदराने ₹3 लाखांपर्यंत स्वस्त पीक कर्ज.", link: SCHEME_LINKS[2] },
      { title: "मृदा आरोग्य पत्रिका योजना", description: "मोफत माती परीक्षण आणि जमिनीनुसार खत वापराचे मार्गदर्शन.", link: SCHEME_LINKS[3] },
      { title: "पीएम कृषी सिंचन योजना", description: "ठिबक व तुषार सिंचनासाठी सरकारी अनुदान ('हर खेत को पानी').", link: SCHEME_LINKS[4] },
      { title: "e-NAM (राष्ट्रीय कृषी बाजार)", description: "देशभरातील बाजार समित्यांमध्ये ऑनलाइन विक्री करून चांगला दर मिळवा.", link: SCHEME_LINKS[5] },
    ],
    guides: [
      { title: "खरीप हंगाम पेरणी मार्गदर्शन", description: "पावसाळ्याच्या सुरुवातीला भात, कापूस, मका आणि सोयाबीनची पेरणी करा आणि प्रमाणित बियाणे वापरा." },
      { title: "रब्बी हंगाम पीक नियोजन", description: "नोव्हेंबरच्या मध्यापर्यंत गहू, हरभरा आणि मोहरी पेरल्यास उत्तम उत्पादन मिळते." },
      { title: "ठिबक सिंचन माहिती", description: "ठिबक सिंचनाने 40–60% पाण्याची बचत होते; PMKSY अंतर्गत लहान शेतकऱ्यांना अनुदान मिळते." },
      { title: "नैसर्गिक कीड नियंत्रण", description: "कडुनिंब तेल, कामगंध सापळे आणि पिवळे चिकट सापळे फवारणीचा खर्च कमी करतात." },
      { title: "काढणीनंतर धान्य साठवणूक", description: "धान्य 12% पेक्षा कमी आर्द्रतेपर्यंत वाळवून हवाबंद पिशव्या किंवा कोठीत साठवा." },
      { title: "माती परीक्षण व संतुलित खते", description: "दर 2 वर्षांनी माती परीक्षण करून मृदा आरोग्य कार्डनुसार NPK खत द्या." },
    ],
    helplines: [
      { name: "किसान कॉल सेंटर (अखिल भारतीय)", number: "1800-180-1551", note: "मोफत, 22 भाषांमध्ये मदत" },
      { name: "पीएम-किसान हेल्पलाइन", number: "155261 / 011-24300606", note: "हप्ता व नोंदणी माहिती" },
      { name: "PMFBY पीक विमा", number: "14447", note: "विमा दावा व नोंदणी मदत" },
      { name: "किसान क्रेडिट कार्ड माहिती", number: "1800-180-1111", note: "बँक व कर्ज मदत" },
    ],
    updates: [
      { title: "पीएम-किसान हप्ता वेळापत्रक", date: "सप्टें 2026", description: "पुढील ₹2,000 चा हप्ता लवकरच अपेक्षित आहे. विलंब टाळण्यासाठी pmkisan.gov.in वर e-KYC पूर्ण करा." },
      { title: "पावसाळा सल्ला", date: "सप्टें 2026", description: "IMD ने सामान्य पावसाचा अंदाज दिला आहे. रब्बी पूर्वमशागत आणि बियाणे खरेदीचे नियोजन आधीच करा." },
      { title: "PMFBY नोंदणी सुरू", date: "सप्टें 2026", description: "मुदतीपूर्वी जवळच्या बँकेत किंवा CSC केंद्रावर रब्बी पिकांचा विमा उतरवा." },
    ],
  },
};
