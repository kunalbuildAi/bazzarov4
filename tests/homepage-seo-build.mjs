import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {join} from "node:path";
const root=process.env.BAZZARO_BUILD_DIR||"dist";
const html=readFileSync(join(root,"index.html"),"utf8");
const schemas=[...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
const decode=s=>s.replace(/&amp;/g,"&").replace(/&#39;|&#x27;/gi,"'").replace(/&quot;/g,'"').replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
const h1=[...html.matchAll(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/g)].map(m=>decode(m[1]));
assert.deepEqual(h1,["Stainless steel earrings & canvas tote bags."]);
assert.match(html,/<title>Stainless Steel Earrings &amp; Canvas Tote Bags \| BAZZARO India<\/title>/);
assert.match(html,/rel="canonical" href="https:\/\/bazzaro.in\/"/);
assert(!html.includes('name="robots" content="noindex'));
assert(schemas.some(s=>s["@type"]==="WebPage"&&s.url==="https://bazzaro.in/"));
assert(schemas.some(s=>Array.isArray(s["@type"])&&s["@type"].includes("OnlineStore")));
const faq=schemas.find(s=>s["@type"]==="FAQPage");
assert.equal(faq.mainEntity.length,6);
for(const q of faq.mainEntity) {
 assert(decode(html).includes(decode(q.name)),q.name);
 assert(decode(html).includes(decode(q.acceptedAnswer.text)),q.acceptedAnswer.text);
}
for(const path of ["/category/jewellery/earrings/","/category/jewellery/hoop-earrings/","/category/jewellery/huggie-earrings/","/category/jewellery/drop-earrings/","/category/canvas/","/guides/"]) {
 assert(html.includes('href="'+path+'"'),path);
 assert(existsSync(join(root,path.slice(1),"index.html")),path);
}
for(const [,path] of html.matchAll(/href="(\/guide\/[^"]+)"/g)) assert(existsSync(join(root,path.slice(1),"index.html")),path);
assert.match(html,/Jewellery &amp; tote bag buying guides/);
assert(!/waterproof|sweatproof|nickel.free|hypoallergenic|zero green skin/i.test(html));
assert(html.includes("Online checkout temporarily paused"));
assert(!html.includes("/images/hero_model"));
const copy=JSON.parse(readFileSync("lib/data/productEditorialCopy.json","utf8"));
const publicMain=html.match(/<main id="main"[\s\S]*?<\/main>/)?.[0];
assert(publicMain);
for(const [slug,p] of Object.entries(copy).filter(([,p])=>p.reviewStatus==="image-mismatch")) assert(!publicMain.includes('href="/product/'+slug+'/"'),slug);
console.log("Homepage SEO: exact H1/title, canonical, schema/FAQ parity, links, no unsupported claims, no held products, checkout pause.");
