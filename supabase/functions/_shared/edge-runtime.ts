import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import type { RagCategory } from "./agri-knowledge.ts";
import {
  appendRagSourcesToSseStream,
  fetchCommunityRagDocs,
  formatRagContext,
  retrieveKnowledge,
  type RetrievedDocument,
} from "./rag.ts";

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

export const AI_GATEWAY_URL = "https://ai.gateway.lovable.dev/v1/chat/completions";
export const AI_MODEL = "google/gemini-3-flash-preview";

export const languageNames: Record<string, string> = {
  en: "English",
  te: "Telugu",
  hi: "Hindi",
  ta: "Tamil",
  kn: "Kannada",
  mr: "Marathi",
};

const ALLOWED_LANGS = new Set(Object.keys(languageNames));

export function sanitizeText(v: unknown, max = 500): string {
  return typeof v === "string"
    ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max)
    : "";
}

export function resolveLanguage(raw: unknown): {
  language: string;
  languageName: string;
} {
  const code = sanitizeText(raw, 5) || "en";
  const language = ALLOWED_LANGS.has(code) ? code : "en";
  return { language, languageName: languageNames[language] || "English" };
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

export async function requireAuthenticatedUser(req: Request) {
  const authHeader = req.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Bearer ")) return null;

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("Authentication service is not configured");
    return null;
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: authHeader } },
  });

  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return { user: data.user, authHeader };
}

export async function retrieveRagForEdgeRequest(params: {
  query: string;
  preferredCategories?: RagCategory[];
  contextHints?: string[];
  authHeader?: string;
  topK?: number;
}): Promise<{ docs: RetrievedDocument[]; ragContext: string }> {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseKey =
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ||
    Deno.env.get("SUPABASE_ANON_KEY");

  const communityDocs = await fetchCommunityRagDocs(
    supabaseUrl,
    supabaseKey,
    params.authHeader,
  );

  const docs = retrieveKnowledge({
    query: params.query,
    preferredCategories: params.preferredCategories,
    contextHints: params.contextHints,
    extraDocs: communityDocs,
    topK: params.topK ?? 4,
  });

  return { docs, ragContext: formatRagContext(docs) };
}

export async function streamAiGatewayWithRag(params: {
  apiKey: string;
  systemPrompt: string;
  userContent: unknown;
  ragDocs: RetrievedDocument[];
  language: string;
}): Promise<Response> {
  const response = await fetch(AI_GATEWAY_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: AI_MODEL,
      messages: [
        { role: "system", content: params.systemPrompt },
        { role: "user", content: params.userContent },
      ],
      stream: true,
    }),
  });

  if (!response.ok) {
    if (response.status === 429) {
      return jsonResponse(
        { error: "Rate limits exceeded, please try again later." },
        429,
      );
    }
    if (response.status === 402) {
      return jsonResponse(
        { error: "Payment required, please add credits." },
        402,
      );
    }
    const text = await response.text();
    console.error("AI gateway error:", response.status, text);
    return jsonResponse({ error: "AI gateway error" }, 500);
  }

  if (!response.body) {
    return jsonResponse({ error: "AI gateway returned an empty stream" }, 500);
  }

  const stream = appendRagSourcesToSseStream(
    response.body,
    params.ragDocs,
    params.language,
  );

  return new Response(stream, {
    headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
  });
}
