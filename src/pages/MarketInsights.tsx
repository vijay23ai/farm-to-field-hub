import { useState, useEffect } from "react";
import { TrendingUp, ArrowLeft, Loader2, ArrowUpRight, MapPin, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  analyzeMandiPrices,
  formatMandiMarkdown,
  type MandiAnalysisResult,
} from "../../supabase/functions/_shared/mandi-dataset";

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/market-insights`;

const popularCrops = [
  "Wheat",
  "Rice",
  "Cotton",
  "Sugarcane",
  "Soybean",
  "Onion",
  "Potato",
  "Tomato",
  "Maize",
  "Groundnut",
  "Mustard",
  "Pulses",
  "Chickpea",
  "Lentil",
  "Green Gram",
  "Black Gram",
  "Pearl Millet",
  "Sorghum",
  "Finger Millet",
  "Chilli",
  "Brinjal",
  "Okra",
  "Cabbage",
  "Cauliflower",
  "Garlic",
  "Turmeric",
  "Banana",
  "Mango",
  "Jute",
  "Tea",
  "Coffee",
  "Sunflower",
  "Sesame",
];

const cropFieldCopy = {
  en: { other: "Other crop…", enter: "Enter crop name" },
  te: { other: "ఇతర పంట…", enter: "పంట పేరు నమోదు చేయండి" },
  hi: { other: "अन्य फसल…", enter: "फसल का नाम लिखें" },
  ta: { other: "மற்ற பயிர்…", enter: "பயிரின் பெயரை உள்ளிடவும்" },
  kn: { other: "ಇತರ ಬೆಳೆ…", enter: "ಬೆಳೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ" },
  mr: { other: "इतर पीक…", enter: "पिकाचे नाव लिहा" },
} as const;

const marketUiCopy: Record<string, {
  resultsHeading: string;
  liveFeed: string;
  refFeed: string;
  higherNearby: string;
  modalPrice: string;
  vs: string;
  extraPer10Qtl: string;
  vsLocal: string;
  localBaseline: string;
  aiNotesTitle: string;
}> = {
  en: {
    resultsHeading: "Mandi Prices & Best Nearby Market",
    liveFeed: "Live Agmarknet Daily Feed",
    refFeed: "Regional APMC & MSP Dataset",
    higherNearby: "Nearby Higher-Price Market",
    modalPrice: "Modal Price",
    vs: "vs",
    extraPer10Qtl: "extra per 10 quintals",
    vsLocal: "vs local",
    localBaseline: "Local baseline",
    aiNotesTitle: "Additional AI Market Strategy Notes",
  },
  te: {
    resultsHeading: "మండి ధరలు & దగ్గరలో ఎక్కువ ధర మార్కెట్",
    liveFeed: "లైవ్ అగ్మార్క్‌నెట్ మండి ధరలు",
    refFeed: "ప్రాంతీయ APMC & MSP డేటాసెట్",
    higherNearby: "దగ్గరలో ఎక్కువ ధర మార్కెట్",
    modalPrice: "సగటు ధర",
    vs: "పోలిక",
    extraPer10Qtl: "10 క్వింటాళ్లకు అదనపు ఆదాయం",
    vsLocal: "స్థానికం కంటే",
    localBaseline: "స్థానిక ధర",
    aiNotesTitle: "అదనపు AI మార్కెట్ వ్యూహ గమనికలు",
  },
  hi: {
    resultsHeading: "मंडी भाव और पास का बेहतर बाज़ार",
    liveFeed: "लाइव एगमार्कनेट मंडी भाव",
    refFeed: "क्षेत्रीय APMC और MSP डेटासेट",
    higherNearby: "पास में अधिक कीमत वाली मंडी",
    modalPrice: "मॉडल भाव",
    vs: "बनाम",
    extraPer10Qtl: "10 क्विंटल पर अतिरिक्त लाभ",
    vsLocal: "स्थानीय से",
    localBaseline: "स्थानीय दर",
    aiNotesTitle: "अतिरिक्त AI बाज़ार रणनीति नोट्स",
  },
  ta: {
    resultsHeading: "மண்டி விலைகள் & சிறந்த அருகிலுள்ள சந்தை",
    liveFeed: "நேரலை அக்மார்க்நெட் மண்டி விலை",
    refFeed: "பிராந்திய APMC & MSP தரவுத்தொகுப்பு",
    higherNearby: "அருகிலுள்ள அதிக விலை சந்தை",
    modalPrice: "சராசரி விலை",
    vs: "ஒப்பீடு",
    extraPer10Qtl: "10 குவிண்டாலுக்கு கூடுதல் வருமானம்",
    vsLocal: "உள்ளூர் விட",
    localBaseline: "உள்ளூர் விலை",
    aiNotesTitle: "கூடுதல் AI சந்தை குறிப்புகள்",
  },
  kn: {
    resultsHeading: "ಮಂಡಿ ದರಗಳು ಮತ್ತು ಹತ್ತಿರದ ಉತ್ತಮ ಮಾರುಕಟ್ಟೆ",
    liveFeed: "ಲೈವ್ ಅಗ್ಮಾರ್ಕ್‌ನೆಟ್ ಮಂಡಿ ದರ",
    refFeed: "ಪ್ರಾದೇಶಿಕ APMC & MSP ಡೇಟಾಸೆಟ್",
    higherNearby: "ಹತ್ತಿರದ ಹೆಚ್ಚು ಬೆಲೆ ಮಾರುಕಟ್ಟೆ",
    modalPrice: "ಸರಾಸರಿ ದರ",
    vs: "ಹೋಲಿಕೆ",
    extraPer10Qtl: "10 ಕ್ವಿಂಟಾಲ್‌ಗೆ ಹೆಚ್ಚುವರಿ ಲಾಭ",
    vsLocal: "ಸ್ಥಳೀಯಕ್ಕಿಂತ",
    localBaseline: "ಸ್ಥಳೀಯ ದರ",
    aiNotesTitle: "ಹೆಚ್ಚುವರಿ AI ಮಾರುಕಟ್ಟೆ ತಂತ್ರ ಟಿಪ್ಪಣಿಗಳು",
  },
  mr: {
    resultsHeading: "बाजारभाव आणि जवळची उत्तम बाजारपेठ",
    liveFeed: "थेट अ‍ॅगमार्कनेट बाजारभाव",
    refFeed: "प्रादेशिक APMC व MSP डेटासेट",
    higherNearby: "जवळची जास्त दर देणारी बाजारपेठ",
    modalPrice: "सरासरी दर",
    vs: "तुलना",
    extraPer10Qtl: "10 क्विंटलमागे अतिरिक्त नफा",
    vsLocal: "स्थानिक पेक्षा",
    localBaseline: "स्थानिक दर",
    aiNotesTitle: "अतिरिक्त AI बाजार धोरण टिपा",
  },
};

const MarketInsights = () => {
  const { toast } = useToast();
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [mandiResult, setMandiResult] = useState<MandiAnalysisResult | null>(null);
  const [aiNotes, setAiNotes] = useState("");
  const [customCrop, setCustomCrop] = useState("");
  const [dataGovKey, setDataGovKey] = useState(() => {
    try {
      return localStorage.getItem("agripath-datagov-key") || import.meta.env.VITE_DATA_GOV_API_KEY || "";
    } catch {
      return import.meta.env.VITE_DATA_GOV_API_KEY || "";
    }
  });
  const cropCopy = cropFieldCopy[language as keyof typeof cropFieldCopy] || cropFieldCopy.en;
  const uiCopy = marketUiCopy[language] || marketUiCopy.en;
  const [formData, setFormData] = useState({
    crop: "",
    location: "",
    timeframe: "",
  });

  // Re-translate displayed mandi report immediately when header language changes
  useEffect(() => {
    if (!mandiResult) return;
    setResponse(
      formatMandiMarkdown(
        {
          crop: mandiResult.crop,
          sourceMode: mandiResult.sourceMode,
          mspPrice: mandiResult.mspPrice,
          localQuote: mandiResult.localQuote,
          bestHigherMarket: mandiResult.bestHigherMarket,
          nearbyMarkets: mandiResult.nearbyMarkets,
          kbDocs: mandiResult.kbDocs,
        },
        language,
      ),
    );
    setAiNotes("");
  }, [language, mandiResult]);

  const handleSaveApiKey = (val: string) => {
    setDataGovKey(val);
    try {
      if (val.trim()) {
        localStorage.setItem("agripath-datagov-key", val.trim());
      } else {
        localStorage.removeItem("agripath-datagov-key");
      }
    } catch {
      // ignore storage errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedCrop = formData.crop === "__other__" ? customCrop.trim() : formData.crop;
    if (!selectedCrop || !formData.location.trim()) {
      toast({
        title: t("common.error"),
        description: "Please choose or enter a crop and add your location.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResponse("");
    setMandiResult(null);
    setAiNotes("");

    try {
      // 1. Fetch live Agmarknet prices (if key configured) + nearby higher-price market comparison
      const analysis = await analyzeMandiPrices({
        crop: selectedCrop,
        location: formData.location,
        timeframe: formData.timeframe,
        language,
        dataGovApiKey: dataGovKey,
      });
      setMandiResult(analysis);
      setResponse(analysis.markdown);

      // 2. Optionally fetch grounded AI market strategy notes when signed in
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        return;
      }

      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          ...formData,
          crop: selectedCrop,
          language,
        }),
      });

      if (!resp.ok || !resp.body) {
        return;
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let fullNotes = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              fullNotes += content;
              setAiNotes(fullNotes);
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: t("common.error"),
        description: "Failed to get market insights. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            {t("nav.home")}
          </Link>
          
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 border border-blue-300 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-700" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900 font-display">{t("marketInsights.title")}</h1>
                <p className="text-slate-600">{t("marketInsights.subtitle")}</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Form */}
              <div className="bg-white rounded-2xl border-2 border-blue-300 p-6 shadow-md">
                <h2 className="text-xl font-semibold text-blue-800 mb-4">{t("common.selectCrop")} & {t("common.location")}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="crop">{t("marketInsights.cropName")} *</Label>
                    <Select value={formData.crop} onValueChange={(v) => setFormData({ ...formData, crop: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder={t("common.selectCrop")} />
                      </SelectTrigger>
                      <SelectContent>
                        {popularCrops.map((crop) => (
                          <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                        ))}
                        <SelectItem value="__other__">{cropCopy.other}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.crop === "__other__" && (
                    <div className="space-y-2">
                      <Label htmlFor="custom-crop">{cropCopy.enter} *</Label>
                      <Input
                        id="custom-crop"
                        value={customCrop}
                        onChange={(e) => setCustomCrop(e.target.value)}
                        maxLength={80}
                        required
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="location">{t("common.location")} *</Label>
                    <Input
                      id="location"
                      placeholder={t("marketInsights.cropPlaceholder")}
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="timeframe">{t("marketInsights.timeframe")}</Label>
                    <Select value={formData.timeframe} onValueChange={(v) => setFormData({ ...formData, timeframe: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder={t("marketInsights.timeframePlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="current">Current Week</SelectItem>
                        <SelectItem value="monthly">This Month</SelectItem>
                        <SelectItem value="quarterly">This Quarter</SelectItem>
                        <SelectItem value="yearly">This Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {t("common.analyzing")}
                      </>
                    ) : (
                      t("marketInsights.getInsights")
                    )}
                  </Button>

                  <details className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs">
                    <summary className="cursor-pointer font-medium text-slate-700 flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5 text-blue-600" />
                      <span>Optional: Live Agmarknet API Key (data.gov.in)</span>
                    </summary>
                    <div className="mt-2 space-y-1.5">
                      <Input
                        type="password"
                        value={dataGovKey}
                        onChange={(e) => handleSaveApiKey(e.target.value)}
                        placeholder="Paste free data.gov.in API key for live daily mandi feed"
                        className="h-8 text-xs bg-white"
                      />
                      <p className="text-[11px] text-slate-500">
                        Without a key, comparisons use our Regional APMC &amp; CACP MSP dataset.
                      </p>
                    </div>
                  </details>
                </form>

                {/* Quick Stats */}
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="font-semibold mb-3 text-slate-800">CACP MSP Benchmarks (2024-25)</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-blue-700">₹2,425</p>
                      <p className="text-xs text-slate-600">Wheat MSP (per quintal)</p>
                    </div>
                    <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-blue-700">₹2,300</p>
                      <p className="text-xs text-slate-600">Paddy MSP (per quintal)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="bg-white rounded-2xl border-2 border-blue-300 p-6 shadow-md">
                <h2 className="text-xl font-semibold text-blue-800 mb-4">{uiCopy.resultsHeading}</h2>

                {mandiResult && (
                  <div className="mb-5 space-y-3">
                    <div className="flex items-center justify-between text-xs bg-blue-50 border border-blue-200 rounded-xl px-3 py-2 text-blue-800">
                      <span className="font-semibold">
                        {mandiResult.sourceMode === "live-agmarknet"
                          ? uiCopy.liveFeed
                          : uiCopy.refFeed}
                      </span>
                      <span>
                        {mandiResult.mspPrice
                          ? `MSP: ₹${mandiResult.mspPrice.toLocaleString("en-IN")}/qtl`
                          : mandiResult.crop}
                      </span>
                    </div>

                    {mandiResult.bestHigherMarket && (
                      <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-4">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                            <ArrowUpRight className="w-4 h-4" />
                            {uiCopy.higherNearby}
                          </span>
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white">
                            +₹{mandiResult.bestHigherMarket.extraPerQuintal}/qtl (+{mandiResult.bestHigherMarket.extraPercent}%)
                          </span>
                        </div>
                        <p className="text-base font-bold text-slate-900">
                          {mandiResult.bestHigherMarket.quote.mandi} ({mandiResult.bestHigherMarket.quote.district})
                        </p>
                        <p className="text-xs text-slate-700 mt-1">
                          {uiCopy.modalPrice}: <strong>₹{mandiResult.bestHigherMarket.quote.modalPrice.toLocaleString("en-IN")}/qtl</strong> {uiCopy.vs}{" "}
                          {mandiResult.localQuote.mandi}: ₹{mandiResult.localQuote.modalPrice.toLocaleString("en-IN")}/qtl
                          {" "}· <strong>+₹{(mandiResult.bestHigherMarket.extraPerQuintal * 10).toLocaleString("en-IN")}</strong> {uiCopy.extraPer10Qtl}.
                        </p>
                      </div>
                    )}

                    <div className="grid gap-2">
                      {mandiResult.nearbyMarkets.map((m, idx) => {
                        const diff = m.modalPrice - mandiResult.localQuote.modalPrice;
                        return (
                          <div
                            key={`${m.mandi}-${idx}`}
                            className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 text-xs ${
                              idx === 0
                                ? "bg-blue-50/70 border-blue-300"
                                : "bg-slate-50 border-slate-200"
                            }`}
                          >
                            <div>
                              <p className="font-semibold text-slate-900 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-blue-600" />
                                {m.mandi}
                              </p>
                              <p className="text-slate-500">{m.district}, {m.state} · {m.distanceNote}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="font-bold text-slate-900">₹{m.modalPrice.toLocaleString("en-IN")}/qtl</p>
                              <p className={diff > 0 ? "text-emerald-700 font-semibold" : "text-slate-500"}>
                                {diff > 0 ? `+₹${diff} ${uiCopy.vsLocal}` : uiCopy.localBaseline}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {response ? (
                  <div className="space-y-4">
                    <div className="prose prose-sm max-w-none text-foreground">
                      <ReactMarkdown>{response}</ReactMarkdown>
                    </div>
                    {aiNotes && (
                      <details className="rounded-xl border border-blue-200 bg-blue-50/40 p-3">
                        <summary className="cursor-pointer text-xs font-semibold text-blue-800">
                          {uiCopy.aiNotesTitle}
                        </summary>
                        <div className="prose prose-sm max-w-none text-foreground mt-2">
                          <ReactMarkdown>{aiNotes}</ReactMarkdown>
                        </div>
                      </details>
                    )}
                  </div>
                ) : (
                  <div className="text-center text-slate-500 py-12 bg-blue-50/40 rounded-xl border border-blue-100">
                    <TrendingUp className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                    <p>{t("marketInsights.subtitle")}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MarketInsights;
