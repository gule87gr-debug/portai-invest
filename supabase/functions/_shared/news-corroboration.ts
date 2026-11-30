export const NEWS_REFRESH_MS = 10 * 60 * 1000;
export const CORROBORATION_HOURS = 72;

export function newsNeedsRefresh(fetchedAt: string | null | undefined, now = Date.now()): boolean {
  const timestamp = Date.parse(fetchedAt ?? "");
  return !Number.isFinite(timestamp) || now - timestamp >= NEWS_REFRESH_MS;
}

const EMPTY_SUMMARY: Record<string, string> = {
  en: "No matching headlines were found in the available RSS feeds. This limits verification; it is not evidence that the story is false or that no other outlet covers it.",
  es: "No se encontraron titulares coincidentes en los feeds RSS disponibles. Esto limita la verificación; no demuestra que la noticia sea falsa ni que otros medios no la cubran.",
  fr: "Aucun titre correspondant dans les flux RSS disponibles. Cela limite la vérification, sans prouver que l’article est faux ou qu’aucun autre média ne le couvre.",
  pt: "Não foram encontrados títulos correspondentes nos feeds RSS disponíveis. Isso limita a verificação; não prova que a notícia seja falsa ou que outros veículos não a cubram.",
  de: "In den verfügbaren RSS-Feeds wurden keine passenden Schlagzeilen gefunden. Das begrenzt die Überprüfung, beweist aber weder eine Falschmeldung noch fehlende Berichterstattung anderer Medien.",
  it: "Nessun titolo corrispondente nei feed RSS disponibili. Questo limita la verifica, ma non dimostra che la notizia sia falsa o che altre testate non ne parlino.",
};

export type CoverageSource = { source: string; title: string; date?: string };

export function coverageContext(sources: CoverageSource[]): string {
  return sources.length
    ? sources.map((c, i) => `${i + 1}. [${c.source}] ${c.title}${c.date ? ` (${c.date})` : ""}`).join("\n")
    : "No matching headlines were found in the available RSS sample. Coverage outside this limited sample is unknown. Missing matches are NOT evidence of misinformation or absent reporting.";
}

export function normalizeCrossCheck(raw: unknown, sources: CoverageSource[], language: string) {
  if (!sources.length) return { verdict: "no_coverage", summary: EMPTY_SUMMARY[language] ?? EMPTY_SUMMARY.en, sources: [] };
  const cc = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  const verified = (Array.isArray(cc.sources) ? cc.sources : []).flatMap((entry: unknown) => {
    if (!entry || typeof entry !== "object") return [];
    const candidate = entry as Record<string, unknown>;
    const allowed = sources.find((s) => s.source === candidate.source && s.title === candidate.title);
    if (!allowed) return [];
    return [{ source: allowed.source, title: allowed.title, agreement: ["agrees", "differs", "contradicts"].includes(String(candidate.agreement)) ? String(candidate.agreement) : "differs" }];
  }).filter((item, index, all) => all.findIndex((s) => s.source === item.source) === index).slice(0, 4);
  const verdict = String(cc.verdict ?? "").toLowerCase();
  return {
    verdict: verified.length && ["corroborated", "partially_corroborated", "contradicted", "uncorroborated"].includes(verdict) ? verdict : "uncorroborated",
    summary: String(cc.summary ?? "Independent RSS headlines were retrieved, but their claims could not be compared automatically.").slice(0, 600),
    sources: verified,
  };
}