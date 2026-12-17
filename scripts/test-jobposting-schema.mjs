import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { injectJobPosting, iso } from "../sarkari-sarthi/assets/js/sarkari-schema-injector.js";
import { buildJobRecordMap, isIndexableJob } from "./job-indexing-policy.mjs";

assert.equal(iso("02-11-2026"), "2026-11-02T00:00:00.000Z", "DD-MM-YYYY must be interpreted as day-month-year");
assert.equal(iso("2026-11-02"), "2026-11-02T00:00:00.000Z", "ISO date must remain unchanged");
assert.equal(iso("31-02-2026"), null, "Impossible DMY calendar dates must be rejected");
assert.equal(iso("2026-02-31"), null, "Impossible ISO calendar dates must be rejected");
assert.equal(iso("02/11/2026"), null, "Ambiguous slash dates must be rejected");

const scripts = [];
globalThis.location = { href: "https://gogocompany.in/sarkari-sarthi/jobs/example/" };
globalThis.document = {
  querySelector(selector) {
    if (selector === '[data-job-detail-page="true"]') return { dataset: { jobId: "example" } };
    if (selector === 'link[rel="canonical"]') return { href: globalThis.location.href };
    return null;
  },
  createElement() { return { dataset: {} }; },
  head: {
    querySelectorAll() { return []; },
    appendChild(script) { scripts.push(script); }
  }
};
const validJob = {
  title: "TGT Computer Science Recruitment — Sainik School Nagrota",
  job_title: "Computer Science Teacher",
  description: "This is a sufficiently complete recruitment description with responsibilities, qualifications, experience, working hours, required skills and selection information. It is published by the verified recruiting authority and provides meaningful details for applicants.",
  published_date: "02-11-2026",
  valid_through: "21-11-2099",
  organization: "Sainik School Example",
  location: "Nagrota, Jammu and Kashmir",
  official_application_url: "https://recruit.example/apply",
  employment_type: "FULL_TIME",
  status: "active",
  verification_status: "official_verified"
};
assert.equal(injectJobPosting(validJob), true, "A complete official-verified detail record should be eligible");
const schema = JSON.parse(scripts[0].textContent);
assert.equal(schema["@type"], "JobPosting");
assert.equal(schema.title, "Computer Science Teacher", "Structured title must use the actual job title, not the notice heading");
assert.equal(schema.datePosted, "2026-11-02T00:00:00.000Z");
assert.equal(schema.validThrough, "2099-11-21T00:00:00.000Z");
assert.equal(schema.directApply, false);
assert.equal(schema.jobLocation.address.addressLocality, "Nagrota, Jammu and Kashmir");

scripts.length = 0;
const noExpiry = { ...validJob };
delete noExpiry.valid_through;
assert.equal(injectJobPosting(noExpiry), true, "Unknown expiry is optional");
assert.equal("validThrough" in JSON.parse(scripts[0].textContent), false);

scripts.length = 0;
assert.equal(injectJobPosting({ ...validJob, valid_through: "not-a-date" }), false, "Malformed supplied expiry must be rejected");
assert.equal(scripts.length, 0);
assert.equal(injectJobPosting({ ...validJob, official_application_url: "http://recruit.example/apply" }), false, "Non-HTTPS application routes must be rejected");
assert.equal(scripts.length, 0);
assert.equal(injectJobPosting({ ...validJob, location: "", district: "", state: "Jammu and Kashmir" }), false, "A state-only location must not be mislabeled as a locality");
assert.equal(scripts.length, 0);
assert.equal(injectJobPosting(({ ...validJob, job_title: undefined })), false, "Notice heading alone must not be used as the job title");
assert.equal(scripts.length, 0);
console.log("JobPosting generator tests passed: strict dates, optional expiry, canonical detail guard and secure application URL.");

const completeIndexableJob = {
  status: "active",
  verification_status: "official_verified",
  job_title: "Computer Science Teacher",
  organization: "Sainik School Nagrota",
  vacancies: 12,
  qualification: "B.Ed. and relevant postgraduate degree",
  important_dates: { last_date: "30-12-2099" },
  published_date: "02-11-2026",
  valid_through: "30-12-2099",
  location: "Nagrota, Jammu and Kashmir",
  employment_type: "FULL_TIME",
  official_notification_url: "https://recruit.example/notification.pdf",
  official_application_url: "https://recruit.example/apply",
  description_complete: true,
  description: "Complete verified details for the recruitment, eligibility, selection and application. ".repeat(5)
};
assert.equal(isIndexableJob(completeIndexableJob), true, "complete active official jobs may be indexed");
assert.equal(isIndexableJob({ ...completeIndexableJob, verification_status: "needs_review" }), false);
assert.equal(isIndexableJob({ ...completeIndexableJob, official_notification_url: null }), false);
assert.equal(isIndexableJob({ ...completeIndexableJob, vacancies: null }), false);
assert.equal(isIndexableJob({ ...completeIndexableJob, qualification: "Not specified in official notification" }), false);
assert.equal(isIndexableJob({ ...completeIndexableJob, important_dates: { last_date: "01-01-2020" } }), false);
assert.equal(isIndexableJob({ ...completeIndexableJob, status: "expired" }), false);
assert.equal(isIndexableJob({ ...completeIndexableJob, published_date: null }), false, "JobPosting pages require a verified publication date");
assert.equal(isIndexableJob({ ...completeIndexableJob, location: null }), false, "JobPosting pages require a real locality");
assert.equal(isIndexableJob({ ...completeIndexableJob, employment_type: null }), false, "JobPosting pages require a supported employment type");
assert.equal(isIndexableJob({ ...completeIndexableJob, valid_through: null }), false, "JobPosting pages require a verified future expiry date");

const duplicateId = "duplicate-official-job";
const officialDuplicate = { ...completeIndexableJob, id: duplicateId };
const secondaryDuplicate = {
  ...officialDuplicate,
  verification_status: "secondary_source_only",
  official_notification_url: null,
  official_application_url: null
};
const policyTestNow = new Date("2026-12-17T12:00:00Z");
assert.equal(
  buildJobRecordMap([officialDuplicate, secondaryDuplicate], policyTestNow).get(duplicateId),
  officialDuplicate,
  "a later secondary-source duplicate must not overwrite an earlier indexable official record"
);
assert.equal(
  buildJobRecordMap([secondaryDuplicate, officialDuplicate], policyTestNow).get(duplicateId),
  officialDuplicate,
  "an indexable official record must win regardless of duplicate ordering"
);

const sitemap = await readFile(new URL("../sarkari-sarthi/sitemap.xml", import.meta.url), "utf8");
const currentManifest = JSON.parse(await readFile(new URL("../sarkari-sarthi/jobs/job_manifest.json", import.meta.url), "utf8"));
const groupedManifestJobs = new Map();
for (const job of currentManifest.jobs || []) {
  const id = String(job?.id || "");
  if (!id) continue;
  if (!groupedManifestJobs.has(id)) groupedManifestJobs.set(id, []);
  groupedManifestJobs.get(id).push(job);
}
const liveIndexableDuplicate = [...groupedManifestJobs.entries()].find(
  ([, records]) => records.length > 1 && records.some(record => isIndexableJob(record))
);
if (liveIndexableDuplicate) {
  const [duplicateJobId, records] = liveIndexableDuplicate;
  const selected = buildJobRecordMap(records).get(duplicateJobId);
  assert.equal(isIndexableJob(selected), true, "the central record map must retain an indexable duplicate candidate");
  const selectedPage = await readFile(new URL("../sarkari-sarthi/job/" + duplicateJobId + "/index.html", import.meta.url), "utf8");
  assert.match(selectedPage, /<meta name="robots" content="index,follow,max-image-preview:large">/, "a duplicate ID with an eligible official record must produce an indexable central detail page");
  assert.match(selectedPage, /"@type": "JobPosting"/, "the official detail page must retain its JobPosting structured data");
  assert.match(sitemap, new RegExp("sarkari-sarthi/job/" + duplicateJobId + "/"), "an eligible duplicate ID must remain in the central sitemap");
}
assert.equal(isIndexableJob({ ...completeIndexableJob, employment_type: "OTHER" }), true, "OTHER is a valid schema enum when the official notice does not classify employment type");

const incompleteId = "en_e720d528a5699f9ac7d3cf27f799ce9c";
const incompletePage = await readFile(new URL("../sarkari-sarthi/job/" + incompleteId + "/index.html", import.meta.url), "utf8");
assert.match(incompletePage, /<meta name="robots" content="noindex,follow">/, "thin, unverified Employment News excerpts must remain directly accessible but noindex");
assert.doesNotMatch(sitemap, new RegExp("sarkari-sarthi/job/" + incompleteId + "/"), "thin, unverified detail pages must be excluded from the product sitemap");

// The IHMCT Kovalam record was fully verified, but its published deadline was
// 30 November 2026. Once that date passes, the detail remains accessible but
// must lose JobPosting markup and be excluded from the indexable sitemap.
const expiredId = "en_214e74070f15cf22b137f10a8019fbe1";
const expiredPage = await readFile(new URL("../sarkari-sarthi/job/" + expiredId + "/index.html", import.meta.url), "utf8");
assert.match(expiredPage, /<meta name="robots" content="noindex,follow">/, "verified but expired job details must remain accessible but noindex");
assert.doesNotMatch(expiredPage, /"@type": "JobPosting"/, "expired job details must not advertise active JobPosting structured data");
assert.doesNotMatch(sitemap, new RegExp("sarkari-sarthi/job/" + expiredId + "/"), "expired job details must be excluded from the product sitemap");
