#!/usr/bin/env node
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
const root = process.cwd();
const html = await readFile(root + '/index.html','utf8');
assert.match(html, /GoGo Company: Browser Games, AI &amp; Digital Media/, 'homepage has a descriptive SSR SEO heading');
assert.match(html, /<title>GoGo Company India \| Browser Games, AI & Digital Media<\/title>/, 'homepage title clearly identifies the Indian brand');
assert.match(html, /GoGo Company is an independent Indian digital products organization/, 'homepage description disambiguates the brand');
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
assert.doesNotMatch(html, /window\.__GOGO_FEEDS__=|Today on GoGo Company|TRENDING SEARCHES IN INDIA|trends-strip|gogo-trending/i, 'homepage must not embed feeds or volatile search-trend keywords');
const pikanews = await readFile(root + '/pikanews/index.html','utf8');
assert.match(pikanews, /<title>PikaNews: Global News Headlines, Tech, AI & Gaming<\/title>/, 'PikaNews title describes its news topics');
assert.match(pikanews, /PikaNews links every story to its original publisher/, 'PikaNews snippet explains its publisher attribution');
assert.match(pikanews, /<meta name="description" content="Explore global headlines in tech, AI, gaming, business, sports and entertainment\. PikaNews links every story to its original publisher\."/, 'PikaNews committed description matches the validated search snippet');
const arrowGuide = await readFile(root + '/arrowout/guide/index.html','utf8');
assert.match(arrowGuide, /<title>Arrow Out Game Tips & Guide: Solve Tap-Away Puzzles<\/title>/, 'Arrow Out guide targets game-tips intent');
assert.match(arrowGuide, /<h1>Arrow Out Game Tips: How to Solve Tap-Away Arrow Puzzles<\/h1>/, 'Arrow Out guide gives visitors a direct game-tips answer');
assert.match(arrowGuide, /href="\.\.\/strategy\.html"/, 'Arrow Out guide links to the detailed strategy walkthrough');
for (const path of ['arrowout/index.html','crystalquest/index.html','sarkari-sarthi/index.html','pikanews/index.html','CNAME','robots.txt','sitemap.xml','firebase-messaging-sw.js','assets/js/gogo-account.js','assets/js/gogo-notifications.min.js']) {
  await stat(root + '/' + path);
}
console.log('PASS: prerendered homepage, game-guide discovery links and protected deployment assets verified.');
