import { describe, expect, it, vi } from "vitest";
import { fetchSource, opportunityFingerprint } from "@/lib/ingestion/opportunity-ingestion-service";
describe("ingestion safety", () => {
  it("creates stable duplicate fingerprints", () => { const item={title:" AI  Fellowship ",organization:"Demo",sourceUrl:"https://example.com",deadline:null}; expect(opportunityFingerprint(item)).toBe(opportunityFingerprint({...item,title:"ai fellowship"})); });
  it("reports source failures", async () => { vi.stubGlobal("fetch",vi.fn().mockResolvedValue({ok:false,status:503})); await expect(fetchSource({id:"1",name:"Source",type:"rss",url:"https://example.com",categoryFocus:null,regionFocus:null,fetchInterval:60,lastFetchedAt:null})).rejects.toThrow("503"); vi.unstubAllGlobals(); });
});
