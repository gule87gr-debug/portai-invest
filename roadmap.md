# Roadmap

## Previous-request completion audit
- [x] Verify admin access, pricing, light theme, news, translations, and OAuth configuration against the running app and backend; new external OAuth authorization is not end-to-end tested.
- [x] Verify price-alert navigation cleanup; already absent from the sidebar, direct route correctly retains the saved-alert notice.
- [x] Fix news freshness / corroboration gaps and run relevant tests (on-demand eligible-feed refresh; no empty-sample penalty; no invented sources).
- [x] Run regression tests and record verified results and external blockers.
- [x] Report hosted signup confirmation settings without changing them: signup enabled, email confirmation required, anonymous signup disabled.
- [x] Remove unverified commercial RSS sources from future feed display and corroboration; preserve stored records until normal retention cleanup.
- [x] Chart cookie loading: user confirmed keeping current loading behavior.
- [x] Close direct trial-status editing/reset bypass and verify the one-time seven-day trial with a temporary test account (four live tests passed).
- [x] Final legal/runtime check (Dec 1): news refresh, signed-in pages, legal pages, tests; hid article submitter IDs; removed broken font links and stale "live market data" claim.
- [ ] Legal postal address: user has no business address yet; Spanish law (LSSI) needs a physical address in the legal notice before commercial launch.
- [ ] Publish updated frontend and MCP instructions: requires publishing the reviewed changes.

## Data sourcing brief (current)
- [x] Part 1: Remove Yahoo Finance (fetch-quotes, fetch-history, callers, quote caches); server fetches no prices.
- [x] Part 2: TradingView official widgets only (wrappers, symbol mapping, stock page, watchlists, attribution).
- [x] Part 3: News from publishers' own RSS only (feed config, 150-char snippets, ticker filter, 30-day cleanup).
- [x] Part 4: Article analysis respects robots.txt / TDM / paywalls; RSS-based corroboration; no stored article text.
- [x] Part 5: Pause price alerts (cron stopped, check-price-alerts deleted, notices, chat no live prices, marketing cleaned).
- [x] Part 6: Legal pages and cookie banner list data sources and TradingView as third party (6 languages).
- [x] Final: zero-reference search, type-check, tests.
- [x] RSS review resolved conservatively: unverified commercial publisher feeds disabled; three official feeds retain documented reuse terms and required credits/free-source notices.

## Carried over from previous brief
- [x] Remove Plus mentions (translations, Terms paragraphs, trial "sentiment alerts").
- [x] Accessibility statement says "working towards" in all six languages.
- [x] Delete claim-deep-dive; remove duplicate Free analysis count in analyze-link.
