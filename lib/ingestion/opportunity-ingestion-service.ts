import { createHash } from "node:crypto";
import { prisma } from "@/lib/db/prisma";
import { parseOpportunityText } from "@/lib/ai/gemini";
import { createStrongMatchAlerts } from "@/lib/notifications/service";
import { ingestionOpportunitySchema } from "@/lib/validation/schemas";
import { normalize } from "@/lib/utils";
import { parseFeed, type RawFeedItem } from "./rss";
import { extractApiItems } from "./adapters";

type Source = { id: string; name: string; type: string; url: string; categoryFocus: string | null; regionFocus: string | null; fetchInterval: number; lastFetchedAt: Date | null };
type Result = { imported: number; failed: number; duplicates: number; skipped: number; errors: string[] };

export function opportunityFingerprint(value: { title: string; organization: string; sourceUrl: string; applicationUrl?: string; deadline?: Date | string | null }) {
  return createHash("sha256").update([normalize(value.title), normalize(value.organization), value.sourceUrl, value.applicationUrl ?? "", value.deadline ? new Date(value.deadline).toISOString().slice(0, 10) : ""].join("|")).digest("hex");
}

export async function fetchSource(source: Source) {
  const response = await fetch(source.url, { headers: { "user-agent": "RadarlyOpportunityIngestion/1.0" }, signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`Source returned HTTP ${response.status}`);
  return response.text();
}

export function extractRawItems(source: Source, response: string): RawFeedItem[] {
  if (source.type === "rss" || source.type === "sitemap") return parseFeed(response);
  if (source.type === "api") {
    return extractApiItems(source.url, JSON.parse(response));
  }
  if (source.type === "html") {
    const title = response.match(/<title[^>]*>(.*?)<\/title>/is)?.[1]?.replace(/<[^>]+>/g, "") ?? source.name;
    const description = response.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)/i)?.[1] ?? response.replace(/<[^>]+>/g, " ").slice(0, 6000);
    return [{ title, link: source.url, publishedAt: null, summary: description }];
  }
  return [];
}

export async function normalizeOpportunity(source: Source, raw: RawFeedItem) {
  if (process.env.GEMINI_API_KEY) {
    return parseOpportunityText(`Source: ${source.name}\nSource URL: ${raw.link}\nTitle: ${raw.title}\nPublished: ${raw.publishedAt ?? "unknown"}\nSummary: ${raw.summary}`);
  }
  return ingestionOpportunitySchema.parse({
    title: raw.title, organization: source.name, category: source.categoryFocus || "Training programs",
    country: source.regionFocus || "Global", region: source.regionFocus || "Global", opportunityType: "International",
    deadline: null, description: raw.summary.slice(0, 4000) || "See the configured source for full details.",
    eligibility: "Verify eligibility with the official source.", benefits: "Verify benefits with the official source.",
    applicationUrl: raw.link, sourceName: source.name, sourceUrl: raw.link, language: "English",
    tags: [source.categoryFocus || "opportunity"], publishedAt: raw.publishedAt,
  });
}

export async function deduplicateOpportunity(opportunity: Awaited<ReturnType<typeof normalizeOpportunity>>) {
  return prisma.opportunity.findFirst({ where: { OR: [
    { title: { equals: opportunity.title, mode: "insensitive" }, organization: { equals: opportunity.organization, mode: "insensitive" } },
    { sourceUrl: opportunity.sourceUrl }, ...(opportunity.applicationUrl ? [{ applicationUrl: opportunity.applicationUrl }] : []),
  ] } });
}

export async function runSourceIngestion(source: Source): Promise<Result> {
  const startedAt = new Date(); const result: Result = { imported: 0, failed: 0, duplicates: 0, skipped: 0, errors: [] };
  try {
    const rawItems = extractRawItems(source, await fetchSource(source));
    for (const raw of rawItems.slice(0, 50)) {
      try {
        const opportunity = await normalizeOpportunity(source, raw);
        if (await deduplicateOpportunity(opportunity)) { result.duplicates++; continue; }
        const saved = await prisma.opportunity.create({ data: { ...opportunity, applicationUrl: opportunity.applicationUrl || opportunity.sourceUrl, ingestionSourceId: source.id, publishedAt: raw.publishedAt ? new Date(raw.publishedAt) : null, isVisible: true } });
        await createStrongMatchAlerts(saved.id);
        result.imported++;
      } catch (error) { result.failed++; result.errors.push(error instanceof Error ? error.message : "Unknown item error"); }
    }
  } catch (error) { result.failed++; result.errors.push(error instanceof Error ? error.message : "Unknown source error"); }
  const status = result.failed === 0 ? "success" : result.imported > 0 ? "partial" : "failed";
  await prisma.$transaction([
    prisma.ingestionSource.update({ where: { id: source.id }, data: { lastFetchedAt: new Date() } }),
    prisma.ingestionLog.create({ data: { ingestionSourceId: source.id, sourceName: source.name, sourceUrl: source.url, startedAt, finishedAt: new Date(), status, importedCount: result.imported, failedCount: result.failed, duplicateCount: result.duplicates, skippedCount: result.skipped, errorMessages: result.errors.slice(0, 30) } }),
  ]);
  return result;
}

export async function runIngestion(sourceId?: string, respectInterval = false) {
  const sources = await prisma.ingestionSource.findMany({ where: { enabled: true, ...(sourceId ? { id: sourceId } : {}) } });
  const results = [];
  for (const source of sources) {
    const nextFetchAt = source.lastFetchedAt ? source.lastFetchedAt.getTime() + source.fetchInterval * 60_000 : 0;
    if (respectInterval && nextFetchAt > Date.now()) continue;
    results.push({ source: source.name, ...(await runSourceIngestion(source)) });
  }
  return results;
}

export const opportunityIngestionService = { runIngestion, fetchSource, extractRawItems, normalizeOpportunity, deduplicateOpportunity, opportunityFingerprint };
