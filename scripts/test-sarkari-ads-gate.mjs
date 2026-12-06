import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const adsPath = new URL("../sarkari-sarthi/assets/js/ads.js", import.meta.url);
const original = await readFile(adsPath, "utf8");
const source = original.replace("cmpReady: false", "cmpReady: true");
assert.notEqual(source, original, "test must enable the existing consent gate without changing production config");

const browser = await chromium.launch({ headless: true });
try {
  async function makePage(withInitialOfficialCard) {
    const page = await browser.newPage();
    await page.route("https://pagead2.googlesyndication.com/**", route => route.abort());
    const card = withInitialOfficialCard
      ? '<article class="job-card"><span class="trust-official">Official source</span></article>'
      : "";
    await page.setContent(`<!doctype html>
      <html><head></head>
      <body data-ads-eligible="true">
        <div id="jobsGrid">${card}</div>
        <aside class="ad-slot" data-ad-slot="sarkari-mid" hidden>
          <ins class="adsbygoogle" style="display:block"></ins>
        </aside>
      </body></html>`);
    await page.evaluate(() => {
      window.__adPushCount = 0;
      window.adsbygoogle = { push: () => { window.__adPushCount += 1; } };
      if (!document.querySelector(".job-card")) {
        window.__testCard = document.createElement("article");
        window.__testCard.className = "job-card";
        window.__testCard.innerHTML = '<span class="trust-official">Official source</span>';
      } else {
        window.__testCard = document.querySelector(".job-card");
      }
    });
    await page.addScriptTag({ content: source });
    return page;
  }

  // Empty initial grid: no library request and no visible ad until a verified card appears.
  const emptyPage = await makePage(false);
  assert.equal(await emptyPage.locator(".ad-slot").isHidden(), true);
  assert.equal(await emptyPage.locator("#sarkari-adsense-lib").count(), 0);
  assert.equal(await emptyPage.evaluate(() => window.__adPushCount), 0);

  await emptyPage.evaluate(() => document.querySelector("#jobsGrid").appendChild(window.__testCard));
  await emptyPage.waitForFunction(() => document.querySelector(".ad-slot")?.hidden === false);
  assert.equal(await emptyPage.locator("#sarkari-adsense-lib").count(), 1);
  assert.equal(await emptyPage.evaluate(() => window.__adPushCount), 1);

  await emptyPage.evaluate(() => {
    document.querySelector("ins.adsbygoogle").setAttribute("data-adsbygoogle-status", "done");
    window.__testCard.remove();
  });
  await emptyPage.waitForFunction(() => document.querySelector(".ad-slot")?.hidden === true);
  await emptyPage.evaluate(() => document.querySelector("#jobsGrid").appendChild(window.__testCard));
  await emptyPage.waitForFunction(() => document.querySelector(".ad-slot")?.hidden === false);
  assert.equal(await emptyPage.evaluate(() => window.__adPushCount), 1);
  await emptyPage.close();

  // Static verified fallback exists at first paint: observer must still watch later filter changes.
  const staticPage = await makePage(true);
  await staticPage.waitForFunction(() => document.querySelector(".ad-slot")?.hidden === false);
  assert.equal(await staticPage.evaluate(() => window.__adPushCount), 1);
  await staticPage.evaluate(() => {
    document.querySelector("ins.adsbygoogle").setAttribute("data-adsbygoogle-status", "done");
    window.__testCard.remove();
  });
  await staticPage.waitForFunction(() => document.querySelector(".ad-slot")?.hidden === true);
  await staticPage.evaluate(() => document.querySelector("#jobsGrid").appendChild(window.__testCard));
  await staticPage.waitForFunction(() => document.querySelector(".ad-slot")?.hidden === false);
  assert.equal(await staticPage.evaluate(() => window.__adPushCount), 1);
  await staticPage.close();

  console.log("Sarkari AdSense browser gate: empty-grid, dynamic-card, static-fallback and no-duplicate-push checks passed.");
} finally {
  await browser.close();
}
