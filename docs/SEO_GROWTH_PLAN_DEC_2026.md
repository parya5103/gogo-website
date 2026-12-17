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

 
## Search Console export review — 5 December 2026
Source: user-provided Search Console ZIP export. The Filters.csv says Last 3 months, but Chart.csv contains only 32 daily rows (2026-11-02 to 2026-12-03); treat the chart as a partial visible range, not a complete three-month time series.

### Observed performance
- Chart/Country/Device exports: 9 clicks from 706 impressions (about 1.27% CTR); India accounts for 9 clicks and 582 impressions (1.55% CTR).
- Device split: mobile 7 clicks / 501 impressions (1.40% CTR, average position 8.80); desktop 2 / 201 (1.00% CTR, average position 16.71). Prioritize mobile snippet and landing-page clarity, while improving desktop relevance.
- Query export rows show gogo company at 64 impressions / 2 clicks / position 4.58; gogo at 133 / 0 / 7.26; go company at 27 / 0 / 8.48; pikanews at 16 / 0 / 6.69. Query rows total only 350 impressions, so they are not a complete query-level accounting of all impressions.
- Homepage: 291 impressions / 3 clicks / 1.03% CTR / position 7.54.
- /about.html: 197 impressions / 2 clicks / position 9.74, but the current file is a noindex redirect to /about/. /about/ separately has 36 impressions / 1 click. Treat /about.html impressions as a legacy URL/recrawl signal, not as a reason to restore duplicate content.
- PikaNews: 30 impressions / 0 clicks / position 9.33. Arrow Out guide: 27 / 0 / position 9.19. Crystal Quest strategy page: 7 / 0 / position 9.57.
- /sarkari-sarthi/mp-govt-jobs/: 39 impressions / 0 clicks / position 26.82, but the current page is noindex and its synced dataset currently contains zero matching live entries. Do not index or promote an empty jobs collection; republish only when verified live records exist.

### Changes made from this evidence
- Clarified homepage title and description around the distinct Indian GoGo Company brand and its products.
- Rewrote PikaNews title/description to explain its topic coverage and publisher attribution.
- Rewrote Arrow Out guide title/description to target the observed arrow out game tips intent without claiming ranking gains.
- Added regression assertions for these metadata changes.

### Measurement caveats and next actions
- Search Console page/query dimensions can differ from chart totals; do not sum dimension rows as if mutually exclusive or complete.
- These observations do not establish that recent SEO changes caused clicks. Wait for recrawl and compare the same date window after changes are live.
- Next content work should focus on original, useful PikaNews editorial explainers, substantive Arrow Out walkthroughs with real board examples, and verified MP jobs pages only when current listings are available.


## Arrow Out game-tips content update — 5 December 2026
The existing Arrow Out guide now leads with the observed search intent, `arrow out game tips`, and adds a concise, actionable method: trace the full exit lane, inspect the entire corridor, clear safe moves, rescan after each launch, and use zoom/hints deliberately. It links readers to the deeper crowded-board strategy guide. This is a content-relevance improvement; ranking or click gains must be measured after Google recrawls the page.


## PikaNews committed metadata consistency — 5 December 2026
The metadata generator now uses a 135-character PikaNews description, within the SEO regression limit of 70–160 characters. The committed `pikanews/index.html` and Twitter description are aligned to the same text, and the build regression test checks the committed snippet so generated and deployed HTML cannot silently drift.


## PikaNews original news-literacy guide — 5 December 2026
Added `/pikanews/verify-news-online-india.html` in the PikaNews source repo as a substantive evergreen reader guide. It explains how to open original reports, trace government/job/exam announcements to primary documents, compare independent coverage, inspect images/video context, verify dates and numbers, and pause before forwarding. It clearly discloses PikaNews's automated aggregation model and does not claim independent fact-checking.

The guide links to PIB Fact Check only for claims within the Union Government's remit and explains that this is not a universal fact-checking service. It also links to Google Fact Check Explorer with the caveat that no result does not prove a claim. The page is in the normal XML sitemap, not the Google News sitemap, and is linked from the homepage reader guidance. Source PR #113 merged; source CI's final run passed 194 tests plus homepage SEO, CodeQL, Trivy and Gitleaks. GoGo's PikaNews sync workflow was updated to verify the new page, canonical, homepage link and sitemap entry; verify the scheduled/immediate sync and deployed page before treating it as live. No traffic/indexing uplift is claimed until Search Console recrawl data supports it.


## PikaNews guide synced to GoGo — 5 December 2026
GoGo `sync-pikanews` run `47552082167` successfully copied the new guide, passed the new required-file/canonical/homepage-link/sitemap checks, applied persistent SEO enhancements, regenerated the Google News sitemap, refreshed programmatic hubs and submitted 10 changed URLs to IndexNow (HTTP 200). The resulting GoGo main sync commit is `e11c157d80c10b4803db7cda3525c2703d8d1024`. The synced file and canonical URL were confirmed in the central repository. PikaNews post-merge tests (194 passed), collector, homepage SEO, analyze, Lighthouse, Trivy, Gitleaks and Scorecard completed successfully. GoGo CI, responsive regression, Lighthouse, CodeQL, Scorecard, Trivy and Gitleaks checks on the workflow-triggering commit passed; its Pages build/deploy check was cancelled, and direct public URL fetch was unavailable, so public deployment availability remains to be independently confirmed. IndexNow acceptance is not proof of indexing or ranking gains.


## Technical foundation and deployment verification — 5 December 2026

- GoGo PR #190 (`4b388b9`) completed the Vite 8.4.1 / Rolldown migration and aligned esbuild to 0.28.2.
- GoGo PR #197 (`14ae54d`) upgraded Firebase to 13.4.0, rules-unit-testing to 6.0.0 and dependency workflows to Node 24.12.0. The lockfile was synchronized; `npm ci`, homepage build and repository tests passed.
- The homepage mobile navigation now includes a mobile-only backdrop, body scroll lock, Escape close, focus restoration and cleanup when resizing to desktop. The mobile-responsive workflow builds from PR source before Playwright. Final Chromium regression: 47 passed.
- PikaNews source PR #114 (`6bc0418`) fixed the desktop header fit at 1280px. The central sync workflow verifies the CSS breakpoint and the synced copy is deployed.
- After the merged work, the central product sync run `47556315977` succeeded. Main commit `eace99e` was deployed by GitHub Pages run `47556391870`.
- The original PikaNews news-verification guide remains a reader education `WebPage`, not original news reporting. It is included in the normal sitemap; it is intentionally not marked as `NewsArticle` or placed in the Google News sitemap. The later Pages deployment is confirmed, but direct public retrieval and Google indexing were not independently confirmed. Do not claim indexing or ranking gains.
- These engineering and indexability improvements establish a healthier technical baseline; they do not themselves prove increased organic traffic. The latest finalized Search Console data still covers only 2026-11-30 through 2026-12-02, so wait for a comparable 28-day dataset before judging CTR or growth.


## Arrow Out guide journey fix — 5 December 2026

- Fletch_Game PR #70 (`acffee0`) corrected the Arrow Out guide's Play CTA from a self-link to `../index.html`, returning visitors to the actual game homepage.
- The GoGo Sync product apps run `47557650584` copied the upstream page, passed the new CTA verification guard, and committed central sync `b3cba7b`. GitHub Pages deployment `47557710975` succeeded.
- A subsequent PikaNews sync `47557723034` succeeded and final Pages deployment `47557781167` succeeded on `dc9a3da`.
- This fixes a user-journey defect and preserves a correct internal path; it is not evidence of increased rankings or organic traffic.


## Latest direct Search Console and deployment update — 17 December 2026

### 28-day baseline
Source: connected OpenSEO project direct Google Search Console access for `sc-domain:gogocompany.in`, web search type, 2026-11-17 through 2026-12-14. This is the finalized window available at the time of review; later dashboard totals may include additional days.
- 37 returned page rows aggregate to 1,748 impressions, 13 clicks and 0.74% CTR.
- Recent 14 days (1–14 Dec): 1,281 impressions / 10 clicks / 0.78% CTR, versus the prior 14 days (17–30 Nov): 378 impressions / 3 clicks / 0.79% CTR. Visibility increased materially, but CTR remained flat.
- Homepage: 928 impressions / 6 clicks / 0.65% CTR / average position 7.5.
- Arrow Out landing page: 32 / 2 / 6.25% / position 10.7. Arrow Out guide: 34 impressions / 0 clicks / position 9.0. The visible `arrow out game tips` query had 4 impressions / position 21.5.
- Sarkari Sarthi home: 46 impressions / 1 click / position 19.3. The MP dynamic jobs page had 56 impressions / 0 clicks / position 29.3 and is now correctly noindex while no matching live MP vacancy exists.
- Crystal Quest landing, guide and strategy pages: 31 combined impressions / 0 clicks. PikaNews: 72 / 0. AI hub: 12 / 0.
- Visible queries are predominantly brand terms (`gogo`, `gogo company`). Non-brand query signals remain small: `mp govt job` 5 impressions / position 23.4; `government jobs in mp` 2 / position 32; `arrow out game tips` 4 / position 21.5.
- Do not interpret low-volume query rows as a complete accounting; Search Console can suppress anonymized queries. Page totals are the more complete traffic baseline.

### Technical and data fixes completed
- GoGo PR #223 fixed duplicate-ID selection in the central SEO pass, restored the CSIR-IGIB detail page and JobPosting JSON-LD, and added the verified URL to the central Sarkari sitemap. Central sync run `50075557803` completed successfully.
- Sarkari Sarthi PR #276 added `deduplicate_jobs_by_id()` and canonical job-file synchronization. It removed the stale secondary duplicate for CSIR-IGIB, preserved official source facts and attribution, and updated the old test that incorrectly expected the now-official recruitment to remain secondary-only.
- Source deploy run `50077082687` succeeded and health check passed. GoGo central sync run `50078499774` succeeded; the central manifest now has 436 unique IDs (327 active, 109 expired), 2 official_verified records and 3 complete descriptions.
- The CSIR-IGIB page is `index,follow`, retains JobPosting JSON-LD and is in the sitemap. Google URL Inspection still reports `URL is unknown to Google`; recrawl/indexing has not yet been confirmed. IndexNow submission is not proof of Google indexing.
- PR #225 expanded sync-product path triggers to include central Sarkari manifest, sitemap and detail-page changes.

### Traffic diagnosis and next actions
- Key product pages are indexed; the main gap is non-brand relevance and authority, not missing titles, canonical tags or sitemaps. Do not churn metadata without a specific query/page opportunity.
- Prioritize more genuinely official, complete Sarkari records and original guidance. The 327 active count includes 164 `needs_review` and 161 `secondary_source_only` records; only 2 active records are currently fully official and complete.
- Arrow Out has the best product-page CTR and the clearest visible game query. Improve the existing guide around `arrow out game tips` with real board examples and internal links; do not create doorway pages.
- Crystal Quest metadata already targets free online Match-3 intent; it has little non-brand visibility, so focus on original gameplay examples and relevant discovery rather than repeated title changes.
- PikaNews has 0 clicks from 72 impressions. Aggregated RSS/Reddit excerpts alone are unlikely to build a strong search or AdSense value proposition; prioritize original explainers, named authorship, source attribution and substantive analysis.
- OpenSEO project credits were 0. The work above used no-credit Search Console, URL inspection, existing crawl audit and free autocomplete suggestions; no paid keyword research or fresh paid audit was started.
