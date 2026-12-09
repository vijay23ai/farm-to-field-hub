import { retrieveKnowledge, type RetrievedDocument } from "./rag.ts";

export type SoilKey = "alluvial" | "black" | "red" | "laterite" | "sandy" | "clay";
export type ClimateKey =
  | "hotSunny"
  | "warmMild"
  | "coolWinter"
  | "dryLowRain"
  | "wetHumid"
  | "rainyMonsoon";
export type WaterKey = "canal" | "borewell" | "rainfed" | "drip" | "river";

export interface CropDatasetRecord {
  id: string;
  crop: string;
  localNames: Record<string, string>;
  soils: SoilKey[];
  climates: ClimateKey[];
  waterSources: WaterKey[];
  tempRangeC: [number, number];
  humidityRange: [number, number];
  rainfallRangeMm: [number, number];
  phRange: [number, number];
  npkKgPerHa: { n: number; p: number; k: number };
  seasons: string[];
  durationDays: string;
  expectedYieldPerAcre: string;
  mspOrMarketRate: string;
  recommendedVarieties: string[];
  landPrep: string;
  sowing: string;
  irrigationPlan: string;
  fertilizerPlan: string;
  pestCare: string;
  harvestStorage: string;
  datasetSource: string;
}

export interface CropQueryInput {
  soilType: string;
  climate?: string;
  waterAvailability?: string;
  location?: string;
  farmSize?: string;
  temperature?: number;
  humidity?: number;
  rainfall?: string;
}

export interface CropDatasetMatch {
  record: CropDatasetRecord;
  matchScore: number;
  reasons: string[];
}

export const CROP_DATASET: CropDatasetRecord[] = [
  {
    id: "ds-rice",
    crop: "Rice (Paddy)",
    localNames: { en: "Rice (Paddy)", te: "వరి (Paddy)", hi: "धान (चावल)", ta: "நெல்", kn: "ಭತ್ತ", mr: "भात (तांदूळ)" },
    soils: ["alluvial", "clay"],
    climates: ["rainyMonsoon", "wetHumid", "warmMild"],
    waterSources: ["canal", "river", "borewell"],
    tempRangeC: [20, 35],
    humidityRange: [60, 90],
    rainfallRangeMm: [1000, 2200],
    phRange: [5.5, 7.2],
    npkKgPerHa: { n: 100, p: 50, k: 50 },
    seasons: ["Kharif", "Rabi (Summer/Dalwa)"],
    durationDays: "115–140 days",
    expectedYieldPerAcre: "20–26 quintals/acre",
    mspOrMarketRate: "MSP ₹2,300/quintal (Common Grade)",
    recommendedVarieties: ["MTU-1010", "BPT-5204 (Samba Mahsuri)", "Swarna", "IR-64"],
    landPrep: "Puddle field 2–3 times and level cleanly; incorporate 4–5 t/acre FYM or green manure (dhaincha) before transplanting.",
    sowing: "Transplant 20–25 day nursery seedlings at 20×15 cm spacing (2–3 seedlings/hill) or adopt SRI at 25×25 cm.",
    irrigationPlan: "Maintain 2–3 cm shallow water and practice Alternate Wetting & Drying (AWD) to save 20–30% water.",
    fertilizerPlan: "Apply full P & K + 1/3 N as basal; split remaining N equally at active tillering and panicle initiation. Add Zinc Sulfate 10 kg/acre if Khaira spots appear.",
    pestCare: "Monitor for stem borer, BPH, leaf blast & BLB; drain standing water for 3 days if BLB appears and avoid excess urea.",
    harvestStorage: "Harvest at 80–85% golden panicles; sun-dry grains below 13% moisture before storing in clean/hermetic bags.",
    datasetSource: "ICAR-IIRR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-wheat",
    crop: "Wheat",
    localNames: { en: "Wheat", te: "గోధుమ", hi: "गेहूँ", ta: "கோதுமை", kn: "ಗೋಧಿ", mr: "गहू" },
    soils: ["alluvial", "black", "clay"],
    climates: ["coolWinter", "warmMild"],
    waterSources: ["canal", "borewell", "river"],
    tempRangeC: [12, 25],
    humidityRange: [40, 70],
    rainfallRangeMm: [450, 900],
    phRange: [6.0, 7.5],
    npkKgPerHa: { n: 120, p: 60, k: 40 },
    seasons: ["Rabi"],
    durationDays: "120–145 days",
    expectedYieldPerAcre: "18–22 quintals/acre",
    mspOrMarketRate: "MSP ₹2,425/quintal",
    recommendedVarieties: ["HD-2967", "HD-3086", "DBW-187", "HI-1544 (Central/Black soil)"],
    landPrep: "Prepare fine tilth or sow directly with a zero-till seed drill after paddy to conserve moisture and save time.",
    sowing: "Sow Nov 1–25 at 40–45 kg/acre seed rate in rows 20–22.5 cm apart, 4–5 cm deep; treat seed with Trichoderma/Carbendazim.",
    irrigationPlan: "Critical Crown Root Initiation (CRI) irrigation at 20–25 DAS, then tillering, jointing, flowering, and milking stages.",
    fertilizerPlan: "Basal half N + full P & K at sowing; top-dress remaining N at first irrigation (CRI). Avoid late urea to prevent lodging.",
    pestCare: "Watch for yellow/brown rust in cool humid spells and earhead aphids; spray Propiconazole (1 ml/L) only if rust pustules appear.",
    harvestStorage: "Harvest when straw turns golden and grain is hard (~12% moisture); store in dry PUSA bins or hermetic bags.",
    datasetSource: "ICAR-IIWBR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-cotton",
    crop: "Cotton",
    localNames: { en: "Cotton", te: "పత్తి", hi: "कपास", ta: "பருத்தி", kn: "ಹತ್ತಿ", mr: "कापूस" },
    soils: ["black", "red", "alluvial"],
    climates: ["hotSunny", "warmMild", "dryLowRain"],
    waterSources: ["rainfed", "borewell", "drip", "canal"],
    tempRangeC: [22, 38],
    humidityRange: [45, 75],
    rainfallRangeMm: [550, 1100],
    phRange: [6.0, 8.2],
    npkKgPerHa: { n: 100, p: 50, k: 50 },
    seasons: ["Kharif"],
    durationDays: "150–180 days",
    expectedYieldPerAcre: "10–14 quintals/acre (kapas)",
    mspOrMarketRate: "MSP ₹7,121–7,521/quintal",
    recommendedVarieties: ["Region-approved Bt hybrids", "Suraj", "NH-615 (rainfed)"],
    landPrep: "Deep summer ploughing followed by ridge-and-furrow beds so excess monsoon water drains away cleanly.",
    sowing: "Sow after 75–100 mm monsoon rain at 90×45 cm or 90×60 cm spacing; intercrop 1 row of Tur (Pigeon Pea) per 6–8 rows.",
    irrigationPlan: "Mostly rainfed; give supplemental irrigation at square formation and boll development during dry spells (drip saves 45% water).",
    fertilizerPlan: "Apply 4 t/acre FYM + basal P & K; split N at 30, 60, and 80 DAS. Avoid excess urea to limit whitefly & jassids.",
    pestCare: "Install 4–5 pheromone traps/acre for pink bollworm + yellow sticky traps for whitefly; spray NSKE 5% or Neem oil early.",
    harvestStorage: "Pick dry, clean open bolls in 3–4 pickings free of trash/leaves; store in dry ventilated sheds for higher mandi grade.",
    datasetSource: "ICAR-CICR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-maize",
    crop: "Maize (Corn)",
    localNames: { en: "Maize", te: "మొక్కజొన్న", hi: "मक्का", ta: "மக்காச்சோளம்", kn: "ಮೆಕ್ಕೆಜೋಳ", mr: "मका" },
    soils: ["alluvial", "black", "red"],
    climates: ["warmMild", "rainyMonsoon", "hotSunny"],
    waterSources: ["rainfed", "borewell", "drip", "canal"],
    tempRangeC: [18, 32],
    humidityRange: [50, 80],
    rainfallRangeMm: [500, 1000],
    phRange: [5.8, 7.5],
    npkKgPerHa: { n: 120, p: 60, k: 40 },
    seasons: ["Kharif", "Rabi", "Spring"],
    durationDays: "95–115 days",
    expectedYieldPerAcre: "22–28 quintals/acre",
    mspOrMarketRate: "MSP ₹2,225/quintal",
    recommendedVarieties: ["DHM-117", "HQPM-1", "Vivek Maize Hybrid", "NK-6240"],
    landPrep: "Plough well and form ridges & furrows; maize is very sensitive to standing water, so ensure field drainage.",
    sowing: "Sow at 60×20 cm spacing (8 kg/acre seed) at 3–4 cm depth; intercrop with Moong/Urad for bonus nitrogen.",
    irrigationPlan: "Critical stages are knee-high (30 DAS), tasseling/silking (50–60 DAS), and grain filling; avoid waterlogging.",
    fertilizerPlan: "Basal full P & K + 1/3 N; top-dress 1/3 N at knee-high and 1/3 N at pre-tasseling.",
    pestCare: "Scout whorls for Fall Armyworm at 15–35 DAS; use neem oil/Emamectin benzoate or sand+lime whorl drop if needed.",
    harvestStorage: "Harvest when husks turn dry brown and kernel moisture drops below 20%; dry grains to 12% before bagging.",
    datasetSource: "ICAR-IIMR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-groundnut",
    crop: "Groundnut (Peanut)",
    localNames: { en: "Groundnut", te: "వేరుశనగ", hi: "मूंगफली", ta: "நிலக்கடலை", kn: "ಶೇಂಗಾ (ಕಡಲೆಕಾಯಿ)", mr: "भुईमूग" },
    soils: ["red", "sandy", "alluvial"],
    climates: ["warmMild", "hotSunny", "dryLowRain"],
    waterSources: ["rainfed", "drip", "borewell"],
    tempRangeC: [22, 34],
    humidityRange: [45, 75],
    rainfallRangeMm: [450, 850],
    phRange: [5.8, 7.2],
    npkKgPerHa: { n: 25, p: 50, k: 45 },
    seasons: ["Kharif", "Rabi/Summer"],
    durationDays: "105–125 days",
    expectedYieldPerAcre: "8–12 quintals/acre (pods)",
    mspOrMarketRate: "MSP ₹6,783/quintal",
    recommendedVarieties: ["K-6 (Kadiri-6)", "TAG-24", "TMV-2", "GJG-22"],
    landPrep: "Loose friable seedbed is essential so pegs penetrate easily; incorporate 4 t/acre FYM.",
    sowing: "Treat kernels with Trichoderma + Rhizobium; sow at 30×10 cm spacing (40–45 kg kernels/acre).",
    irrigationPlan: "Critical moisture at flowering, pegging, and pod filling; do not disturb soil with weeding after pegging starts.",
    fertilizerPlan: "Low N starter + full P & K at sowing; apply 200 kg/acre Gypsum at flowering/pegging (30–40 DAS) for full pods.",
    pestCare: "Monitor leaf miner, aphids & tikka leaf spot; spray Neem oil early or Mancozeb (2.5 g/L) if tikka spots spread.",
    harvestStorage: "Pull when 75–80% pods show dark inner shell veins; dry pods thoroughly to 8–9% moisture to prevent aflatoxin.",
    datasetSource: "ICAR-DGR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-soybean",
    crop: "Soybean",
    localNames: { en: "Soybean", te: "సోయాబీన్", hi: "सोयाबीन", ta: "சோயாபீன்", kn: "ಸೋಯಾಬೀನ್", mr: "सोयाबीन" },
    soils: ["black", "clay"],
    climates: ["rainyMonsoon", "warmMild", "wetHumid"],
    waterSources: ["rainfed", "canal", "borewell"],
    tempRangeC: [20, 32],
    humidityRange: [55, 85],
    rainfallRangeMm: [600, 1000],
    phRange: [6.0, 7.5],
    npkKgPerHa: { n: 30, p: 60, k: 40 },
    seasons: ["Kharif"],
    durationDays: "95–110 days",
    expectedYieldPerAcre: "8–11 quintals/acre",
    mspOrMarketRate: "MSP ₹4,892/quintal",
    recommendedVarieties: ["JS-9560", "JS-335", "MAUS-71", "MACS-1188"],
    landPrep: "Use Broad-Bed Furrow (BBF) planter in black soils to protect plants from both heavy rain and dry spells.",
    sowing: "Treat seed with Rhizobium japonicum + PSB; sow at 45×5 cm spacing (25–30 kg/acre) after good monsoon onset.",
    irrigationPlan: "Mainly rainfed Kharif; give 1–2 lifesaving irrigations if dry spell hits during flowering or pod-filling.",
    fertilizerPlan: "Basal starter N-P-K plus 10–15 kg/acre sulfur improves oil and protein content.",
    pestCare: "Watch for girdle beetle, semilooper & yellow mosaic virus (whitefly); keep yellow sticky traps and weed-free borders.",
    harvestStorage: "Harvest promptly when 90% pods turn yellow-brown to avoid shattering; dry to 10–11% moisture.",
    datasetSource: "ICAR-IISR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-tomato",
    crop: "Tomato",
    localNames: { en: "Tomato", te: "టమాటో", hi: "टमाटर", ta: "தக்காளி", kn: "ಟೊಮ್ಯಾಟೊ", mr: "टोमॅटो" },
    soils: ["red", "alluvial", "black"],
    climates: ["warmMild", "coolWinter", "dryLowRain"],
    waterSources: ["drip", "borewell", "river", "canal"],
    tempRangeC: [18, 30],
    humidityRange: [50, 75],
    rainfallRangeMm: [400, 800],
    phRange: [6.0, 7.0],
    npkKgPerHa: { n: 120, p: 80, k: 80 },
    seasons: ["Kharif", "Rabi", "Summer"],
    durationDays: "110–130 days",
    expectedYieldPerAcre: "12–18 tonnes/acre",
    mspOrMarketRate: "Mandi ₹1,200–3,500/quintal (seasonal)",
    recommendedVarieties: ["Arka Rakshak (disease-tolerant)", "Arka Samrat", "Pusa Ruby", "Local F1 hybrids"],
    landPrep: "Prepare raised beds (15–20 cm high) with drip lines and silver-black plastic or straw mulch.",
    sowing: "Transplant 25–30 day healthy seedlings at 60×45 cm spacing; stake plants at 25–30 days to keep fruits off wet soil.",
    irrigationPlan: "Light regular drip irrigation prevents fruit cracking and blossom-end rot; avoid overhead splashing.",
    fertilizerPlan: "Apply 6 t/acre FYM + basal P & K; fertigate N and K weekly and spray Calcium Nitrate (2 g/L) at fruit set.",
    pestCare: "Use yellow sticky traps for whiteflies (Leaf Curl Virus vector) & pheromone traps for fruit borer; remove blighted lower leaves.",
    harvestStorage: "Pick at breaker/turning stage into ventilated plastic crates (not tight sacks) to avoid transit bruising.",
    datasetSource: "ICAR-IIHR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-onion",
    crop: "Onion",
    localNames: { en: "Onion", te: "ఉల్లి", hi: "प्याज", ta: "வெங்காயம்", kn: "ಈರುಳ್ಳಿ", mr: "कांदा" },
    soils: ["alluvial", "black", "red"],
    climates: ["coolWinter", "warmMild", "dryLowRain"],
    waterSources: ["drip", "borewell", "canal"],
    tempRangeC: [15, 28],
    humidityRange: [45, 70],
    rainfallRangeMm: [350, 750],
    phRange: [6.0, 7.5],
    npkKgPerHa: { n: 100, p: 50, k: 60 },
    seasons: ["Rabi (best storage)", "Late Kharif", "Kharif"],
    durationDays: "115–135 days",
    expectedYieldPerAcre: "8–12 tonnes/acre",
    mspOrMarketRate: "Mandi ₹1,400–3,200/quintal",
    recommendedVarieties: ["Bhima Super", "Bhima Shakti", "N-53 (Kharif)", "Agrifound Light Red (Rabi)"],
    landPrep: "Form raised beds (especially in Kharif) with good drainage; incorporate 5 t/acre well-rotted FYM.",
    sowing: "Transplant 45–50 day seedlings at 15×10 cm spacing with roots treated in Pseudomonas/Carbendazim.",
    irrigationPlan: "Consistent shallow drip/sprinkler irrigation during bulb growth; STOP irrigation 10–15 days before harvest.",
    fertilizerPlan: "Include 15–20 kg/acre Sulfur + Potash for firm bulbs and longer shelf life; avoid excess late nitrogen.",
    pestCare: "Place blue sticky traps for thrips and watch for purple blotch in humid spells (Mancozeb/Azoxystrobin if needed).",
    harvestStorage: "Harvest at 50% neck-fall; shade-cure 7–10 days with tops intact, trim 2–3 cm neck, and store in airy bamboo chawls.",
    datasetSource: "ICAR-DOGR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-chili",
    crop: "Chili",
    localNames: { en: "Chili", te: "మిర్చి", hi: "मिर्च", ta: "மிளகாய்", kn: "ಮೆಣಸಿನಕಾಯಿ", mr: "मिरची" },
    soils: ["black", "red", "alluvial"],
    climates: ["warmMild", "hotSunny", "dryLowRain"],
    waterSources: ["drip", "borewell", "canal"],
    tempRangeC: [20, 34],
    humidityRange: [50, 75],
    rainfallRangeMm: [500, 900],
    phRange: [6.0, 7.5],
    npkKgPerHa: { n: 100, p: 50, k: 50 },
    seasons: ["Kharif", "Rabi"],
    durationDays: "150–180 days",
    expectedYieldPerAcre: "12–18 quintals/acre (dry) or 6–8 t/acre (green)",
    mspOrMarketRate: "Mandi ₹12,000–20,000/quintal (dry red)",
    recommendedVarieties: ["Teja / S-17", "Guntur Sannam (G4)", "Byadgi", "Arka Harita"],
    landPrep: "Raised beds with 100 kg/acre neem cake mixed in soil to suppress nematodes and root wilt.",
    sowing: "Transplant 35-day seedlings at 60×45 cm spacing after dipping roots in Trichoderma solution.",
    irrigationPlan: "Drip irrigation every 3–4 days keeps flowering steady without flower drop caused by waterlogging.",
    fertilizerPlan: "Balanced NPK with Calcium, Boron, and Magnesium micronutrients for bright red pods and higher capsaicin.",
    pestCare: "Control thrips (upward curl) and mites (downward curl) early with blue/yellow sticky traps, neem oil, and wettable sulfur.",
    harvestStorage: "Dry ripe red pods on clean tarpaulins/solar dryers to 8–10% moisture to prevent aflatoxin and preserve color.",
    datasetSource: "ICAR Spice Advisory & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-tur",
    crop: "Pigeon Pea (Tur / Red Gram)",
    localNames: { en: "Pigeon Pea (Tur)", te: "కందులు", hi: "अरहर / तूर", ta: "துவரை", kn: "ತೊಗರಿ", mr: "तूर" },
    soils: ["black", "red", "alluvial"],
    climates: ["dryLowRain", "warmMild", "hotSunny"],
    waterSources: ["rainfed", "borewell"],
    tempRangeC: [22, 35],
    humidityRange: [45, 75],
    rainfallRangeMm: [500, 900],
    phRange: [6.0, 7.8],
    npkKgPerHa: { n: 20, p: 50, k: 20 },
    seasons: ["Kharif"],
    durationDays: "140–170 days",
    expectedYieldPerAcre: "6–9 quintals/acre",
    mspOrMarketRate: "MSP ₹7,550/quintal",
    recommendedVarieties: ["ICPL-87119 (Asha)", "BSMR-736", "PRG-176", "Maruti"],
    landPrep: "Deep ploughing and ridge sowing so rainwater drains out; Tur cannot tolerate standing water.",
    sowing: "Treat seed with Rhizobium + Trichoderma; sow at 90–120×25 cm or intercrop with Cotton/Soybean/Moong.",
    irrigationPlan: "Drought-hardy rainfed crop; 1–2 light irrigations at branching and pod filling double yields in dry years.",
    fertilizerPlan: "Low starter N (10 kg/acre) + 20 kg/acre P + sulfur; fixes atmospheric nitrogen for the next crop.",
    pestCare: "Monitor pod borer (Helicoverpa) at flowering/podding using pheromone traps, bird perches, and NSKE 5% / Bt.",
    harvestStorage: "Harvest when 80% pods turn brown; sun-dry below 10% moisture and store in hermetic PICS bags against pulse beetle.",
    datasetSource: "ICAR-IIPR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-chickpea",
    crop: "Chickpea (Chana / Bengal Gram)",
    localNames: { en: "Chickpea (Chana)", te: "శనగలు", hi: "चना", ta: "கொண்டைக்கடலை", kn: "ಕಡಲೆ", mr: "हरभरा" },
    soils: ["black", "alluvial", "clay"],
    climates: ["coolWinter", "dryLowRain"],
    waterSources: ["rainfed", "borewell", "canal"],
    tempRangeC: [14, 26],
    humidityRange: [35, 65],
    rainfallRangeMm: [300, 600],
    phRange: [6.0, 8.0],
    npkKgPerHa: { n: 20, p: 45, k: 20 },
    seasons: ["Rabi"],
    durationDays: "95–115 days",
    expectedYieldPerAcre: "6–9 quintals/acre",
    mspOrMarketRate: "MSP ₹5,650/quintal",
    recommendedVarieties: ["JG-11", "Jaki-9218", "NBeG-3", "Digvijay"],
    landPrep: "Conserve Kharif residual soil moisture with minimal shallow harrowing before Rabi sowing.",
    sowing: "Treat seed with Trichoderma + Rhizobium; sow Oct–Nov at 30×10 cm spacing (25–30 kg/acre).",
    irrigationPlan: "Grows on residual moisture; give only 1–2 light irrigations at branching and pod development—never over-irrigate.",
    fertilizerPlan: "Basal DAP/SSP + Rhizobium inoculation supplies full nutrition; nipping tops at 30–35 DAS boosts pods.",
    pestCare: "Use 4 pheromone traps/acre + T-shaped bird perches for pod borer; manage wilt via seed treatment & crop rotation.",
    harvestStorage: "Dry threshed grains below 10% moisture and store in triple-layer hermetic bags without chemical fumigants.",
    datasetSource: "ICAR-IIPR & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-bajra",
    crop: "Pearl Millet (Bajra)",
    localNames: { en: "Pearl Millet (Bajra)", te: "సజ్జలు", hi: "बाजरा", ta: "கம்பு", kn: "ಸಜ್ಜೆ", mr: "बाजरी" },
    soils: ["sandy", "red", "black"],
    climates: ["dryLowRain", "hotSunny"],
    waterSources: ["rainfed", "borewell"],
    tempRangeC: [25, 40],
    humidityRange: [30, 65],
    rainfallRangeMm: [250, 600],
    phRange: [6.0, 8.0],
    npkKgPerHa: { n: 60, p: 30, k: 20 },
    seasons: ["Kharif", "Summer"],
    durationDays: "80–95 days",
    expectedYieldPerAcre: "10–14 quintals/acre",
    mspOrMarketRate: "MSP ₹2,625/quintal",
    recommendedVarieties: ["HHB-67 Improved", "Dhanashakti (biofortified)", "MPMH-17", "ICTP-8203"],
    landPrep: "1–2 light ploughings to break crust and capture first monsoon showers.",
    sowing: "Sow with onset of rain at 45×12 cm spacing (1.5–2 kg/acre seed); thin extra seedlings at 15 DAS.",
    irrigationPlan: "Highly drought-tolerant; 1 protective irrigation at earhead emergence prevents yield drop in severe drought.",
    fertilizerPlan: "Apply 3 t/acre FYM + half N and full P at sowing; top-dress remaining N at 25–30 DAS if soil has moisture.",
    pestCare: "Use downy mildew-resistant hybrids and remove early infected plants; watch for shoot fly in late-sown fields.",
    harvestStorage: "Harvest earheads when grains are hard (~14% moisture); dry thoroughly to 11% before storage.",
    datasetSource: "ICAR-IIMR Millet Dataset",
  },
  {
    id: "ds-ragi",
    crop: "Finger Millet (Ragi)",
    localNames: { en: "Finger Millet (Ragi)", te: "రాగులు", hi: "रागी / मंडुआ", ta: "கேழ்வரகு", kn: "ರಾಗಿ", mr: "नाचणी" },
    soils: ["red", "laterite", "sandy"],
    climates: ["warmMild", "dryLowRain", "rainyMonsoon"],
    waterSources: ["rainfed", "borewell", "canal"],
    tempRangeC: [20, 32],
    humidityRange: [50, 80],
    rainfallRangeMm: [500, 1000],
    phRange: [5.0, 7.5],
    npkKgPerHa: { n: 50, p: 30, k: 25 },
    seasons: ["Kharif", "Rabi/Summer"],
    durationDays: "105–120 days",
    expectedYieldPerAcre: "9–13 quintals/acre",
    mspOrMarketRate: "MSP ₹4,290/quintal",
    recommendedVarieties: ["GPU-28", "GPU-48", "MR-6", "VL-352"],
    landPrep: "Prepare fine seedbed with 3–4 t/acre compost; tolerates slightly acidic red and laterite soils well.",
    sowing: "Direct line sowing at 22.5×10 cm or transplant 20-day nursery seedlings for higher tillering.",
    irrigationPlan: "Very hardy under rainfed red soils; 1–2 irrigations at tillering and flowering maximize earhead size.",
    fertilizerPlan: "Biofertilizers (Azospirillum + PSB) + moderate NPK give strong yields at very low input cost.",
    pestCare: "Use blast-resistant GPU varieties; treat seed with Pseudomonas fluorescens (10 g/kg) before sowing.",
    harvestStorage: "Ragi stores remarkably well for 2–3 years without weevil damage once sun-dried below 11% moisture.",
    datasetSource: "ICAR-AICRP Small Millets Dataset",
  },
  {
    id: "ds-sugarcane",
    crop: "Sugarcane",
    localNames: { en: "Sugarcane", te: "చెరకు", hi: "गन्ना", ta: "கரும்பு", kn: "ಕಬ್ಬು", mr: "ऊस" },
    soils: ["alluvial", "black", "clay"],
    climates: ["hotSunny", "warmMild", "wetHumid"],
    waterSources: ["canal", "drip", "borewell", "river"],
    tempRangeC: [22, 36],
    humidityRange: [55, 85],
    rainfallRangeMm: [1000, 1800],
    phRange: [6.0, 7.8],
    npkKgPerHa: { n: 220, p: 80, k: 100 },
    seasons: ["Annual (Adsali / Eksali / Spring)"],
    durationDays: "10–12 months",
    expectedYieldPerAcre: "40–55 tonnes/acre",
    mspOrMarketRate: "FRP ₹340/quintal (at 10.25% recovery)",
    recommendedVarieties: ["Co-0238", "Co-86032", "CoM-0265", "CoVSI-9805"],
    landPrep: "Deep ploughing 30 cm + 8 t/acre FYM; plant in 90–120 cm paired rows for drip and easy inter-cultivation.",
    sowing: "Use healthy 2-budded setts or raised nursery seedlings treated with Carbendazim; intercrop Onion/Moong in early 60 days.",
    irrigationPlan: "Subsurface or surface drip fertigation saves 45% water and increases cane weight significantly.",
    fertilizerPlan: "Apply P & K basal and split N across 3–4 doses during first 120 days; earth up rows at 90–100 days.",
    pestCare: "Monitor early shoot borer, red rot & white grub; use Trichogramma bio-cards and rogue out red-rot clumps.",
    harvestStorage: "Harvest at peak Brix/maturity and deliver to sugar mill within 24 hours to prevent sucrose loss.",
    datasetSource: "ICAR-SBI & Indian Crop Recommendation Dataset",
  },
  {
    id: "ds-cashew-coconut-laterite",
    crop: "Cashew / Pineapple / Banana (Laterite & Coastal)",
    localNames: { en: "Banana / Cashew (Laterite)", te: "అరటి / జీడిమామిడి", hi: "केला / काजू", ta: "வாழை / முந்திரி", kn: "ಬಾಳೆ / ಗೋಡಂಬಿ", mr: "केळी / काजू" },
    soils: ["laterite", "red", "alluvial"],
    climates: ["wetHumid", "rainyMonsoon", "warmMild"],
    waterSources: ["drip", "river", "rainfed", "borewell"],
    tempRangeC: [22, 35],
    humidityRange: [65, 90],
    rainfallRangeMm: [1200, 2500],
    phRange: [4.8, 6.8],
    npkKgPerHa: { n: 150, p: 60, k: 200 },
    seasons: ["Year-round / Monsoon planting"],
    durationDays: "11–13 months (Banana)",
    expectedYieldPerAcre: "18–24 tonnes/acre (Banana)",
    mspOrMarketRate: "Mandi ₹1,200–2,400/quintal (Banana)",
    recommendedVarieties: ["Grand Naine (G9 Banana)", "Yelakki", "Vengurla-4/7 (Cashew)"],
    landPrep: "In acidic laterite soil, mix 200 g agricultural lime + 10 kg compost per pit before planting.",
    sowing: "Plant tissue-culture G9 banana suckers at 1.8×1.5 m spacing for uniform bunch size and early harvest.",
    irrigationPlan: "Drip irrigation with organic leaf mulch keeps root zone cool and moist on sloping laterite soils.",
    fertilizerPlan: "High potash + split nitrogen via drip fertigation boosts bunch weight and sweetness.",
    pestCare: "Watch for Sigatoka leaf spot in humid weather and rhizome weevil; keep basins clean and pruned.",
    harvestStorage: "Harvest banana bunches at 75–80% maturity (3/4 rounded fingers) for distant transport.",
    datasetSource: "ICAR-NRCB & Laterite Crop Dataset",
  },
  {
    id: "ds-watermelon",
    crop: "Watermelon / Muskmelon",
    localNames: { en: "Watermelon", te: "పుచ్చకాయ", hi: "तरबूज", ta: "தர்பூசணி", kn: "ಕಲ್ಲಂಗಡಿ", mr: "कलिंगड" },
    soils: ["sandy", "red", "alluvial"],
    climates: ["hotSunny", "dryLowRain", "warmMild"],
    waterSources: ["drip", "borewell", "river"],
    tempRangeC: [24, 38],
    humidityRange: [35, 65],
    rainfallRangeMm: [250, 550],
    phRange: [6.0, 7.2],
    npkKgPerHa: { n: 80, p: 50, k: 60 },
    seasons: ["Zaid (Summer)", "Early Spring"],
    durationDays: "75–90 days",
    expectedYieldPerAcre: "12–16 tonnes/acre",
    mspOrMarketRate: "Mandi ₹800–1,800/quintal (Summer)",
    recommendedVarieties: ["Arka Manik", "Sugar Baby", "Kiran F1", "Melody"],
    landPrep: "Sandy/light soil on raised beds with plastic mulch gives fast early warmth and sweet fruits.",
    sowing: "Sow in Jan–Feb at 2.0×0.6 m spacing (1 kg/acre seed) for peak summer harvest demand.",
    irrigationPlan: "Regular drip irrigation up to fruit enlargement; reduce water 7 days before harvest to boost sweetness (TSS).",
    fertilizerPlan: "Potassium + Boron during fruit development raises sugar content and prevents hollow heart.",
    pestCare: "Place fruit fly cue-lure traps (6/acre) and protect young vines from red pumpkin beetle with neem oil.",
    harvestStorage: "Harvest when tendril near fruit dries and underside turns creamy yellow; cushion fruits with straw in transport.",
    datasetSource: "ICAR-IIHR & Summer Zaid Crop Dataset",
  },
];

export function normalizeSoilKey(soilType: string): SoilKey | null {
  const s = soilType.toLowerCase();
  if (s.includes("black") || s.includes("regur") || s.includes("cotton")) return "black";
  if (s.includes("alluvial") || s.includes("delta") || s.includes("silt")) return "alluvial";
  if (s.includes("red")) return "red";
  if (s.includes("laterite")) return "laterite";
  if (s.includes("sandy") || s.includes("sand") || s.includes("light")) return "sandy";
  if (s.includes("clay") || s.includes("heavy")) return "clay";
  return null;
}

export function normalizeClimateKey(climate = ""): ClimateKey | null {
  const c = climate.toLowerCase();
  if (c.includes("hot") || c.includes("sunny") || c.includes("summer") || c.includes("tropical")) return "hotSunny";
  if (c.includes("cool") || c.includes("winter") || c.includes("temperate")) return "coolWinter";
  if (c.includes("dry") || c.includes("arid") || c.includes("less rain")) return "dryLowRain";
  if (c.includes("rainy") || c.includes("monsoon")) return "rainyMonsoon";
  if (c.includes("wet") || c.includes("humid")) return "wetHumid";
  if (c.includes("warm") || c.includes("mild") || c.includes("subtropical")) return "warmMild";
  return null;
}

export function normalizeWaterKey(water = ""): WaterKey | null {
  const w = water.toLowerCase();
  if (w.includes("drip")) return "drip";
  if (w.includes("canal")) return "canal";
  if (w.includes("bore")) return "borewell";
  if (w.includes("rain")) return "rainfed";
  if (w.includes("river") || w.includes("pond")) return "river";
  return null;
}

export function queryCropDataset(
  input: CropQueryInput,
  topK = 3,
): CropDatasetMatch[] {
  const soilKey = normalizeSoilKey(input.soilType);
  const climateKey = normalizeClimateKey(input.climate);
  const waterKey = normalizeWaterKey(input.waterAvailability);

  const scored: CropDatasetMatch[] = CROP_DATASET.map((record) => {
    let score = 0;
    let maxPossible = 0;
    const reasons: string[] = [];

    // 1. Soil match (weight 45)
    maxPossible += 45;
    if (soilKey && record.soils.includes(soilKey)) {
      const idx = record.soils.indexOf(soilKey);
      score += idx === 0 ? 45 : 38;
      reasons.push(`Suited for ${input.soilType}`);
    } else if (!soilKey) {
      score += 20;
    }

    // 2. Climate / Weather match (weight 25)
    maxPossible += 25;
    if (climateKey && record.climates.includes(climateKey)) {
      const idx = record.climates.indexOf(climateKey);
      score += idx === 0 ? 25 : 21;
      reasons.push(`Fits ${input.climate || climateKey} weather`);
    } else if (!climateKey) {
      score += 12;
    }

    // 3. Water source match (weight 20)
    maxPossible += 20;
    if (waterKey && record.waterSources.includes(waterKey)) {
      const idx = record.waterSources.indexOf(waterKey);
      score += idx === 0 ? 20 : 17;
      reasons.push(`Matches ${input.waterAvailability || waterKey}`);
    } else if (!waterKey) {
      score += 10;
    }

    // 4. Live weather temperature/humidity bonus (weight 10)
    if (typeof input.temperature === "number" && input.temperature > 0) {
      maxPossible += 10;
      const [tMin, tMax] = record.tempRangeC;
      if (input.temperature >= tMin && input.temperature <= tMax) {
        score += 10;
        reasons.push(`Ideal ${input.temperature}°C live temperature (${tMin}–${tMax}°C)`);
      } else if (input.temperature >= tMin - 4 && input.temperature <= tMax + 4) {
        score += 5;
      }
    }

    const matchScore = Math.min(99, Math.max(25, Math.round((score / maxPossible) * 100)));
    return { record, matchScore, reasons };
  });

  scored.sort((a, b) => b.matchScore - a.matchScore);
  return scored.slice(0, topK);
}

export function formatDatasetRagPrompt(
  matches: CropDatasetMatch[],
  kbDocs: RetrievedDocument[],
): string {
  const datasetRows = matches
    .map(
      (m, i) =>
        `[DATASET-${i + 1}] ${m.record.crop} (Match: ${m.matchScore}% | Reasons: ${m.reasons.join("; ") || "General suitability"})\n` +
        `- Ideal Temp: ${m.record.tempRangeC[0]}–${m.record.tempRangeC[1]}°C | Humidity: ${m.record.humidityRange[0]}–${m.record.humidityRange[1]}% | Rainfall: ${m.record.rainfallRangeMm[0]}–${m.record.rainfallRangeMm[1]} mm | Soil pH: ${m.record.phRange[0]}–${m.record.phRange[1]}\n` +
        `- NPK (kg/ha): N=${m.record.npkKgPerHa.n}, P=${m.record.npkKgPerHa.p}, K=${m.record.npkKgPerHa.k} | Seasons: ${m.record.seasons.join(", ")}\n` +
        `- Duration: ${m.record.durationDays} | Expected Yield: ${m.record.expectedYieldPerAcre} | Price/MSP: ${m.record.mspOrMarketRate}\n` +
        `- Varieties: ${m.record.recommendedVarieties.join(", ")}\n` +
        `- Source: ${m.record.datasetSource}`,
    )
    .join("\n\n");

  const kbRows = kbDocs
    .map((d, i) => `[KB-${i + 1}] ${d.title} (${d.source}): ${d.content}`)
    .join("\n\n");

  return `RETRIEVED CROP RECOMMENDATION DATASET MATCHES:\n${datasetRows}${kbRows ? `\n\nRETRIEVED AGRONOMY KNOWLEDGE:\n${kbRows}` : ""}`;
}

interface ReportLabels {
  heading: string;
  topCrops: string;
  bestCropTitle: string;
  match: string;
  reasons: string;
  datasetParams: string;
  temp: string;
  ph: string;
  npk: string;
  seasons: string;
  duration: string;
  yieldLabel: string;
  priceLabel: string;
  varieties: string;
  planTitle: string;
  landPrep: string;
  sowing: string;
  irrigation: string;
  fertilizer: string;
  pestCare: string;
  harvest: string;
  sources: string;
}

const REPORT_LABELS: Record<string, ReportLabels> = {
  en: {
    heading: "Dataset & RAG Crop Recommendations",
    topCrops: "Top 3 Crops Matched from Agricultural Dataset",
    bestCropTitle: "Best Recommended Crop",
    match: "Dataset Match",
    reasons: "Why it matches",
    datasetParams: "Dataset Conditions",
    temp: "Ideal Temp",
    ph: "Soil pH",
    npk: "NPK (kg/ha)",
    seasons: "Seasons",
    duration: "Duration",
    yieldLabel: "Expected Yield",
    priceLabel: "MSP / Market Rate",
    varieties: "Recommended Varieties",
    planTitle: "Complete Cultivation Guide",
    landPrep: "Land Preparation",
    sowing: "Sowing & Spacing",
    irrigation: "Irrigation Plan",
    fertilizer: "Fertilizer Plan",
    pestCare: "Pest & Disease Care",
    harvest: "Harvest & Storage",
    sources: "Dataset & Knowledge Sources",
  },
  te: {
    heading: "డేటాసెట్ & RAG పంట సిఫార్సులు",
    topCrops: "వ్యవసాయ డేటాసెట్ నుండి సరిపోలిన టాప్ 3 పంటలు",
    bestCropTitle: "ఉత్తమ సిఫార్సు పంట",
    match: "డేటాసెట్ సరిపోలిక",
    reasons: "ఎందుకు సరిపోతుంది",
    datasetParams: "డేటాసెట్ వివరాలు",
    temp: "ఉష్ణోగ్రత",
    ph: "నేల pH",
    npk: "NPK (కిలో/హె)",
    seasons: "సీజన్లు",
    duration: "పంట కాలం",
    yieldLabel: "అంచనా దిగుబడి",
    priceLabel: "MSP / మార్కెట్ ధర",
    varieties: "మంచి రకాలు",
    planTitle: "పూర్తి సాగు మార్గదర్శి",
    landPrep: "భూమి తయారీ",
    sowing: "విత్తడం & దూరం",
    irrigation: "నీటి పారుదల",
    fertilizer: "ఎరువుల ప్రణాళిక",
    pestCare: "పురుగులు & తెగుళ్ల రక్షణ",
    harvest: "కోత & నిల్వ",
    sources: "డేటాసెట్ & జ్ఞాన మూలాలు",
  },
  hi: {
    heading: "डेटासेट और RAG फसल सिफारिशें",
    topCrops: "कृषि डेटासेट से मेल खाने वाली शीर्ष 3 फसलें",
    bestCropTitle: "सबसे उपयुक्त फसल",
    match: "डेटासेट मिलान",
    reasons: "यह क्यों उपयुक्त है",
    datasetParams: "डेटासेट मानदंड",
    temp: "उपयुक्त तापमान",
    ph: "मिट्टी pH",
    npk: "NPK (किग्रा/हे.)",
    seasons: "मौसम",
    duration: "अवधि",
    yieldLabel: "अनुमानित उपज",
    priceLabel: "MSP / बाजार भाव",
    varieties: "उन्नत किस्में",
    planTitle: "संपूर्ण खेती मार्गदर्शन",
    landPrep: "खेत की तैयारी",
    sowing: "बुवाई और दूरी",
    irrigation: "सिंचाई योजना",
    fertilizer: "खाद व उर्वरक",
    pestCare: "कीट व रोग सुरक्षा",
    harvest: "कटाई व भंडारण",
    sources: "डेटासेट और ज्ञान स्रोत",
  },
  ta: {
    heading: "தரவுத்தொகுப்பு & RAG பயிர் பரிந்துரைகள்",
    topCrops: "விவசாய தரவுத்தொகுப்பிலிருந்து பொருந்திய முதல் 3 பயிர்கள்",
    bestCropTitle: "சிறந்த பரிந்துரை பயிர்",
    match: "தரவு பொருத்தம்",
    reasons: "பொருந்தும் காரணங்கள்",
    datasetParams: "தரவு அளவுருக்கள்",
    temp: "வெப்பநிலை",
    ph: "மண் pH",
    npk: "NPK (கி/ஹெ)",
    seasons: "பருவங்கள்",
    duration: "கால அளவு",
    yieldLabel: "எதிர்பார்க்கப்படும் மகசூல்",
    priceLabel: "MSP / சந்தை விலை",
    varieties: "பரிந்துரைக்கப்பட்ட ரகங்கள்",
    planTitle: "முழு சாகுபடி வழிகாட்டி",
    landPrep: "நிலம் தயாரிப்பு",
    sowing: "விதைப்பு & இடைவெளி",
    irrigation: "நீர்ப்பாசன திட்டம்",
    fertilizer: "உர மேலாண்மை",
    pestCare: "பூச்சி & நோய் பாதுகாப்பு",
    harvest: "அறுவடை & சேமிப்பு",
    sources: "தரவு & அறிவு ஆதாரங்கள்",
  },
  kn: {
    heading: "ಡೇಟಾಸೆಟ್ ಮತ್ತು RAG ಬೆಳೆ ಶಿಫಾರಸುಗಳು",
    topCrops: "ಕೃಷಿ ಡೇಟಾಸೆಟ್‌ನಿಂದ ಹೊಂದಿಕೆಯಾದ ಟಾಪ್ 3 ಬೆಳೆಗಳು",
    bestCropTitle: "ಅತ್ಯುತ್ತಮ ಶಿಫಾರಸು ಬೆಳೆ",
    match: "ಡೇಟಾಸೆಟ್ ಹೊಂದಾಣಿಕೆ",
    reasons: "ಏಕೆ ಸೂಕ್ತವಾಗಿದೆ",
    datasetParams: "ಡೇಟಾಸೆಟ್ ಮಾನದಂಡಗಳು",
    temp: "ಸೂಕ್ತ ತಾಪಮಾನ",
    ph: "ಮಣ್ಣಿನ pH",
    npk: "NPK (ಕೆಜಿ/ಹೆ)",
    seasons: "ಋತುಗಳು",
    duration: "ಅವಧಿ",
    yieldLabel: "ನಿರೀಕ್ಷಿತ ಇಳುವರಿ",
    priceLabel: "MSP / ಮಾರುಕಟ್ಟೆ ದರ",
    varieties: "ಶಿಫಾರಸು ತಳಿಗಳು",
    planTitle: "ಸಂಪೂರ್ಣ ಕೃಷಿ ಮಾರ್ಗದರ್ಶಿ",
    landPrep: "ಭೂಮಿ ಸಿದ್ಧತೆ",
    sowing: "ಬಿತ್ತನೆ ಮತ್ತು ಅಂತರ",
    irrigation: "ನೀರಾವರಿ ಯೋಜನೆ",
    fertilizer: "ಗೊಬ್ಬರ ಯೋಜನೆ",
    pestCare: "ಕೀಟ ಮತ್ತು ರೋಗ ರಕ್ಷಣೆ",
    harvest: "ಕೊಯ್ಲು ಮತ್ತು ಸಂಗ್ರಹಣೆ",
    sources: "ಡೇಟಾಸೆಟ್ ಮತ್ತು ಜ್ಞಾನ ಮೂಲಗಳು",
  },
  mr: {
    heading: "डेटासेट व RAG पीक शिफारसी",
    topCrops: "कृषी डेटासेटमधून जुळणारी प्रमुख 3 पिके",
    bestCropTitle: "सर्वोत्तम शिफारस केलेले पीक",
    match: "डेटासेट जुळणी",
    reasons: "हे का योग्य आहे",
    datasetParams: "डेटासेट तपशील",
    temp: "योग्य तापमान",
    ph: "माती pH",
    npk: "NPK (किग्रॅ/हे)",
    seasons: "हंगाम",
    duration: "कालावधी",
    yieldLabel: "अपेक्षित उत्पादन",
    priceLabel: "MSP / बाजारभाव",
    varieties: "शिफारस वाण",
    planTitle: "संपूर्ण लागवड मार्गदर्शन",
    landPrep: "जमिनीची तयारी",
    sowing: "पेरणी व अंतर",
    irrigation: "सिंचन नियोजन",
    fertilizer: "खत नियोजन",
    pestCare: "कीड व रोग संरक्षण",
    harvest: "काढणी व साठवणूक",
    sources: "डेटासेट आणि ज्ञान स्रोत",
  },
};

export function buildDatasetRagMarkdown(
  matches: CropDatasetMatch[],
  kbDocs: RetrievedDocument[],
  language = "en",
): string {
  if (matches.length === 0) return "";
  const L = REPORT_LABELS[language] || REPORT_LABELS.en;
  const best = matches[0];
  const getName = (r: CropDatasetRecord) => r.localNames[language] || r.crop;

  const topList = matches
    .map((m, idx) => {
      const r = m.record;
      const name = getName(r);
      const reasonText = m.reasons.length ? m.reasons.join(" · ") : r.seasons.join(", ");
      return (
        `${idx + 1}. **${name}** — **${m.matchScore}% ${L.match}**\n` +
        `   - *${L.reasons}:* ${reasonText}\n` +
        `   - *${L.yieldLabel}:* ${r.expectedYieldPerAcre} | *${L.priceLabel}:* ${r.mspOrMarketRate}`
      );
    })
    .join("\n");

  const b = best.record;
  const bestName = getName(b);

  const uniqueSources = Array.from(
    new Set([
      ...matches.map((m) => m.record.datasetSource),
      ...kbDocs.map((d) => `${d.title} (${d.source})`),
    ]),
  );

  return [
    `### ${L.heading}`,
    `#### ${L.topCrops}`,
    topList,
    "",
    `#### ${L.bestCropTitle}: ${bestName}`,
    `- **${L.varieties}:** ${b.recommendedVarieties.join(", ")}`,
    `- **${L.seasons}:** ${b.seasons.join(", ")} (${b.durationDays})`,
    `- **${L.datasetParams}:** ${L.temp}: ${b.tempRangeC[0]}–${b.tempRangeC[1]}°C | ${L.ph}: ${b.phRange[0]}–${b.phRange[1]} | ${L.npk}: N ${b.npkKgPerHa.n} / P ${b.npkKgPerHa.p} / K ${b.npkKgPerHa.k}`,
    "",
    `#### ${L.planTitle}`,
    `- **${L.landPrep}:** ${b.landPrep}`,
    `- **${L.sowing}:** ${b.sowing}`,
    `- **${L.irrigation}:** ${b.irrigationPlan}`,
    `- **${L.fertilizer}:** ${b.fertilizerPlan}`,
    `- **${L.pestCare}:** ${b.pestCare}`,
    `- **${L.harvest}:** ${b.harvestStorage}`,
    "",
    `---`,
    `**${L.sources}:** ${uniqueSources.slice(0, 4).join(" • ")}`,
  ].join("\n");
}

export function queryCropDatasetWithRag(
  input: CropQueryInput,
  language = "en",
): {
  matches: CropDatasetMatch[];
  kbDocs: RetrievedDocument[];
  markdown: string;
  promptContext: string;
} {
  const matches = queryCropDataset(input, 3);
  const topCropNames = matches.map((m) => m.record.crop).join(" ");
  const kbDocs = retrieveKnowledge({
    query: `${input.soilType} soil ${input.climate || ""} ${input.waterAvailability || ""} ${topCropNames}`,
    contextHints: [input.location || ""],
    preferredCategories: ["soil", "crop", "irrigation"],
    topK: 3,
  });

  return {
    matches,
    kbDocs,
    markdown: buildDatasetRagMarkdown(matches, kbDocs, language),
    promptContext: formatDatasetRagPrompt(matches, kbDocs),
  };
}
