# GoGo Company - AdSense Operations & Reporting Guide

This document describes the current ad integration across gogocompany.in, how serving is gated, which actions require the owner's AdSense dashboard, and how to read real performance reports. It covers GoGo Company (main site), Sarkari Sarthi and PikaNews. Games (/arrowout/, /crystalquest/) intentionally carry no website ad units of this kind.

## 1. Verified configuration (reviewed 2026-12-06)

- Publisher ID (all three sites): `ca-pub-2895136878543415`
- Root `ads.txt` (gogo-website repo, served at https://gogocompany.in/ads.txt):
  `google.com, pub-2895136878543415, DIRECT, f08c47fec0942fa0`
- Existing ad units (only these two exist; never invent IDs):
  - `7200569170` - responsive display unit (reused across placements)
  - `4574405834` - in-article fluid unit (Sarkari job detail pages)
- AdSense loader is configured only for GoGo informational placements and reviewed original PikaNews editorial articles. Sarkari Sarthi currently has no active AdSense placements; its listings and generated job-detail pages remain ad-free until a separately reviewed, approved policy change.

### Placement map

| Site | Placement key | Unit | Location |
| --- | --- | --- | --- |
| GoGo homepage | `home-mid` | 7200569170 | Configured mid-content slot; requests remain disabled while `cmpReady` is false |
| GoGo about | `about-bottom` | 7200569170 | Configured after-content slot; requests remain disabled while `cmpReady` is false |
| Sarkari Sarthi | — | — | No active placements; listing pages and generated job-detail pages remain ad-free |
| PikaNews | `article-bottom` | 7200569170 | Configured only for original editorial articles that pass editorial review and indexability checks; homepage, feeds, search and syndicated stories remain ad-free |

Pages with no ad requests or placements (by policy): PikaNews search, sources, editorial-policy, about, contact, privacy, terms, homepage feed, automatically populated topic/category feeds, third-party syndicated story pages, admin pages, account/unsubscribe, 404, error/empty states, and any page whose news content failed to load.

Ads never appear inside navigation, beside Apply buttons, on top of content, or mixed into news/job cards. Every manual placement is labeled "Advertisement" and only becomes visible when a real unit fills it. No popups, popunders, click interception or forced redirects are implemented anywhere, and none may be added.

## 2. How serving is gated (code)

Each site has one ad config file (kept as three deliberate copies because the products live in separate repositories and are synced into this domain):

- `assets/js/ads.js` (gogo-website)
- `assets/js/ads.js` (Sarkari-Sarthi repo, synced to /sarkari-sarthi/)
- `frontend/js/ads.js` (PikaNews repo, synced to /pikanews/)

Rules:

- `publisherId` must be non-empty.
- A page must carry `data-ads-eligible="true"` before the product-specific ad script can request ads. GoGo sets this on the homepage and about page. PikaNews sets it only on original editorial articles that pass editorial review and indexability checks. Sarkari Sarthi currently has no active ad placements and remains ad-free across listings and generated job details.
- Third-party RSS excerpts, syndicated news pages, automatically populated PikaNews topic feeds, and Sarkari job details that are expired, incomplete or marked `needs_review` must not load the AdSense library or contain an ad slot.
- `cmpReady` must be `true`. While it is `false` (current state), no ad request is made for any visitor anywhere (fail closed).
- Browser language and timezone are never used as consent or geolocation signals (they are not reliable). Consent requirements are handled by Google's certified CMP after the owner enables it, not by site code.
- Setting a placement's slot ID to `""` in `CONFIG.slots` disables that single placement without touching page HTML.

## 3. Owner dashboard actions (require AdSense account access)

Owner-reported status: **site review submitted** (2026-12-26). Do not submit duplicate review requests or change serving/consent gates while Google is reviewing. Check AdSense → Sites and Policy centre for Google's actual status and any page-level actions; submission itself is not approval. The current code still has `cmpReady: false`, so all website ad requests remain disabled for every visitor. Do not change consent or serving flags just to force ads to appear.

1. In AdSense → Sites, monitor the submitted review and read any new status or issue details. Do not send another review request unless Google asks for one. Ads serve only after Google approves the site; empty placements before approval are expected.
2. Privacy & messaging: enable Google's built-in consent messaging for EEA/UK (this is a Google-certified CMP; it requires no extra site code). Verify the consent message preview.
3. Keep `cmpReady: false` while the site is rejected or while the certified CMP is not live and verified. Only after approval and a verified consent configuration should the owner consider changing the flag in all three product ad configs. Keep the per-page `data-ads-eligible` gate intact.
4. After approval, start with conservative in-page formats only. Do not enable anchors, vignettes or other intrusive formats during the first review period. Use the dashboard previews and verify that ads never appear on excluded pages.
5. Verify serving only on eligible pages: open the GoGo homepage and one reviewed original PikaNews editorial article. Confirm Sarkari listings and generated job pages remain ad-free. Confirm ads appear with the "Advertisement" label where applicable. Also verify that syndicated PikaNews stories and needs-review/expired Sarkari jobs contain no AdSense loader or ad slot. Check for no layout overlap or unexpected popups. Vignette/anchor behavior is controlled by Google's format settings.

## 4. Reporting (real metrics only)

All numbers come from the AdSense Reports section. Nothing in the sites simulates or estimates earnings.

Where to find each metric (Reports -> the report type shown):

- Page RPM: Reports -> "Entire account by day" or a custom report; add the "Page RPM" column.
- Impression RPM: same report; add "Impression RPM".
- Ad impressions: add "Ad impressions" (and "Ad unit impressions" for per-unit views).
- Viewability: add "Active View viewability" (measured on active-view-enabled units).
- Click-through rate: add "Ad CTR" (clicks come from real users; never encourage or simulate clicks).
- Estimated earnings: Reports -> "Entire account by day"; also the Home overview.
- Page-level performance: Reports -> "Pages" (enable page-level reports if asked); shows RPM/earnings per URL - use it to compare homepage vs Sarkari detail pages vs PikaNews articles.
- Per-site comparison: Reports -> "Sites" (gogocompany.in covers all three products since they share the domain).

Recommended routine: weekly review of Page RPM, Impression RPM, impressions and viewability per site section; monthly review of page-level performance to decide which placements earn their space. Disable underperforming placements by clearing their slot ID in the site's ads.js `CONFIG.slots`.

## 5. Policy guardrails (keep these true)

- No forced popups, popunders, click interception, deceptive redirects, or ads triggered by arbitrary clicks.
- No auto-refresh or impression inflation.
- No ad placements on admin, error, empty-search, thin-content or unsuitable pages.
- Consent via Google-certified CMP only; ads stay off when required consent signals are unavailable (`cmpReady` false).
- Manual units always carry a visible "Advertisement" label.
- Exactly one AdSense loader per page; never add a second script tag.
- Never change approval or consent flags in code without verifying the real account configuration first.


## 6. Low-value feed guardrails (reviewed 2026-12-26)

The 26 December 2026 public-site review found that three automatically populated PikaNews topic pages (Business, Entertainment and Science) still declared `index,follow`, while the other automated topic feeds and syndicated story details were already noindexed. The GoGo AI Intelligence landing page is also primarily a frequently refreshed collection of third-party news and research abstracts rather than a reviewed original analysis publication.

- Business, Entertainment and Science topic feeds now use `noindex,follow`; they remain available to visitors and internal navigation.
- The automated GoGo AI Intelligence feed now uses `noindex,follow` until it contains substantial, reviewed original analysis that adds clear value beyond the linked source material.
- Those four automated feed hubs are removed from their XML sitemaps while noindexed. Re-add a URL only after a human-reviewed content audit confirms original analysis, useful context and a maintained page experience.
- Keep PikaNews's source directory, editorial/corrections policy and original news-literacy guide available as distinct informational resources. Syndicated story details, search results and automated topic feeds remain ad-free.
- Do not remove noindex or add ad code merely to increase indexed-page counts. Reassess each page individually when original editorial work is genuinely published.
- This is a search-quality and monetization-safety measure, not a guarantee of AdSense approval. The owner must still review AdSense Policy Centre and submit a site review only after the full site is ready.

