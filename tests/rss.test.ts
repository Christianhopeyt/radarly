import { describe, expect, it } from "vitest";
import { parseFeed } from "@/lib/ingestion/rss";
describe("RSS and Atom parsing", () => {
  it("extracts RSS items", () => { const items = parseFeed(`<rss><channel><item><title>Scholarship</title><link>https://example.com/a</link><description>Open now</description></item></channel></rss>`); expect(items[0]).toMatchObject({ title:"Scholarship",link:"https://example.com/a",summary:"Open now" }); });
  it("extracts Atom entries", () => { const items = parseFeed(`<feed><entry><title>Internship</title><link href="https://example.com/b"/><summary>Remote</summary></entry></feed>`); expect(items[0].link).toBe("https://example.com/b"); });
});
