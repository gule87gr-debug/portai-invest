# Previous-request completion audit — 30 November 2026

## Rules checked
- Permanent admin Pro access must agree across account settings, pricing, trial offers, premium gates and server role checks.
- Free/Pro pricing and trial eligibility must agree with the requested billing periods and one-time seven-day trial.
- Prices must come only from official TradingView widgets, with attribution and the chosen light/dark theme preserved.
- News and corroboration must use only eligible official RSS feeds; a missing match is a limitation, not evidence against credibility.
- Paused price alerts must not be advertised or created; saved alerts remain available for future restoration.
- Usage writes and privileged entitlements must be protected at the server/database boundary.

## Checked places and outcomes
| Area | Places checked | Evidence / result |
|---|---|---|
| Admin | protected role table, confirmed email, shared admin helper, admin manager, Admin page, sidebar, check-subscription, Settings, Pricing, trial and welcome prompts, chat/premium gates | Owner role exists and confirmed. Admin page opens signed in. Fixed Settings incorrectly saying Free and trial prompts appearing for admins. No privileges added or removed. |
| Pricing | Pricing checkout caller, Settings billing path, create-checkout, shared price map, check-subscription | Caller sends month/year. Live Stripe read-only tests confirm €9.99/month and €89/year. Grandfathered prices grant Pro. Signed-in checkout without accepted terms returns terms_not_accepted (400). No payment made; paid checkout success/return not exercised. Fixed subscribing during active trial being hidden. |
| Trial | manage-trial, shared duration, account-settings RLS/trigger, subscription flags, TrialActivation, TrialEndedModal, FirstVisitPaywall, Settings/Pricing | New trials are seven days; existing dates unchanged. Conditional update prevents reactivation. Live temporary-account tests pass for duration, repeat activation, direct edit/reset refusal and early-expiry refusal. Trial-ended prompt no longer claims fact-check is Pro-only. |
| Theme/charts | theme hook/tests, shared embed, all five current wrappers, stock pages, watchlists | Light is the default. NEO.TO chart, symbol info and technical gauge render in light with vendor attribution. Fixed unsupported HSL background configuration by resolving the semantic token to a vendor-compatible color. Final stock check has no page errors. Current cookie-loading behavior retained as requested. |
| News | News page, StockNewsFeed, StockNews, fetch-news, feed config, eligible stored rows, daily cleanup | Feed works and source links/snippets remain. Unverified commercial feeds disabled; active sources are Federal Reserve, SEC and ECB. Reads and corroboration filter by eligible keys, old client caches invalidated. Existing stored records left to ordinary 30-day retention cleanup. Added free-source/excerpt notice including ECB requirements. No polling job added. |
| Analysis | permission module, preflight, quota boundary, fetchCrossSources, model instructions, normalization, cache, Dashboard evidence display | Live Federal Reserve article returns an analysis and expanded evidence. No matching RSS evidence is accurately described as limited verification. Stale eligible feeds refresh on demand, even without visiting News. Output cannot invent corroborating outlets. New cache namespace leaves old saved records unchanged. Six permission/paywall tests pass. |
| Paused alerts | sidebar, /alerts, creation edge function, both MCP tools, chat prompt, pricing/upgrade/trial/landing copy and six languages, scheduled jobs, saved-alert count | Sidebar was already clean. Direct route shows exact notice. Edge creation returns PRICE_ALERTS_PAUSED. No check job. One saved alert remains. Removed leftover dormant alert feature keys and rendered automatic-monitoring claims. |
| Translations/legal | six dictionaries, landing pricing/how-it-works copy, data-source/cookie disclosures; existing legal test suites | Fixed outdated Google News credit, empty-coverage wording, three-plan/36% claims and paused automatic alert claims. Existing legal localization tests pass. No claim of audited accessibility compliance added. |
| Throttling/quotas | shared limiter, atomic DB limiter, daily usage module/RPC, chat and analyze callers, usage RLS | Atomic fixed-window limiter awaited and fails open. Daily caps service-only; direct usage inserts denied. Admins quota-exempt. Protected previously user-editable trial entitlement fields and used-trial deletions. |
| Database performance/security | all public-table RLS flags, advisor results, role/usage grants and policies, six flagged function definitions, chat indexes | All public tables have RLS. Service-only cache/news/limiter tables intentionally have no client policies. Read aggregate/like/role functions have intended authenticated callers; no broad grants made. Added missing chat-session/history indexes; verified live. citext remains in public (dependency/configuration warning); no breaking extension move attempted. Not a full penetration test. |
| MCP/OAuth | hosted OAuth diagnostics, consent page missing-id behavior, MCP issuer/tool definitions | Server enabled, dynamic registration on, consent path and redirects configured. Consent page handles missing authorization_id. Paused tools keep watchlist tools intact. Fresh external OAuth grant not exercised. Updated MCP instructions stop advertising active alerts. |
| Signup | hosted /auth/v1/settings read | Signup enabled; email autoconfirm off (confirmation required); anonymous signup off. Settings left unchanged. |

## Validation
- 42 app regression tests pass.
- 6 publisher-permission tests pass.
- 9 checkout/subscription tests pass, including live read-only Stripe monthly/yearly price verification.
- 4 fresh temporary-account trial security tests pass.
- Signed-in owner flows: Admin, Settings, Pricing, News, NEO.TO stock, watchlists, paused alerts and real article analysis.
- Preview reports build OK; no manual app build/typecheck run.
- News/analyzer/trial functions deployed; MCP deployment is withheld until the next publish.

## Still outside this completion
- Full business postal address for outgoing email/legal notices: waiting for user content.
- Publish latest frontend and MCP changes after review; code commit is not publication.
- No paid charge, refund, cancellation or new external OAuth authorization performed for testing.
- The 1,315 previously unmapped assets remain intentionally unmapped, rather than guessed.
- Commercial publisher news is intentionally much narrower without confirmed reuse permission; no promise of exhaustive corroboration.
- Cookie gating intentionally not added, per user's explicit choice to keep current chart loading.
