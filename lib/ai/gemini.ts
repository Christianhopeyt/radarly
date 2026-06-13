import { GoogleGenerativeAI } from "@google/generative-ai";
import type { MatchExplanation, OpportunityInput, ProfileInput, ScoreData } from "@/lib/types";
import { ingestionOpportunitySchema } from "@/lib/validation/schemas";

export function fallbackExplanation(score: ScoreData): MatchExplanation {
  return {
    summary: `This is a ${score.score}-point profile fit based on Radarly's deterministic matching criteria.`,
    whyItMatches: score.matchedFactors.slice(0, 4),
    possibleGaps: score.weakFactors.slice(0, 4),
    nextSteps: ["Verify eligibility and the deadline on the official source.", "Tailor your application to the strongest matching factors.", "Prepare and review all required materials."],
    applicationChecklist: ["Eligibility verified", "Deadline confirmed", "Application materials prepared", "Application reviewed before submission"],
  };
}

async function jsonFromGemini(prompt: string) {
  if (!process.env.GEMINI_API_KEY) throw new Error("Gemini is not configured");
  const model = new GoogleGenerativeAI(process.env.GEMINI_API_KEY).getGenerativeModel({ model: "gemini-2.0-flash" });
  const result = await model.generateContent(prompt);
  return JSON.parse(result.response.text().replace(/^```json\s*|```$/g, "").trim());
}

export async function generateMatchExplanation(profile: ProfileInput, opportunity: OpportunityInput, score: ScoreData): Promise<MatchExplanation> {
  try {
    return await jsonFromGemini(`Return valid JSON only with keys summary, whyItMatches, possibleGaps, nextSteps, applicationChecklist. Use only the provided data. Do not invent requirements, deadlines, or benefits. Do not guarantee acceptance. Keep it concise and practical.\nPROFILE:${JSON.stringify(profile)}\nOPPORTUNITY:${JSON.stringify(opportunity)}\nSCORE:${JSON.stringify(score)}`);
  } catch { return fallbackExplanation(score); }
}

export async function parseOpportunityText(raw: string) {
  const parsed = await jsonFromGemini(`Extract one opportunity from this text. Return valid JSON only with title, organization, category, country, region, opportunityType, deadline, description, eligibility, benefits, applicationUrl, sourceName, sourceUrl, tags, language. Never invent unknown facts.\nTEXT:${raw}`);
  return ingestionOpportunitySchema.parse(parsed);
}
