# GoGo Company SEO Growth Plan — 5 December 2026

## Purpose
Grow qualified non-brand organic traffic for gogocompany.in. Technical SEO checks are necessary but do not prove ranking or traffic growth. Measure Search Console clicks, impressions, CTR and page/query coverage before claiming results.

## Latest Search Console snapshot
- Property: `sc-domain:gogocompany.in`
- Country filter: India
- Available finalized range: 2026-11-30 through 2026-12-02 (three days only; free post-trial access)
- Comparison range: unavailable.
- Homepage: 63 impressions, 1 click, 1.59% CTR, average position 8.75.
- Homepage query rows: `gogo company` 19 impressions / 1 click / average position 3.63; `gogo` 23 / 0 / 6.39; `gogo india llp` 3 / 0 / 20.33; `what is gogo` 1 / 0 / 19.
- Sarkari Sarthi homepage: 10 impressions, 0 clicks, average position 41.8.
- PikaNews homepage: 1 impression, 0 clicks, average position 6.
- GoGo AI Intelligence: 2 impressions, 0 clicks, average position 53.5.
- These low-volume rows are directional only, not a trend. The returned query sample is mostly branded; it does not establish non-brand demand or explain all site traffic.

## Existing technical baseline
- Root robots.txt allows crawling and advertises the root, Sarkari Sarthi and PikaNews sitemaps.
- The root sitemap validator checks that each listed URL exists, is canonical and is not noindex.
- The 2026-11-28 OpenSEO crawl completed 50 pages and reported 96 URLs not crawled due to its 50-page limit. Its 18 findings were one crawl-limit warning, one canonical alias and 16 noindex pages. The noindex cases include account, search/filter and aggregation-only PikaNews pages and are intentional; do not remove noindex just to reduce audit counts.
- The crawl found the homepage indexable with one H1 and 660 words. It found the games, game guides, AI hub, Sarkari Sarthi and PikaNews hubs indexable in the sampled pages.
- OpenSEO currently has 0 research credits. Do not start paid keyword, competitor or fresh audit jobs until credits are available or the owner explicitly approves a paid plan.

## Analytics measurement blocker
- The connected OpenSEO project is bound to GA4 property `properties/564793584`, display name `gen-lang-client-0566323659`.
- Its only web stream is named `ai-studio-applet-webapp`, measurement ID `G-TS7CZ72N4T`, and has no default URI. This does not establish that it measures `gogocompany.in`.
- The 28-day GA4 Organic Search overview returned null metrics and zero landing-page rows. Treat this as a property/stream configuration problem, not evidence that organic users were zero.
- A second connected property, `properties/563258641` (`gogo-backend-1ed51`), is visible but has not been verified as the correct website property. Do not change the project binding without owner confirmation and a check that its web stream tracks the GoGo domain.
- Enhanced measurement is disabled and the measurement health check reports `enhanced_measurement_disabled` and `site_search_measurement_disabled`. These are measurement improvements, not ranking factors.

## Immediate implementation
- PR #181, `seo/homepage-game-guide-links`, adds crawlable links from the homepage to Arrow Out and Crystal Quest guides and strategies, plus the Free Online Games hub.
- The same PR adds visible guide links to the game product cards and hero quick links.
- The regression test now requires all four canonical game-guide URLs and the Free Online Games hub to be present in the prerendered homepage HTML.
- The root sitemap homepage lastmod is refreshed to 2026-12-05 for this homepage change.
- The regression test and SEO/build workflows are running for the current PR head. Do not mark this work live until all required checks pass, the PR is merged, the Pages deployment succeeds and the published homepage is checked.

## Growth priorities after this PR
1. **Arrow Out / Crystal Quest:** build topical coverage around real game mechanics, beginner guides, level strategy and original screenshots. Link each guide to the playable game and relevant companion guide. Avoid doorway pages and repeated keyword blocks.
2. **Sarkari Sarthi:** prioritize useful source-first recruitment directories and genuinely verified job details. Keep expired/unverified records out of indexable JobPosting markup. Explain verification labels and link directly to recruiting authorities.
3. **PikaNews:** preserve noindex for aggregation-only article pages and thin category/search/filter pages. Publish original editorial explainers with named authors, dates, substantive analysis and review before indexing or using NewsArticle/Google News sitemap markup.
4. **GoGo AI Intelligence:** turn source-linked daily feed data into selected original model comparisons, practical tool explainers and research summaries. Avoid publishing thin pages for every model or daily headline.
5. **Measurement:** restore a reliable 28/90-day Search Console and correctly scoped GA4 view before deciding which product deserves the next content investment. Do not switch GA4 properties until the website's actual stream is verified.

## Guardrails
- Do not change the GoGo GitHub Pages publishing or product-sync architecture for SEO work.
- Do not add keyword stuffing, fabricated search volume, fake reviews, paid links, PBNs, mass directory submissions or automated outreach.
- Keep page title, description, H1, visible content, canonical, robots, structured data and sitemap membership aligned.
- Do not claim ranking, indexing, AdSense approval or traffic uplift based on code tests alone.
