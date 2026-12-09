import { afterEach, describe, expect, it, vi } from "vitest";
import {
  analyzeMandiPrices,
  formatMandiMarkdown,
} from "../../supabase/functions/_shared/mandi-dataset";

describe("Mandi Prices & Higher-Paying Nearby Market Finder", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("always finds a nearby higher-paying market in reference-dataset mode", async () => {
    const res = await analyzeMandiPrices({
      crop: "Cotton",
      location: "Warangal, Telangana",
      language: "en",
    });

    expect(res.sourceMode).toBe("reference-dataset");
    expect(res.mspPrice).toBe(7121);
    expect(res.nearbyMarkets.length).toBeGreaterThanOrEqual(4);
    expect(res.bestHigherMarket).not.toBeNull();
    expect(res.bestHigherMarket!.extraPerQuintal).toBeGreaterThan(0);
    expect(res.bestHigherMarket!.quote.modalPrice).toBeGreaterThan(res.localQuote.modalPrice);
    expect(res.markdown).toContain("Best Nearby Higher-Price Market");
  });

  it("uses live Agmarknet records when a data.gov.in API key is provided", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          records: [
            {
              market: "Guntur APMC",
              district: "Guntur",
              state: "Andhra Pradesh",
              min_price: "13500",
              modal_price: "16200",
              max_price: "17800",
              arrival_date: "05/12/2026",
            },
            {
              market: "Kurnool Local Yard",
              district: "Kurnool",
              state: "Andhra Pradesh",
              min_price: "12000",
              modal_price: "14100",
              max_price: "15200",
              arrival_date: "05/12/2026",
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const res = await analyzeMandiPrices({
      crop: "Chilli",
      location: "Guntur, Andhra Pradesh",
      language: "en",
      dataGovApiKey: "demo-test-key",
    });

    expect(res.sourceMode).toBe("live-agmarknet");
    expect(res.bestHigherMarket?.quote.mandi).toBe("Guntur APMC");
    expect(res.bestHigherMarket?.extraPerQuintal).toBe(2100);
    expect(res.markdown).toContain("Live Agmarknet Daily Mandi Feed");
  });

  it("falls back cleanly to reference-dataset if live Agmarknet fetch fails", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("Network timeout"));

    const res = await analyzeMandiPrices({
      crop: "Onion",
      location: "Nashik, Maharashtra",
      language: "mr",
      dataGovApiKey: "demo-test-key",
    });

    expect(res.sourceMode).toBe("reference-dataset");
    expect(res.bestHigherMarket).not.toBeNull();
    expect(res.markdown).toContain("बाजारभाव आणि जवळची जास्त दर देणारी बाजारपेठ");
  });

  it("supports localized higher-price market reports in Telugu and Hindi", async () => {
    const te = await analyzeMandiPrices({
      crop: "Tomato",
      location: "Madanapalle, Andhra Pradesh",
      language: "te",
    });
    const hi = await analyzeMandiPrices({
      crop: "Wheat",
      location: "Karnal, Haryana",
      language: "hi",
    });

    expect(te.markdown).toContain("మండి ధరలు");
    expect(hi.markdown).toContain("मंडी भाव");
    expect(hi.mspPrice).toBe(2425);
  });

  it("re-translates an existing mandi analysis into any language via formatMandiMarkdown", async () => {
    const enRes = await analyzeMandiPrices({
      crop: "Rice",
      location: "Warangal, Telangana",
      language: "en",
    });

    const teMd = formatMandiMarkdown(enRes, "te");
    const taMd = formatMandiMarkdown(enRes, "ta");
    const knMd = formatMandiMarkdown(enRes, "kn");
    const mrMd = formatMandiMarkdown(enRes, "mr");

    expect(teMd).toContain("మండి ధరలు");
    expect(taMd).toContain("மண்டி விலைகள்");
    expect(knMd).toContain("ಮಂಡಿ ದರಗಳು");
    expect(mrMd).toContain("बाजारभाव");
  });
});
