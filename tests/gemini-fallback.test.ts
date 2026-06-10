import { describe, expect, it } from "vitest";
import { fallbackExplanation } from "@/lib/ai/gemini";

describe("Gemini fallback", () => {
  it("returns useful structured guidance", () => {
    const result = fallbackExplanation({ score: 65, matchedFactors: ["Skills align"], weakFactors: ["Check region"], warnings: [] });
    expect(result.summary).toContain("65");
    expect(result.applicationChecklist.length).toBeGreaterThan(2);
  });
});
