/**
 * The ONLY news sources PortAI reads: publishers' own official public RSS
 * feeds (business / markets sections). No aggregators or portals. We keep headline, source, date, link and a ≤150-char
 * snippet from the feed's own description — never article bodies or images.
 */
export type NewsCategory = "technology" | "finance" | "healthcare" | "energy" | "consumer" | "crypto" | "etfs";
export type NewsRegion = "us" | "europe" | "asia" | "americas" | "africa" | "middle_east" | "oceania";

export interface NewsFeed {
  key: string;
  publisher: string;
  /** Publisher's own website domain (used to skip self-corroboration). */
  site: string;
  url: string;
  regions: NewsRegion[];
  categories: NewsCategory[];
  /** Official published reuse terms; required before a feed is enabled. */
  reuseTerms: string;
}

export const NEWS_FEEDS: NewsFeed[] = [
  // Unverified commercial publisher feeds are disabled, not silently assumed licensed.
  // Display only official releases with source attribution; no logos or third-party media.
  { key: "federal-reserve", publisher: "Federal Reserve", site: "federalreserve.gov", url: "https://www.federalreserve.gov/feeds/press_all.xml", regions: ["us"], categories: ["finance"], reuseTerms: "https://www.federalreserve.gov/disclaimer.htm" },
  { key: "sec-press", publisher: "U.S. SEC", site: "sec.gov", url: "https://www.sec.gov/news/pressreleases.rss", regions: ["us"], categories: ["finance"], reuseTerms: "https://www.sec.gov/about/privacy-information" },
  { key: "ecb-press", publisher: "European Central Bank", site: "ecb.europa.eu", url: "https://www.ecb.europa.eu/rss/press.html", regions: ["europe"], categories: ["finance"], reuseTerms: "https://www.ecb.europa.eu/services/using-our-site/disclaimer/html/index.en.html" },
];

export const NEWS_USER_AGENT = "PortAI-NewsBot/1.0 (+https://portai-invest.com)";
export const SNIPPET_MAX = 150;
