import type { RawFeedItem } from "./rss";

export type PublicApiAdapter = {
  id: string;
  matches: (url: string, payload: unknown) => boolean;
  extract: (payload: unknown, sourceUrl: string) => RawFeedItem[];
};

const collectionAdapter: PublicApiAdapter = {
  id: "generic-collection",
  matches: (_url, payload) => Array.isArray(payload) || Boolean(payload && typeof payload === "object" && ("items" in payload || "results" in payload)),
  extract: (payload, sourceUrl) => {
    const record = payload as Record<string, unknown>;
    const items = Array.isArray(payload) ? payload : (record.items ?? record.results ?? []) as unknown[];
    return items.map((value) => {
      const item = value as Record<string, unknown>;
      return { title: String(item.title ?? item.name ?? ""), link: String(item.url ?? item.link ?? sourceUrl), publishedAt: item.publishedAt ? String(item.publishedAt) : null, summary: JSON.stringify(item) };
    }).filter(item => item.title);
  },
};

export const publicApiAdapters: PublicApiAdapter[] = [collectionAdapter];

export function extractApiItems(url: string, payload: unknown) {
  const adapter = publicApiAdapters.find(candidate => candidate.matches(url, payload));
  if (!adapter) throw new Error("No configured adapter supports this API response");
  return adapter.extract(payload, url);
}
