import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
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
    const imageBase64Raw = (body as any).imageBase64;
    const imageBase64 = typeof imageBase64Raw === "string" ? imageBase64Raw : "";
    const cropType = sanitizeText((body as any).cropType, 100);
    const symptoms = sanitizeText((body as any).symptoms, 1000);
    const location = sanitizeText((body as any).location, 200);
    const severity = sanitizeText((body as any).severity, 50);
    const { language, languageName } = resolveLanguage((body as any).language);

    // Limit base64 image size (~7MB raw -> ~10MB base64)
    if (imageBase64 && imageBase64.length > 10_000_000) {
      return jsonResponse({ error: "Image too large" }, 413);
    }
    if (imageBase64 && !/^[A-Za-z0-9+/=\s]+$/.test(imageBase64.slice(0, 200))) {
      return jsonResponse({ error: "Invalid image format" }, 400);
    }
    if (!imageBase64 && !symptoms) {
      return jsonResponse({ error: "Provide an image or symptoms" }, 400);
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY not configured");
      return jsonResponse({ error: "Service temporarily unavailable" }, 503);
    }

    const systemPrompt = `You are AgriPath AI, an agricultural disease expert powered by Gemini.

CRITICAL INSTRUCTION:
The entire response must be in ${languageName} language ONLY.
Do NOT mix languages under any condition.
Use simple, farmer-friendly words suitable for rural users.

Input Context:
- Crop Name: ${cropType || 'Unknown'}
- Detected Disease: To be identified from image/symptoms
- Severity Level: ${severity || 'To be assessed'}
- Location: ${location || 'India'}

Your Tasks:
1. Identify the disease with confidence level
2. Explain the disease symptoms simply
3. Describe causes and contributing factors
4. Recommend suitable pesticide or organic treatment
5. Provide dosage and application method
6. Mention safety precautions
7. Suggest preventive measures for future
8. Indicate Urgency Level (Low/Medium/High/Critical)

Guidelines:
- Use simple, farmer-friendly language
- Provide both organic and chemical treatment options
- Include safety warnings for pesticides
- Be thorough but easy to understand
- RESPOND ONLY IN ${languageName.toUpperCase()} LANGUAGE.`;

    const { docs: ragDocs, ragContext } = await retrieveRagForEdgeRequest({
      query: `${cropType} disease ${symptoms || "plant leaf pest safety"}`,
      contextHints: [location, severity],
      preferredCategories: ["disease", "crop"],
      authHeader: auth.authHeader,
      topK: 4,
    });

    console.log("Disease detection request:", { cropType, hasImage: !!imageBase64, symptoms: symptoms?.substring(0, 50), ragMatches: ragDocs.length, language });

    const ragBlock = ragContext ? `\n\n${ragContext}` : "";
    const userContent = imageBase64
      ? [
          { type: "text", text: `Analyze this plant image for diseases.\n\nCrop type: ${cropType || 'Unknown'}\nLocation: ${location || 'India'}\nAdditional symptoms reported: ${symptoms || 'None specified'}${ragBlock}\n\nPlease provide a detailed diagnosis and complete treatment plan grounded in the retrieved agricultural references when applicable, in ${languageName} language ONLY.` },
          { type: "image_url", image_url: { url: `data:image/jpeg;base64,${imageBase64}` } }
        ]
      : `I need help diagnosing a plant disease.\n\nCrop type: ${cropType || 'Unknown'}\nLocation: ${location || 'India'}\nSymptoms: ${symptoms}${ragBlock}\n\nPlease provide possible diagnoses and complete treatment recommendations grounded in the retrieved agricultural references when applicable, in ${languageName} language ONLY.`;

    return await streamAiGatewayWithRag({
      apiKey: LOVABLE_API_KEY,
      systemPrompt,
      userContent,
      ragDocs,
      language,
    });
  } catch (error) {
    console.error("Disease detection error:", error);
    return jsonResponse({ error: "An error occurred processing your request. Please try again." }, 500);
  }
});
