import { describe, expect, it, vi, afterEach } from "vitest";
import {
  appendRagSourcesToSseStream,
  fetchCommunityRagDocs,
  formatRagContext,
  formatSourcesFooter,
  retrieveKnowledge,
  tokenize,
} from "../../supabase/functions/_shared/rag";

describe("AgriPath RAG pipeline", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("expands common Indian farming aliases and synonyms", () => {
    const tokens = tokenize("dhan leaf blight and tamatar bima");
    expect(tokens).toContain("rice");
    expect(tokens).toContain("tomato");
    expect(tokens).toContain("pmfby");
    expect(tokens).toContain("insurance");
  });

  it("retrieves matching soil and crop docs for black soil queries", () => {
    const docs = retrieveKnowledge({
      query: "What crops grow best in black regur soil?",
      preferredCategories: ["soil", "crop"],
      topK: 3,
    });
    expect(docs.length).toBeGreaterThan(0);
    expect(docs.some((d) => d.id === "soil-black")).toBe(true);
  });

  it("retrieves disease and safety docs for tomato blight symptoms", () => {
    const docs = retrieveKnowledge({
      query: "tamatar leaves have concentric brown spots",
      preferredCategories: ["disease", "crop"],
      topK: 3,
    });
    expect(docs.length).toBeGreaterThan(0);
    expect(docs[0].id).toBe("dis-tomato-blight");
  });

  it("prioritizes market and storage docs when preferredCategories is market", () => {
    const docs = retrieveKnowledge({
      query: "onion mandi price and storage",
      preferredCategories: ["market", "crop"],
      topK: 3,
    });
    expect(docs.length).toBeGreaterThan(0);
    const ids = docs.map((d) => d.id);
    expect(ids.some((id) => id.startsWith("mkt-"))).toBe(true);
  });

  it("returns empty results for unrelated non-agricultural queries", () => {
    const docs = retrieveKnowledge({
      query: "write a python binary search algorithm",
      topK: 3,
    });
    expect(docs).toEqual([]);
  });

  it("fetches community posts gracefully and merges them into retrieval", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify([
          {
            id: "post-1",
            title: "Drip irrigation subsidy experience in Warangal",
            body: "Got 55 percent subsidy under PMKSY for 2 acres tomato drip setup.",
            author_name: "Ramesh",
            language: "en",
          },
        ]),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const communityDocs = await fetchCommunityRagDocs(
      "https://example.supabase.co",
      "anon-key",
      "Bearer token",
    );
    expect(communityDocs).toHaveLength(1);
    expect(communityDocs[0].id).toBe("community-post-1");

    const docs = retrieveKnowledge({
      query: "Warangal drip subsidy for tomato",
      extraDocs: communityDocs,
      topK: 4,
    });
    expect(docs.some((d) => d.id === "community-post-1")).toBe(true);
  });

  it("returns empty array when community fetch fails or times out", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("Network error"));
    const communityDocs = await fetchCommunityRagDocs(
      "https://example.supabase.co",
      "anon-key",
    );
    expect(communityDocs).toEqual([]);
  });

  it("formats RAG prompt context and localized sources footer", () => {
    const docs = retrieveKnowledge({ query: "pm kisan installment ekyc", topK: 2 });
    const ctx = formatRagContext(docs);
    expect(ctx).toContain("[REF-1]");
    expect(ctx).toContain("PM-KISAN");

    const hiFooter = formatSourcesFooter(docs, "hi");
    expect(hiFooter).toContain("**स्रोत:**");

    const waFooter = formatSourcesFooter(docs, "en", true);
    expect(waFooter).toContain("Sources:");
    expect(waFooter).not.toContain("---");
  });

  it("injects cited sources into an SSE stream before [DONE]", async () => {
    const docs = retrieveKnowledge({ query: "wheat cri irrigation", topK: 2 });
    const encoder = new TextEncoder();
    const ssePayload = [
      'data: {"choices":[{"index":0,"delta":{"content":"Irrigate wheat at 21 days."}}]}\n\n',
      "data: [DONE]\n\n",
    ].join("");

    const upstream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(encoder.encode(ssePayload));
        controller.close();
      },
    });

    const wrapped = appendRagSourcesToSseStream(upstream, docs, "en");
    const reader = wrapped.getReader();
    const decoder = new TextDecoder();
    let combined = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      combined += decoder.decode(value, { stream: true });
    }

    const doneIdx = combined.indexOf("data: [DONE]");
    const sourcesIdx = combined.indexOf("**Sources:**");
    expect(sourcesIdx).toBeGreaterThan(-1);
    expect(doneIdx).toBeGreaterThan(sourcesIdx);
  });
});
