# Roadmap

## Previous-request completion audit
- [ ] Verify admin access, pricing, light theme, news, translations, and OAuth against the running app and backend.
- [ ] Complete missing price-alert navigation cleanup.
- [ ] Fix any confirmed news freshness / corroboration gaps and run relevant tests.
- [ ] Run regression tests and record verified results and external blockers.
- [ ] Report hosted signup confirmation settings without changing them.
- [ ] Remove unverified commercial RSS sources from future feed display and corroboration; preserve stored records until normal retention cleanup.
- [x] Chart cookie loading: user confirmed keeping current loading behavior.
- [ ] Close direct trial-status editing/reset bypass and verify the one-time seven-day trial with a temporary test account.

## Data sourcing brief (current)
- [x] Part 1: Remove Yahoo Finance (fetch-quotes, fetch-history, callers, quote caches); server fetches no prices.
- [x] Part 2: TradingView official widgets only (wrappers, symbol mapping, stock page, watchlists, attribution).
- [x] Part 3: News from publishers' own RSS only (feed config, 150-char snippets, ticker filter, 30-day cleanup).
- [x] Part 4: Article analysis respects robots.txt / TDM / paywalls; RSS-based corroboration; no stored article text.
- [x] Part 5: Pause price alerts (cron stopped, check-price-alerts deleted, notices, chat no live prices, marketing cleaned).
- [x] Part 6: Legal pages and cookie banner list data sources and TradingView as third party (6 languages).
- [x] Final: zero-reference search, type-check, tests.
- [ ] Review: owner to confirm the RSS feed list and each publisher's RSS terms.

## Carried over from previous brief
- [x] Remove Plus mentions (translations, Terms paragraphs, trial "sentiment alerts").
- [x] Accessibility statement says "working towards" in all six languages.
- [x] Delete claim-deep-dive; remove duplicate Free analysis count in analyze-link.
