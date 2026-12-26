#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
const root = process.cwd();
const html = await readFile(root + '/index.html','utf8');
const adsTxt = await readFile(root + '/ads.txt','utf8');
assert.match(adsTxt, /^google\.com, pub-2895136878543415, DIRECT, f08c47fec0942fa0\s*$/m, 'root ads.txt must retain the verified AdSense publisher authorization');
assert.match(html, /GoGo Company: Browser Games, AI &amp; Digital Media/, 'homepage has a descriptive SSR SEO heading');
assert.match(html, /<title>GoGo Company India \| Browser Games, AI & Digital Media<\/title>/, 'homepage title clearly identifies the Indian brand');
assert.match(html, /Official website of GoGo Company India/, 'homepage description clearly identifies the brand');
assert.match(html, /href="\/arrowout\//, 'Arrow Out link is crawlable');
assert.match(html, /href="\/crystalquest\//, 'Crystal Quest link is crawlable');
assert.match(html, /href="\/sarkari-sarthi\//, 'Sarkari Sarthi link is crawlable');
assert.match(html, /href="\/pikanews\//, 'PikaNews link is crawlable');
assert.match(html, /href="\/gta6\//, 'GTA 6 guide link is crawlable from the prerendered homepage');
assert.match(html, /href="\/ai\//, 'GoGo AI Intelligence is crawlable from the prerendered homepage');
assert.match(html, /href="\/free-online-games\//, 'Free online games hub is linked from the prerendered homepage');
assert.match(html, /href="\/arrowout\/guide\//, 'Arrow Out how-to guide is linked from the prerendered homepage');
assert.match(html, /href="\/arrowout\/strategy\.html/, 'Arrow Out strategy guide is linked from the prerendered homepage');
assert.match(html, /href="\/crystalquest\/guide\//, 'Crystal Quest how-to guide is linked from the prerendered homepage');
assert.match(html, /href="\/crystalquest\/strategy\.html/, 'Crystal Quest strategy guide is linked from the prerendered homepage');
assert.ok(html.includes('https://whatsapp.com/channel/0029VbE1ulAAjPXQZiUbbu1Z'), 'Sarkari Sarthi WhatsApp channel is shown on its product card');
assert.ok(html.includes('https://t.me/SarkariSarthi'), 'Sarkari Sarthi Telegram join link is shown on its product card');
assert.ok(html.includes('https://whatsapp.com/channel/0029Vb5zVwjICVfnQ95zT10F'), 'PikaNews WhatsApp channel is shown on its product card');
assert.match(html, /GTA 6 Guide/, 'GTA 6 has a visible homepage product card');
assert.match(html, /application\/ld\+json/, 'JSON-LD is in initial HTML');
assert.match(html, /Brand disambiguation/i, 'brand disambiguation is in initial HTML');
assert.match(html, /Frequently asked[\s\S]*?questions/i, 'FAQ is in initial HTML');

assert.match(html, /Useful details before/, 'homepage includes original practical guidance beyond product directory cards');
assert.match(html, /Solve the puzzle, not just the level/, 'homepage includes actionable Arrow Out guidance');
assert.match(html, /Verify a recruitment notice before applying/, 'homepage includes recruitment verification guidance');
assert.match(html, /Read news with its source in view/, 'homepage explains PikaNews aggregation and reader verification');
assert.match(html, /Check AI information at the provider/, 'homepage explains how to use provider-sourced AI metadata');
assert.match(html, /verify-news-online-india\.html/, 'homepage links to the PikaNews original reader guide');
assert.match(html, /verification-guide\.html/, 'homepage links to the Sarkari Sarthi verification guide');

assert.doesNotMatch(html, /window\.__GOGO_FEEDS__=|Today on GoGo Company|TRENDING SEARCHES IN INDIA|trends-strip|gogo-trending/i, 'homepage must not embed feeds or volatile search-trend keywords');

for (const path of ['about/index.html','contact/index.html','disclaimer/index.html','terms-and-conditions/index.html','privacy-policy/index.html']) {
  const page = await readFile(root + '/' + path, 'utf8');
  assert.ok(!page.includes('adsbygoogle.js?client='), path + ' must not load AdSense directly and bypass the consent gate');
}
const aboutPage = await readFile(root + '/about/index.html', 'utf8');
assert.match(aboutPage, /<title>About GoGo Company India \| Our Story &amp; Products<\/title>/, 'About page title is distinct from the homepage brand title');
assert.match(aboutPage, /Meet GoGo Company, founded by Pratik Arya in Indore, India/, 'About page snippet targets company-story intent');
assert.ok(aboutPage.includes('assets/js/ads.js'), 'about page uses the guarded central ad loader for its reserved slot');

const pikanews = await readFile(root + '/pikanews/index.html','utf8');
assert.match(pikanews, /<title>PikaNews: Global News Headlines, Tech, AI & Gaming<\/title>/, 'PikaNews title describes its news topics');
assert.match(pikanews, /PikaNews links every story to its original publisher/, 'PikaNews snippet explains its publisher attribution');
assert.match(pikanews, /<meta name="description" content="Explore global headlines in tech, AI, gaming, business, sports and entertainment\. PikaNews links every story to its original publisher\."/, 'PikaNews committed description matches the validated search snippet');
assert.match(pikanews, /<meta property="og:description" content="Explore global headlines in tech, AI, gaming, business, sports and entertainment\. PikaNews links every story to its original publisher\."/, 'PikaNews social description matches the validated search snippet');
const arrowGuide = await readFile(root + '/arrowout/guide/index.html','utf8');
const arrowGuideTitle = arrowGuide.match(/<title>(.*?)<\/title>/s)?.[1] ?? '';
const arrowGuideH1 = arrowGuide.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? '';
assert.match(arrowGuideTitle, /Arrow Out/i, 'Arrow Out guide title retains the product name');
assert.match(arrowGuideTitle, /Puzzle/i, 'Arrow Out guide title retains the puzzle search intent');
assert.match(arrowGuideH1, /Arrow Out/i, 'Arrow Out guide H1 retains the product name');
assert.match(arrowGuideH1, /Puzzle/i, 'Arrow Out guide H1 retains the puzzle intent');
assert.match(arrowGuide, /<a class="btn" href="[^"]+">Play Arrow Out!/, 'Arrow Out guide retains a visible play CTA');
for (const path of ['arrowout/index.html','crystalquest/index.html','sarkari-sarthi/index.html','pikanews/index.html','CNAME','robots.txt','sitemap.xml','firebase-messaging-sw.js','assets/js/gogo-account.js','assets/js/gogo-notifications.min.js']) {
  await stat(root + '/' + path);
}
console.log('PASS: prerendered homepage, game-guide discovery links and protected deployment assets verified.');

for (const path of ['pikanews/business.html','pikanews/entertainment.html','pikanews/science.html','ai/index.html']) {
  const page = await readFile(root + '/' + path, 'utf8');
  assert.match(page, /<meta name="robots" content="noindex,follow">/, path + ' is an automated feed hub and must remain out of search until it has substantial original editorial value');
  assert.doesNotMatch(page, /data-ads-eligible="true"|adsbygoogle\.js\?client=/, path + ' must not be monetized as an automated feed page');
}
const pikanewsSitemap = await readFile(root + '/pikanews/sitemap.xml', 'utf8');
for (const path of ['business.html','entertainment.html','science.html']) {
  assert.ok(!pikanewsSitemap.includes('https://gogocompany.in/pikanews/' + path), path + ' must not be submitted in the PikaNews sitemap while noindexed');
}
assert.doesNotMatch(await readFile(root + '/sitemap.xml', 'utf8'), /https:\/\/gogocompany\.in\/ai\//, 'automated AI news feed must not be submitted in the main sitemap while noindexed');
