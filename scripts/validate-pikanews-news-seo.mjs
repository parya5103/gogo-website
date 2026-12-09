#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const sitemap = await readFile(join(root, "pikanews/news-sitemap.xml"), "utf8");
const blocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/gi)].map(match => match[1]);
// An empty News sitemap is valid while the newsroom has no reviewed original editorial.
// Aggregated RSS excerpts must never be added merely to keep this sitemap non-empty.
assert.ok(blocks.length <= 1000, "Google News sitemap must contain at most 1,000 URLs");
assert.match(sitemap, /xmlns:news=["']http:\/\/www\.google\.com\/schemas\/sitemap-news\/0\.9["']/);
const dirs = await readdir(join(root, "pikanews/news"), { withFileTypes: true });
const now = Date.now();
for (const block of blocks) {
  const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
  const pub = block.match(/<news:publication_date>([^<]+)<\/news:publication_date>/)?.[1];
  const title = block.match(/<news:title>([\s\S]*?)<\/news:title>/)?.[1];
  assert.ok(loc && loc.startsWith("https://gogocompany.in/pikanews/news/"), "News URL must be canonical GoGo PikaNews URL");
  assert.ok(pub && title, "Each news entry requires publication date and title");
  const age = now - Date.parse(pub);
  assert.ok(Number.isFinite(age) && age >= -5 * 60 * 1000 && age <= 48 * 60 * 60 * 1000, "News sitemap may only contain articles from the last 48 hours");
  const slug = new URL(loc).pathname.split("/").filter(Boolean).at(-1);
  assert.ok(dirs.some(entry => entry.isDirectory() && entry.name === slug), "News sitemap URL must map to a static article page");
  const html = await readFile(join(root, "pikanews/news", slug, "index.html"), "utf8");
  assert.ok(html.includes('rel="canonical" href="' + loc + '"'), "Article canonical must match news sitemap URL");
  const schemas = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m => { try { return JSON.parse(m[1]); } catch { return null; } }).filter(Boolean);
  const article = schemas.find(s => s["@type"] === "NewsArticle");
  assert.ok(article, "Every news sitemap URL must contain NewsArticle JSON-LD");
  assert.equal(article.publisher?.name, "PikaNews", "NewsArticle publisher must be PikaNews");
  assert.ok(!article.dateModified || Date.parse(article.dateModified) >= Date.parse(article.datePublished), "dateModified must be a meaningful editorial modification date");
  const robots = html.match(/<meta name="robots" content="([^"]+)"/i)?.[1] || "";
  assert.ok(/index, follow/i.test(robots) && !/noindex/i.test(robots), "News sitemap URLs must be indexable");
  assert.ok(article.speakable && article.speakable["@type"] === "SpeakableSpecification", "NewsArticle must expose speakable selectors");
}

// The regular PikaNews sitemap must contain only indexable, useful destination pages.
// Automated category feeds are discovery surfaces, not standalone editorial pages.
const publicSitemap = await readFile(join(root, "pikanews/sitemap.xml"), "utf8");
const publicLocs = [...publicSitemap.matchAll(new RegExp("<loc>([^<]+)</loc>", "gi"))].map(match => match[1]);
const automatedFeedPages = ["bollywood", "business", "entertainment", "gaming", "hollywood", "latest", "science", "sports", "technology", "trending", "world"];
for (const page of automatedFeedPages) {
  const html = await readFile(join(root, "pikanews", page + ".html"), "utf8");
  const robots = html.match(/<meta name="robots" content="([^"]+)"/i)?.[1] || "";
  assert.equal(robots.toLowerCase().replaceAll(" ", ""), "noindex,follow", page + " automated feed must be noindex,follow");
  assert.ok(!publicLocs.includes("https://gogocompany.in/pikanews/" + page + ".html"),
    page + " automated feed must not appear in the PikaNews sitemap");
}

console.log("PikaNews SEO validation passed: fresh news sitemap, canonical pages, NewsArticle and speakable metadata.");
