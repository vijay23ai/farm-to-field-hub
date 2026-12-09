import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { analyzeMandiPrices } from "../_shared/mandi-dataset.ts";
import {
  corsHeaders,
  jsonResponse,
  requireAuthenticatedUser,
  resolveLanguage,
  retrieveRagForEdgeRequest,
  sanitizeText,
  streamAiGatewayWithRag,
} from "../_shared/edge-runtime.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const auth = await requireAuthenticatedUser(req);
    if (!auth) {
      return jsonResponse({ error: "Authentication required" }, 401);
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return jsonResponse({ error: "Invalid request body" }, 400);
    }
    const crop = sanitizeText((body as any).crop, 100);
    const location = sanitizeText((body as any).location, 200);
    const timeframe = sanitizeText((body as any).timeframe, 100);
    const { language, languageName } = resolveLanguage((body as any).language);

    if (!crop || !location) {
      return jsonResponse({ error: "Crop and location are required" }, 400);
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY not configured");
      return jsonResponse({ error: "Service temporarily unavailable" }, 503);
    }

    const systemPrompt = `You are AgriPath AI, an agricultural market advisor powered by Gemini.

CRITICAL INSTRUCTION:
The entire response must be in ${languageName} language ONLY.
Do NOT mix languages under any condition.
Use simple, farmer-friendly words suitable for rural users.

Input Context:
- Crop Name: ${crop}
- Location: ${location}
- Timeframe: ${timeframe || 'Current season'}

Your Tasks:
1. Analyze current market trends
2. Provide price ranges in Indian Rupees (₹)
3. Advise whether to sell now or wait
4. Suggest the best nearby mandis/markets
5. Give simple tips to maximize profit
6. Include storage recommendations
7. Mention transportation considerations

Guidelines:
- Use realistic price ranges based on typical Indian mandi rates
- Be helpful and practical
- Consider seasonal variations
- Include government MSP (Minimum Support Price) when applicable
- Suggest ways to get better prices
- RESPOND ONLY IN ${languageName.toUpperCase()} LANGUAGE.`;

    const mandiAnalysis = await analyzeMandiPrices({
      crop,
      location,
      timeframe,
      language,
      dataGovApiKey: Deno.env.get("DATA_GOV_API_KEY"),
    });

    const { docs: ragDocs, ragContext } = await retrieveRagForEdgeRequest({
      query: `${crop} mandi price msp storage market`,
      contextHints: [location, timeframe],
      preferredCategories: ["market", "crop", "scheme"],
      authHeader: auth.authHeader,
      topK: 4,
    });

    console.log("Market insights request:", { crop, location, timeframe, sourceMode: mandiAnalysis.sourceMode, ragMatches: ragDocs.length, language });

    const userPrompt = `Provide market insights for:
- Crop Name: ${crop}
- Location/State: ${location}
- Timeframe: ${timeframe || 'Current season'}

RETRIEVED MANDI PRICE & NEARBY HIGHER-MARKET DATA (${mandiAnalysis.sourceMode}):
${mandiAnalysis.markdown}
${ragContext ? `\n${ragContext}` : ""}

Tasks:
1. Clearly highlight the local mandi rate AND the higher-paying nearby mandi (${mandiAnalysis.bestHigherMarket ? `${mandiAnalysis.bestHigherMarket.quote.mandi} at ₹${mandiAnalysis.bestHigherMarket.quote.modalPrice}/qtl, +₹${mandiAnalysis.bestHigherMarket.extraPerQuintal}/qtl more` : "compare nearby mandis"}).
2. Advise whether to sell now or wait.
3. Give practical grading, storage, and transport profit tips.

IMPORTANT: Respond ONLY in ${languageName} language.`;

    return await streamAiGatewayWithRag({
      apiKey: LOVABLE_API_KEY,
      systemPrompt,
      userContent: userPrompt,
      ragDocs,
      language,
    });
  } catch (error) {
    console.error("Market insights error:", error);
    return jsonResponse({ error: "An error occurred processing your request. Please try again." }, 500);
  }
});
