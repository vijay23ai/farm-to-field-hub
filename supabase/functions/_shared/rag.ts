import { AGRI_KNOWLEDGE_BASE, type RagCategory, type RagDocument } from "./agri-knowledge.ts";

export interface RetrievedDocument extends RagDocument {
  score: number;
}

export interface RagQueryOptions {
  query: string;
  preferredCategories?: RagCategory[];
  contextHints?: string[];
  extraDocs?: RagDocument[];
  topK?: number;
  minScore?: number;
}

const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "do", "does", "for",
  "from", "get", "have", "how", "i", "if", "in", "into", "is", "it", "its",
  "me", "my", "need", "of", "on", "or", "our", "please", "should", "tell",
  "that", "the", "their", "them", "there", "these", "this", "to", "us", "use",
  "want", "was", "we", "what", "when", "where", "which", "who", "why", "will",
  "with", "would", "you", "your",
]);

const SYNONYM_MAP: Record<string, string[]> = {
  paddy: ["rice"],
  dhan: ["rice", "paddy"],
  gehun: ["wheat"],
  kapas: ["cotton"],
  tamatar: ["tomato"],
  pyaz: ["onion"],
  mirchi: ["chili", "chilli"],
  chilli: ["chili"],
  moongfali: ["groundnut"],
  peanut: ["groundnut"],
  arhar: ["tur", "pulses"],
  tur: ["pulses"],
  chana: ["chickpea", "pulses"],
  chickpea: ["chana", "pulses"],
  regur: ["black"],
  vertisol: ["black"],
  bima: ["pmfby", "insurance"],
  insurance: ["pmfby"],
  loan: ["kcc", "credit"],
  subsidy: ["scheme", "pmksy", "pmkisan"],
  mandi: ["market", "apmc", "enam"],
  price: ["market", "msp"],
  rates: ["market", "msp"],
  sell: ["market", "mandi"],
  spots: ["disease", "blight", "blast", "rust"],
  curling: ["leaf", "curl", "thrips", "whitefly"],
  curl: ["leaf", "thrips", "whitefly"],
  wilting: ["wilt", "root", "rot"],
  insects: ["pest", "bollworm", "thrips", "whitefly"],
  pests: ["pest", "bollworm", "thrips", "whitefly"],
  water: ["irrigation", "drip"],
  fertiliser: ["fertilizer", "npk"],
  manure: ["organic", "compost", "fertilizer"],
  complaint: ["helpline", "grievance", "cpgrams"],
  help: ["helpline"],
};

const SOURCES_LABELS: Record<string, string> = {
  en: "Sources",
  hi: "स्रोत",
  te: "మూలాలు",
  ta: "ஆதாரங்கள்",
  kn: "ಮೂಲಗಳು",
  mr: "स्रोत",
};

function normalizeWord(raw: string): string {
  let w = raw.toLowerCase().trim();
  if (w.length > 4 && w.endsWith("ies")) {
    w = `${w.slice(0, -3)}y`;
  } else if (w.length > 4 && w.endsWith("es") && !w.endsWith("ses")) {
    w = w.slice(0, -2);
  } else if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) {
    w = w.slice(0, -1);
  }
  return w;
}

export function tokenize(text: string, expandSynonyms = true): string[] {
  if (!text) return [];
  const rawTokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\u0900-\u0d7f\s-]/g, " ")
    .split(/[\s-]+/)
    .filter(Boolean);

  const tokens: string[] = [];
  for (const raw of rawTokens) {
    if (STOPWORDS.has(raw)) continue;
    const norm = normalizeWord(raw);
    if (norm.length < 2 || STOPWORDS.has(norm)) continue;
    tokens.push(norm);
    if (expandSynonyms) {
      const aliases = SYNONYM_MAP[raw] || SYNONYM_MAP[norm];
      if (aliases) {
        for (const alias of aliases) {
          tokens.push(alias);
        }
      }
    }
  }
  return tokens;
}

function buildTermFrequencies(tokens: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  for (const t of tokens) {
    tf.set(t, (tf.get(t) ?? 0) + 1);
  }
  return tf;
}

export function retrieveDocuments(
  corpus: RagDocument[],
  options: RagQueryOptions,
): RetrievedDocument[] {
  const topK = options.topK ?? 4;
  const minScore = options.minScore ?? 0.6;
  const combinedQuery = [options.query, ...(options.contextHints ?? [])]
    .filter(Boolean)
    .join(" ");

  const queryTerms = Array.from(new Set(tokenize(combinedQuery, true)));
  if (queryTerms.length === 0 || corpus.length === 0) return [];

  // Build weighted searchable text per doc and compute corpus stats for BM25
  const docTokens = corpus.map((doc) => {
    const titleTokens = tokenize(doc.title, false);
    const tagTokens = doc.tags.flatMap((tag) => tokenize(tag, false));
    const bodyTokens = tokenize(doc.content, false);
    const weighted = [
      ...titleTokens,
      ...titleTokens,
      ...tagTokens,
      ...tagTokens,
      ...tagTokens,
      ...bodyTokens,
    ];
    return {
      doc,
      tf: buildTermFrequencies(weighted),
      length: weighted.length || 1,
      tagSet: new Set(tagTokens),
    };
  });

  const avgDocLen =
    docTokens.reduce((sum, item) => sum + item.length, 0) / docTokens.length;

  const df = new Map<string, number>();
  for (const term of queryTerms) {
    let count = 0;
    for (const item of docTokens) {
      if (item.tf.has(term)) count++;
    }
    df.set(term, count);
  }

  const k1 = 1.5;
  const b = 0.75;
  const n = docTokens.length;
  const preferredSet = new Set(options.preferredCategories ?? []);

  const scored: RetrievedDocument[] = [];
  for (const item of docTokens) {
    let score = 0;
    let matchedTerms = 0;

    for (const term of queryTerms) {
      const freq = item.tf.get(term) ?? 0;
      if (freq === 0) continue;
      matchedTerms++;
      const termDf = df.get(term) ?? 0;
      const idf = Math.log(1 + (n - termDf + 0.5) / (termDf + 0.5));
      const tfNorm =
        (freq * (k1 + 1)) /
        (freq + k1 * (1 - b + b * (item.length / avgDocLen)));
      score += idf * tfNorm;
      if (item.tagSet.has(term)) {
        score += 0.35;
      }
    }

    if (matchedTerms === 0) continue;

    if (preferredSet.has(item.doc.category)) {
      score += 0.45;
    }

    if (score >= minScore) {
      scored.push({ ...item.doc, score: Number(score.toFixed(3)) });
    }
  }

  scored.sort((a, bDoc) => bDoc.score - a.score);
  return scored.slice(0, topK);
}

export async function fetchCommunityRagDocs(
  supabaseUrl?: string,
  supabaseKey?: string,
  authHeader?: string,
  timeoutMs = 1200,
): Promise<RagDocument[]> {
  if (!supabaseUrl || !supabaseKey) return [];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/community_posts?select=id,title,body,author_name,language&order=created_at.desc&limit=25`;
    const res = await fetch(url, {
      headers: {
        apikey: supabaseKey,
        Authorization: authHeader || `Bearer ${supabaseKey}`,
      },
      signal: controller.signal,
    });
    if (!res.ok) return [];

    const rows = await res.json().catch(() => null);
    if (!Array.isArray(rows)) return [];

    return rows
      .filter(
        (r) =>
          r &&
          typeof r.id === "string" &&
          typeof r.title === "string" &&
          typeof r.body === "string",
      )
      .map((r) => ({
        id: `community-${r.id}`,
        title: r.title.slice(0, 120),
        source: `Farmer Community (${r.author_name || "Member"})`,
        category: "general" as const,
        tags: ["community", "farmer", r.language || "en"],
        content: r.body.replace(/\s+/g, " ").trim().slice(0, 450),
      }));
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

export function retrieveKnowledge(
  options: RagQueryOptions,
): RetrievedDocument[] {
  const corpus = options.extraDocs?.length
    ? [...AGRI_KNOWLEDGE_BASE, ...options.extraDocs]
    : AGRI_KNOWLEDGE_BASE;
  return retrieveDocuments(corpus, options);
}

export function formatRagContext(docs: RetrievedDocument[]): string {
  if (docs.length === 0) return "";
  const blocks = docs.map(
    (doc, idx) =>
      `[REF-${idx + 1}] ${doc.title} (Source: ${doc.source})\n${doc.content}`,
  );
  return (
    "RETRIEVED AGRICULTURE KNOWLEDGE BASE (use these verified facts to ground your answer; do not invent citations):\n" +
    blocks.join("\n\n")
  );
}

export function formatSourcesFooter(
  docs: RetrievedDocument[],
  language = "en",
  compact = false,
): string {
  if (docs.length === 0) return "";
  const label = SOURCES_LABELS[language] || SOURCES_LABELS.en;
  const uniqueTitles = Array.from(
    new Set(docs.map((d) => `${d.title} (${d.source})`)),
  ).slice(0, 3);

  if (compact) {
    return `\n\n${label}: ${uniqueTitles.join(" | ")}`;
  }
  return `\n\n---\n**${label}:** ${uniqueTitles.join(" • ")}`;
}

export function appendRagSourcesToSseStream(
  upstreamBody: ReadableStream<Uint8Array>,
  docs: RetrievedDocument[],
  language = "en",
): ReadableStream<Uint8Array> {
  const footer = formatSourcesFooter(docs, language, false);
  if (!footer) return upstreamBody;

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let buffer = "";
  let footerInjected = false;

  const makeDeltaLine = (content: string) =>
    `data: ${JSON.stringify({ choices: [{ index: 0, delta: { content } }] })}\n\n`;

  const transform = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed === "data: [DONE]" && !footerInjected) {
          footerInjected = true;
          controller.enqueue(encoder.encode(makeDeltaLine(footer)));
        }
        controller.enqueue(encoder.encode(`${line}\n`));
      }
    },
    flush(controller) {
      if (buffer.length > 0) {
        const trimmed = buffer.trim();
        if (trimmed === "data: [DONE]" && !footerInjected) {
          footerInjected = true;
          controller.enqueue(encoder.encode(makeDeltaLine(footer)));
          controller.enqueue(encoder.encode(buffer));
          return;
        }
        controller.enqueue(encoder.encode(buffer));
      }
      if (!footerInjected) {
        footerInjected = true;
        controller.enqueue(encoder.encode(makeDeltaLine(footer)));
      }
    },
  });

  return upstreamBody.pipeThrough(transform);
}
