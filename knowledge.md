# GoGo Company SEO & Repository Knowledge

Last verified: 2026-12-26

## Current status — 2026-12-26

This section is authoritative and supersedes older dated status snapshots below. Recheck live Search Console and GitHub Actions before making claims about future rankings or indexing.

### Verified automation and deployment
- 26 Dec 2026 follow-up: GoGo PR #237 merged AdSense policy documentation so Sarkari Sarthi remains ad-free until a separately reviewed policy change; PR #238 made the optional PikaNews Central notification best-effort. GoGo PR #239 moved the About page title/H1 to story intent ("Our Story & Products | GoGo Company") to reduce brand-query overlap with the homepage. All PR checks passed; GitHub Pages deployment run #51978675777 completed successfully.
- PikaNews PR #128 merged classifier version 3: Bitcoin/crypto investment stories classify as Business, Forza Horizon stories as Gaming, and legacy Science false positives are repaired only for explicit signals while manual overrides remain protected. CI passed 200 tests; CodeQL, Gitleaks and Trivy passed. Post-merge collector run #51978892238 completed successfully; generated Science HTML/JSON no longer contains Bitcoin or Forza stories, which now appear in Business/Gaming. Upstream PikaNews main commit: `5107becfbdb2477ed1ecf551e8be760405f1f383`. Central `/pikanews/` sync must still be verified separately before claiming the copied pages are live.
- PikaNews PR #122 merged as `3272b08d9f48e70cb64681e0761d84a98f1cea00`, replacing a fixed-date topic-hub test fixture with current UTC time. CI, CodeQL and Security scan passed. Subsequent collector runs #50534211449, #50553390985, #50569407528, #50572792858 and #50590149911 completed successfully; sitemap/canonical/robots validation passed. PikaNews PR #123 merged as `beee6ad4169a02202f747baabbbb0abda10798e6`: the homepage now pre-renders 5 featured, 12 latest and 5 recently collected source-attributed story cards; story detail pages remain noindex. PR #124 merged as `d8a865af24ad33993bf27db97c331e20af3b6ee8` to correct root-level image fallback paths. Collector run #50590684999 succeeded and regenerated the 22-card homepage.
- GoGo PR #226 merged as `9245efc72a9b651ed204c755398345893f575a76`: optional GoGo Central product-update notifications no longer turn an already-published sync into a failed workflow. GoGo PR #228 merged as `4aebc6b9f1937182b4575dd02a9599e7500464f`; the daily central product sync now runs at 10:30 IST (05:00 UTC), after Sarkari Sarthi's nominal source publish. Merge-triggered product sync #50589539860 and Pages deployment #50589564381 succeeded.
- GoGo PR #227 merged as `fa179be1faece3af4448f70ee97cb85b6d3762a1`: root sitemap homepage lastmod corrected from 2026-12-05 to 2026-12-17, matching the latest root index.html generation commit. PR tests, SEO validation, responsive regression, CodeQL, Gitleaks and Trivy passed; Pages deployment #50589204658 succeeded. GoGo PR #229 merged as `b4d00e9dbe0963ecb15689c80fd82bf8bd0ebc35` to align PikaNews collector/sync schedule comments with the actual :07/:37 UTC and :10/:40 UTC schedules.
- Sarkari Sarthi published manifest on `gh-pages` is 452 records: 330 active, 122 expired, 2 `official_verified`. Its sitemap contains 5 URLs total (homepage, two evergreen guides/directories and only the 2 verified job detail pages). The synced GoGo manifest SHA matches the upstream manifest exactly. Sarkari PR #277 merged as `701ad18bda8a101c5e19c6f501cd6a7c19cedca2`; post-deploy external notifications are best-effort. The post-merge source run #50589320318 completed successfully through the health check. Earlier run #50568865357 had succeeded through deployment but the optional Central request received a Cloudflare challenge; its Telegram failure alert returned `400 chat not found`. Do not claim a notification was delivered.
- Sarkari Sarthi's source workflow is scheduled at 05:00 IST; GoGo central product sync is now scheduled at 10:30 IST. PikaNews source collection runs at :07/:37 UTC and GoGo's PikaNews sync at :10/:40 UTC. GitHub Actions can delay scheduled starts, so continue checking source → central copy → Pages deployment parity rather than assuming exact execution time.

### Current Search Console evidence and limits
- SMEPost access remains `free_recent_three_days` only (no comparison or 28/90-day history). Latest settled window: 2026-12-15 through 2026-12-17, India mobile.
- Homepage query `gogo`: 1 click / 76 impressions / 1.32% CTR / average position 6.74. Search Console lists homepage, /about/ and /about.html for the brand query; /about.html is already noindex with canonical/redirect to /about/, so treat residual rows as stale recrawl evidence rather than changing the alias again.
- Page sample: /arrowout/ 10 impressions, 0 clicks, average position 6.8; /sarkari-sarthi/ 5 impressions, 0 clicks, average position 7.8; /pikanews/ 5 impressions, 0 clicks, average position 5.4; /crystalquest/ 1 impression, average position 28; /free-online-games/ returned no rows. This is too small to claim a non-brand ranking trend or traffic lift.
- Live public crawl confirms the GoGo homepage is readable. The PikaNews source and central repositories now contain 22 static story cards in the homepage HTML, and the central Pages deployment #50590506621 succeeded; however, the web reader still returned an older cached PikaNews snapshot after that deployment. Recheck live HTML after the next central sync/cache refresh before claiming those cards are visible publicly. Direct live sitemap fetches remain unavailable to the web reader.

### SEO safeguards and next actions
- PikaNews topic hubs are dynamically eligible: only fresh, substantial excerpts from distinct publishers are indexable and listed. Latest/Trending remain noindex; third-party aggregated story pages remain noindex; the Google News sitemap stays empty until genuinely original, human-reviewed editorial qualifies.
- Sarkari Sarthi must keep expired/incomplete/unverified job detail pages out of the indexable sitemap; do not increase job URL count without official-source verification.
- Existing Arrow Out and Crystal Quest game guides/strategy pages and the Free Online Games hub are indexable and internally linked. Search Console currently has very low non-brand data; prioritize useful original content and observe a longer GSC window rather than manufacturing keyword pages.
- Remaining access limitation: GSC Wizard trial is expired. Do not claim URL Inspection or 28/90-day Search Console analysis until a valid connection is restored.
- Remaining verification: after the latest PikaNews source collector run #50590684999, confirm the next :10/:40 UTC central sync copies the corrected homepage image fallback, Pages deployment succeeds, and the live public PikaNews page refreshes. GSC Wizard access remains expired; use longer-range Search Console analysis only after a valid connection is restored.

## Historical status — 2026-12-05 (superseded by the 2026-12-20 update)

This section is historical only. Recheck GitHub and live production before treating an older “open”, “pending” or “not yet deployed” note as current.

### Merged work and verified deployment
- GoGo PR #190 merged as `4b388b960917ededce2c7dc1ad1729c3a699449f`: Vite 8.4.1 / Rolldown and esbuild 0.28.2. The Vite config now uses `build.rolldownOptions.output.codeSplitting`; do not restore the old Rollup `manualChunks` object.
- PikaNews PR #114 merged as `6bc041859e37013decb006d8f376f747ba3f6731`: desktop header spacing is tightened between 1121px and 1280px. The upstream CSS was synced into GoGo; the central sync workflow now verifies that breakpoint exists.
- GoGo PR #197 merged as `14ae54d72803c9da778b6415e9ac4c1a9a09ae7d`: Firebase 13.4.0, `@firebase/rules-unit-testing` 6.0.0, Node 24.12.0 workflows, synchronized lockfile, and the React homepage navigation fixes described below. PR #188 was closed as superseded; it was not separately merged.
- The post-merge frontend build published the account bundle, prerendered homepage and updated lockfile in commit `109dd7373aaa1f79c24deacf63ebaf7dcb7772ee`. The subsequent product sync commit is `eace99e47c151c4424258b964446965a92683943`; Sync product apps run `47556315977` succeeded and GitHub Pages deployment run `47556391870` succeeded.
- Arrow Out source PR #70 merged as `acffee0af4d3f198e446df501d97b0166a506a62`; the guide's Play CTA now targets `../index.html` (the actual game homepage). GoGo Sync product apps run `47557650584` published central commit `b3cba7baf1d9b4d1b2a06f79b7d42aadf447eac1`, the new sync guard verified the CTA, and Pages deployment run `47557710975` succeeded. A subsequent PikaNews sync run `47557723034` also succeeded; final Pages deployment run `47557781167` succeeded on `dc9a3da867bdca4acc08bd6cb3e5c63a63e4ce9a`.
- PikaNews source PR #113 added the original reader-facing news-verification guide. The guide is a regular `WebPage` in the ordinary PikaNews sitemap, not a `NewsArticle` and not a Google News sitemap entry. It is not evidence of original reporting.

### Verified responsive and build baseline
- The GoGo root build regression for Arrow Out now checks that the synced guide title/H1 retain the product name and puzzle intent instead of pinning exact copy; upstream product sync can legitimately refresh editorial text.
- Current toolchain: Node.js 24.12.0+, Vite 8.4.1 / Rolldown, esbuild 0.28.2, Firebase 13.4.0 and `@firebase/rules-unit-testing` 6.0.0. Use `npm ci --no-audit --no-fund` to validate the committed lockfile.
- The React homepage mobile menu now has a mobile-only backdrop, body scroll lock, Escape close, focus restoration, and automatic close/unlock when resizing above 800px.
- The mobile-responsive workflow builds and prerenders the PR homepage before serving it; it no longer tests stale committed bundles. The final Chromium suite passed **47 tests**, including GoGo navigation, PikaNews 320–1280px overflow, Arrow Out, Crystal Quest and Sarkari Sarthi flows.
- CI tests, homepage build, SEO validation, responsive regression, CodeQL, Trivy and Gitleaks passed on the merged work. The post-merge product sync and Pages deployment also succeeded.

### Current SEO caveats
- The latest available Search Console snapshot remains the short finalized range 2026-11-30 through 2026-12-02. Do not describe it as a 28-day trend or claim traffic/ranking gains from code changes.
- The guide's canonical and sitemap entry are present in the central repository and included in the later Pages deployment. A direct public-page fetch and exact Google search did not independently establish Google indexing; indexing and ranking remain unconfirmed.
- IndexNow HTTP 200 means the changed URLs were accepted for notification, not indexed. Keep aggregated RSS/Reddit stories distinct from original editorial reporting and do not label them `NewsArticle`.

## Historical status — 2026-11-30 (superseded by the 2026-12-05 update)
This section is historical only. Do not treat its “open”, “pending” or “not yet deployed” notes as current; use the 2026-12-05 status above.

### Merged implementation and production checks
- GoGo PR #178 merged as `8611332c38cacea32ed8fdb30cb058cf5cb769a8`. The AI hub meta description is 157 characters in both `ai/index.html` and `scripts/update-ai-hub.py`; `scripts/test-ai-hub.py` enforces the 70–160 character range. The IHMCT indexing regression expectation was corrected. PR checks, Cubic review (0 issues), responsive tests, security scans and the Pages deployment completed successfully.
- GoGo PR #179 merged as `8a4f64e3fd3caf993c1618752c35b5cdf053d06f`. It adds the missing JobPosting regression assertion that `employment_type=OTHER` is a valid schema enum when the official notice does not classify the employment type. All PR checks and AI review passed.
- GoGo PR #177 was closed as superseded. Its remaining unique `OTHER` assertion was carried forward into PR #179; the IHMCT page/sitemap checks are already present on `main`.
- Sarkari Sarthi PR #256 first shipped the body-level `overflow-x: clip` rule plus the `overflow-x: hidden` fallback in merge `f456d01262534029e032b19d3b1fce5727e576b9`. PR #254 later also merged as `6644da18840985940665575cdbcf183ef0caa373`; its original one-line fix was already present from #256, so it did not add a second distinct behavior. Final `main` and published `gh-pages/style.css` contain one body-level clip rule and the fallback. The later PR #254 source tests, Lighthouse, security scans, daily fetch/deploy and health-check also succeeded; Pages deployment run #46408445967 succeeded.
- GoGo PR #180 is a comment-only trigger for the existing product-sync workflow, so the latest Sarkari Sarthi `gh-pages` output is copied into GoGo Central immediately instead of waiting for the daily schedule. Do not mark the central copy synced until that workflow run and its Pages deployment succeed.

### IHMCT verified job record
- Official source page: https://sarkarisarthi.in/job/en_214e74070f15cf22b137f10a8019fbe1/ (Sarkari Sarthi `gh-pages`).
- GoGo canonical: https://gogocompany.in/sarkari-sarthi/job/en_214e74070f15cf22b137f10a8019fbe1/
- Verified details: Lower Division Clerk – IHMCT Kovalam; two vacancies; 10+2/Higher Secondary; 40 WPM typing; Level 2 pay ₹19,900–₹63,200; General ₹500 / SC-ST ₹300 fee; eligible ESM exemption; deadline 2026-11-30 5:00 PM IST.
- Source manifest uses `job_title`, `employment_type=OTHER`, `description_complete=true` and `valid_through=30-11-2026`. The UI renders OTHER as “Not specified in official notification”; do not imply the notice classified the role.
- GoGo central copy was previously verified live with canonical, JobPosting JSON-LD, `index,follow,max-image-preview:large` and sitemap membership. After the current Sarkari source refresh, PR #180's central sync must reverify these fields and republish the updated CSS. Do not claim the central copy contains the new mobile fix until that sync succeeds.
- The incomplete record `en_e720d528a5699f9ac7d3cf27f799ce9c` remains noindex and excluded from sitemap. Never weaken that gate.

### Current Search Console evidence and limits
- SMEPost can read `sc-domain:gogocompany.in` only in `free_recent_three_days` mode; latest settled range returned was 2026-11-25 through 2026-11-27, with no prior-period comparison.
- In that small sample, homepage: 43 impressions, 0 clicks, average position 8.37; legacy `/about.html`: 37 impressions, 0 clicks, average position 8.19. The canonical `/about/` page returned no rows. Homepage query “gogo company” had 15 impressions at average position 4.53; the legacy alias also surfaced for that query with 8 impressions at 5.25. Treat this as legacy-alias overlap pending recrawl, not proven harmful cannibalization.
- `/arrowout/guide/` had 6 impressions, 0 clicks, average position 12; “arrow out game tips” had 2 impressions at position 14. These are discovery signals, not enough data for a ranking or CTR claim.
- Do not change homepage/About snippets solely from this three-day sample. The homepage title and description are already descriptive and the legacy About alias is noindex/canonicalized to `/about/`.
- The prior OpenSEO audit crawled 50 URLs and discovered 96 additional URLs that it did not crawl. Its verified 18 findings were 16 intentional noindex cases, one canonical alias and one crawl-cap limitation. This is not a full-site audit; the 96 uncrawled URLs still need a careful canonical/robots/content review.
- GSC Wizard now returns `payment_required` because the connected trial/subscription has ended. Do not claim URL Inspection or sitemap-processing status from that tool until access is restored.

### GA4 / Tag Manager diagnosis
- The GoGo-owned site source contains GTM container `GTM-TH4NX8MH`; no direct GA4 measurement ID or `gtag('config', ...)` binding was found in the repository search. The GA4 tag destination is therefore controlled by the GTM container configuration, not by a hard-coded GA4 ID in this repository.
- OpenSEO's previously selected GA4 property `properties/564793584` (`gen-lang-client-0566323659`) exposes a web stream named `ai-studio-applet-webapp` with measurement ID `G-TS7CZ72N4T` and no default URI, plus an Android stream `com.aistudio.crystalquest.cqgame`. This does not establish that it is the production GoGo website property.
- Candidate `properties/563258641` (`gogo-backend-1ed51`) has no web streams and no key events. Other listed Firebase-default properties could not be fully inspected because the GA Admin API returned 503. The OpenSEO project binding was restored to its prior selected property; do not guess or switch to another property.
- Remaining GA4 task: identify the production web stream/GA4 property in the GTM workspace or Google Analytics Admin, then map it explicitly and verify live events. Do not change GTM tags or measurement IDs without that evidence.

### PikaNews collector and editorial quality
- Latest `PikaNews Automatic News Collector` run #46351250206 completed successfully at 2026-11-30T04:08:36Z. Its committed stats snapshot (2026-11-30 04:08 UTC) records 430 fetched, 81 new, 349 duplicates, 0 errors, 0 expired, 10 items without a valid publisher date; `data/failed_sources.json` reports 0 failed sources. The separate `Daily Ingestion Scraper` run #46358390185 is a database/storage artifact workflow, not the source of these JSON stats. This is a successful collector run, not a guarantee every future feed will succeed.
- PikaNews remains a publisher-attributed discovery feed, not an independent newsroom. Third-party RSS article pages remain noindex; Latest/Trending and topic hubs follow freshness, excerpt-depth and publisher-diversity gates.
- Google News sitemap is empty by design until reviewed PikaNews-authored editorial content exists. The pipeline requires `content_type=original_editorial`, `editorial_reviewed=true`, at least 1,200 characters of original editorial body, a named Person/Organization author, a valid publisher publication date and a generated static page.
- No production original-editorial article was found in the current data. Do not set `editorial_reviewed=true` or publish an article as reviewed without a human editorial review. Drafting original explainers and completing the editorial review workflow remain a priority.

### Remaining work — in priority order
1. Merge GoGo PR #180 after its checks/review pass; verify Sync product apps publishes the latest Sarkari Sarthi `gh-pages` files, source-to-central metadata, sitemap and body overflow fix; verify the resulting Pages deployment and rerun GoGo responsive regression.
2. Finish the 96-URL uncrawled SEO review when crawl capacity is available; preserve intentional noindex and canonical rules.
3. Identify and verify the production GA4 web stream through GTM/Google Analytics; only then change the OpenSEO property binding or GTM tag destination.
4. Restore GSC Wizard access or use a valid Search Console connection to inspect the IHMCT URL, submit/verify sitemaps and obtain a 28/90-day comparison.
5. PikaNews: create genuinely original, source-backed explainers, then require human editorial approval before setting the review flag or including any story in the Google News sitemap.
6. Sarkari Sarthi: continue adding only officially verified job records and keep expired/incomplete records out of indexable pages and sitemap.
7. Build useful non-brand landing pages for Arrow Out and Crystal Quest; validate search intent and usefulness before publishing.

## Canonical production architecture
- Main site: https://gogocompany.in/
- Repository: parya5103/gogo-website (default branch: main)
- Hosting: GitHub Pages; this repository owns the custom domain.
- Product source repositories are synced into this repository; do not hand-edit synced product directories because the next sync can overwrite those edits.
- Product source repositories: Arrow Out (parya5103/Fletch_Game, main), Crystal Quest (parya5103/crystal-quest-web, main), Sarkari Sarthi (parya5103/Sarkari-Sarthi, gh-pages publishing branch), PikaNews (parya5103/PikaNews, main).
- PikaNews collection workflow runs every 30 minutes; central site sync publishes the generated frontend.
- Sarkari Sarthi job refresh and central sync are scheduled separately; verify workflow schedules before changing them.

## Public SEO surfaces verified in repository
- Root robots.txt allows crawling and references the root, Sarkari Sarthi and PikaNews sitemaps.
- Root sitemap currently lists the homepage, About, AI hub, games, guides, Sarkari Sarthi and policy pages.
- Homepage contains index,follow and a canonical URL.
- PikaNews homepage contains index,follow and a canonical URL.
- PikaNews latest.html and trending.html currently contain noindex,follow in the source repository.
- PikaNews technology and Hollywood category pages currently contain index,follow.
- PikaNews sitemap generator conditionally adds Latest/category hubs only when their live content meets freshness, excerpt-depth and publisher-diversity thresholds.
- PikaNews story pages generated from third-party RSS feeds are intentionally noindex,follow; only explicitly reviewed, substantive PikaNews original editorial stories qualify for individual article indexation and Google News sitemap inclusion.
- Sarkari Sarthi job pages are evaluated by scripts/job-indexing-policy.mjs; expired, incomplete or insufficiently verified records must not be forced into indexation.

## Important SEO safeguards
- Do not blanket-remove noindex from RSS-aggregated story pages, expired job listings, duplicate URLs, thin pages, private/account pages, or utility endpoints. Google explicitly identifies mass-produced scraped/feed pages with little added value as scaled-content abuse.
- Make useful public landing pages indexable when they provide distinct, substantive value; ensure canonical, sitemap inclusion, internal links, server-rendered content and valid structured data agree.
- A sitemap submission is a discovery hint, not an indexing guarantee.
- Never invent publication dates, job facts, authors, review status, view counts, source permissions, or structured-data properties.
- Do not mark a page indexable merely to increase URL counts. Improve the content and eligibility gates where a page is genuinely useful.

## Known build and validation commands
- npm test runs the project test suite and SEO/build validators.
- npm run build builds the account bundle.
- npm run build:site builds and publishes the site build output.
- Preserve the existing GitHub Pages and product-sync workflows.

## SEO work plan and evidence requirements
1. Verify crawl access, HTTP status, canonical, robots meta/header, rendered HTML and sitemap membership for every major public landing page.
2. Reconcile the root sitemap with product sitemaps and ensure each sitemap URL is canonical, live (200), indexable and internally linked.
3. Review GSC Page Indexing reasons, URL Inspection results and 28/90-day query/page performance. Do not claim impressions or indexing without Search Console evidence.
4. Prioritize original, useful landing pages for PikaNews topics, AI resources, games and verified recruitment information.
5. Strengthen contextual internal links and external discovery through legitimate relevant references; do not buy or fabricate backlinks.
6. Run tests, inspect diffs, and merge only verified changes. Keep this file current after each completed implementation.

## Current access limitation (2026-11-27)
- The connected GSC Wizard tools returned payment_required because the connected account has no active subscription. Therefore live Search Console property, sitemap-processing, query and page-performance evidence was not available in this session.
- GitHub repository access is available. Do not claim live GSC performance, indexing or traffic improvements without fresh Search Console evidence.

## PikaNews five-phase collector upgrade (2026-11-27)
- PikaNews source repository: parya5103/PikaNews.
- Implementation PR #98 was successfully squash-merged into main on 2026-11-27.
- Merge commit: c228caf748a9288b4993ab11f99d257d52783b6c.
- PR: https://github.com/parya5103/PikaNews/pull/98 (branch feat/news-collector-five-phase-upgrade).
- Scope: conditional HTTP requests (ETag/Last-Modified), Actions-cached feed bodies and source health, safe redirect checks, bounded retry/backoff, JSON Feed parsing, RSS/Atom/JSON Feed discovery helper, health/priority-aware fetch order, limited reading-context extraction, and sitemap-to-page/canonical/robots validation.
- PikaNews README.md and PikaNews/knowledge.md document the architecture and indexation policy.
- The PikaNews static-first architecture and central GoGo publishing sync remain unchanged; no second Pages deploy was added.
- Newly discovered publishers are not automatically activated. Review availability, attribution, reuse permissions, region/language and image policy first.
- Third-party RSS article pages remain noindex; original editorial and topic-hub eligibility gates remain in force.
- The user confirmed on 2026-11-27 that PikaNews CI/tests passed after merge. The connected GitHub status endpoint had earlier returned no status rows, so this remains user-reported confirmation rather than independently verified run metadata.

## Root sitemap integrity gate (2026-11-27)
- Added `scripts/validate-root-sitemap.mjs` on branch `seo/root-sitemap-integrity-2026-11`.
- The validator checks the root sitemap is advertised by root robots.txt, rejects duplicate/query/fragment/non-canonical-host URLs, resolves each listed URL to a published local HTML file, checks canonical alignment, rejects noindex pages in the sitemap, and validates optional lastmod syntax.
- Added the validator to the `npm test` chain before the existing SEO build checks.
- This is a build-time consistency safeguard; it does not prove Google crawled or indexed a URL and does not predict rankings.
- Validation has not yet been run in a local checkout or GitHub Actions in this session. Merge only after CI confirms the current sitemap and all generated pages pass.
- PR will be linked here after creation; product sync workflows and synced product directories remain untouched.


## SEO regression fixes discovered during PR validation (2026-11-27)
- The GoGo repository's `Build frontend performance assets` workflow exposed two existing SEO regression failures in `scripts/seo-tests.mjs`: Arrow Out guide privacy/contact links resolved under the wrong directory, and the AI hub meta description measured 180 characters against the project's 160-character limit.
- AI hub source `ai/index.html` updated on this branch: meta description shortened to 131 characters while retaining AI news, models, pricing, research, open-source and original-source intent; document locale changed to `en-IN`.
- Arrow Out source repository `parya5103/Fletch_Game` PR #68 was squash-merged successfully (merge commit `a28bb9997a8a95f510d486a77869a4d6deaff715`) after CI Tests, CI and Security scan all passed. It fixes all four guide privacy/contact links to resolve to product-root pages. Do not edit the synced `gogo-website/arrowout/` copy manually.
- The first PR #168 workflow attempt failed in the existing SEO regression suite on those two issues. The AI change is now committed to this branch and the Arrow Out source fix is in PR #68; rerun CI after the latest commits and require green checks before merging PR #168.
- PR #168: https://github.com/parya5103/gogo-website/pull/168
- Arrow Out PR #68: https://github.com/parya5103/Fletch_Game/pull/68

- Arrow Out source PR #68 is merged; the central product-sync workflow must publish the updated `gh-pages` site copy before the central responsive regression can confirm the production route. The GoGo source PR remains open pending its latest CI.


## Sarkari Sarthi mobile and homepage SEO fix (2026-11-27)
- Source repository PR #252 was squash-merged into `parya5103/Sarkari-Sarthi` main (merge commit `c352a2f9fa70964b9fce1118553f8447542bf78f`).
- Fixes off-canvas navigation horizontal overflow by clipping translated mobile drawer overflow at the root viewport, including a fallback for browsers without `overflow-x: clip`.
- Aligns homepage document language to `en-IN`, adds explicit `index,follow` robots and `og:locale=en_IN`, and connects the Sarkari Sarthi WebSite schema to GoGo Company publisher and parent WebSite entities.
- Does not alter job facts, JobPosting schema eligibility, expiry logic, verification labels or sitemap policy.
- Central sync reads Sarkari Sarthi from its `gh-pages` branch; the merged main-branch changes become live only after the Sarkari publishing workflow updates `gh-pages` and the central `sync-products.yml` workflow copies it to GoGo Company. The sync schedule is 06:15 IST after the product's 05:00 IST publishing run.
- No CI run was returned for PR #252 by the connected workflow-run lookup. The change is merged, but live responsive confirmation is still pending the product publish and central responsive regression.


## Follow-up CI evidence and source fixes (2026-11-27 23:50 IST)
- PR #168 head commit `d549bc1b26fcc086e464b86817fa267724c610aa` was checked against GitHub Actions. Security scan and CodeQL passed; SEO validation, CI Tests, Build frontend performance assets, and Responsive regression failed.
- The SEO validator itself reports 98 checks passed and only one failure: Arrow Out guide links still resolve incorrectly in the central synced copy. Source fix Fletch_Game PR #68 is merged; central product sync must run before this copy changes.
- CI Tests log states all 52 test suites passed, but the overall job still fails because the same SEO regression command exits non-zero. Do not report the overall workflow as green.
- Responsive regression found horizontal overflow on `/sarkari-sarthi/` at 390px (document width 413px) and 430px (document width 433px). The offender is the closed fixed `#navMenu` drawer positioned outside the viewport.
- New Sarkari Sarthi source PR #253 changes the closed mobile drawer to `display:none`, restores `display:flex` only for `.active`, and constrains drawer width to viewport minus 24px. This avoids relying on root clipping alone. PR: https://github.com/parya5103/Sarkari-Sarthi/pull/253
- PR #253 is open; its CodeQL, security scan and scheduled publishing workflows were in progress at last inspection. Do not merge until applicable checks complete. After merge, run the Sarkari publishing workflow, then central product sync, then rerun responsive regression.
- PR #168 remains open and must not be merged until all required CI checks pass. Its new root sitemap validator still needs a green CI run after product source fixes sync.


## Follow-up: Sarkari Sarthi PR #253 merged; product publishing/sync pending (2026-11-27)
- Sarkari Sarthi PR #253 was squash-merged after its PR checks completed successfully: CodeQL, Security scan, and the PR-triggered Daily Job Fetch and Deploy workflow's test job all passed. Merge commit: `1ff5a64e0733d545d486d18fbd7f0b2f418b9201`.
- Source change in `style.css`: the closed mobile navigation drawer uses `display:none`; `.nav-menu.active` restores `display:flex`; width is capped at `min(280px, calc(100vw - 24px))`. Homepage metadata/schema changes from PR #252 remain in place.
- The PR-triggered Daily Job Fetch and Deploy run did not publish: its `fetch-and-deploy` and health-check jobs were skipped because the run was a `pull_request` event. A later main-branch publish has now updated Sarkari Sarthi `gh-pages`; verified published `style.css` blob: `b7e6953edcb6faad2bb40ea180ad5ece5299c7bc`, and the mobile `.nav-menu` rule now uses `display:none` while `.nav-menu.active` restores `display:flex`.
- GoGo `sync-products.yml` reads Sarkari Sarthi from `gh-pages` and Arrow Out from Fletch_Game `main`. Its schedule is 06:15 IST. At 00:00 IST on 2026-11-28, the central sync had not yet been verified; wait for or manually dispatch the next sync, then rerun the responsive regression.
- PR #168 latest head at inspection: `6257f414f368bacdd85379208a0d1ad66443dd23`. Security scan and CodeQL passed; SEO validation, CI Tests, Build frontend performance assets, and Responsive regression failed.
- SEO validation: 98 checks passed; the sole failure is the stale central Arrow Out guide copy, which still has `privacy.html` / `contact.html` links instead of the source-fixed `../privacy.html` / `../contact.html`. Arrow Out source PR #68 is merged; central sync remains required.
- CI Tests: the suite fails on that same SEO regression check; the log also shows a Vite dependency-scan warning, but the fatal assertion is the stale Arrow Out guide link. Do not treat the warning as the root failure.
- Responsive regression: the checked-in central Sarkari copy still had the old fixed off-canvas drawer. At 390px, `#navMenu` extended to x=657 (document scroll width 413px); at 430px it extended to x=710 (document scroll width 433px). This is expected to clear only after the new Sarkari `gh-pages` publication and GoGo product sync.
- Frontend performance build itself succeeded; its subsequent regression-suite step failed on the same Arrow Out SEO assertion.
- PR #168 must remain unmerged until the current source-publish/sync sequence completes and all required checks pass. Do not hand-edit the synced `arrowout/` or `sarkari-sarthi/` directories to mask stale product sources.


## Product sync regression repair (2026-11-28)
- CI had been testing stale copies in the GoGo PR branch even though the source repositories already contained the fixes.
- Refreshed `sarkari-sarthi/style.css` from the published `gh-pages` branch of `parya5103/Sarkari-Sarthi`; the closed mobile drawer now uses `display:none` and the active drawer explicitly uses `display:flex` with a viewport-bounded width.
- Refreshed `arrowout/guide/index.html` from `main` of `parya5103/Fletch_Game`; privacy/contact links now resolve to `/arrowout/privacy.html` and `/arrowout/contact.html`.
- These are source-synchronized copies, not independent product edits. The normal `Sync product apps` workflow remains the canonical publisher after merge.


## Mobile overflow follow-up (2026-11-28)
- Latest PR #168 responsive run (46050545266) still fails on the Sarkari Sarthi route: at 390px the document scroll width is 413px; at 430px it is 433px. The report lists no individual overflowing element, so the exact layout contributor is not yet isolated.
- Added horizontal overflow containment to the authoritative Sarkari Sarthi gh-pages stylesheet (body overflow-x: clip with a hidden fallback for browsers without clip) in commit 874059752a1483ffcbc9aca3cb7d454ae18e4b87.
- Synced the GoGo PR branch copy to this source change. Rerun responsive regression at 320/360/390/430px before considering the fix verified. Do not merge PR #168 while the regression check is red.


## PR #168 merged and post-merge verification (2026-11-28)
- PR #168 (`SEO: add root sitemap integrity validation`) was merged by the repository owner into `main` at merge commit `52a2d3d7744b2a6859758cadf1251f0057d9fb3a`. The earlier pre-merge instructions in this file are superseded by this merge record.
- Confirmed on the default `main` branch that `sarkari-sarthi/style.css` includes the horizontal overflow containment (`overflow-x: clip` with fallback), and the root sitemap integrity validator and its test integration are merged.
- Post-merge checks observed: SEO validation passed; frontend performance asset build passed; CI Tests passed; Security scan passed (Trivy and Gitleaks jobs); Scorecard passed. CodeQL, Responsive regression, and Lighthouse were still in progress at last check. Do not mark these three green until their completed conclusions are fetched.
- GitHub Pages build and deployment for the merge completed successfully (run 46052316284). This confirms deployment workflow success, not a live-browser verification of every route or Google indexing.
- Follow up after outstanding checks: inspect responsive report at 320/360/390/430px; if it fails, fix the actual offender rather than relying only on page-level overflow clipping. Review Lighthouse metrics and remediate any regressions. Then continue the priority roadmap: PikaNews crawl/indexability and original editorial value, Sarkari Sarthi source verification/expiry/schema, then game landing-page search intent.


## PR #168 post-merge verification (2026-11-28)
- PR #168 merged to main as `52a2d3d7744b2a6859758cadf1251f0057d9fb3a`; GitHub Pages deployment completed successfully.
- The post-merge main run on commit `5ca30fd7003c53cf9de37051858efeb87849046b` passed CI Tests, SEO validation, Build frontend performance assets, Responsive regression, Lighthouse, CodeQL, Security scan, and Scorecard supply-chain security.
- Responsive regression now passes after the Sarkari Sarthi source CSS overflow-containment update; the authoritative source is `parya5103/Sarkari-Sarthi` branch `gh-pages`.
- PikaNews source main advanced to `fd02adedbe` (2026-11-27 17:33 UTC) after the last central PikaNews sync commit `84821f71f2` (14:55 UTC). The current upstream sitemap lists `entertainment.html`, while the central copy still lists `technology.html`; this is a stale product-sync copy, not a sitemap validator failure.
- Triggered the existing PikaNews immediate-refresh path by updating the workflow trigger comment in `.github/workflows/sync-pikanews.yml` (commit `00757474a55539a06a6fe32dea927faae90b537f`). The workflow verifies source/central sitemap equality and homepage robots/canonical tags before publishing. Confirm its run and deployment before treating PikaNews as fully synced.
- Aggregated third-party article pages remain noindex; the News sitemap is intentionally empty until reviewed, substantial original PikaNews editorial qualifies. Do not index thin aggregated story pages just to increase URL count.


## PikaNews sync and GSC follow-up (2026-11-28)
- Immediate PikaNews refresh workflow run `46052713334` completed successfully, including source checkout, rsync publication, persistent SEO enhancements, Google News sitemap regeneration, sitemap/metadata validation, PSEO hub refresh, IndexNow ping, commit, and GoGo notification.
- Central sync commit: `62693f24787a62bd66d227f19f6a9226c5ffb3ca`. Verified the published `pikanews/sitemap.xml` is byte-for-byte equal to the upstream `PikaNews/frontend/sitemap.xml`; homepage has `index,follow` and canonical `https://gogocompany.in/pikanews/`.
- The post-sync GitHub Pages deployment for commit `62693f24787a62bd66d227f19f6a9226c5ffb3ca` was still pending at the last check; do not claim the newly synced PikaNews content is live until that run succeeds.
- PikaNews collector stats at `2026-11-27T17:32:59Z`: 395 fetched, 122 new, 273 duplicates, 1 source error, 10 articles without valid publication dates, 0 expired. Next data-quality follow-up: identify the failed source and inspect date parsing/feeds for the 10 undated records; never fabricate publication dates.
- PikaNews indexing policy remains intentional: aggregator article pages are noindex; News sitemap remains empty until reviewed, substantial original editorial meets the publisher/author/content gate. Do not index RSS excerpts to inflate indexed URL count.
- SMEPost Search Console property `sc-domain:gogocompany.in` currently grants only `free_recent_three_days` access (no comparison period); latest finalized window returned was 2026-11-22 through 2026-11-24. Sample observations: PikaNews homepage 7 impressions/0 clicks/avg position 9.43; GoGo homepage 6/0/8.50; canonical About page 5/0/5.20; MP Govt Jobs hub 17/0/20.88. These are small-sample observations, not trend conclusions.
- The MP Government Jobs page is a curated official-portal directory, not a programmatic live-vacancy hub. Its source `gh-pages` page correctly uses `index,follow`, a self-canonical URL and a sitemap entry; it is suitable for indexing as an informational directory. Individual job records still require the strict official-verification gate. Old `/about.html` impressions appear to be a legacy redirect; canonical About page is `/about/`.
- GSC Wizard tools are unavailable because that account has no active subscription; SMEPost free access is limited to the latest three settled days. A 28-day comparative SEO report requires restored longer-range Search Console access.


## GitHub write access recheck (2026-11-28)
- The GitHub App installation `179799567` now has repository selection `all`; `parya5103/gogo-website` reports `push: true`, `maintain: true`, and `admin: true` for the connected identity. The earlier 403 write-access blocker is no longer present for this repository.
- Continue changes on a dedicated branch and open PRs; do not push unreviewed product or SEO changes directly to `main`.


## Product SEO follow-up PRs (2026-11-28)
- GitHub write access restored and verified across `gogo-website`, `PikaNews`, `Sarkari-Sarthi`, `Fletch_Game`, and `crystal-quest-web`. The GoGo knowledge update was committed as `64af85ebf3926b262e42c2c2632a97b66acd7a07`.
- PikaNews PR #99 (`parya5103/PikaNews`): moves the existing 30-minute scheduled collector from :00/:30 to :07/:37 to reduce schedule contention. CI, CodeQL and Security scan passed on head `236f7e2d70557a8017e8fd1d69bc7da2a08147b4`. The PR remains open; do not claim schedule reliability until post-merge scheduled-run cadence is observed.
- Sarkari Sarthi PR #255 (`parya5103/Sarkari-Sarthi`): adds a Madhya Pradesh official recruitment portal directory, links it from the verification guide, adds sitemap support driven by the visible Updated date, and updates source knowledge/agent notes. The initial sitemap regression test failed as expected before implementation; it passed on the next workflow run. JavaScript tests and remaining checks must finish before merge. The PR remains open.
- Latest Sarkari manifest snapshot checked 2026-11-28: 324 records (281 active, 43 expired); verification labels 238 secondary_source_only, 42 needs_review, 1 official_verified, 43 expired. Sources: 310 allgovernmentjobs.in and 14 Employment News. Do not market these as 281 officially verified active vacancies.
- The latest Sarkari source report showed Employment News fetch timeout. NCS is dynamic and the government-vacancies page returned 502 during direct retrieval; no NCS scraper was added. Continue to respect robots.txt and only automate stable, permitted official endpoints.
- Source PRs must merge and their respective main-to-pages/central-sync workflows must succeed before GoGo central copies are treated as live. Do not merge without owner approval.


## Product SEO status recheck (2026-11-28)

- Sarkari Sarthi's default branch now contains `mp-government-jobs.html`; it is a source-first directory, not a live vacancy list. It distinguishes recruitment authorities from application facilitators and does not emit JobPosting schema. PR #255 is confirmed merged; default-branch source confirms the page is present. The CodeQL run `46060061040` completed successfully, as did the previously checked Python/JavaScript, Security and deploy checks on the proposed head.
- PikaNews' default-branch collector workflow now contains `cron: '7,37 * * * *'`. CI, CodeQL and Security scan passed on head `236f7e2d70557a8017e8fd1d69bc7da2a08147b4`; PR #99 is confirmed merged. This change reduces schedule contention but does not prove GitHub will deliver every scheduled run; observe run timestamps over multiple days.
- PikaNews sitemap audit: committed regular sitemap contains 10 URLs (homepage, three quality-qualified topic hubs and six static trust/legal pages); News sitemap is empty because there is no reviewed original editorial item meeting the author/content/review/date gate. This is intentional, not a sitemap failure. Aggregated third-party article pages remain noindex and excluded.
- GoGo root `robots.txt` allows crawling and advertises the PikaNews sitemap. PikaNews homepage is explicitly `index,follow` with the correct canonical URL. Search-engine snippets are not authoritative for source markup; direct source inspection confirmed the Editorial & Corrections Policy HTML is correctly structured.
- Sarkari source manifest still has 324 records (281 marked active, 43 expired) with 238 `secondary_source_only`, 42 `needs_review`, 1 `official_verified` and 43 expired labels. Do not describe the 281 active records as officially verified vacancies.
- Historical snapshot: PR #254 was still open when this note was written. It was later superseded by merged PR #256 (merge `f456d01262534029e032b19d3b1fce5727e576b9`) and subsequently merged itself as `6644da18840985940665575cdbcf183ef0caa373`; do not treat this old open-PR status as current.
- Next follow-up: monitor PikaNews scheduled-run cadence, inspect the 10 undated/invalid-date feed records from the latest collector audit without inventing dates, and validate central product sync + published sitemap before claiming every source change is live.


- Historical snapshot: PR #254 head `b4a53d972f00feb3804e784e4455257adb1dac55` proposed the body-level clip declaration. PR #256 subsequently merged the same required behavior plus the unsupported-browser fallback. PR #254 later merged after its source checks; the current stylesheet has one body-level clip declaration, not duplicate rules.


## Follow-up verification — 2026-11-28 (continued)
- Sarkari Sarthi PR #255 is closed and its MP Government Jobs directory is present on default-branch `main`; latest source workflow checks on head `90dd28fbd68e62db9705cf8ad117076859848e22` completed successfully for Daily Job Fetch and Deploy, Security scan and CodeQL.
- PikaNews PR #99 is closed; the default-branch collector cron is `7,37 * * * *`. PikaNews PR #100 records the verified sitemap and indexation audit; its CI, CodeQL and Security scan all passed on head `d69429d540a9f5df3a4bb1d7e498864fdd7aa5af`. The News sitemap remains empty by design until reviewed original editorial qualifies.
- Historical snapshot: the clean replacement PR #256 was opened from current main at head `9eb7cc88107a0a62a369a614a0cb2bd3b805ad23`; it later merged as `f456d01262534029e032b19d3b1fce5727e576b9`. Its source and fallback fix are already part of the final published stylesheet.
- Historical owner-approval note for the then-open alternatives; superseded by the subsequent merges of PR #256 and PR #254.
- Current known remaining product follow-ups: monitor PikaNews scheduled-run cadence over several days; investigate failed/undated feeds without inventing dates; verify central GoGo sync after source PRs are merged; rerun Sarkari Sarthi responsive checks at 320/360/390/430px and tablet after publish.


- Latest finalized Search Console page-level sample (2026-11-23..2026-11-25; free three-day window only): legacy `/about.html` received 33 impressions and 1 click (3.03% CTR, avg position 8.0); canonical `/about/` received 5 impressions and 0 clicks (avg position 5.2); homepage received 19 impressions and 0 clicks (avg position 7.53). Brand query `gogo company` appeared on both legacy About (5 impressions, position 5.2) and homepage (8 impressions, position 4.13). This is a tiny sample, not proof of harmful cannibalization; the legacy URL remains noindex/canonical redirect. PR #171 consolidates internal links to `/about/` rather than changing page intent or claiming a ranking lift.


## Final check verification and latest GSC opportunities (2026-11-28)
- GoGo PR #171 head `ae262dda23743de11510c5d53b2e74d7016f0e87`: CI Tests, SEO validation, frontend performance asset build, Security scan, CodeQL and Responsive regression all completed successfully. The responsive matrix is green for the test workflow; the PR remains open and unmerged.
- Historical verification snapshot: PR #256's Daily Job Fetch and Deploy, Security scan and CodeQL passed before merge. It subsequently merged as `f456d01262534029e032b19d3b1fce5727e576b9`; PR #254 later merged as well. The current source publication and responsive results are recorded in the authoritative 2026-11-30 status above.
- PikaNews PR #100 head `d69429d540a9f5df3a4bb1d7e498864fdd7aa5af`: CI, Security scan and CodeQL all completed successfully. PR remains open and unmerged.
- GoGo PR #170 documentation head `48f4ae44cbb5131120ec9face685308335ff88d8`: CI Tests, Security scan, CodeQL and Responsive regression all completed successfully. This update is being recorded on its existing docs branch.
- Latest SMEPost GSC opportunity response for `sc-domain:gogocompany.in` is restricted to the finalized three-day window 2026-11-23..2026-11-25; no comparison period is available. Homepage: 19 impressions, 0 clicks, average position 7.53 (low-CTR candidate); `/sarkari-sarthi/mp-govt-jobs/`: 17 impressions, 0 clicks, avg position 20.24; `/pikanews/`: 8 impressions, 0 clicks, avg position 9.63; query `gogo`: 6 impressions, 0 clicks, avg position 8.33; query `gogo company`: homepage and legacy `/about.html` both surfaced, with 9 homepage impressions at avg position 3.78 and related rows showing 8 homepage impressions / 5 legacy impressions. These tiny samples identify inspection candidates only; they are not evidence of a trend or proven cannibalization.
- The homepage title is `GoGo Company | Browser Games, AI & Digital Media` and its meta description is 134 characters, within the existing validator's 70–155 character range. Avoid changing snippets solely on this three-day sample. PR #171 fixes the concrete internal-link inconsistency by pointing shared navigation and hero links to canonical `/about/`.
- The MP Government Jobs portal directory is an informational source-first guide (not a live vacancy list); source `gh-pages` confirms `index,follow`, self-canonical URL and a sitemap entry. It is appropriate to index this curated directory, while individual job records still require the strict official-verification gate. Do not imply the 281 active Sarkari records are officially verified.
- GSC access mode remains `free_recent_three_days`; a 28/90-day comparison is not available. No ranking or traffic uplift is claimed.


## Live production and scheduled workflow recheck (2026-11-28)
- Live fetch confirmed GoGo homepage and PikaNews homepage return content with their intended canonical URLs and indexable robots directives. PikaNews clearly identifies itself as a publisher-attributed discovery feed and explains source responsibility, limitations and correction/removal process.
- The MP Government Jobs page exists in both `parya5103/Sarkari-Sarthi` `main` and `gh-pages` with the same blob SHA `557bce42f2cdc4afb9a8e117d504a02b8e4fc618`. However, `parya5103/gogo-website` main does not yet contain `sarkari-sarthi/mp-government-jobs.html`, and the live URL currently returns HTTP 404. This isolates the gap to central product sync / deployment, not the Sarkari source publication. The Sync product apps workflow page most recently showed run #60 scheduled on 2026-11-27 as successful; a post-source-merge central sync and live 200 check remain required.
- PikaNews scheduled collector history now shows scheduled run #112 on 2026-11-28 completed successfully; runs #110 and #108 on 2026-11-27 also succeeded. Runs #105 and #104 failed on 2026-11-27 before subsequent successful runs. The collector is active, but do not claim perfect 30-minute reliability; continue monitoring run timestamps and failures.
- GoGo PR #170 updated head `af13898510c5e791359acb69ec29d0f43d54a79a`: CI Tests, Security scan (Trivy + Gitleaks), CodeQL and Responsive regression all completed successfully.
- No PR was merged and no live deployment was initiated during this check.


## Central sync regression guard PR (2026-11-28)
- GoGo PR #172 (`fix/verify-sarkari-mp-jobs-sync`) adds explicit workflow checks that the MP Government Jobs directory exists in the Sarkari `gh-pages` checkout, survives rsync into the GoGo central copy, and is present in the copied Sarkari sitemap.
- This guard addresses the observed source-to-central gap: the source page and sitemap entry exist, but the central copy/live URL were absent/404 at the time of audit. It will prevent a future sync run from silently publishing without the directory.
- PR #172 is open and its head is one commit ahead of main with no divergence; checks are pending. It does not itself trigger a deployment or sync run.
- GoGo PR #170 latest head `bc70526b3a3b442d3c2244e62d7af41a3687ba4a`: CI Tests, Security scan, CodeQL and Responsive regression all passed.
- The GoGo responsive regression completed successfully on the docs branch; all listed steps, including route viewport audit and report upload, passed.
- Historical snapshot superseded: GoGo PR #171 and Sarkari PR #256 were subsequently merged. See the authoritative status at the top of this file.


## PikaNews collector failed-run root cause (2026-11-28)
- Investigated scheduled collector failures #104 (2026-11-26) and #105 (2026-11-27) from their actual GitHub Actions logs. Both failed in the pre-collection pytest step: one test still required the exact literal `noindex,follow` on `world.html` and `science.html`, while the page templates already emitted an explicit robots meta with `index,follow`. The run reported 1 failed and 165 passed; no collector/network exception was shown because collection did not proceed.
- The current main-branch test has been corrected to assert that the pages carry explicit robots metadata, rather than hard-coding the stale noindex directive. Scheduled runs #108, #110 and #112 subsequently completed successfully, confirming the collector resumed after the test fix.
- This is a resolved test-expectation regression, not evidence of an RSS provider outage. Continue observing future scheduled runs for independent fetch failures.


## Final follow-up after PR #172 checks (2026-11-28)
- GoGo PR #170 latest head `d10998abe61a6f483e8012af8c5d0327e40db464`: CI Tests, Security scan, CodeQL and Responsive regression are all complete with success. The responsive viewport audit and report upload completed successfully.
- GoGo PR #172 latest head `7d275d4c7287824090bf25eb62f6a36f864d5485`: CI Tests, Security scan, CodeQL and Responsive regression are all complete with success. Its sync guard checks source page, central destination page, and canonical sitemap URL.
- Historical verification snapshot: PR #256's Daily Job Fetch and Deploy, Security scan and CodeQL passed before merge. It subsequently merged as `f456d01262534029e032b19d3b1fce5727e576b9`; PR #254 later merged as well. The current source publication and responsive results are recorded in the authoritative 2026-11-30 status above.
- PikaNews PR #100 head `d69429d540a9f5df3a4bb1d7e498864fdd7aa5af`: CI, Security scan and CodeQL all complete with success.
- Live MP Government Jobs URL was rechecked and still returned 404 before any merge/deployment. It must be rechecked after the approved PR #172 change is integrated and the product sync workflow completes.


## Post-merge product sync and live verification (2026-11-29)
- The following previously approved PRs were merged at the time of this snapshot: GoGo #170, #171 and #172; Sarkari Sarthi #256; PikaNews #100. Later merges are recorded in the authoritative section at the top.
- GoGo product sync run #46125869703 completed successfully after the Sarkari Sarthi source update. The MP Government Jobs source-first directory was confirmed live at https://gogocompany.in/sarkari-sarthi/mp-government-jobs.html with HTTP content, title/description, index,follow and a self-canonical URL. The page is an official recruitment-portal directory, not a live vacancy feed.
- GoGo Pages deployment run #46152850865 completed successfully on 2026-11-28 for commit b849685296d1184def0f8596affb254b2810fc48.
- Post-sync responsive regression succeeded on GoGo PR #173 at head `226b5f278cb74e6f690ebba0aaedc4a983a2d549` (workflow run 46181750496; report artifact uploaded). CI Tests, Security scan and CodeQL also passed on that head. Subsequent central-title/sync-guard commits were added to the same PR, so their checks must finish before merge.
- The authoritative responsive workflow is .github/workflows/responsive-regression.yml (workflow ID 420018949). The latest completed responsive job succeeded after product sync; the report artifact is attached to workflow run 46181750496.
- PikaNews scheduled collector cadence remains a monitoring item: the :07/:37 schedule is in place and several recent runs succeeded, but occasional historical failures mean do not promise every scheduled run will execute or every feed will refresh successfully.
- The connected GSC Wizard tools returned `payment_required` during a follow-up sitemap/URL inspection call because the trial has ended. Earlier OpenSEO connected-property read access still returned 28-day performance and URL inspection results in this session. Do not keep retrying GSC Wizard until its subscription is restored.
- Google URL Inspection: homepage, `/ai/` and `/pikanews/` were `Submitted and indexed` with matching Google/user canonicals. The new `/sarkari-sarthi/mp-government-jobs.html` URL was `URL is unknown to Google` despite being in the sitemap. The old `/sarkari-sarthi/mp-govt-jobs/` route is currently live with `noindex,follow`, self-canonical and an empty ItemList (0 items); Google's last crawl was 2026-11-17, so its still-indexed GSC state is stale. `/about.html` is also still shown as indexed with Google-selected self-canonical from its 2026-11-17 crawl, while the current live HTML has `noindex,follow`, canonical `/about/` and a meta-refresh. Current product guide source links to `/about/`; wait for Google to recrawl before changing redirect behavior.
- Sarkari Sarthi PR #257 was merged as commit `51d79ab831f95b3835d08bf50f524940cc0263cc`. The source `gh-pages` copy was verified with the 47-character title `MP Govt Jobs: Official Portals | Sarkari Sarthi`. Its main-branch Pages build, Lighthouse, Security scan and Scorecard passed; CodeQL and Daily Job Fetch and Deploy were still running at the last poll. GoGo central copy and a sync-workflow title-consistency guard are now staged in GoGo PR #173. GoGo sync-products runs daily at 00:45 UTC (06:15 IST); verify the next run after PR #173 merges.
- GSC finalized 28-day sample (2026-10-29 to 2026-11-25, Search Console Pacific dates) was retrieved: page rows total 4 clicks across 29 returned URLs. Homepage: 98 impressions / 2 clicks / avg position 6.6; legacy /about.html: 81 / 1 / 7.2; canonical /about/: 26 / 1 / 6.7; PikaNews homepage: 26 / 0 / 9.7; Sarkari Sarthi root: 16 / 0 / 18.8; AI hub: 1 / 0 / 10.0; old /sarkari-sarthi/mp-govt-jobs/: 30 / 0 / 23.9. Query rows returned only one click for `gogo company` (29 impressions, avg position 4.3); query and page totals need not reconcile because anonymized/omitted query rows are possible. No evidence of non-brand clicks in the returned query rows. Do not claim meaningful organic growth yet.


## GA4 measurement audit (2026-11-29)
- The GoGo OpenSEO project currently selects GA4 property `properties/564793584` named `gen-lang-client-0566323659`; its only web stream is named `ai-studio-applet-webapp`, has no default URI, and its measurement ID is `G-TS7CZ72N4T`. Measurement health reports `enhanced_measurement_disabled` and `site_search_measurement_disabled`.
- For 2026-10-29 through 2026-11-25, GA4 returned no organic overview values and zero organic landing-page rows. This is a measurement/property configuration gap, not proof that organic visitors were zero.
- Another connected GA4 property named `gogo-backend-1ed51` (`properties/563258641`) is available but not selected. Do not change the project's GA4 binding without owner confirmation; confirm that this property actually tracks gogocompany.in before switching.
- PikaNews collector runs #46177932868, #46137035382, #46112865805, #46098875656 and #46060757835 all succeeded in the latest inspected history; earlier failures still mean cadence should be monitored rather than guaranteed.

## AI hub SEO regression root-cause repair (2026-11-30)
- Live fetch after PR #173 deployment confirmed the AI hub's visible title/description were concise, while the checked-in `main` source HTML and generator template still contained the older 180-character description. This was a source/output mismatch; the available run evidence does not establish that a particular successful refresh reintroduced the long text. Because the scheduled workflow generates `ai/index.html` from `scripts/update-ai-hub.py`, the durable repair must update the template as well as the generated page.
- The generator template and generated page now use the concise 157-character description, and `scripts/test-ai-hub.py` enforces a 70–160 character meta description. This keeps future scheduled refreshes aligned with the validated SEO limit.
- The latest AI refresh run #46259976800 (2026-11-29 12:00 UTC) and Pages deployment run #46259993415 both succeeded; the live AI page fetch shows the concise description. The source generator correction is included in this PR, and the generated HTML is aligned; the next scheduled refresh should preserve the concise description.
- Sarkari Sarthi PR #257 and GoGo PR #173 are merged. Source and central MP Government Jobs titles now match at 47 characters; live GoGo page title was verified. The sync-products workflow had a transient failure at run #46183902713 during concurrent commits, then a successful run #46240326259; keep monitoring future runs.
- The prior OpenSEO audit is a capped sample, not a full-site audit: 50 pages crawled and 96 additional discovered URLs not crawled (146 URLs total in that audit). The verified summary reports 18 findings: 16 intentional noindex cases, one canonical alias and one crawl-cap limitation. The AI hub meta description and MP Government Jobs directory title warnings were corrected. Lighthouse was unavailable due insufficient credits, so no new performance/CWV score is claimed.
- Noindex PikaNews latest, trending and search pages, non-qualifying category hubs, and duplicate canonical aliases should not be made indexable just to reduce audit counts. Quality-gated category hubs (for example World and Science) may be indexable when they meet the freshness, excerpt-depth and publisher-diversity thresholds. The next quality improvement should be original editorial material before reconsidering indexing.
- Measurement remains a blocker for reliable growth decisions: GA4 selected property/stream mismatch was observed, and the connected GSC Wizard trial returned payment_required. Do not change GA4 property binding or claim organic growth without valid, correctly scoped analytics.

- SEO validation test failure root cause was a stale hard-coded expectation, not an unsafe indexation regression: IHMCT Kovalam record `en_214e74070f15cf22b137f10a8019fbe1` had since been enriched with official notification/application URLs, complete vacancy/qualification/location facts, a substantial description and a verified current deadline. Both source and central policy therefore correctly rendered it indexable with JobPosting schema and included it in sitemap. The other fixture `en_e720d528a5699f9ac7d3cf27f799ce9c` remains thin/unverified and correctly noindex. Regression test now distinguishes these states and protects both outcomes.

## Search Console CTR improvement round (2026-12-05)
- User-provided Search Console ZIP export: Filters.csv says Last 3 months, but Chart.csv contains 32 daily rows (2026-11-02 through 2026-12-03). Do not describe it as a complete three-month series.
- Chart/Country/Device totals: 9 clicks / 706 impressions / about 1.27% CTR. India: 9 clicks / 582 impressions / 1.55% CTR. Device split: mobile 7/501 (1.40% CTR, avg position 8.80); desktop 2/201 (1.00%, avg position 16.71).
- Query export is partial: returned rows total 350 impressions. gogo: 133 impressions / 0 clicks / avg position 7.26; gogo company: 64 / 2 / 4.58; go company: 27 / 0 / 8.48; pikanews: 16 / 0 / 6.69. Do not infer complete query totals from the visible rows.
- Page rows: homepage 291 impressions / 3 clicks / avg position 7.54; legacy /about.html 197 / 2 / 9.74 (current route is noindex redirect to /about/, so treat as stale legacy-URL visibility); PikaNews 30 / 0 / 9.33; Arrow Out guide 27 / 0 / 9.19; Crystal Quest strategy 7 / 0 / 9.57; MP Govt Jobs landing page 39 / 0 / 26.82 (currently noindex because its live listing set is empty).
- GoGo PR #194 merged: https://github.com/parya5103/gogo-website/pull/194 . It clarified homepage brand title/description, updated PikaNews title/description/social metadata, updated Arrow Out guide title/description for observed game-tips intent, added regression assertions and recorded the GSC evidence in docs/SEO_GROWTH_PLAN_DEC_2026.md.
- CI initially exposed a brittle homepage-title assertion. The assertion was made tolerant of the established brand-title variants; the final PR head checks passed. PR #194 merge commit: 5a1adcfba52fb83bfc88381e42138bac4328a20f.
- Post-merge main workflows all passed on main SHA 62b20cc05f6d54098afc016eb9be24aeaf632ae4: CI Tests, SEO validation, frontend build/performance, responsive regression, Lighthouse, Trivy, Gitleaks, CodeQL, Scorecard, and GitHub Pages build/deployment.
- Confirmed main source/output titles: homepage GoGo Company India | Browser Games, AI & Digital Media; PikaNews PikaNews: Global News Headlines, Tech, AI & Gaming; Arrow Out guide Arrow Out Game Tips & Guide: Solve Tap-Away Puzzles. Live deployment workflow succeeded; direct public-page fetch through the web reader was inaccessible, so do not claim an independent live HTML verification.
- Do not attribute click growth to this change yet. Allow recrawl, then compare equivalent Search Console date windows. Continue content-quality work before expanding indexation: PikaNews needs reviewed original editorial (its News sitemap is intentionally empty until qualifying editorial exists); Arrow Out and Crystal Quest already have detailed gameplay/strategy guides. Keep empty MP jobs page noindex until verified live records exist.


## PikaNews original reader-guide publication (2026-12-05)
- Added original evergreen guide in the PikaNews source repository: `frontend/verify-news-online-india.html`, canonical URL `https://gogocompany.in/pikanews/verify-news-online-india.html`.
- Guide covers original-publisher checks, distinguishing claims from commentary, primary-source verification for government/job/exam notices, independent corroboration, reverse-image/video context, dates/statistics and safe sharing. It clearly states that PikaNews is an automated news-discovery/aggregation service and does not independently verify every linked story.
- External references are scoped carefully: PIB Fact Check is described as handling claims within the Union Government remit, not all topics or opinions; Google Fact Check Explorer is described as a search resource, not proof that an unlisted claim is false.
- Linked from the PikaNews homepage reader-guidance section and footer; included in the regular XML sitemap only. It is intentionally not marked NewsArticle and not added to the Google News sitemap because it is evergreen reader guidance, not a timely original news report.
- Source PR #113 merged: https://github.com/parya5103/PikaNews/pull/113 . Merge commit: `fbaa657dc513f593d080473514f7f2765ce9d17c`. The source sitemap artifact was subsequently updated in commit `fdc6bd61361d3a7266d9ba790077ecea1f30b86f` so the committed sitemap includes the new canonical URL.
- PR validation initially caught two issues: the new regression asserted generated sitemap output in a test that runs before generation, and an existing topic-hub sitemap fixture was dated 2026-11-22 (stale relative to the 2026-12-05 run). Both were fixed. Final PR checks: 194 tests passed; homepage SEO, CodeQL, Trivy, Gitleaks and analyze passed. Post-merge test run and homepage SEO also passed; post-merge Lighthouse/collector/other scans were still running at last inspection.
- Updated GoGo `.github/workflows/sync-pikanews.yml` to require the guide file, its canonical, homepage internal link and sitemap entry during publication. This workflow-file push is configured to trigger an immediate sync; it must still be checked for successful completion before claiming the guide is live on GoGo Pages.
- No organic traffic, indexing or ranking gain is claimed. After successful sync and recrawl, compare equivalent Search Console windows and inspect URL Inspection for the guide.


### PikaNews guide sync verification update (2026-12-05)
- GoGo sync workflow run `47552082167` completed successfully. The publish, SEO enhancements, News sitemap regeneration, new guide verification, programmatic hub generation and IndexNow steps all passed. The workflow committed the synced PikaNews content to GoGo main in commit `e11c157d80c10b4803db7cda3525c2703d8d1024` (sync commit abbreviated in its log as `e11c157`).
- Verified on GoGo main: `pikanews/verify-news-online-india.html` exists, its canonical is `https://gogocompany.in/pikanews/verify-news-online-india.html`, and `pikanews/sitemap.xml` contains the URL. PikaNews source main also contains the guide and sitemap entry after collector run.
- Post-merge PikaNews runs completed successfully: tests, collect-news, homepage SEO, analyze, Lighthouse, Trivy, Gitleaks and Scorecard. Source PR test suite: 194 passed, 1 existing pytest configuration warning.
- GoGo checks on the workflow-triggering commit completed successfully for CI Tests, responsive regression, Lighthouse, CodeQL, Scorecard, Trivy and Gitleaks; the Pages build/deploy check associated with that specific commit was cancelled, so do not claim a confirmed public deployment from that check. Direct URL access via the web reader was unavailable. Repository sync is verified; public-page availability/Google recrawl still needs a separate check.
- IndexNow accepted 10 changed URLs (HTTP 200). This is a notification acceptance, not proof of indexing or ranking changes.


## 2026-12-17 SEO traffic diagnosis and verified-job indexing fix

### Search Console evidence (direct GSC via OpenSEO, 2026-11-17 to 2026-12-14)
- The OpenSEO project is connected to `sc-domain:gogocompany.in`; direct Search Console reads use no credits. SMEPost's free endpoint only exposes a shorter recent window, so use direct GSC for 28-day analysis.
- Complete 28-day page aggregation: 1,748 impressions, 13 clicks, 0.74% CTR across 37 returned pages. GSC data ends 14 December because of reporting lag; a later dashboard view can show a few additional clicks.
- Trend split: 17–30 November had 378 impressions / 3 clicks (0.79% CTR); 1–14 December had 1,281 impressions / 10 clicks (0.78% CTR). Visibility and clicks increased sharply in the latest 14 days, while CTR stayed flat; continue improving relevance and snippets rather than claiming a guaranteed uplift.
- Homepage: 928 impressions, 6 clicks, 0.65% CTR, average position 7.5.
- Arrow Out landing page: 32 impressions, 2 clicks, 6.25% CTR, average position 10.7. Arrow Out guide: 34 impressions, 0 clicks, average position 9.0. Visible query `arrow out game tips`: 4 impressions, average position 21.5.
- Sarkari Sarthi home: 46 impressions, 1 click, average position 19.3. MP jobs hub: 56 impressions, 0 clicks, average position 29.3; its current dynamic page is noindex because no matching live MP vacancies are available. The separate official-portals resource page `/sarkari-sarthi/mp-government-jobs.html` remains indexable.
- Crystal Quest landing, guide and strategy pages: 31 combined impressions, 0 clicks. PikaNews: 72 impressions, 0 clicks. AI hub: 12 impressions, 0 clicks.
- Brand queries dominate visible query rows: `gogo` (747 impressions in the unfiltered query report) and `gogo company` (119). Non-brand signals are weak: `mp govt job` (5 impressions, position 23.4), `government jobs in mp` (2 impressions, position 32), and `arrow out game tips` (4 impressions, position 21.5). OpenSEO's free suggested-keyword tool returned only brand-term opportunities. This is primarily a non-brand relevance/authority gap, not a basic sitemap/meta-tag failure.
- URL Inspection: homepage, About, Arrow Out, Arrow Out guide, Crystal Quest, Crystal Quest guide, Sarkari Sarthi home and PikaNews home are indexed. The new CSIR-IGIB detail URL is still unknown to Google even though it is now in the sitemap; allow recrawl and optionally request indexing in Search Console.
- Nov 28 OpenSEO crawl audit reached its 50-page limit (96 URLs not crawled). It found 16 noindex pages (mostly intentionally noindexed PikaNews search/feed/article pages and account pages) and one canonicalized PikaNews `index.html` alias; no critical missing-title/meta/duplicate-title issues were reported.
- A 3-month page sample (14 September–14 December) returned 16 clicks; the 28-day window is the primary baseline for current work.

### Sarkari Sarthi data quality and duplicate-indexing bug
- The central job manifest had 428 records: 319 marked active and 109 expired. Only 2 records were `official_verified`; only 3 had complete descriptions plus official notification and application URLs. The active count is not the number of SEO-ready vacancies.
- A duplicate ID `b379a4216642ed20155ffecdfb64f61e` (CSIR-IGIB Technician) appeared twice: the first record was `official_verified` and complete; the later record was `secondary_source_only`.
- The source detail-page generator kept the first record, but central SEO used a last-write-wins `Map`, so the later secondary row overrode the official row. Central incorrectly changed the page to `noindex` and removed it from the sitemap.
- Fixed in GoGo website PR #223: `buildJobRecordMap()` now prefers a currently indexable record for duplicate IDs and keeps the first record on equal indexability; added regression tests; restored the official CSIR-IGIB detail page and JobPosting JSON-LD; restored its sitemap URL; central sync now runs when the SEO policy files change.
- Central sync run `50075557803` completed successfully. Main branch now has the CSIR-IGIB page as `index,follow`, with JobPosting JSON-LD and the URL in the Sarkari sitemap. Google still needs to recrawl; do not claim a ranking or click increase yet.
- Upstream PR #276 is merged. It adds ID-based deduplication during `refresh_job_statuses()`, chooses official-backed records independent of input order, rewrites the canonical per-job JSON file, and updates the old IGIB-secondary-only test because the official 05/2026 notification and recruitment portal are verified. Python and JavaScript tests, CodeQL, Trivy and Gitleaks pass. Source fetch-and-deploy run `50077082687` completed successfully, published 436 unique rows (327 active, 109 expired), and passed the live health check. GoGo central sync run `50078499774` completed successfully. Central main now contains 436 unique rows (327 active, 109 expired), the CSIR-IGIB detail page is `index,follow` with JobPosting JSON-LD, and its URL is in the central sitemap. Google URL Inspection still reports `URL is unknown to Google`; the page is newly published and awaits recrawl. Inspection link: https://search.google.com/search-console/inspect?resource_id=sc-domain:gogocompany.in&id=-1SGTcWgWqTYc_RX156UeA&utm_medium=link&utm_source=api. Continue to keep genuinely unverified or incomplete vacancies out of JobPosting indexation.

### India keyword discovery (Google autocomplete; guest access, no volume metrics)
- Sarkari Sarthi opportunities to validate against actual official vacancies: `10th pass sarkari naukri 2026 last date`, `sarkari naukri 2026 vacancy 10th pass`, `12th pass government jobs 2026 vacancy`, `12th pass government jobs 2026 last date`, and `bina exam ke sarkari naukri 2026`. Publish only when current verified records support the page.
- Arrow Out intent: `tap away puzzle game online`, `arrow puzzle tap away game online free`, `arrow puzzle game online free without downloading`.
- Crystal Quest intent: `match 3 puzzle game online free`, `match 3 puzzle games free online no download`.
- Guest keyword suggestions provide autocomplete strings only when cached metrics are unavailable; do not invent search volumes or keyword difficulty.

### Next SEO priorities
1. Use the 28-day GSC baseline above to track non-brand queries and page CTR monthly; prioritize queries with impressions and average positions 8–30.
2. Continue increasing genuinely official, complete Sarkari Sarthi records. The 436 active/expired row count is not a verified-vacancy count; keep secondary and needs-review entries clearly labelled and out of JobPosting indexation.
3. Focus game SEO on the existing Arrow Out and Crystal Quest pages: improve the Arrow Out guide around the visible `arrow out game tips` query, add genuine gameplay imagery where available, and strengthen internal links. Avoid creating thin duplicate keyword pages.
4. PikaNews currently has 72 impressions and 0 clicks in the 28-day sample. To compete, publish original editorial analysis or explainers with clear authorship and source attribution; do not rely on more automated RSS excerpts.
5. Build relevant external discovery and legitimate links for the games and useful career guides. Technical SEO scores alone do not create search demand or authority.


## Verified SEO and product status — 26 December 2026

- Connected free Search Console view currently exposes only the latest three finalized days (21–23 Dec 2026), India/mobile, with no previous-period comparison. Homepage: 129 impressions, 1 click, average position 6.47. About: 170 impressions, 0 clicks, average position 6.67. The homepage query `gogo company` had 21 impressions / 1 click / position 4.05; `gogo` had 87 / 0 / 6.38. About appeared for `gogo` with 168 / 0 / 6.64 (query row; the page total was 170). This is a small recent sample, not a 28-day baseline or proof of ranking causality.
- Product-page slice in the same window: PikaNews 1 impression / 0 clicks for branded query `pikanews` (position 2); Arrow Out 2 / 0 for `gogo arrow game` (position 6.5); Sarkari Sarthi 2 / 0 for `sarkarisarthi` (position 5); Crystal Quest and the free-online-games hub had no rows. No meaningful non-brand traffic signal is established yet.
- GoGo PR #239 is merged. About title/H1 now lead with story/product intent and keep the brand at the end; social metadata was aligned and the About sitemap lastmod refreshed to 2026-12-26. The main-branch Pages deployment succeeded. Keep homepage as the primary brand-intent page; monitor the next 28-day GSC window rather than promising an immediate ranking change.
- GoGo PR #237 documents the current ad policy: Sarkari Sarthi listing and job-detail pages remain ad-free; GoGo informational placements and reviewed original PikaNews editorial pages follow their existing eligibility gates. PR #238 makes the optional PikaNews notification step best-effort so a post-publication notification rate limit does not misreport a successful content sync as a failed publication.
- PikaNews Science category contamination was fixed upstream and its post-merge collector regenerated the feed and static category page. The corrected Science page has no Bitcoin or Forza stories; both Bitcoin headlines are in Business and the Forza Horizon 6 guide is in Gaming. Do not manually edit the central `pikanews/` copy; verify the next `Sync PikaNews` workflow before claiming central propagation.
- VibeSEO keyword autocomplete/metrics are unavailable because the connected account has no active SEO plan. Do not invent search volumes or keyword difficulty. The free Search Console data is too small to support large-scale programmatic landing pages; avoid thin duplicate pages.
- PikaNews original article PR #102 ("How to evaluate an AI model release beyond the headline") remains an editorial draft, not approved for publication. Do not invent a byline or publish until the owner confirms the byline, sources and editorial approval. Aggregated story detail pages remain noindex; keep topic hubs quality-gated.
- Current synced Sarkari Sarthi manifest snapshot remains 466 records: 328 active and 138 expired; 191 `needs_review`, 137 `secondary_source_only`, 138 `expired`, and 0 `official_verified`. The JobPosting injector must continue to require official verification, complete description, valid dates, employer/location and an HTTPS official application URL. Do not fabricate JobPosting markup.
- Google indexing, non-brand clicks and AdSense approval remain external outcomes. A successful build, sitemap, structured-data test or collector run does not prove Google indexed a URL or will award traffic/approval.
