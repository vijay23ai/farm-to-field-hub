import { describe, expect, it } from "vitest";
import {
  queryCropDataset,
  queryCropDatasetWithRag,
} from "../../supabase/functions/_shared/crop-dataset";

describe("Crop Recommendation Dataset RAG system", () => {
  it("recommends Cotton #1 for Black Soil + Hot & Sunny + Borewell", () => {
    const matches = queryCropDataset({
      soilType: "Black Soil (Regur)",
      climate: "Hot & Sunny (Summer)",
      waterAvailability: "Borewell",
      temperature: 30,
    });
    expect(matches).toHaveLength(3);
    expect(matches[0].record.id).toBe("ds-cotton");
    expect(matches[0].matchScore).toBeGreaterThanOrEqual(80);
    expect(matches[0].record.mspOrMarketRate).toContain("MSP");
  });

  it("recommends Rice (Paddy) #1 for Alluvial Soil + Rainy (Monsoon) + Canal Irrigation", () => {
    const matches = queryCropDataset({
      soilType: "Alluvial Soil",
      climate: "Rainy (Monsoon)",
      waterAvailability: "Canal Irrigation",
      temperature: 28,
    });
    expect(matches[0].record.id).toBe("ds-rice");
    expect(matches[0].matchScore).toBeGreaterThanOrEqual(90);
  });

  it("recommends Pearl Millet (Bajra) #1 for Sandy Soil + Dry / Less Rain + Rainfed", () => {
    const matches = queryCropDataset({
      soilType: "Sandy Soil",
      climate: "Dry / Less Rain",
      waterAvailability: "Rainfed",
      temperature: 33,
    });
    expect(matches[0].record.id).toBe("ds-bajra");
  });

  it("generates localized Dataset RAG markdown with NPK, pH, varieties, and sources", () => {
    const result = queryCropDatasetWithRag(
      {
        soilType: "Red Soil",
        climate: "Warm & Mild",
        waterAvailability: "Drip Irrigation",
        location: "Hyderabad, Telangana",
      },
      "te",
    );

    expect(result.matches).toHaveLength(3);
    expect(result.kbDocs.length).toBeGreaterThan(0);
    expect(result.markdown).toContain("డేటాసెట్ & RAG పంట సిఫార్సులు");
    expect(result.markdown).toContain("NPK");
    expect(result.markdown).toContain("ICAR");
    expect(result.promptContext).toContain("[DATASET-1]");
  });

  it("supports Hindi, Tamil, Kannada, and Marathi dataset reports", () => {
    const langs: Array<[string, string]> = [
      ["hi", "डेटासेट और RAG फसल सिफारिशें"],
      ["ta", "தரவுத்தொகுப்பு & RAG பயிர் பரிந்துரைகள்"],
      ["kn", "ಡೇಟಾಸೆಟ್ ಮತ್ತು RAG ಬೆಳೆ ಶಿಫಾರಸುಗಳು"],
      ["mr", "डेटासेट व RAG पीक शिफारसी"],
    ];

    for (const [lang, expectedHeading] of langs) {
      const res = queryCropDatasetWithRag(
        {
          soilType: "Black Soil (Regur)",
          climate: "Cool (Winter)",
          waterAvailability: "Rainfed",
        },
        lang,
      );
      expect(res.markdown).toContain(expectedHeading);
    }
  });
});
