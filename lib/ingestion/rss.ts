export type RawFeedItem = {
  title: string;
  link: string;
  publishedAt: string | null;
  summary: string;
};

const decode = (value: string) => value
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();

const text = (block: string, names: string[]) => {
  for (const name of names) {
    const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"));
    if (match) return decode(match[1].replace(/<[^>]+>/g, " "));
  }
  return "";
};

const link = (block: string) => {
  const atom = block.match(/<link[^>]+href=["']([^"']+)["']/i);
  return atom?.[1] ?? text(block, ["link", "guid"]);
};

export function parseFeed(xml: string): RawFeedItem[] {
  const blocks = [...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)];
  return blocks.map((match) => ({
    title: text(match[2], ["title"]),
    link: link(match[2]),
    publishedAt: text(match[2], ["pubDate", "published", "updated"]) || null,
    summary: text(match[2], ["description", "summary", "content", "content:encoded"]),
  })).filter((item) => item.title && item.link);
}
