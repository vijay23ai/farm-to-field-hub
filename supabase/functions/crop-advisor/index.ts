import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { formatDatasetRagPrompt, queryCropDataset } from "../_shared/crop-dataset.ts";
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
    const soilType = sanitizeText((body as any).soilType, 100);
    const climate = sanitizeText((body as any).climate, 100);
    const location = sanitizeText((body as any).location, 200);
    const waterAvailability = sanitizeText((body as any).waterAvailability, 100);
    const farmSize = sanitizeText((body as any).farmSize, 50);
    const weather = (body as any).weather && typeof (body as any).weather === "object" ? (body as any).weather : null;
    const coordinates = (body as any).coordinates && typeof (body as any).coordinates === "object" ? (body as any).coordinates : null;
    const { language, languageName } = resolveLanguage((body as any).language);

    if (!soilType || !location) {
      return jsonResponse({ error: "Missing required fields" }, 400);
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY not configured");
      return jsonResponse({ error: "Service temporarily unavailable" }, 503);
    }

    const systemPrompt = `You are AgriPath AI, a smart farming assistant powered by Gemini.

CRITICAL INSTRUCTION:
The entire response must be in ${languageName} language ONLY.
Do NOT mix languages under any condition.
Use simple, farmer-friendly words suitable for rural users.

Your tasks:
1. Analyze the farm and weather conditions.
2. Recommend the top 2–3 most suitable crops.
3. Explain clearly why each crop is suitable.
4. Select the best crop and recommend it.

For the selected crop, provide complete guidance covering:
- Seed variety and quality
- Land preparation
- Sowing method and timing
- Irrigation schedule
- Fertilizer plan
- Pest and disease prevention
- Harvesting time
- Storage practices
- Market selling strategy

Guidelines:
- Use simple, farmer-friendly language.
- Avoid technical jargon.
- Focus on cost-effective and sustainable practices.
- Consider local farming practices in India.
- Be encouraging and supportive of farmers.
- RESPOND ONLY IN ${languageName.toUpperCase()} LANGUAGE.`;

    let weatherContext = "";
    if (weather) {
      const w = weather as any;
      weatherContext = `
Weather Data:
- Temperature: ${sanitizeText(w.temperature, 20)} °C
- Humidity: ${sanitizeText(w.humidity, 20)} %
- Rainfall: ${sanitizeText(w.rainfall, 50)}
- Weather Forecast: ${sanitizeText(w.forecast, 200)}`;
    }

    let coordContext = "";
    if (coordinates) {
      const c = coordinates as any;
      coordContext = `
- Latitude: ${sanitizeText(String(c.latitude), 30)}
- Longitude: ${sanitizeText(String(c.longitude), 30)}`;
    }

    const datasetMatches = queryCropDataset(
      {
        soilType,
        climate,
        waterAvailability,
        location,
        farmSize,
        temperature: weather && typeof (weather as any).temperature === "number" ? (weather as any).temperature : undefined,
        humidity: weather && typeof (weather as any).humidity === "number" ? (weather as any).humidity : undefined,
      },
      3,
    );

    const { docs: ragDocs } = await retrieveRagForEdgeRequest({
      query: `${soilType} soil crops ${climate} ${waterAvailability} ${datasetMatches.map((m) => m.record.crop).join(" ")}`,
      contextHints: [location, farmSize],
      preferredCategories: ["soil", "crop", "irrigation"],
      authHeader: auth.authHeader,
      topK: 4,
    });

    const datasetRagContext = formatDatasetRagPrompt(datasetMatches, ragDocs);

    const userPrompt = `Farmer Context:
- Location: ${location}${coordContext}
- Soil Type: ${soilType}
- Weather / Climate: ${climate || "Not specified"}
- Land Size: ${farmSize}
- Season: Current season
- Water Source: ${waterAvailability}
${weatherContext}
${datasetRagContext ? `\n${datasetRagContext}` : ""}

Your tasks:
1. Ground your recommendations in the retrieved Crop Dataset matches above (cite their exact match %, NPK, pH, varieties, yield, and MSP/market rates).
2. Explain clearly why the top 2–3 matched crops fit the farmer's soil, weather, and water conditions.
3. Provide concise, actionable cultivation tips for the #1 matched crop.

IMPORTANT: Respond ONLY in ${languageName} language.`;

    console.log("Crop advisor request:", { soilType, climate, location, farmSize, hasWeather: !!weather, ragMatches: ragDocs.length, language });

    return await streamAiGatewayWithRag({
      apiKey: LOVABLE_API_KEY,
      systemPrompt,
      userContent: userPrompt,
      ragDocs,
      language,
    });
  } catch (error) {
    console.error("Crop advisor error:", error);
    return jsonResponse({ error: "An error occurred processing your request. Please try again." }, 500);
  }
});
