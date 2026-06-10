/**
 * Future ingestion boundary. Integrations may include official APIs, RSS feeds,
 * selected websites, newsletters, manual CSV/JSON imports, Google Programmable
 * Search, and partner submissions. Every source should be validated and reviewed;
 * aggressive or unreliable scraping is intentionally out of scope for the MVP.
 */
export const opportunityIngestionService = {
  supportedNow: ["Manual form", "JSON import", "AI-assisted raw text parsing"],
};
