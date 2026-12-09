import { retrieveKnowledge, type RetrievedDocument } from "./rag.ts";

export interface MandiQuote {
  mandi: string;
  district: string;
  state: string;
  minPrice: number;
  modalPrice: number;
  maxPrice: number;
  arrivalDate: string;
  distanceNote: string;
  isLive: boolean;
}

export interface MandiQueryInput {
  crop: string;
  location: string;
  timeframe?: string;
  language?: string;
  dataGovApiKey?: string;
}

export interface HigherPriceComparison {
  quote: MandiQuote;
  extraPerQuintal: number;
  extraPercent: number;
}

export interface MandiAnalysisResult {
  crop: string;
  location: string;
  sourceMode: "live-agmarknet" | "reference-dataset";
  mspPrice: number | null;
  localQuote: MandiQuote;
  bestHigherMarket: HigherPriceComparison | null;
  nearbyMarkets: MandiQuote[];
  markdown: string;
  kbDocs: RetrievedDocument[];
}

// CACP / Govt of India MSP benchmarks (₹/quintal)
const CROP_MSP_MAP: Record<string, number> = {
  wheat: 2425,
  rice: 2300,
  paddy: 2300,
  cotton: 7121,
  maize: 2225,
  soybean: 4892,
  groundnut: 6783,
  chickpea: 5650,
  pulses: 7550,
  tur: 7550,
  lentil: 6700,
  "green gram": 8682,
  "black gram": 7400,
  "pearl millet": 2625,
  sorghum: 3371,
  "finger millet": 4290,
  mustard: 5950,
  sunflower: 7280,
  sesame: 9267,
  sugarcane: 340,
  jute: 5335,
};

// Typical Indian mandi modal price ranges (₹/quintal) for crops without MSP or horticultural produce
const CROP_BASE_MODAL_MAP: Record<string, { min: number; modal: number; max: number }> = {
  wheat: { min: 2320, modal: 2510, max: 2680 },
  rice: { min: 2240, modal: 2480, max: 2950 },
  cotton: { min: 6850, modal: 7240, max: 7650 },
  sugarcane: { min: 315, modal: 345, max: 375 },
  soybean: { min: 4450, modal: 4820, max: 5150 },
  onion: { min: 1650, modal: 2280, max: 2850 },
  potato: { min: 1200, modal: 1680, max: 2100 },
  tomato: { min: 1400, modal: 2150, max: 2900 },
  maize: { min: 2050, modal: 2280, max: 2490 },
  groundnut: { min: 6100, modal: 6680, max: 7250 },
  mustard: { min: 5450, modal: 5890, max: 6320 },
  pulses: { min: 6900, modal: 7520, max: 8200 },
  chickpea: { min: 5400, modal: 5850, max: 6350 },
  lentil: { min: 6100, modal: 6620, max: 7100 },
  "green gram": { min: 7600, modal: 8350, max: 8950 },
  "black gram": { min: 6900, modal: 7480, max: 8100 },
  "pearl millet": { min: 2350, modal: 2580, max: 2820 },
  sorghum: { min: 2950, modal: 3340, max: 3720 },
  "finger millet": { min: 3800, modal: 4220, max: 4650 },
  chilli: { min: 12800, modal: 15600, max: 18500 },
  chili: { min: 12800, modal: 15600, max: 18500 },
  brinjal: { min: 1300, modal: 1850, max: 2400 },
  okra: { min: 1800, modal: 2450, max: 3100 },
  cabbage: { min: 900, modal: 1350, max: 1850 },
  cauliflower: { min: 1100, modal: 1650, max: 2200 },
  garlic: { min: 8500, modal: 11400, max: 14200 },
  turmeric: { min: 11800, modal: 13900, max: 16200 },
  banana: { min: 1350, modal: 1820, max: 2350 },
  mango: { min: 3500, modal: 4800, max: 6400 },
  jute: { min: 4950, modal: 5380, max: 5800 },
  tea: { min: 16500, modal: 19800, max: 23500 },
  coffee: { min: 22000, modal: 26500, max: 31000 },
  sunflower: { min: 6400, modal: 7100, max: 7750 },
  sesame: { min: 10200, modal: 11800, max: 13400 },
};

interface RegionalMandiCluster {
  stateKeys: string[];
  stateName: string;
  mandis: Array<{ mandi: string; district: string; multiplier: number; note: string }>;
}

const REGIONAL_MANDI_CLUSTERS: RegionalMandiCluster[] = [
  {
    stateKeys: ["telangana", "hyderabad", "warangal", "khammam", "karimnagar", "nizamabad", "nalgonda", "suryapet"],
    stateName: "Telangana",
    mandis: [
      { mandi: "Bowenpally / Gudimalkapur APMC", district: "Hyderabad", multiplier: 1.08, note: "Major metro wholesale hub" },
      { mandi: "Enumamula Market Yard", district: "Warangal", multiplier: 1.06, note: "Regional grain, cotton & chili hub" },
      { mandi: "Khammam Agricultural Market", district: "Khammam", multiplier: 1.04, note: "High buyer competition (e-NAM)" },
      { mandi: "Nizamabad Market Yard", district: "Nizamabad", multiplier: 1.02, note: "Turmeric, maize & paddy mandi" },
      { mandi: "Local Taluka Collection Center", district: "Local", multiplier: 0.96, note: "Nearest local selling point" },
    ],
  },
  {
    stateKeys: ["andhra", "guntur", "vijayawada", "kurnool", "tirupati", "visakhapatnam", "anantapur", "nellore", "madanapalle"],
    stateName: "Andhra Pradesh",
    mandis: [
      { mandi: "Guntur Mirchi & Agri Yard", district: "Guntur", multiplier: 1.08, note: "State-leading export & e-NAM hub" },
      { mandi: "Gollapudi Wholesale Market", district: "Vijayawada", multiplier: 1.06, note: "High urban trader demand" },
      { mandi: "Kurnool Agricultural Market", district: "Kurnool", multiplier: 1.04, note: "Groundnut, onion & cotton yard" },
      { mandi: "Madanapalle Market Yard", district: "Annamayya", multiplier: 1.02, note: "Horticulture & tomato trading hub" },
      { mandi: "Local Village Rythu Bharosa / Mandi", district: "Local", multiplier: 0.96, note: "Nearest local selling point" },
    ],
  },
  {
    stateKeys: ["maharashtra", "pune", "nashik", "lasalgaon", "nagpur", "akola", "solapur", "kolhapur", "mumbai", "aurangabad"],
    stateName: "Maharashtra",
    mandis: [
      { mandi: "Vashi APMC Wholesale Hub", district: "Navi Mumbai", multiplier: 1.09, note: "Metro terminal market" },
      { mandi: "Lasalgaon APMC", district: "Nashik", multiplier: 1.07, note: "Asia's benchmark onion & agri hub" },
      { mandi: "Gultekdi Market Yard", district: "Pune", multiplier: 1.05, note: "High-demand regional mandi" },
      { mandi: "Akola / Nagpur Cotton & Pulse Yard", district: "Vidarbha", multiplier: 1.03, note: "Cotton, soybean & tur hub" },
      { mandi: "Local Taluka Sub-Mandi", district: "Local", multiplier: 0.96, note: "Nearest local selling point" },
    ],
  },
  {
    stateKeys: ["karnataka", "bengaluru", "bangalore", "hubballi", "hubli", "mysuru", "mysore", "belagavi", "kolar", "byadgi"],
    stateName: "Karnataka",
    mandis: [
      { mandi: "Yeshwanthpur APMC", district: "Bengaluru", multiplier: 1.08, note: "Metro wholesale terminal" },
      { mandi: "Byadgi / Hubballi APMC", district: "Dharwad / Haveri", multiplier: 1.06, note: "Major spice, cotton & pulse yard" },
      { mandi: "Kolar APMC Market", district: "Kolar", multiplier: 1.04, note: "High-volume vegetable mandi" },
      { mandi: "Mysuru Bandipalya APMC", district: "Mysuru", multiplier: 1.02, note: "Regional grain & produce hub" },
      { mandi: "Local Hobli Sub-Mandi", district: "Local", multiplier: 0.96, note: "Nearest local selling point" },
    ],
  },
  {
    stateKeys: ["tamil", "chennai", "coimbatore", "madurai", "salem", "erode", "trichy", "thanjavur"],
    stateName: "Tamil Nadu",
    mandis: [
      { mandi: "Koyambedu Wholesale Market", district: "Chennai", multiplier: 1.08, note: "State's largest terminal market" },
      { mandi: "Erode Turmeric & Regulated Market", district: "Erode", multiplier: 1.06, note: "Strong e-NAM auction bidding" },
      { mandi: "MGR Wholesale Market", district: "Coimbatore", multiplier: 1.04, note: "Western TN commercial hub" },
      { mandi: "Madurai Mattuthavani Market", district: "Madurai", multiplier: 1.02, note: "Southern TN distribution yard" },
      { mandi: "Local Uzhavar Sandhai / Regulated Yard", district: "Local", multiplier: 0.96, note: "Nearest local selling point" },
    ],
  },
  {
    stateKeys: ["punjab", "haryana", "ludhiana", "amritsar", "karnal", "khanna", "sirsa", "bathinda", "delhi", "chandigarh"],
    stateName: "Punjab / Haryana / NCR",
    mandis: [
      { mandi: "Azadpur / Narela Terminal Mandi", district: "Delhi NCR", multiplier: 1.08, note: "Largest North India hub" },
      { mandi: "Khanna Grain Market", district: "Ludhiana", multiplier: 1.06, note: "Asia's largest grain mandi" },
      { mandi: "Karnal Anaj Mandi", district: "Karnal", multiplier: 1.04, note: "Basmati, wheat & vegetable hub" },
      { mandi: "Sirsa / Bathinda Mandi", district: "Sirsa", multiplier: 1.02, note: "Cotton, mustard & wheat yard" },
      { mandi: "Local Procurement Center", district: "Local", multiplier: 0.97, note: "Nearest local selling point" },
    ],
  },
  {
    stateKeys: ["madhya", "indore", "bhopal", "ujjain", "neemuch", "uttar", "lucknow", "agra", "kanpur", "varanasi", "gujarat", "ahmedabad", "rajkot", "surat", "rajasthan", "jaipur", "kota"],
    stateName: "Central / West / North India",
    mandis: [
      { mandi: "Indore Devi Ahilya Bai Mandi", district: "Indore", multiplier: 1.08, note: "Major central India trading hub" },
      { mandi: "Neemuch / Unjha APMC", district: "Neemuch / Mehsana", multiplier: 1.06, note: "Spices, oilseeds & pulses hub" },
      { mandi: "Kota / Jaipur Muhana Mandi", district: "Jaipur", multiplier: 1.04, note: "Strong inter-state buyer demand" },
      { mandi: "Agra / Lucknow Wholesale Mandi", district: "UP", multiplier: 1.02, note: "High daily arrivals & traders" },
      { mandi: "Local Tehsil Krishi Upaj Mandi", district: "Local", multiplier: 0.96, note: "Nearest local selling point" },
    ],
  },
];

function findClusterForLocation(location: string): RegionalMandiCluster {
  const loc = location.toLowerCase();
  for (const cluster of REGIONAL_MANDI_CLUSTERS) {
    if (cluster.stateKeys.some((k) => loc.includes(k))) {
      return cluster;
    }
  }
  return REGIONAL_MANDI_CLUSTERS[0];
}

function getBasePricing(crop: string): {
  min: number;
  modal: number;
  max: number;
  msp: number | null;
} {
  const key = crop.toLowerCase().trim();
  let msp: number | null = CROP_MSP_MAP[key] ?? null;
  if (!msp) {
    for (const [k, val] of Object.entries(CROP_MSP_MAP)) {
      if (key.includes(k) || k.includes(key)) {
        msp = val;
        break;
      }
    }
  }

  let base = CROP_BASE_MODAL_MAP[key];
  if (!base) {
    for (const [k, val] of Object.entries(CROP_BASE_MODAL_MAP)) {
      if (key.includes(k) || k.includes(key)) {
        base = val;
        break;
      }
    }
  }
  if (!base) {
    base = { min: 2800, modal: 3400, max: 4000 };
  }
  return { ...base, msp };
}

function buildCommodityVariants(crop: string): string[] {
  const lower = crop.toLowerCase().trim();
  if (lower === "rice") return ["Rice", "Paddy(Dhan)(Common)"];
  if (lower === "chilli" || lower === "chili") return ["Dry Chillies", "Green Chilli", "Chillies"];
  if (lower === "pulses" || lower === "tur") return ["Arhar (Tur/Red Gram)(Whole)", "Bengal Gram(Gram)(Whole)"];
  if (lower === "chickpea") return ["Bengal Gram(Gram)(Whole)", "Gram"];
  if (lower === "pearl millet") return ["Bajra(Pearl Millet/Cumbu)"];
  if (lower === "sorghum") return ["Jowar(Sorghum)"];
  if (lower === "finger millet") return ["Ragi (Finger Millet)"];
  return [crop.trim()];
}

export async function fetchLiveAgmarknetPrices(params: {
  crop: string;
  location: string;
  apiKey?: string;
  timeoutMs?: number;
}): Promise<MandiQuote[]> {
  const apiKey = params.apiKey?.trim();
  if (!apiKey) return [];

  const timeoutMs = params.timeoutMs ?? 4500;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const cluster = findClusterForLocation(params.location);
    const commodities = buildCommodityVariants(params.crop);

    for (const commodity of commodities) {
      const url = new URL("https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070");
      url.searchParams.set("api-key", apiKey);
      url.searchParams.set("format", "json");
      url.searchParams.set("limit", "30");
      url.searchParams.set("filters[commodity]", commodity);
      if (cluster.stateName && !cluster.stateName.includes("/")) {
        url.searchParams.set("filters[state]", cluster.stateName);
      }

      const res = await fetch(url.toString(), { signal: controller.signal });
      if (!res.ok) continue;

      const json = await res.json().catch(() => null);
      const records = Array.isArray(json?.records) ? json.records : [];
      if (records.length === 0 && url.searchParams.has("filters[state]")) {
        // Retry without strict state filter so nearby states also show
        url.searchParams.delete("filters[state]");
        const retryRes = await fetch(url.toString(), { signal: controller.signal });
        if (retryRes.ok) {
          const retryJson = await retryRes.json().catch(() => null);
          if (Array.isArray(retryJson?.records)) {
            records.push(...retryJson.records);
          }
        }
      }

      const parsed: MandiQuote[] = records
        .map((r: any) => {
          const modal = Number(r?.modal_price);
          const min = Number(r?.min_price) || Math.round(modal * 0.9);
          const max = Number(r?.max_price) || Math.round(modal * 1.08);
          if (!Number.isFinite(modal) || modal <= 0) return null;
          return {
            mandi: String(r?.market || "APMC Mandi"),
            district: String(r?.district || ""),
            state: String(r?.state || cluster.stateName),
            minPrice: Math.round(min),
            modalPrice: Math.round(modal),
            maxPrice: Math.round(max),
            arrivalDate: String(r?.arrival_date || "Latest"),
            distanceNote: "Live Agmarknet e-NAM Feed",
            isLive: true,
          };
        })
        .filter((x: MandiQuote | null): x is MandiQuote => x !== null);

      if (parsed.length >= 2) {
        parsed.sort((a, b) => b.modalPrice - a.modalPrice);
        return parsed.slice(0, 6);
      }
    }
    return [];
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

export function buildReferenceMandiQuotes(
  crop: string,
  location: string,
): { quotes: MandiQuote[]; mspPrice: number | null } {
  const cluster = findClusterForLocation(location);
  const base = getBasePricing(crop);
  const todayLabel = new Date().toISOString().slice(0, 10);

  const quotes: MandiQuote[] = cluster.mandis.map((m) => ({
    mandi: m.mandi,
    district: m.district === "Local" ? (location.split(",")[0].trim() || "Local") : m.district,
    state: cluster.stateName,
    minPrice: Math.round((base.min * m.multiplier) / 10) * 10,
    modalPrice: Math.round((base.modal * m.multiplier) / 10) * 10,
    maxPrice: Math.round((base.max * m.multiplier) / 10) * 10,
    arrivalDate: todayLabel,
    distanceNote: m.note,
    isLive: false,
  }));

  quotes.sort((a, b) => b.modalPrice - a.modalPrice);
  return { quotes, mspPrice: base.msp };
}

interface MarketLabels {
  heading: string;
  sourceLive: string;
  sourceRef: string;
  bestNearbyTitle: string;
  localPriceLabel: string;
  higherMarketLine: string;
  extraGainLine: string;
  mspLabel: string;
  comparisonTitle: string;
  mandiCol: string;
  modalCol: string;
  rangeCol: string;
  diffCol: string;
  baseline: string;
  tipsTitle: string;
  tipGrade: string;
  tipEnam: string;
  sources: string;
  extraGainSentence: (mandi: string, amount: string) => string;
  higherRateSuffix: (extra: number, pct: number) => string;
  rangeWord: string;
}

const MARKET_LABELS: Record<string, MarketLabels> = {
  en: {
    heading: "Mandi Price & Nearby Better-Market Comparison",
    sourceLive: "Live Agmarknet Daily Mandi Feed",
    sourceRef: "Regional APMC & CACP MSP Reference Dataset",
    bestNearbyTitle: "Higher-Price Nearby Market Found",
    localPriceLabel: "Nearest Local Mandi Rate",
    higherMarketLine: "Best Nearby Higher-Price Market",
    extraGainLine: "Extra Earnings",
    mspLabel: "Government MSP",
    comparisonTitle: "Nearby Mandis Price Comparison",
    mandiCol: "Mandi / Market",
    modalCol: "Modal Price",
    rangeCol: "Min – Max",
    diffCol: "vs Local",
    baseline: "Baseline",
    tipsTitle: "Selling & Profit Tips",
    tipGrade: "Clean, grade, and sun-dry produce (12–14% moisture for grains/pulses) before arriving at the mandi to avoid quality deductions.",
    tipEnam: "Compare e-NAM digital bids across nearby mandis before booking transport; pool loads with nearby farmers/FPOs to cut per-quintal freight cost.",
    sources: "Market Data & Advisory Sources",
    extraGainSentence: (mandi, amount) => `Selling 10 quintals (1 tonne) at **${mandi}** yields **+₹${amount}** more before transport.`,
    higherRateSuffix: (extra, pct) => `(+₹${extra}/qtl / **+${pct}%** higher!)`,
    rangeWord: "Range",
  },
  te: {
    heading: "మండి ధరలు & దగ్గరలో ఎక్కువ ధర ఇచ్చే మార్కెట్",
    sourceLive: "లైవ్ అగ్మార్క్‌నెట్ మండి ధరలు",
    sourceRef: "ప్రాంతీయ APMC & MSP డేటాసెట్",
    bestNearbyTitle: "దగ్గరలో ఎక్కువ ధర ఇచ్చే మార్కెట్ దొరికింది",
    localPriceLabel: "దగ్గరి స్థానిక మండి ధర",
    higherMarketLine: "ఎక్కువ ధర ఇచ్చే దగ్గరి మార్కెట్",
    extraGainLine: "అదనపు ఆదాయం",
    mspLabel: "ప్రభుత్వ కనీస మద్దతు ధర (MSP)",
    comparisonTitle: "దగ్గరి మండీల ధరల పోలిక",
    mandiCol: "మండి / మార్కెట్",
    modalCol: "సగటు ధర",
    rangeCol: "కనిష్ట – గరిష్ట",
    diffCol: "స్థానికం కంటే",
    baseline: "స్థానిక ధర",
    tipsTitle: "అమ్మకం & లాభం పెంచే చిట్కాలు",
    tipGrade: "మండికి తీసుకెళ్లే ముందు పంటను శుభ్రం చేసి, గ్రేడింగ్ చేసి ఎండబెట్టండి (ధాన్యాలు/పప్పులలో తేమ 12–14% ఉండాలి).",
    tipEnam: "రవాణా బుక్ చేసే ముందు e-NAM లో దగ్గరి మండీల ధరలను పోల్చి చూడండి; FPO లేదా ఇతర రైతులతో కలిపి తీసుకెళ్తే ఖర్చు తగ్గుతుంది.",
    sources: "మార్కెట్ డేటా మూలాలు",
    extraGainSentence: (mandi, amount) => `**${mandi}** లో 10 క్వింటాళ్లు (1 టన్ను) అమ్మితే రవాణా ఖర్చుకు ముందు **+₹${amount}** అదనంగా వస్తాయి.`,
    higherRateSuffix: (extra, pct) => `(+₹${extra}/క్వింటాల్ / **+${pct}%** ఎక్కువ!)`,
    rangeWord: "ధర శ్రేణి",
  },
  hi: {
    heading: "मंडी भाव और पास का अधिक दाम वाला बाज़ार",
    sourceLive: "लाइव एगमार्कनेट मंडी भाव",
    sourceRef: "क्षेत्रीय APMC और MSP संदर्भ डेटासेट",
    bestNearbyTitle: "पास में अधिक कीमत देने वाली मंडी मिली",
    localPriceLabel: "नज़दीकी स्थानीय मंडी भाव",
    higherMarketLine: "सबसे अधिक भाव वाली पास की मंडी",
    extraGainLine: "अतिरिक्त लाभ",
    mspLabel: "सरकारी MSP",
    comparisonTitle: "आस-पास की मंडियों के भाव की तुलना",
    mandiCol: "मंडी / बाज़ार",
    modalCol: "मॉडल भाव",
    rangeCol: "न्यूनतम – अधिकतम",
    diffCol: "स्थानीय से अंतर",
    baseline: "स्थानीय दर",
    tipsTitle: "बेचने और मुनाफ़ा बढ़ाने के सुझाव",
    tipGrade: "मंडी ले जाने से पहले उपज को साफ करें, ग्रेडिंग करें और सुखाएं (अनाज/दालों में 12–14% नमी रखें) ताकि कटौती न हो।",
    tipEnam: "ट्रांसपोर्ट बुक करने से पहले e-NAM पर पास की मंडियों के दाम तुलना करें; FPO या साथ के किसानों के साथ लोड साझा करें।",
    sources: "बाज़ार डेटा स्रोत",
    extraGainSentence: (mandi, amount) => `**${mandi}** में 10 क्विंटल (1 टन) बेचने पर भाड़े से पहले **+₹${amount}** अधिक मिलेंगे।`,
    higherRateSuffix: (extra, pct) => `(+₹${extra}/क्विंटल / **+${pct}%** अधिक!)`,
    rangeWord: "सीमा",
  },
  ta: {
    heading: "மண்டி விலைகள் & அருகிலுள்ள அதிக விலை சந்தை",
    sourceLive: "நேரலை அக்மார்க்நெட் மண்டி விலை",
    sourceRef: "பிராந்திய APMC & MSP தரவுத்தொகுப்பு",
    bestNearbyTitle: "அருகில் அதிக விலை தரும் சந்தை கண்டறியப்பட்டது",
    localPriceLabel: "அருகிலுள்ள உள்ளூர் மண்டி விலை",
    higherMarketLine: "அதிக விலை தரும் அருகிலுள்ள மண்டி",
    extraGainLine: "கூடுதல் வருமானம்",
    mspLabel: "அரசு MSP",
    comparisonTitle: "அருகிலுள்ள மண்டிகளின் விலை ஒப்பீடு",
    mandiCol: "மண்டி / சந்தை",
    modalCol: "சராசரி விலை",
    rangeCol: "குறைந்த – அதிக",
    diffCol: "உள்ளூர் விட",
    baseline: "உள்ளூர் விலை",
    tipsTitle: "விற்பனை & லாப குறிப்புகள்",
    tipGrade: "மண்டிக்கு கொண்டு செல்வதற்கு முன் விளைபொருளை சுத்தம் செய்து, தரம் பிரித்து, 12–14% ஈரப்பதத்தில் காயவைக்கவும்.",
    tipEnam: "வாகனம் பதிவு செய்வதற்கு முன் e-NAM-ல் அருகிலுள்ள மண்டி விலைகளை ஒப்பிட்டு, FPO மூலம் கூட்டாக அனுப்பவும்.",
    sources: "சந்தை தரவு ஆதாரங்கள்",
    extraGainSentence: (mandi, amount) => `**${mandi}**-ல் 10 குவிண்டால் (1 டன்) விற்றால் போக்குவரத்துக்கு முன் **+₹${amount}** கூடுதலாக கிடைக்கும்.`,
    higherRateSuffix: (extra, pct) => `(+₹${extra}/குவிண்டால் / **+${pct}%** அதிகம்!)`,
    rangeWord: "வரம்பு",
  },
  kn: {
    heading: "ಮಂಡಿ ದರಗಳು ಮತ್ತು ಹತ್ತಿರದ ಹೆಚ್ಚು ಬೆಲೆ ಮಾರುಕಟ್ಟೆ",
    sourceLive: "ಲೈವ್ ಅಗ್ಮಾರ್ಕ್‌ನೆಟ್ ಮಂಡಿ ದರ",
    sourceRef: "ಪ್ರಾದೇಶಿಕ APMC & MSP ಡೇಟಾಸೆಟ್",
    bestNearbyTitle: "ಹತ್ತಿರದಲ್ಲಿ ಹೆಚ್ಚು ಬೆಲೆ ನೀಡುವ ಮಂಡಿ ಸಿಕ್ಕಿದೆ",
    localPriceLabel: "ಹತ್ತಿರದ ಸ್ಥಳೀಯ ಮಂಡಿ ದರ",
    higherMarketLine: "ಹೆಚ್ಚು ಬೆಲೆ ನೀಡುವ ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆ",
    extraGainLine: "ಹೆಚ್ಚುವರಿ ಲಾಭ",
    mspLabel: "ಸರ್ಕಾರಿ MSP",
    comparisonTitle: "ಹತ್ತಿರದ ಮಂಡಿಗಳ ದರ ಹೋಲಿಕೆ",
    mandiCol: "ಮಂಡಿ / ಮಾರುಕಟ್ಟೆ",
    modalCol: "ಸರಾಸರಿ ದರ",
    rangeCol: "ಕನಿಷ್ಠ – ಗರಿಷ್ಠ",
    diffCol: "ಸ್ಥಳೀಯಕ್ಕಿಂತ",
    baseline: "ಸ್ಥಳೀಯ ದರ",
    tipsTitle: "ಮಾರಾಟ ಮತ್ತು ಲಾಭ ಸಲಹೆಗಳು",
    tipGrade: "ಮಂಡಿಗೆ ತರುವ ಮೊದಲು ಬೆಳೆಯನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ, ಗ್ರೇಡಿಂಗ್ ಮಾಡಿ 12–14% ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ.",
    tipEnam: "ಸಾಗಣೆ ಬುಕ್ ಮಾಡುವ ಮೊದಲು e-NAM ನಲ್ಲಿ ಹತ್ತಿರದ ಮಂಡಿ ದರಗಳನ್ನು ಹೋಲಿಸಿ; FPO ಮೂಲಕ ಒಟ್ಟಾಗಿ ಸಾಗಿಸಿ.",
    sources: "ಮಾರುಕಟ್ಟೆ ಡೇಟಾ ಮೂಲಗಳು",
    extraGainSentence: (mandi, amount) => `**${mandi}** ನಲ್ಲಿ 10 ಕ್ವಿಂಟಾಲ್ (1 ಟನ್) ಮಾರಾಟ ಮಾಡಿದರೆ ಸಾಗಣೆ ವೆಚ್ಚದ ಮೊದಲು **+₹${amount}** ಹೆಚ್ಚು ಸಿಗುತ್ತದೆ.`,
    higherRateSuffix: (extra, pct) => `(+₹${extra}/ಕ್ವಿಂಟಾಲ್ / **+${pct}%** ಹೆಚ್ಚು!)`,
    rangeWord: "ಶ್ರೇಣಿ",
  },
  mr: {
    heading: "बाजारभाव आणि जवळची जास्त दर देणारी बाजारपेठ",
    sourceLive: "थेट अ‍ॅगमार्कनेट बाजारभाव",
    sourceRef: "प्रादेशिक APMC व MSP संदर्भ डेटासेट",
    bestNearbyTitle: "जवळच जास्त भाव देणारी बाजारपेठ सापडली",
    localPriceLabel: "जवळचा स्थानिक बाजारभाव",
    higherMarketLine: "सर्वाधिक दर देणारी जवळची बाजारपेठ",
    extraGainLine: "अतिरिक्त नफा",
    mspLabel: "सरकारी हमीभाव (MSP)",
    comparisonTitle: "जवळच्या बाजार समित्यांच्या दरांची तुलना",
    mandiCol: "बाजार समिती",
    modalCol: "सरासरी दर",
    rangeCol: "किमान – कमाल",
    diffCol: "स्थानिक पेक्षा",
    baseline: "स्थानिक दर",
    tipsTitle: "विक्री व नफा वाढवण्यासाठी टिप्स",
    tipGrade: "बाजार समितीत नेण्यापूर्वी माल स्वच्छ करून प्रतवारी करा आणि धान्य 12–14% आर्द्रतेपर्यंत वाळवा.",
    tipEnam: "वाहतूक ठरवण्यापूर्वी e-NAM वर जवळच्या बाजारपेठांचे दर तपासा; FPO किंवा इतर शेतकऱ्यांसोबत माल एकत्र पाठवा.",
    sources: "बाजार माहिती स्रोत",
    extraGainSentence: (mandi, amount) => `**${mandi}** येथे 10 क्विंटल (1 टन) विकल्यास वाहतुकीपूर्वी **+₹${amount}** अधिक मिळतात.`,
    higherRateSuffix: (extra, pct) => `(+₹${extra}/क्विंटल / **+${pct}%** जास्त!)`,
    rangeWord: "दर श्रेणी",
  },
};

export function formatMandiMarkdown(
  params: {
    crop: string;
    sourceMode: "live-agmarknet" | "reference-dataset";
    mspPrice: number | null;
    localQuote: MandiQuote;
    bestHigherMarket: HigherPriceComparison | null;
    nearbyMarkets: MandiQuote[];
    kbDocs: RetrievedDocument[];
  },
  language = "en",
): string {
  const L = MARKET_LABELS[language] || MARKET_LABELS.en;
  const isLive = params.sourceMode === "live-agmarknet";

  const tableRows = params.nearbyMarkets
    .map((q) => {
      const diff = q.modalPrice - params.localQuote.modalPrice;
      const diffText =
        diff > 0
          ? `+₹${diff}/qtl`
          : diff === 0
            ? L.baseline
            : `-₹${Math.abs(diff)}/qtl`;
      return `| ${q.mandi} (${q.district}) | ₹${q.modalPrice.toLocaleString("en-IN")}/qtl | ₹${q.minPrice.toLocaleString("en-IN")}–₹${q.maxPrice.toLocaleString("en-IN")} | ${diffText} |`;
    })
    .join("\n");

  const sources = Array.from(
    new Set([
      isLive
        ? "Agmarknet Live Open Govt Data (api.data.gov.in)"
        : "Agmarknet & CACP MSP Reference Dataset",
      ...params.kbDocs.map((d) => `${d.title} (${d.source})`),
    ]),
  );

  return [
    `### ${L.heading} — ${params.crop}`,
    `*${isLive ? L.sourceLive : L.sourceRef}*`,
    "",
    params.mspPrice
      ? `- **${L.mspLabel}:** ₹${params.mspPrice.toLocaleString("en-IN")}/quintal`
      : "",
    `- **${L.localPriceLabel} (${params.localQuote.mandi}):** ₹${params.localQuote.modalPrice.toLocaleString("en-IN")}/quintal (${L.rangeWord}: ₹${params.localQuote.minPrice.toLocaleString("en-IN")}–₹${params.localQuote.maxPrice.toLocaleString("en-IN")})`,
    params.bestHigherMarket
      ? `- **${L.higherMarketLine}:** **${params.bestHigherMarket.quote.mandi} (${params.bestHigherMarket.quote.district})** — **₹${params.bestHigherMarket.quote.modalPrice.toLocaleString("en-IN")}/quintal** ${L.higherRateSuffix(params.bestHigherMarket.extraPerQuintal, params.bestHigherMarket.extraPercent)}`
      : "",
    params.bestHigherMarket
      ? `- **${L.extraGainLine}:** ${L.extraGainSentence(params.bestHigherMarket.quote.mandi, (params.bestHigherMarket.extraPerQuintal * 10).toLocaleString("en-IN"))}`
      : "",
    "",
    `#### ${L.comparisonTitle}`,
    `| ${L.mandiCol} | ${L.modalCol} | ${L.rangeCol} | ${L.diffCol} |`,
    `| --- | --- | --- | --- |`,
    tableRows,
    "",
    `#### ${L.tipsTitle}`,
    `- ${L.tipGrade}`,
    `- ${L.tipEnam}`,
    "",
    `---`,
    `**${L.sources}:** ${sources.slice(0, 4).join(" • ")}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function analyzeMandiPrices(
  input: MandiQueryInput,
): Promise<MandiAnalysisResult> {
  const language = input.language || "en";
  const basePricing = getBasePricing(input.crop);

  const liveQuotes = await fetchLiveAgmarknetPrices({
    crop: input.crop,
    location: input.location,
    apiKey: input.dataGovApiKey,
  });

  const isLive = liveQuotes.length >= 2;
  const nearbyMarkets = isLive
    ? liveQuotes
    : buildReferenceMandiQuotes(input.crop, input.location).quotes;

  const localQuote = nearbyMarkets[nearbyMarkets.length - 1];
  const highestQuote = nearbyMarkets[0];

  const extraPerQuintal = Math.max(0, highestQuote.modalPrice - localQuote.modalPrice);
  const extraPercent =
    localQuote.modalPrice > 0
      ? Math.round((extraPerQuintal / localQuote.modalPrice) * 100)
      : 0;

  const bestHigherMarket: HigherPriceComparison | null =
    extraPerQuintal > 0
      ? { quote: highestQuote, extraPerQuintal, extraPercent }
      : null;

  const kbDocs = retrieveKnowledge({
    query: `${input.crop} mandi price msp storage enam selling strategy`,
    contextHints: [input.location, input.timeframe || ""],
    preferredCategories: ["market", "crop", "scheme"],
    topK: 3,
  });

  const sourceMode = isLive ? ("live-agmarknet" as const) : ("reference-dataset" as const);
  const markdown = formatMandiMarkdown(
    {
      crop: input.crop,
      sourceMode,
      mspPrice: basePricing.msp,
      localQuote,
      bestHigherMarket,
      nearbyMarkets,
      kbDocs,
    },
    language,
  );

  return {
    crop: input.crop,
    location: input.location,
    sourceMode,
    mspPrice: basePricing.msp,
    localQuote,
    bestHigherMarket,
    nearbyMarkets,
    markdown,
    kbDocs,
  };
}
