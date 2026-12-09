import { useState, useRef, useEffect, useCallback } from "react";
import { Bug, ArrowLeft, Loader2, Upload, Camera } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import ReactMarkdown from "react-markdown";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/disease-detection`;

const DiseaseDetection = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastSubmittedRef = useRef<{ imageBase64: string; cropType: string; symptoms: string; language: string } | null>(null);
  const [formData, setFormData] = useState({
    cropType: "",
    symptoms: "",
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: t("common.error"),
          description: "Please upload an image smaller than 5MB.",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setImageBase64(result.split(",")[1]);
      };
      reader.readAsDataURL(file);
    }
  };

  const runDiagnosis = useCallback(
    async (payload: { imageBase64: string; cropType: string; symptoms: string }, targetLang: string) => {
      setIsLoading(true);
      setResponse("");

      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        if (sessionError || !session?.access_token) {
          toast({
            title: "Login Required",
            description: "Please log in to analyze crops securely.",
            variant: "destructive",
          });
          navigate("/auth");
          return;
        }

        lastSubmittedRef.current = { ...payload, language: targetLang };

        const resp = await fetch(CHAT_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            imageBase64: payload.imageBase64,
            cropType: payload.cropType,
            symptoms: payload.symptoms,
            language: targetLang,
          }),
        });

        if (!resp.ok || !resp.body) {
          if (resp.status === 401) {
            toast({ title: "Login Required", description: "Please log in and try again.", variant: "destructive" });
            navigate("/auth");
            return;
          }
          if (resp.status === 429) {
            toast({ title: "Rate Limited", description: "Please try again later.", variant: "destructive" });
            return;
          }
          if (resp.status === 402) {
            toast({ title: "Credits Required", description: "Please add credits to continue.", variant: "destructive" });
            return;
          }
          throw new Error("Failed to analyze");
        }

        const reader = resp.body.getReader();
        const decoder = new TextDecoder();
        let textBuffer = "";
        let fullResponse = "";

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
                fullResponse += content;
                setResponse(fullResponse);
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
          description: "Failed to analyze. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    },
    [navigate, t, toast],
  );

  // Re-generate diagnosis in new language when header language changes
  useEffect(() => {
    const prev = lastSubmittedRef.current;
    if (!prev || prev.language === language) return;
    runDiagnosis(
      { imageBase64: prev.imageBase64, cropType: prev.cropType, symptoms: prev.symptoms },
      language,
    );
  }, [language, runDiagnosis]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!imageBase64 && !formData.symptoms) {
      toast({
        title: t("common.error"),
        description: "Please upload an image or describe symptoms.",
        variant: "destructive",
      });
      return;
    }

    await runDiagnosis(
      { imageBase64, cropType: formData.cropType, symptoms: formData.symptoms },
      language,
    );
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
              <div className="w-12 h-12 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center">
                <Bug className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <h1 className="text-3xl font-bold font-display text-slate-900">{t("diseaseDetection.title")}</h1>
                <p className="text-slate-600">{t("diseaseDetection.subtitle")}</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Form */}
              <div className="bg-white rounded-2xl border-2 border-amber-300 p-6 shadow-md">
                <div className="relative z-10">
                <h2 className="text-xl font-semibold mb-4 text-amber-800">{t("diseaseDetection.uploadTitle")}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Image Upload */}
                  <div className="space-y-2">
                    <Label>{t("common.uploadImage")}</Label>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    {imagePreview ? (
                      <div className="relative">
                        <img 
                          src={imagePreview} 
                          alt="Uploaded leaf" 
                          className="w-full h-48 object-cover rounded-xl border border-amber-300"
                        />
                        <Button
                          type="button"
                          size="sm"
                          variant="secondary"
                          className="absolute top-2 right-2"
                          onClick={() => {
                            setImagePreview(null);
                            setImageBase64("");
                          }}
                        >
                          {t("common.cancel")}
                        </Button>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full h-48 rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/50 hover:bg-amber-50 hover:border-amber-400 transition-colors flex flex-col items-center justify-center cursor-pointer"
                      >
                        <div className="relative z-10 flex flex-col items-center">
                          <Upload className="w-8 h-8 text-amber-600 mb-2" />
                          <p className="text-sm font-medium text-slate-700">{t("diseaseDetection.uploadDesc")}</p>
                          <p className="text-xs text-slate-500 mt-1">Max 5MB, JPG/PNG</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cropType">{t("diseaseDetection.cropType")}</Label>
                    <Input
                      id="cropType"
                      className="bg-white border-slate-300 focus-visible:ring-amber-500"
                      placeholder={t("diseaseDetection.cropTypePlaceholder")}
                      value={formData.cropType}
                      onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="symptoms">{t("diseaseDetection.symptoms")}</Label>
                    <Textarea
                      id="symptoms"
                      className="bg-white border-slate-300 focus-visible:ring-amber-500"
                      placeholder={t("diseaseDetection.symptomsPlaceholder")}
                      value={formData.symptoms}
                      onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                      rows={4}
                    />
                  </div>

                  <Button type="submit" disabled={isLoading} className="w-full rounded-full bg-amber-600 hover:bg-amber-700 text-white shadow-sm">
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {t("common.analyzing")}
                      </>
                    ) : (
                      <>
                        <Camera className="w-4 h-4 mr-2" />
                        {t("diseaseDetection.analyze")}
                      </>
                    )}
                  </Button>
                </form>
                </div>
              </div>

              {/* Results */}
              <div className="bg-white rounded-2xl border-2 border-amber-300 p-6 shadow-md">
                <div className="relative z-10">
                <h2 className="text-xl font-semibold mb-4 text-amber-800">AI Diagnosis</h2>
                {response ? (
                  <div className="prose prose-sm max-w-none text-foreground">
                    <ReactMarkdown>{response}</ReactMarkdown>
                  </div>
                ) : (
                  <div className="text-center text-slate-500 py-12 bg-amber-50/40 rounded-xl border border-amber-100">
                    <Bug className="w-12 h-12 mx-auto mb-4 text-amber-400" />
                    <p>{t("diseaseDetection.subtitle")}</p>
                  </div>
                )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DiseaseDetection;
