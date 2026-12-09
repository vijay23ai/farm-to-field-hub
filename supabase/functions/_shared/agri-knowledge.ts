export type RagCategory =
  | "crop"
  | "soil"
  | "disease"
  | "market"
  | "scheme"
  | "irrigation"
  | "general";

export interface RagDocument {
  id: string;
  title: string;
  source: string;
  category: RagCategory;
  tags: string[];
  content: string;
}

export const AGRI_KNOWLEDGE_BASE: RagDocument[] = [
  // === SOILS ===
  {
    id: "soil-black",
    title: "Black Cotton Soil (Regur) Management & Crops",
    source: "ICAR Soil & Crop Guide",
    category: "soil",
    tags: ["black", "regur", "cotton", "soybean", "tur", "jowar", "wheat", "chickpea", "maharashtra", "telangana", "madhya pradesh"],
    content:
      "Black soil (Vertisol/Regur) is clay-rich, swells when wet, cracks when dry, and retains moisture well. Best Kharif crops: cotton, soybean, pigeon pea (tur), sorghum (jowar), maize. Best Rabi crops on residual moisture: chickpea (chana), durum wheat, safflower. Avoid waterlogging by making broad-bed furrows (BBF) or ridge-furrow drainage. Supplement with zinc and sulfur if deficiencies appear.",
  },
  {
    id: "soil-red",
    title: "Red Soil Management & Suitable Crops",
    source: "ICAR Soil & Crop Guide",
    category: "soil",
    tags: ["red", "groundnut", "ragi", "millets", "tomato", "chili", "pulses", "andhra", "telangana", "karnataka", "tamil nadu"],
    content:
      "Red soil is well-drained and porous, often low in nitrogen, phosphorus, and organic carbon, and mildly acidic to neutral. Best crops: groundnut, finger millet (ragi), pearl millet (bajra), pulses, tomato, chili, and irrigated cotton. Apply 4-5 tonnes/acre of well-rotted FYM or compost before sowing, use gypsum at pegging for groundnut, and apply agricultural lime only if soil test shows pH below 5.5.",
  },
  {
    id: "soil-alluvial",
    title: "Alluvial Soil Management & Suitable Crops",
    source: "ICAR Soil & Crop Guide",
    category: "soil",
    tags: ["alluvial", "rice", "paddy", "wheat", "sugarcane", "maize", "onion", "potato", "punjab", "haryana", "up", "bihar", "delta"],
    content:
      "Alluvial soil is fertile, rich in potash and lime, and supports intensive multi-cropping. Best crops: rice (paddy), wheat, sugarcane, maize, potato, onion, mustard, and pulses. In continuous rice-wheat rotations, incorporate crop residue or grow green manure (dhaincha) and apply zinc sulfate (10 kg/acre) to prevent Khaira deficiency.",
  },
  {
    id: "soil-sandy",
    title: "Sandy / Light Soil Management & Crops",
    source: "ICAR Soil & Crop Guide",
    category: "soil",
    tags: ["sandy", "light", "bajra", "groundnut", "sesame", "watermelon", "drip", "mulch", "rajasthan", "gujarat"],
    content:
      "Sandy soil drains rapidly and loses water and nitrogen quickly. Best crops: pearl millet (bajra), groundnut, sesame, cluster bean (guar), moth bean, watermelon, and drip-irrigated vegetables. Apply split doses of nitrogen, heavy organic matter (FYM/vermicompost), and organic mulch or drip irrigation to cut evaporation losses.",
  },
  {
    id: "soil-clay",
    title: "Heavy Clay Soil Management & Crops",
    source: "ICAR Soil & Crop Guide",
    category: "soil",
    tags: ["clay", "heavy", "paddy", "rice", "sugarcane", "drainage", "raised bed"],
    content:
      "Heavy clay soil holds water tightly and drains slowly. It suits transplanted paddy (rice), sugarcane, and winter wheat after proper tilth. For vegetables or pulses in clay soil, plant on raised beds or ridges with drainage channels to prevent root rot and damping-off.",
  },
  {
    id: "soil-loamy",
    title: "Loamy Soil Management & Crops",
    source: "ICAR Soil & Crop Guide",
    category: "soil",
    tags: ["loam", "loamy", "tomato", "chili", "onion", "maize", "wheat", "vegetables", "pulses"],
    content:
      "Loamy soil balances sand, silt, and clay for ideal aeration, drainage, and nutrient holding. Suitable for nearly all crops including tomato, chili, onion, maize, wheat, sugarcane, banana, and pulses. Maintain organic carbon above 0.5% with compost and crop rotation.",
  },

  // === CROP CULTIVATION ===
  {
    id: "crop-rice",
    title: "Rice (Paddy) Cultivation & Water-Saving Guide",
    source: "ICAR Rice Advisory",
    category: "crop",
    tags: ["rice", "paddy", "dhan", "kharif", "rabi", "nursery", "awd", "khaira", "zinc"],
    content:
      "Transplant 20-25 day old seedlings (2-3 per hill at 20x15 cm spacing) or adopt SRI (10-12 day single seedlings at 25x25 cm). Treat seeds with Trichoderma or Carbendazim before sowing. Use Alternate Wetting and Drying (AWD) to save 20-30% irrigation water without yield loss. Apply nitrogen in 3 splits: basal, active tillering, and panicle initiation. Watch for zinc deficiency (rusty brown spots).",
  },
  {
    id: "crop-wheat",
    title: "Wheat Rabi Cultivation & Irrigation Schedule",
    source: "ICAR Wheat Advisory",
    category: "crop",
    tags: ["wheat", "gehun", "rabi", "cri", "irrigation", "zero tillage", "lodging"],
    content:
      "Optimal Rabi sowing window in northern/central India is November 1-25 (use zero-till seed drill after paddy to save time and diesel). Critical irrigation stage is Crown Root Initiation (CRI) at 20-25 days after sowing, followed by tillering, jointing, flowering, and milking stages. Avoid excessive late nitrogen and strong-wind irrigation at grain filling to prevent lodging.",
  },
  {
    id: "crop-cotton",
    title: "Cotton Cultivation & Pest-Smart Agronomy",
    source: "CICR Cotton Advisory",
    category: "crop",
    tags: ["cotton", "kapas", "kharif", "bollworm", "whitefly", "ridge", "spacing"],
    content:
      "Sow cotton on ridges/furrows at onset of monsoon (June-July) at 90x45 cm or 90x60 cm spacing depending on soil fertility. Intercrop 1 row of pigeon pea or green gram per 6-8 rows of cotton for extra income and risk protection. Install 4-5 pheromone traps/acre from 45 days for pink bollworm monitoring. Avoid excess urea, which makes foliage lush and attracts whitefly, jassids, and aphids.",
  },
  {
    id: "crop-tomato",
    title: "Tomato Cultivation, Staking & Blossom-End Rot Prevention",
    source: "IIHR Vegetable Advisory",
    category: "crop",
    tags: ["tomato", "tamatar", "staking", "mulch", "drip", "blossom end rot", "calcium"],
    content:
      "Transplant 25-30 day healthy seedlings onto raised beds with plastic/organic mulch and drip irrigation. Stake plants at 25-30 days to keep fruit off wet soil and reduce blight and fruit rot. Maintain even soil moisture and spray calcium nitrate (2 g/L) + boron if blossom-end rot (dark sunken bottom patch) appears.",
  },
  {
    id: "crop-onion",
    title: "Onion Cultivation & Post-Harvest Curing",
    source: "DOGR Onion Advisory",
    category: "crop",
    tags: ["onion", "pyaz", "kharif", "rabi", "curing", "sulfur", "bulb", "storage"],
    content:
      "Grow Kharif onion on raised beds to prevent waterlogging; Rabi onion gives the best storage life. Apply sulfur (15-20 kg/acre) and potash for firm bulbs and pungency. Stop irrigation 10-15 days before harvest when 50% of tops fall over (neck fall). Cure harvested bulbs in shade with tops intact for 7-10 days before cutting necks 2-3 cm above the bulb.",
  },
  {
    id: "crop-chili",
    title: "Chili Cultivation & Thrips/Mite Control",
    source: "ICAR Spice & Vegetable Guide",
    category: "crop",
    tags: ["chili", "chilli", "mirchi", "thrips", "mites", "leaf curl", "drying"],
    content:
      "Grow chili on well-drained raised beds; incorporate neem cake (100 kg/acre) in soil before transplanting to reduce nematodes and root pests. Set up blue sticky traps for thrips and yellow traps for whiteflies. Harvest ripe red chilies cleanly and dry on clean tarpaulins/solar dryers to 8-10% moisture to avoid aflatoxin contamination.",
  },
  {
    id: "crop-oilseeds",
    title: "Groundnut & Soybean Agronomy",
    source: "ICAR Oilseeds Guide",
    category: "crop",
    tags: ["groundnut", "peanut", "moongfali", "soybean", "soya", "gypsum", "rhizobium"],
    content:
      "Treat groundnut or soybean seeds with Rhizobium and PSB biofertilizers (after fungicide treatment if used). In groundnut, apply 200 kg/acre of gypsum near the root zone at flowering/pegging (30-40 DAS) to supply calcium and sulfur for well-filled pods. Avoid weeding during pegging in groundnut and ensure drainage in soybean.",
  },
  {
    id: "crop-pulses-millets",
    title: "Pulses (Tur, Chana, Moong) & Millets (Jowar, Bajra, Ragi)",
    source: "ICAR Dryland Farming Guide",
    category: "crop",
    tags: ["pulses", "tur", "arhar", "chana", "chickpea", "moong", "millet", "jowar", "bajra", "ragi", "dryland", "rainfed"],
    content:
      "Pulses and millets thrive in rainfed and limited-water farms while improving soil nitrogen (pulses). Treat pulse seeds with Rhizobium + Trichoderma. In chickpea (chana), nipping apical buds at 30-35 DAS encourages branching; avoid heavy irrigation during flowering. Millets (bajra, jowar, ragi) tolerate heat and dry spells well.",
  },

  // === DISEASES & PESTS ===
  {
    id: "dis-rice",
    title: "Rice Bacterial Leaf Blight (BLB) & Rice Blast",
    source: "ICAR Plant Protection Guide",
    category: "disease",
    tags: ["rice", "paddy", "blb", "bacterial leaf blight", "blast", "yellowing", "spots", "leaf"],
    content:
      "Bacterial Leaf Blight causes water-soaked yellow-to-straw stripes along leaf margins starting from tips; Rice Blast causes spindle/diamond-shaped grey-center lesions on leaves or neck rot. Management: drain excess standing water for 3-4 days, stop top-dressing urea immediately. Organic/Bio: Pseudomonas fluorescens spray (10 g/L). Chemical: for Blast use Tricyclazole 75 WP (0.6 g/L); for BLB consult local agri officer before Copper Oxychloride (2.5 g/L) application.",
  },
  {
    id: "dis-tomato-blight",
    title: "Tomato Early Blight, Late Blight & Leaf Curl Virus",
    source: "IIHR Plant Protection Guide",
    category: "disease",
    tags: ["tomato", "early blight", "late blight", "leaf curl", "whitefly", "spots", "wilting"],
    content:
      "Early Blight shows dark brown concentric target-ring spots on older lower leaves; Late Blight spreads rapidly in cool/wet weather with water-soaked dark patches and white fungal growth under leaves. Remove infected lower leaves and improve airflow. Organic: Neem oil 1500 ppm (3 ml/L) or Trichoderma/Bacillus subtilis preventive sprays. Chemical: Mancozeb (2.5 g/L) or Copper Oxychloride (2.5 g/L) for Early Blight; Metalaxyl+Mancozeb or Cymoxanil+Mancozeb for Late Blight. For Leaf Curl Virus (curled stunted yellow leaves), uproot early infected plants and control whitefly vectors with yellow sticky traps + neem oil.",
  },
  {
    id: "dis-cotton-pests",
    title: "Cotton Pink Bollworm & Sucking Pests (Whitefly/Jassids)",
    source: "CICR IPM Advisory",
    category: "disease",
    tags: ["cotton", "pink bollworm", "bollworm", "whitefly", "aphids", "jassids", "thrips", "rosette"],
    content:
      "Pink bollworm causes rosette flowers and damaged bolls; sucking pests (whitefly, jassids, aphids) cause leaf cupping, yellowing, and sticky honeydew. Use pheromone traps (4-5/acre) and yellow sticky traps (8-10/acre). Organic: NSKE 5% or Neem oil (3-5 ml/L) and Bacillus thuringiensis (Bt) for young larvae. Avoid early broad-spectrum synthetic pyrethroids which kill ladybugs and trigger whitefly resurgence.",
  },
  {
    id: "dis-chili-curl",
    title: "Chili Leaf Curl Complex (Thrips, Mites) & Anthracnose",
    source: "ICAR Horticultural Protection Guide",
    category: "disease",
    tags: ["chili", "chilli", "mirchi", "leaf curl", "thrips", "mites", "anthracnose", "fruit rot"],
    content:
      "Upward boat-shaped leaf curling indicates thrips; downward curling with bronze undersides indicates yellow mites; sunken black spots on fruits indicate anthracnose/fruit rot. Place blue sticky traps for thrips. Organic: Neem oil (3 ml/L) or wettable sulfur (2-3 g/L, safe in cool evening hours) for mites. Chemical: rotate Spinosad/Fipronil for thrips or Spiromesifen for mites, and Azoxystrobin/Mancozeb for anthracnose.",
  },
  {
    id: "dis-wilt-root-rot",
    title: "Wilt & Root Rot (Fusarium / Rhizoctonia)",
    source: "ICAR Soil-Borne Disease Guide",
    category: "disease",
    tags: ["wilt", "fusarium", "root rot", "damping off", "wilting", "yellowing", "collar rot"],
    content:
      "Plants wilt suddenly during midday even with moist soil, and splitting the lower stem shows brown discoloration. Prevention is key because wilted plants rarely recover fully: practice summer deep ploughing/solarization, enrich FYM with Trichoderma viride (2.5 kg in 100 kg compost kept moist 10 days before soil application), and avoid flood water touching the stem collar. Drench root zone of nearby healthy plants with Trichoderma or Carbendazim (1 g/L) if spreading.",
  },
  {
    id: "dis-wheat-rust",
    title: "Wheat Yellow/Brown Rust & Aphids",
    source: "IIWBR Wheat Protection Guide",
    category: "disease",
    tags: ["wheat", "rust", "yellow rust", "brown rust", "aphid", "pustules"],
    content:
      "Yellow rust appears as yellow powdery stripes on leaves in cool humid winters; brown rust shows scattered orange-brown pustules. Grow resistant varieties. At first appearance in localized patches, spray Propiconazole 25 EC (1 ml/L) or Tebuconazole to stop spread. For aphids, spray neem-based formulation first and apply chemical insecticide only if colonies exceed 10-15 aphids per earhead.",
  },
  {
    id: "dis-ipm-safety",
    title: "Safe Pesticide Handling & Organic IPM Guidelines",
    source: "Central Insecticides Board Safety Advisory",
    category: "disease",
    tags: ["pesticide", "safety", "organic", "neem", "trichoderma", "dosage", "phi", "mask", "gloves"],
    content:
      "Always wear gloves, mask, long sleeves, and eye protection when mixing or spraying pesticides. Spray during calm early morning or late afternoon hours (avoid midday heat and bee foraging hours). Measure exact label dosage, never mix unknown chemicals together, wash hands and clothes after spraying, and strictly observe the Pre-Harvest Interval (PHI) before harvesting produce for sale or home use.",
  },

  // === MARKET & STORAGE ===
  {
    id: "mkt-msp-framework",
    title: "MSP (Minimum Support Price) & e-NAM Selling",
    source: "CACP & e-NAM Market Reference",
    category: "market",
    tags: ["msp", "price", "enam", "apmc", "mandi", "paddy", "wheat", "cotton", "pulses", "oilseeds", "fpo"],
    content:
      "The Government announces Minimum Support Price (MSP) for 22+ mandated Kharif and Rabi crops (including paddy, wheat, maize, jowar, bajra, ragi, tur, moong, urad, chana, groundnut, soybean, mustard, and cotton). Farmers should register on state procurement portals and check Agmarknet/e-NAM daily modal prices across 2-3 nearby APMC mandis before loading transport. Selling collectively through an FPO reduces transport cost and strengthens price negotiation.",
  },
  {
    id: "mkt-selling-strategy",
    title: "Mandi Timing, Grading & Avoiding Distress Sales",
    source: "Agmarknet Post-Harvest Market Guide",
    category: "market",
    tags: ["market", "mandi", "sell", "wait", "profit", "grading", "moisture", "transport", "price"],
    content:
      "Peak harvest arrival months usually push mandi prices down by 10-25%. For storable grains, pulses, and oilseeds, clean and grade produce (removing stones, broken grains, and chaff) and dry to 12-14% moisture—clean lots often fetch 5-15% better bids and avoid weight deductions. Avoid distress sales immediately at harvest if storage is available; compare warehouse/e-NWR pledge loan options against storage costs.",
  },
  {
    id: "mkt-grain-storage",
    title: "Safe Grain & Pulse Storage Practices",
    source: "ICAR Post-Harvest Storage Guide",
    category: "market",
    tags: ["storage", "grain", "wheat", "rice", "pulses", "moisture", "weevil", "hermetic", "bags"],
    content:
      "Sun-dry grains and pulses until moisture drops below 12% (teeth test: grain cracks crisply rather than denting). Use clean hermetic bags (such as triple-layer PICS bags) or sanitized metal PUSA bins to block storage weevils without chemicals. Stack bags on wooden pallets 30-45 cm away from walls and floors to prevent dampness.",
  },
  {
    id: "mkt-perishable-storage",
    title: "Perishable Produce (Onion, Tomato, Chili) Transport & Storage",
    source: "NHB Post-Harvest Advisory",
    category: "market",
    tags: ["onion", "tomato", "chili", "perishable", "crates", "storage", "cold storage", "transport"],
    content:
      "Use ventilated plastic crates (18-20 kg) instead of tight gunny sacks when transporting tomatoes or green chilies to cut bruising and spoilage by 20-30%. Harvest tomatoes at the breaker/turning stage for distant markets. Properly cured Rabi onions can be stored 4-6 months in well-ventilated shaded bamboo structures (chawls) raised off the ground; check and remove rotting bulbs weekly.",
  },

  // === IRRIGATION, FERTILIZER, WEATHER ===
  {
    id: "irr-micro-irrigation",
    title: "Drip, Sprinkler & Critical Irrigation Stages",
    source: "ICAR Water Management Guide",
    category: "irrigation",
    tags: ["irrigation", "drip", "sprinkler", "water", "borewell", "canal", "rainfed", "mulch", "fertigation"],
    content:
      "Drip irrigation saves 40-60% water and allows fertigation directly to the root zone, improving fertilizer efficiency. Pair drip with plastic or crop-residue mulch to curb evaporation and weeds. If water is scarce, prioritize irrigation at critical stages: CRI and flowering in wheat, tillering/panicle initiation in rice, square/boll formation in cotton, and flowering/fruit set in vegetables.",
  },
  {
    id: "irr-soil-nutrition",
    title: "Soil Health Card & Integrated Nutrient Management",
    source: "Soil Health Card Portal Guide",
    category: "irrigation",
    tags: ["fertilizer", "urea", "dap", "potash", "npk", "organic", "compost", "soil health", "biofertilizer"],
    content:
      "Test soil every 2 years through the free Soil Health Card program before buying fertilizers. Apply full phosphorus (DAP/SSP) and potash (MOP) as basal dose at sowing, and split nitrogen (urea) into 2-3 doses instead of broadcasting all at once. Combine chemical NPK with 4-5 tonnes/acre FYM/compost and biofertilizers (Rhizobium, Azotobacter, PSB) to restore soil microbes and lower fertilizer bills.",
  },
  {
    id: "gen-weather-risk",
    title: "Heatwave, Heavy Rain & Frost Crop Protection",
    source: "IMD Agromet Advisory",
    category: "general",
    tags: ["weather", "heatwave", "rain", "flood", "frost", "drought", "drainage"],
    content:
      "During heatwaves, give light frequent evening/morning irrigations and apply straw mulch to cool root zones; foliar spray of potassium nitrate (0.5-1%) helps crops tolerate heat stress. Before heavy rain forecasts, open field drainage furrows immediately so water does not stagnate for more than 24 hours. During frost risk, apply light evening irrigation and use smoke/windbreaks on the north-west boundary.",
  },

  // === SCHEMES & HELPLINES ===
  {
    id: "sch-pm-kisan",
    title: "PM-KISAN Samman Nidhi Scheme",
    source: "Ministry of Agriculture (pmkisan.gov.in)",
    category: "scheme",
    tags: ["scheme", "pm-kisan", "pmkisan", "subsidy", "money", "installment", "ekyc", "government"],
    content:
      "PM-KISAN provides ₹6,000 per year in three ₹2,000 installments directly to eligible landholding farmer family bank accounts. Requirements: land record seeding, Aadhaar-bank DBT linkage, and completed eKYC via pmkisan.gov.in or CSC centers. Helpline: 155261 / 011-24300606.",
  },
  {
    id: "sch-pmfby",
    title: "PM Fasal Bima Yojana (PMFBY Crop Insurance)",
    source: "Ministry of Agriculture (pmfby.gov.in)",
    category: "scheme",
    tags: ["scheme", "pmfby", "insurance", "bima", "crop loss", "hail", "flood", "drought"],
    content:
      "PMFBY insures farmers against yield losses from drought, flood, hailstorm, cyclone, pests, and post-harvest losses. Maximum farmer premium share is 2% for Kharif food/oilseed crops, 1.5% for Rabi crops, and 5% for annual commercial/horticultural crops. Report localized calamity losses within 72 hours via the Crop Insurance app, bank, or pmfby.gov.in (Helpline 14447).",
  },
  {
    id: "sch-kcc",
    title: "Kisan Credit Card (KCC) Low-Interest Farm Loan",
    source: "Government of India Agriculture Credit Guide",
    category: "scheme",
    tags: ["scheme", "kcc", "kisan credit card", "loan", "credit", "interest", "bank"],
    content:
      "Kisan Credit Card offers short-term crop cultivation, post-harvest, and allied animal husbandry/fishery loans up to ₹3 lakh at 7% interest, with a 3% prompt-repayment incentive lowering effective interest to 4% per year. Collateral-free limit is ₹1.6 lakh. Apply at any nationalized, rural, or cooperative bank with land records and Aadhaar.",
  },
  {
    id: "sch-shc-pmksy",
    title: "Soil Health Card & PMKSY Micro-Irrigation Subsidies",
    source: "DAC&FW Official Portals",
    category: "scheme",
    tags: ["scheme", "soil health card", "pmksy", "drip", "sprinkler", "subsidy", "soil test"],
    content:
      "Soil Health Card (soilhealth.dac.gov.in) provides free soil testing and crop-wise fertilizer recommendations. Pradhan Mantri Krishi Sinchayee Yojana (PMKSY - Per Drop More Crop, pmksy.gov.in) offers 45-55%+ subsidies (higher for small/marginal farmers in many states) on drip and sprinkler systems through state agriculture/horticulture portals.",
  },
  {
    id: "sch-helplines",
    title: "Kisan Call Center & Official Farmer Helplines",
    source: "Dept of Agriculture & Farmers Welfare",
    category: "scheme",
    tags: ["helpline", "complaint", "kisan call center", "1800-180-1551", "grievance", "cpgrams", "expert"],
    content:
      "Farmers can call the toll-free Kisan Call Center at 1800-180-1551 (6 AM to 10 PM daily, 22 Indian languages) for immediate expert agricultural advice. For formal complaints on schemes, seeds, or fertilizers, contact state agriculture helpline or file online at CPGRAMS (pgportal.gov.in). PM-KISAN helpline: 155261; PMFBY crop insurance helpline: 14447.",
  },
];
