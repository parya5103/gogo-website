#!/usr/bin/env node
import {readFile,writeFile,readdir,mkdir} from "node:fs/promises";
import {resolve} from "node:path";
import {addKeywordSection} from "./seo-keyword-content.mjs";
import {buildJobRecordMap, isIndexableJob} from "./job-indexing-policy.mjs";
const ROOT=process.cwd(), DOMAIN="https://gogocompany.in", SOCIAL=DOMAIN+"/assets/seo/gogo-company-social.svg", ORG=DOMAIN+"/#organization";
const rx=s=>s, esc=s=>String(s).replaceAll("&","&amp;").replaceAll('"',"&quot;");
async function read(p){try{return await readFile(resolve(ROOT,p),"utf8")}catch{return null}}
async function write(p,s){const f=resolve(ROOT,p);await mkdir(f.slice(0,f.lastIndexOf("/")),{recursive:true});await writeFile(f,s.endsWith("\n")?s:s+"\n","utf8")}
function removeJobPostingJsonLd(html){
  return html.replace(/<script\s+type=["']application\/ld\+json["'][^>]*>(?:(?!<\/script>)[\s\S])*?"@type"\s*:\s*"JobPosting"(?:(?!<\/script>)[\s\S])*?<\/script>/gi, "");
}
function robotsMeta(h,value){
  const tags=[...h.matchAll(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/gi)];
  const tag='<meta name="robots" content="'+esc(value)+'">';
  if(!tags.length)return h.replace(/<\/head>/i,"  "+tag+"\n</head>");
  let output=h.replace(tags[0][0],tag);
  for(const duplicate of tags.slice(1))output=output.replace(duplicate[0],"");
  return output;
}
function removeAdsScripts(html) {
  const lower = html.toLowerCase();
  let scan = 0, cursor = 0, output = "";
  while (true) {
    const start = lower.indexOf("<script", scan);
    if (start < 0) break;
    const openEnd = lower.indexOf(">", start);
    if (openEnd < 0) break;
    const closeStart = lower.indexOf("</script>", openEnd + 1);
    if (closeStart < 0) break;
    const after = closeStart + 9;
    const opening = html.slice(start, openEnd + 1);
    const src = (opening.match(/\bsrc=["']([^"']+)["']/i)?.[1] || "").toLowerCase();
    if (src.includes("adsbygoogle.js") || /\/js\/ads\.js(?:[?#]|$)/.test(src)) {
      output += html.slice(cursor, start);
      cursor = after;
    }
    scan = after;
  }
  return output + html.slice(cursor);
}
function removeAdSlots(html) {
  for (const tag of ["aside", "div"]) {
    const lower = html.toLowerCase();
    let scan = 0, cursor = 0, output = "";
    while (true) {
      const start = lower.indexOf("<" + tag, scan);
      if (start < 0) break;
      const openEnd = lower.indexOf(">", start);
      if (openEnd < 0) break;
      const opening = html.slice(start, openEnd + 1);
      const classes = opening.match(/\bclass=["']([^"']*)["']/i)?.[1] || "";
      const isAdSlot = classes.toLowerCase().split(/\s+/).includes("ad-slot");
      const closeTag = "</" + tag + ">";
      const closeStart = isAdSlot ? lower.indexOf(closeTag, openEnd + 1) : -1;
      if (isAdSlot && closeStart >= 0) {
        output += html.slice(cursor, start);
        cursor = closeStart + closeTag.length;
        scan = cursor;
      } else {
        scan = openEnd + 1;
      }
    }
    html = output + html.slice(cursor);
  }
  return html;
}
function setAdsEligibility(html, eligible) {
  const bodyStart = html.toLowerCase().indexOf("<body");
  if (bodyStart >= 0) {
    const bodyEnd = html.indexOf(">", bodyStart);
    if (bodyEnd >= 0) {
      let opening = html.slice(bodyStart, bodyEnd + 1);
      const attr = /\sdata-ads-eligible=(?:"[^"]*"|'[^']*')/i;
      opening = attr.test(opening)
        ? opening.replace(attr, ' data-ads-eligible="' + (eligible ? "true" : "false") + '"')
        : opening.replace(/>$/, ' data-ads-eligible="' + (eligible ? "true" : "false") + '">');
      html = html.slice(0, bodyStart) + opening + html.slice(bodyEnd + 1);
    }
  }
  if (!eligible) {
    html = removeAdsScripts(html);
    html = removeAdSlots(html);
  }
  return html;
}
function upsertUniqueTag(html, pattern, tag) {
  let found = false;
  const output = html.replace(pattern, () => {
    if (found) return "";
    found = true;
    return tag;
  });
  return found ? output : html.replace(/<\/head>/i, "  " + tag + "\n</head>");
}
function meta(h,attr,key,val){
  const r=new RegExp(String.raw`<meta\b(?=[^>]*\b${attr}=["']${rx(key)}["'])[^>]*>`, "gi");
  const tag='<meta '+attr+'="'+esc(key)+'" content="'+esc(val)+'">';
  return upsertUniqueTag(h,r,tag);
}
function link(h,rel,href,extra=""){
  const r=new RegExp(String.raw`<link\b(?=[^>]*\brel=["']${rel}["'])[^>]*>`, "gi");
  const tag='<link rel="'+rel+'" href="'+esc(href)+'"'+(extra?" "+extra:"")+">";
  return upsertUniqueTag(h,r,tag);
}
function title(h,v){const t="<title>"+v+"</title>";return /<title\b[^>]*>[\s\S]*?<\/title>/i.test(h)?h.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i,t):h.replace(/<\/head>/i,"  "+t+"\n</head>")}
function serializeJsonLd(obj,space=0) {
  return JSON.stringify(obj,null,space).replace(/[<>&]/g,ch=>({"<":"\\u003c",">":"\\u003e","&":"\\u0026"})[ch]);
}
function jsonld(h,obj,test){const all=[...h.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi)],found=test?all.find(x=>test(x[0])):null,t='  <script type="application/ld+json">\n'+serializeJsonLd(obj,2)+'\n  </script>';return found?h.replace(found[0],t):h.replace(/<\/head>/i,t+"\n</head>")}
function social(h,t,d,u,img=SOCIAL){for(const [a,k,v] of [["property","og:title",t],["property","og:description",d],["property","og:url",u],["property","og:type","website"],["property","og:site_name","GoGo Company"],["property","og:image",img],["name","twitter:card","summary_large_image"],["name","twitter:title",t],["name","twitter:description",d],["name","twitter:image",img]])h=meta(h,a,k,v);return h}
async function game(path,c){let h=await read(path);if(!h)return;h=title(h,c.title);h=meta(h,"name","description",c.description);h=meta(h,"name","robots","index, follow, max-image-preview:large");h=link(h,"canonical",c.url);h=social(h,c.title,c.description,c.url);const s={"@context":"https://schema.org","@type":["VideoGame","SoftwareApplication"],"@id":c.url+"#game","name":c.name,"url":c.url,"description":c.description,"applicationCategory":"GameApplication","operatingSystem":"Any (Web Browser, Android, iOS, Windows, macOS)","genre":c.genre,"gamePlatform":["Web Browser","Android","iOS","Windows","macOS"],"playMode":"https://schema.org/SinglePlayer","numberOfPlayers":{"@type":"QuantitativeValue","minValue":1,"maxValue":1},"additionalProperty":{"@type":"PropertyValue","name":"Number of Levels","value":c.levels},"isAccessibleForFree":true,"publisher":{"@id":ORG},"offers":{"@type":"Offer","url":c.url,"price":"0","priceCurrency":"INR","availability":"https://schema.org/InStock"}};if(c.features)s.featureList=c.features;h=jsonld(h,s,x=>/VideoGame|SoftwareApplication/.test(x));await write(path,h)}
async function sarkari(){const injector=await read("scripts/sarkari-schema-injector.js");if(injector)await write("sarkari-sarthi/assets/js/sarkari-schema-injector.js",injector);let p="sarkari-sarthi/index.html",h=await read(p);if(!h)return;const d="Find latest govt jobs, sarkari naukri, admit cards and exam results in India. Verify each notice with the official recruiting authority.";h=title(h,"Sarkari Sarthi — Government Jobs & Sarkari Naukri | GoGo");h=meta(h,"name","description",d);h=meta(h,"name","robots","index, follow, max-image-preview:large");h=link(h,"canonical",DOMAIN+"/sarkari-sarthi/");h=social(h,"Sarkari Sarthi — Government Jobs, Admit Cards & Results",d,DOMAIN+"/sarkari-sarthi/");let m={};try{m=JSON.parse(await read("sarkari-sarthi/jobs/job_manifest.json")||"{}")}catch{}
const jobRecords = buildJobRecordMap(m.jobs);
const jobDirectory = resolve(ROOT, "sarkari-sarthi/job");
let jobPages = [];
try { jobPages = await readdir(jobDirectory, { withFileTypes: true }); } catch {}
for (const entry of jobPages.filter(item => item.isDirectory())) {
  const id = entry.name;
  const pagePath = "sarkari-sarthi/job/" + id + "/index.html";
  let page = await read(pagePath);
  if (!page) continue;
  const indexable = isIndexableJob(jobRecords.get(id));
  page = robotsMeta(page, indexable ? "index,follow,max-image-preview:large" : "noindex,follow");
  /* Generated job pages are data-driven; never mark them ad-eligible. */
  if (!indexable) page = removeJobPostingJsonLd(page);
  await write(pagePath, page);
}
let jobSitemap = await read("sarkari-sarthi/sitemap.xml");
if (jobSitemap) {
  const blocks = jobSitemap.split(/(?=<url>)/);
  const keptBlocks = blocks.filter(block => {
    const match = block.match(/<loc>https:\/\/gogocompany\.in\/sarkari-sarthi\/job\/([^/]+)\//);
    return !match || isIndexableJob(jobRecords.get(match[1]));
  });
  const existingLocations = new Set(
    keptBlocks.flatMap(block => [...block.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]))
  );
  const missingEntries = [];
  for (const [id, job] of jobRecords) {
    if (!isIndexableJob(job)) continue;
    const page = await read("sarkari-sarthi/job/" + id + "/index.html");
    if (!page) continue;
    const location = DOMAIN + "/sarkari-sarthi/job/" + id + "/";
    if (existingLocations.has(location)) continue;
    const lastmod = String(job.last_verified || job.scraped_at || "").match(/^\d{4}-\d{2}-\d{2}/)?.[0] || "";
    missingEntries.push("<url><loc>" + location + "</loc>" + (lastmod ? "<lastmod>" + lastmod + "</lastmod>" : "") + "</url>");
  }
  jobSitemap = keptBlocks.join("");
  if (missingEntries.length) {
    jobSitemap = jobSitemap.replace(/<\/urlset>/i, missingEntries.join("") + "</urlset>");
  }
  console.log("[SEO] Sarkari sitemap eligible records:", [...jobRecords.values()].filter(job => isIndexableJob(job)).length,
    "restored URLs:", missingEntries.length);
  await write("sarkari-sarthi/sitemap.xml", jobSitemap);
  const persistedJobSitemap = await read("sarkari-sarthi/sitemap.xml");
  const missingAfterWrite = missingEntries.filter(entry => {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    return loc && !persistedJobSitemap?.includes("<loc>" + loc + "</loc>");
  });
  if (missingAfterWrite.length) throw new Error("Failed to persist eligible Sarkari job sitemap entries.");
}const g={"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","@id":DOMAIN+"/sarkari-sarthi/#webpage","url":DOMAIN+"/sarkari-sarthi/","name":"Sarkari Sarthi — Government Jobs, Admit Cards & Results","description":d,"inLanguage":"en-IN","isPartOf":{"@id":DOMAIN+"/#website"},"publisher":{"@id":ORG},"mainEntity":{"@id":DOMAIN+"/sarkari-sarthi/#job-dataset"}},{"@type":"WebApplication","@id":DOMAIN+"/sarkari-sarthi/#application","name":"Sarkari Sarthi","url":DOMAIN+"/sarkari-sarthi/","applicationCategory":"BusinessApplication","operatingSystem":"Any","browserRequirements":"Requires JavaScript and a modern web browser","isAccessibleForFree":true,"publisher":{"@id":ORG}},{"@type":"Dataset","@id":DOMAIN+"/sarkari-sarthi/#job-dataset","name":"Sarkari Sarthi Government Recruitment Listings","description":"A periodically refreshed dataset of recruitment notices and related public information. Applicants must verify details against the original recruiting authority.","url":DOMAIN+"/sarkari-sarthi/","creator":{"@id":ORG},"dateModified":m.last_updated||undefined,"distribution":{"@type":"DataDownload","contentUrl":DOMAIN+"/sarkari-sarthi/jobs/job_manifest.json","encodingFormat":"application/json"},"variableMeasured":["Recruitment title","Recruitment source","Publication date when available","Application status when available"]}]};h=jsonld(h,g,x=>/"@type"\s*:\s*"WebSite"/.test(x)||/"@type"\s*:\s*"CollectionPage"/.test(x));if(!h.includes("sarkari-schema-injector.js"))h=h.replace(/<\/head>/i,'  <script type="module" src="assets/js/sarkari-schema-injector.js"></script>\n</head>');await write(p,h)}
async function pika(){let p="pikanews/index.html",h=await read(p);if(h){for(const pattern of [/<meta name="description"[^>]*>/gi,/<link rel="canonical"[^>]*>/gi,/<meta property="og:title"[^>]*>/gi,/<meta property="og:description"[^>]*>/gi,/<meta name="robots"[^>]*>/gi]){let keep=true;h=h.replace(pattern,tag=>{if(keep){keep=false;return tag;}return ""})}const d="Explore global headlines in tech, AI, gaming, business, sports and entertainment. PikaNews links every story to its original publisher.";h=title(h,"PikaNews: Global News Headlines, Tech, AI & Gaming");h=meta(h,"name","description",d);const robotsTag=h.match(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/i)?.[0]||"";const robotsContent=robotsTag.match(/\bcontent=["']([^"']*)["']/i)?.[1]||"";h=meta(h,"name","robots","index,follow,max-image-preview:large");h=meta(h,"property","og:title","PikaNews: Global News Headlines, Tech, AI & Gaming");h=meta(h,"property","og:description",d);h=link(h,"canonical",DOMAIN+"/pikanews/");h=link(h,"alternate",DOMAIN+"/pikanews/feed.xml",'type="application/rss+xml" title="PikaNews RSS Feed"');h=h.replace(/<meta name="robots"[^>]*>/gi,"");h=h.replace(/<meta name="description"[^>]*>/gi,"");h=h.replace(/<meta property="og:title"[^>]*>/gi,"");h=h.replace(/<meta property="og:description"[^>]*>/gi,"");h=h.replace(/<link rel="canonical"[^>]*>/gi,"");h=h.replace(/<\/head>/i,'  <meta name="robots" content="index,follow,max-image-preview:large">\n  <meta name="description" content="'+esc(d)+'">\n  <meta property="og:title" content="PikaNews: Global News Headlines, Tech, AI &amp; Gaming">\n  <meta property="og:description" content="'+esc(d)+'">\n  <link rel="canonical" href="'+DOMAIN+'/pikanews/">\n</head>');await write(p,h)}let pikanewsSitemap=await read("pikanews/sitemap.xml");if(pikanewsSitemap){if(!/<loc>https:\/\/gogocompany\.in\/pikanews\/<\/loc>/i.test(pikanewsSitemap)){pikanewsSitemap=pikanewsSitemap.replace("</urlset>","  <url>\n    <loc>https://gogocompany.in/pikanews/</loc>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>\n</urlset>")}await write("pikanews/sitemap.xml",pikanewsSitemap)}let dirs=[];try{dirs=await readdir(resolve(ROOT,"pikanews/news"),{withFileTypes:true})}catch{return}for(const dir of dirs){if(!dir.isDirectory())continue;const path="pikanews/news/"+dir.name+"/index.html";let a=await read(path);if(!a)continue;const robotsTag=a.match(/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*>/i)?.[0]||"";const robotsContent=robotsTag.match(/\bcontent=["']([^"']*)["']/i)?.[1]||"";const originalEditorial=!/\bnoindex\b/i.test(robotsContent)&&/"@type"\s*:\s*"NewsArticle"/.test(a);a=setAdsEligibility(a,originalEditorial);const blocks=[...a.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];for(const b of blocks){let s;try{s=JSON.parse(b[1])}catch{continue}if(s["@type"]!=="NewsArticle")continue;s.publisher={"@type":"Organization","@id":DOMAIN+"/#organization","name":"GoGo Company","url":DOMAIN+"/"};s.mainEntityOfPage=s.mainEntityOfPage||s.url;s.speakable=s.speakable||{"@type":"SpeakableSpecification","cssSelector":["article.article-detail-static h1.article-title","article.article-detail-static .article-body > p:first-of-type"]};const im=a.match(/<article\b[\s\S]*?<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i);if(im&&!/logo|icon|avatar|placeholder/i.test(im[1])){try{s.image=[new URL(im[1],DOMAIN+"/pikanews/news/"+dir.name+"/").href]}catch{}}else if(Array.isArray(s.image)&&s.image.every(x=>/pikanews-logo\.svg/i.test(String(x))))delete s.image;a=a.replace(b[0],'<script type="application/ld+json">'+serializeJsonLd(s)+'</script>');break}await write(path,a)}}
await game("arrowout/index.html",{name:"Arrow Out!",title:"Arrow Out! — Free 1000-Level Arrow Puzzle Game | GoGo",description:"Play a free arrow puzzle game online. Clear 1,000 arrow-path logic levels on mobile or desktop—an arrow wala puzzle game with no download needed.",url:DOMAIN+"/arrowout/",genre:["Puzzle","Logic","Casual"],levels:1000});
// Product sync uses rsync --delete for /arrowout/, so restore this centrally
// maintained editorial page after every upstream game sync.
const arrowStrategySource=await read("scripts/content/arrowout-strategy.html");
if(!arrowStrategySource)throw new Error("Missing central Arrow Out strategy guide source.");
await write("arrowout/strategy.html",arrowStrategySource);
// The Crystal Quest product directory is also replaced with rsync --delete.
// Restore the centrally maintained strategy article after each product sync.
const crystalStrategySource=await read("scripts/content/crystalquest-strategy.html");
if(!crystalStrategySource)throw new Error("Missing central Crystal Quest strategy guide source.");
await write("crystalquest/strategy.html",crystalStrategySource);
let arrowGuide=await read("arrowout/about.html");
if(arrowGuide){arrowGuide=addKeywordSection(arrowGuide,{heading:"Play a Free Arrow Puzzle Game Online",intro:"Arrow Out! is a free online arrow puzzle game built around path planning and logic. Tap arrows in the right order, clear the board and progress through 1,000 levels. If you are searching for an arrow puzzle game online, a free arrow puzzle game or an arrow wala puzzle game, you can play directly in your browser without a download.",faqs:[["Is Arrow Out a free arrow puzzle game online?","Yes. The browser game can be played for free on supported mobile and desktop browsers."],["How do I solve an arrow wala puzzle game?","Study the direction and path of each arrow, then tap only when its route is clear. Plan the order carefully to avoid blocking other arrows."],["Do I need to install an app?","No download is required to start playing in a supported web browser."]]});await write("arrowout/about.html",arrowGuide)}
await game("crystalquest/index.html",{name:"Crystal Quest",title:"Crystal Quest — Free 27-Level Match-3 Fantasy Puzzle | GoGo",description:"Free online Match-3 puzzle game with 27 fantasy levels, magical gems, Guardian battles and offline PWA support. Try this candy-crush-style gem adventure.",url:DOMAIN+"/crystalquest/",genre:["Match-3","Puzzle","Adventure"],levels:27,features:["27 story-driven puzzle levels","Match-3 magical gem gameplay","Guardian encounters","Relic collection system","Progressive Web App installation support","Offline gameplay through service-worker caching"]});
// Keep the Crystal Quest game shell focused on gameplay; its title and description carry match-3 search intent.
let crystalGuide=await read("crystalquest/guide.html");
if(crystalGuide&&!crystalGuide.includes('href="strategy.html"')){
  crystalGuide=crystalGuide.replace('    <p class="note">','    <p>For practical move-by-move decision tips, see the <a href="strategy.html">Crystal Quest strategy guide</a>, including advice for cascades, layered blockers, Resonance veins and Guardian shields.</p>\n\n    <p class="note">');
  await write("crystalquest/guide.html",crystalGuide);
}
await sarkari();await pika();
// Persistent PikaNews responsive fixes: this script runs after upstream rsync,
// so these rules survive every scheduled source refresh.
let pikaCss=await read("pikanews/css/styles.css");
if(!pikaCss)throw new Error("Missing PikaNews stylesheet after source sync.");
const pikaResponsiveFixes=`
/* GoGo mobile regression fixes (kept after upstream PikaNews sync) */
.mobile-menu { overflow-x: hidden; }
@media (max-width: 420px) {
  .section-header { align-items: flex-start; flex-wrap: wrap; gap: 8px; }
  .section-title { min-width: 0; max-width: 100%; font-size: 21px; overflow-wrap: anywhere; }
  .see-all-link { max-width: 100%; white-space: normal; }
}
`;
if(!pikaCss.includes("/* GoGo mobile regression fixes (kept after upstream PikaNews sync) */")){
  pikaCss += "\n" + pikaResponsiveFixes;
  await write("pikanews/css/styles.css",pikaCss);
}
console.log("SEO post-sync enhancements applied.");
