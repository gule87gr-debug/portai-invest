import { describe, expect, it } from "vitest";
import { CORROBORATION_HOURS, newsNeedsRefresh, normalizeCrossCheck } from "../../supabase/functions/_shared/news-corroboration";
import { NEWS_FEEDS } from "../../supabase/functions/_shared/news-feeds";

describe("RSS evidence boundaries", () => {
  it("compares only the last 72 hours", () => { expect(CORROBORATION_HOURS).toBe(72); });
  it("refreshes stale headlines at ten minutes, not before", () => {
    const now = Date.parse("2026-11-30T17:00:00Z");
    expect(newsNeedsRefresh("2026-11-30T16:50:01Z", now)).toBe(false);
    expect(newsNeedsRefresh("2026-11-30T16:50:00Z", now)).toBe(true);
    expect(newsNeedsRefresh(null, now)).toBe(true);
  });
  it("never calls a story contradicted when the RSS sample has no matches", () => {
    const result = normalizeCrossCheck({ verdict: "contradicted", sources: [{ source: "Invented", title: "Invented" }] }, [], "en");
    expect(result.verdict).toBe("no_coverage");
    expect(result.sources).toEqual([]);
  });
  it("only reports outlets and headlines actually supplied as evidence", () => {
    const source = { source: "Federal Reserve", title: "Board announces a decision" };
    const result = normalizeCrossCheck({ verdict: "corroborated", sources: [{ ...source, agreement: "agrees" }, { source: "Invented", title: "Invented" }] }, [source], "en");
    expect(result.sources).toEqual([{ ...source, agreement: "agrees" }]);
  });
  it("does not claim corroboration after rejecting all invented sources", () => {
    expect(normalizeCrossCheck({ verdict: "corroborated", sources: [{ source: "Invented", title: "Invented" }] }, [{ source: "Federal Reserve", title: "Decision" }], "en").verdict).toBe("uncorroborated");
  });
  it("reads only the three official feeds with documented reuse terms", () => {
    expect(NEWS_FEEDS.map((f) => f.key)).toEqual(["federal-reserve", "sec-press", "ecb-press"]);
  });
});