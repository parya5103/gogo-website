/* Optional AdSense integration for a future manually reviewed editorial page.
   Automated Sarkari Sarthi job listings and generated job-detail pages must
   remain ad-free. Those templates do not load this module, contain ad slots,
   or set data-ads-eligible. Do not re-enable ads on generated job data pages.

   CONSENT: this optional module remains fail-closed. A Google-certified CMP
   must be configured and verified before any original editorial page can
   request ads. Google's CMP handles EEA / UK / Switzerland consent.
*/
(function () {
  "use strict";

  var CONFIG = {
    publisherId: "ca-pub-2895136878543415",   /* owner-verified AdSense publisher ID (2026-11-03) */
    cmpReady: false,    /* true only after a Google-certified CMP handles consent */
    /* No active placements. Add a slot only for an explicitly reviewed
       original editorial page; never for automated listings or job details. */
    slots: {},
    slotAttrs: {}
  };

  function adsAllowed() {
    if (!CONFIG.publisherId) return false; /* not configured -> nothing serves */
    /* Fail closed: no ad request is made anywhere until the owner has
       verified that a Google-certified CMP is live. Browser language and
       timezone must never be used as a substitute for consent or reliable
       geolocation. After cmpReady is true, EEA/UK/CH consent is enforced
       by Google's certified CMP, not by this script. */
    if (!CONFIG.cmpReady) return false;
    /* No configured placements means no AdSense library request at all. */
    if (!Object.keys(CONFIG.slots).some(function (key) { return !!CONFIG.slots[key]; })) return false;
    /* data-ads-eligible is reserved for a future manually reviewed
       original editorial page. Automated job templates never receive it. */
    if (!document.body || document.body.getAttribute("data-ads-eligible") !== "true") return false;
    return true;
  }

  var listingObserver = null;

  function hasListingJobCards() {
    var grid = document.querySelector("#jobsGrid");
    /* Detail pages have no jobs grid; their eligibility is established by
       the static official-verification policy before publication. */
    return !grid || !!grid.querySelector(".job-card .trust-official");
  }

  function watchListingContent() {
    var grid = document.querySelector("#jobsGrid");
    if (!grid || listingObserver || typeof MutationObserver === "undefined") return;
    listingObserver = new MutationObserver(function () {
      if (hasListingJobCards()) {
        load();
      } else {
        var slots = document.querySelectorAll(".ad-slot");
        for (var i = 0; i < slots.length; i++) slots[i].setAttribute("hidden", "hidden");
      }
    });
    listingObserver.observe(grid, { childList: true, subtree: true });
  }

  function activateSlots() {
    if (!hasListingJobCards()) return;
    var slots = document.querySelectorAll(".ad-slot[hidden]");
    for (var i = 0; i < slots.length; i++) {
      var box = slots[i];
      var slotId = CONFIG.slots[box.getAttribute("data-ad-slot")];
      var ins = box.querySelector("ins.adsbygoogle");
      if (!slotId || !ins) continue;
      /* AdSense marks a processed <ins> with data-adsbygoogle-status.
         If filters hide and later re-show the slot, reveal the existing
         unit without issuing a duplicate push request. */
      if (ins.getAttribute("data-adsbygoogle-status")) {
        box.removeAttribute("hidden");
        continue;
      }
      ins.setAttribute("data-ad-client", CONFIG.publisherId);
      ins.setAttribute("data-ad-slot", slotId);
      var extra = CONFIG.slotAttrs[box.getAttribute("data-ad-slot")];
      if (extra) {
        for (var k in extra) {
          if (Object.prototype.hasOwnProperty.call(extra, k)) ins.setAttribute(k, extra[k]);
        }
      }
      box.removeAttribute("hidden");
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    }
  }

  function load() {
    if (!adsAllowed()) return;
    /* Always observe the listing grid, including when the static verified
       fallback already contains cards at first paint. Filters can later
       remove the last official card and must hide the slot immediately. */
    if (document.querySelector("#jobsGrid")) watchListingContent();
    if (!hasListingJobCards()) return;
    if (document.getElementById("sarkari-adsense-lib")) {
      activateSlots();
      return;
    } /* no duplicate scripts */
    if (document.querySelector('script[src*="adsbygoogle.js?client="]')) {
      /* Static AdSense loader already present in the page head - never inject twice. */
      activateSlots();
      return;
    }

    var s = document.createElement("script");
    s.id = "sarkari-adsense-lib";
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + CONFIG.publisherId;
    document.head.appendChild(s);
    activateSlots();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", load);
  } else {
    load();
  }
})();
