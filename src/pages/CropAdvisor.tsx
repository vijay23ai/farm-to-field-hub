import { useState, useEffect } from "react";
import { Leaf, ArrowLeft, Loader2, MapPin, Cloud, Volume2, VolumeX, Database } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useWeather } from "@/hooks/useWeather";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { useVoice } from "@/hooks/useVoice";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  queryCropDatasetWithRag,
  type CropDatasetMatch,
  type CropQueryInput,
} from "../../supabase/functions/_shared/crop-dataset";
import alluvialSoilImage from "@/assets/soil/alluvial-soil.jpg";
import blackSoilImage from "@/assets/soil/black-soil.jpg";
import redSoilImage from "@/assets/soil/red-soil.jpg";
import lateriteSoilImage from "@/assets/soil/laterite-soil.jpg";
import sandySoilImage from "@/assets/soil/sandy-soil.jpg";
import claySoilImage from "@/assets/soil/clay-soil.jpg";

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/crop-advisor`;

const cropAdvisorUiCopy: Record<string, { datasetTitle: string; matchWord: string; aiNotesTitle: string }> = {
  en: { datasetTitle: "Crop Dataset RAG Matches", matchWord: "match", aiNotesTitle: "Additional AI Field Notes" },
  te: { datasetTitle: "పంట డేటాసెట్ RAG సరిపోలికలు", matchWord: "సరిపోలిక", aiNotesTitle: "అదనపు AI వ్యవసాయ గమనికలు" },
  hi: { datasetTitle: "फसल डेटासेट RAG मिलान", matchWord: "मिलान", aiNotesTitle: "अतिरिक्त AI खेती नोट्स" },
  ta: { datasetTitle: "பயிர் தரவு RAG பொருத்தங்கள்", matchWord: "பொருத்தம்", aiNotesTitle: "கூடுதல் AI வேளாண் குறிப்புகள்" },
  kn: { datasetTitle: "ಬೆಳೆ ಡೇಟಾಸೆಟ್ RAG ಹೊಂದಾಣಿಕೆಗಳು", matchWord: "ಹೊಂದಾಣಿಕೆ", aiNotesTitle: "ಹೆಚ್ಚುವರಿ AI ಕೃಷಿ ಟಿಪ್ಪಣಿಗಳು" },
  mr: { datasetTitle: "पीक डेटासेट RAG जुळण्या", matchWord: "जुळणी", aiNotesTitle: "अतिरिक्त AI शेती टिपा" },
};

const CropAdvisor = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { location, getLocation } = useGeolocation();
  const { weather, fetchWeather } = useWeather();
  const { t, language } = useLanguage();
  const voice = useVoice({ language });
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [datasetMatches, setDatasetMatches] = useState<CropDatasetMatch[]>([]);
  const [lastQuery, setLastQuery] = useState<CropQueryInput | null>(null);
  const [aiNotes, setAiNotes] = useState("");
  const uiCopy = cropAdvisorUiCopy[language] || cropAdvisorUiCopy.en;
  const [formData, setFormData] = useState({
    soilType: "",
    climate: "",
    location: "",
    waterAvailability: "",
    farmSize: "",
  });

  const soilTypes = [
    { value: "Alluvial Soil", label: t("cropAdvisor.soilTypes.alluvial"), image: alluvialSoilImage },
    { value: "Black Soil (Regur)", label: t("cropAdvisor.soilTypes.black"), image: blackSoilImage },
    { value: "Red Soil", label: t("cropAdvisor.soilTypes.red"), image: redSoilImage },
    { value: "Laterite Soil", label: t("cropAdvisor.soilTypes.laterite"), image: lateriteSoilImage },
    { value: "Sandy Soil", label: t("cropAdvisor.soilTypes.sandy"), image: sandySoilImage },
    { value: "Clay Soil", label: t("cropAdvisor.soilTypes.clay"), image: claySoilImage },
  ];

  const climateTypes = [
    { value: "Hot & Sunny (Summer)", label: t("cropAdvisor.climateOptions.hotSunny") },
    { value: "Warm & Mild", label: t("cropAdvisor.climateOptions.warmMild") },
    { value: "Cool (Winter)", label: t("cropAdvisor.climateOptions.coolWinter") },
    { value: "Dry / Less Rain", label: t("cropAdvisor.climateOptions.dryLowRain") },
    { value: "Wet & Humid", label: t("cropAdvisor.climateOptions.wetHumid") },
    { value: "Rainy (Monsoon)", label: t("cropAdvisor.climateOptions.rainyMonsoon") },
  ];

  const waterOptions = [
    { value: "Canal Irrigation", label: t("cropAdvisor.waterOptions.canal") },
    { value: "Borewell", label: t("cropAdvisor.waterOptions.borewell") },
    { value: "Rainfed", label: t("cropAdvisor.waterOptions.rainfed") },
    { value: "Drip Irrigation", label: t("cropAdvisor.waterOptions.drip") },
    { value: "River/Pond", label: t("cropAdvisor.waterOptions.river") },
  ];

  // Auto-fill location when detected
  useEffect(() => {
    if (location.city && location.state && !formData.location) {
      setFormData(prev => ({
        ...prev,
        location: `${location.city}, ${location.state}`,
      }));
    }
  }, [location.city, location.state, formData.location]);

  // Fetch weather when location is available
  useEffect(() => {
    if (location.latitude && location.longitude && !weather.loading && !weather.temperature) {
      fetchWeather(location.latitude, location.longitude);
    }
  }, [location.latitude, location.longitude, fetchWeather, weather.loading, weather.temperature]);

  // Re-translate displayed Dataset RAG report immediately when header language changes
  useEffect(() => {
    if (!lastQuery) return;
    const updated = queryCropDatasetWithRag(lastQuery, language);
    setDatasetMatches(updated.matches);
    setResponse(updated.markdown);
    setAiNotes("");
  }, [language, lastQuery]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.soilType || !formData.climate || !formData.location) {
      toast({
        title: t("common.error"),
        description: "Please fill in soil type, climate, and location.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResponse("");
    setDatasetMatches([]);
    setAiNotes("");

    const queryPayload: CropQueryInput = {
      soilType: formData.soilType,
      climate: formData.climate,
      waterAvailability: formData.waterAvailability,
      location: formData.location,
      farmSize: formData.farmSize,
      temperature: weather.temperature || undefined,
      humidity: weather.humidity || undefined,
      rainfall: weather.rainfall || undefined,
    };
    setLastQuery(queryPayload);

    // 1. Run local structured Crop Dataset + RAG retrieval immediately
    const datasetRag = queryCropDatasetWithRag(queryPayload, language);
    setDatasetMatches(datasetRag.matches);
    setResponse(datasetRag.markdown);

    // 2. Optionally enrich with grounded AI advisor notes when signed in
    try {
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
          language,
          datasetContext: datasetRag.promptContext,
          weather: weather.temperature ? {
            temperature: weather.temperature,
            humidity: weather.humidity,
            rainfall: weather.rainfall,
            forecast: weather.forecast,
          } : null,
          coordinates: location.latitude ? {
            latitude: location.latitude,
            longitude: location.longitude,
          } : null,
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
      console.warn("Optional AI enrichment skipped; Dataset RAG response served.", error);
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
              <div className="w-12 h-12 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center">
                <Leaf className="w-6 h-6 text-emerald-700" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900 font-display">{t("cropAdvisor.title")}</h1>
                <p className="text-slate-600">{t("cropAdvisor.subtitle")}</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Form */}
              <div className="bg-white rounded-2xl border-2 border-emerald-300 p-6 shadow-md">
                <h2 className="text-xl font-semibold text-emerald-800 mb-4">{t("cropAdvisor.formTitle")}</h2>
                
                {/* Location & Weather Status */}
                <div className="mb-4 p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">
                        {location.city ? `${location.city}, ${location.state}` : t("cropAdvisor.locationPlaceholder")}
                      </span>
                    </div>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      onClick={getLocation}
                      disabled={location.loading}
                    >
                      {location.loading ? <Loader2 className="w-3 h-3 animate-spin" /> : t("common.detectLocation")}
                    </Button>
                  </div>
                  {weather.temperature > 0 && (
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Cloud className="w-3 h-3" />
                        {weather.temperature}°C
                      </span>
                      <span>{t("cropAdvisor.humidity")}: {weather.humidity}%</span>
                      <span>{t("cropAdvisor.rainfall")}: {weather.rainfall}</span>
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-3">
                    <Label>{t("common.soilType")} *</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {soilTypes.map((soil) => {
                        const selected = formData.soilType === soil.value;

                        return (
                          <Button
                            key={soil.value}
                            type="button"
                            variant={selected ? "default" : "outline"}
                            aria-pressed={selected}
                            onClick={() => setFormData({ ...formData, soilType: soil.value })}
                            className="h-auto w-full flex-col items-stretch overflow-hidden p-0 text-left whitespace-normal"
                          >
                            <img
                              src={soil.image}
                              alt={soil.label}
                              className="aspect-[3/2] w-full object-cover"
                            />
                            <span className="px-3 py-2 text-sm font-medium leading-tight">
                              {soil.label}
                            </span>
                          </Button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="climate">{t("cropAdvisor.climateLabel")} *</Label>
                    <Select value={formData.climate} onValueChange={(v) => setFormData({ ...formData, climate: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder={t("cropAdvisor.selectClimate")} />
                      </SelectTrigger>
                      <SelectContent>
                        {climateTypes.map((climate) => (
                          <SelectItem key={climate.value} value={climate.value}>{climate.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">{t("common.location")} *</Label>
                    <Input
                      id="location"
                      placeholder={t("cropAdvisor.locationPlaceholder")}
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="waterAvailability">{t("common.waterAvailability")}</Label>
                    <Select value={formData.waterAvailability} onValueChange={(v) => setFormData({ ...formData, waterAvailability: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder={t("cropAdvisor.selectWater")} />
                      </SelectTrigger>
                      <SelectContent>
                        {waterOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="farmSize">{t("common.farmSize")}</Label>
                    <Input
                      id="farmSize"
                      placeholder={t("cropAdvisor.farmSizePlaceholder")}
                      value={formData.farmSize}
                      onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                    />
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {t("common.analyzing")}
                      </>
                    ) : (
                      t("common.getRecommendations")
                    )}
                  </Button>
                </form>
              </div>

              {/* Results */}
              <div className="bg-white rounded-2xl border-2 border-emerald-300 p-6 shadow-md">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-emerald-800">AI {t("common.getRecommendations")}</h2>
                  {response && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        if (voice.isSpeaking) {
                          voice.stopSpeaking();
                        } else {
                          const plainText = response.replace(/[#*_`\[\]]/g, "").substring(0, 500);
                          voice.speak(plainText);
                        }
                      }}
                    >
                      {voice.isSpeaking ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                      <span className="ml-2 text-xs">{t("voice.speakResponse")}</span>
                    </Button>
                  )}
                </div>
                {datasetMatches.length > 0 && (
                  <div className="mb-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      <Database className="w-3.5 h-3.5" />
                      <span>{uiCopy.datasetTitle}</span>
                    </div>
                    <div className="grid gap-2.5">
                      {datasetMatches.map((m, idx) => (
                        <div
                          key={m.record.id}
                          className={`rounded-xl border p-3 ${
                            idx === 0
                              ? "bg-emerald-50/80 border-emerald-300"
                              : "bg-slate-50 border-slate-200"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-slate-900">
                              {idx + 1}. {m.record.localNames[language] || m.record.crop}
                            </span>
                            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white">
                              {m.matchScore}% {uiCopy.matchWord}
                            </span>
                          </div>
                          <div className="text-xs text-slate-600 mt-1 flex flex-wrap gap-x-3 gap-y-1">
                            <span>NPK: {m.record.npkKgPerHa.n}-{m.record.npkKgPerHa.p}-{m.record.npkKgPerHa.k}</span>
                            <span>pH: {m.record.phRange[0]}–{m.record.phRange[1]}</span>
                            <span>{m.record.expectedYieldPerAcre}</span>
                            <span>{m.record.mspOrMarketRate}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {response ? (
                  <div className="space-y-4">
                    <div className="prose prose-sm max-w-none text-foreground">
                      <ReactMarkdown>{response}</ReactMarkdown>
                    </div>
                    {aiNotes && (
                      <details className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3">
                        <summary className="cursor-pointer text-xs font-semibold text-emerald-800">
                          {uiCopy.aiNotesTitle}
                        </summary>
                        <div className="prose prose-sm max-w-none text-foreground mt-2">
                          <ReactMarkdown>{aiNotes}</ReactMarkdown>
                        </div>
                      </details>
                    )}
                  </div>
                ) : (
                  <div className="text-center text-slate-500 py-12 bg-emerald-50/40 rounded-xl border border-emerald-100">
                    <Leaf className="w-12 h-12 mx-auto mb-4 text-emerald-400" />
                    <p>{t("cropAdvisor.subtitle")}</p>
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

export default CropAdvisor;
