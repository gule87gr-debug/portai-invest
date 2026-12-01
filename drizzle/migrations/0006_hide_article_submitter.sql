REVOKE SELECT ON public.analyzed_articles FROM anon, authenticated;
GRANT SELECT (id, url, source, title, bias_score, red_flag, summary, vindicate_count, view_count, created_at)
  ON public.analyzed_articles TO anon, authenticated;
GRANT ALL ON public.analyzed_articles TO service_role;