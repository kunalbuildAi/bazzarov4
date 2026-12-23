import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {join} from "node:path";
const root=process.env.BAZZARO_BUILD_DIR||"dist";
const copy=JSON.parse(readFileSync("lib/data/productEditorialCopy.json","utf8"));
const photos=JSON.parse(readFileSync("lib/data/releasedProductPhotos.json","utf8"));
const read=p=>readFileSync(join(root,p),"utf8");
const decode=s=>s.replace(/&quot;/g,'"').replace(/&#39;|&#x27;/gi,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
const normalize=s=>decode(s).replace(/<!--[^]*?-->/g,"").replace(/\s+/g," ").trim();
const retired=JSON.parse(readFileSync("lib/data/retiredProductSlugs.json","utf8"));
assert.equal(Object.keys(copy).length,23);
assert.equal(retired.length,12);
for(const slug of retired) {assert(!copy[slug]);assert(!photos[slug]);assert(!existsSync(join(root,"product/"+slug+"/index.html")),slug);}
const titleSet=new Set(),metaSet=new Set(),nameSet=new Set(),descriptionSet=new Set();
let actualAlt=0;
for(const [slug,d] of Object.entries(copy)){
 assert.equal(d.reviewStatus,"reference-review");
 const html=read("product/"+slug+"/index.html");
 const title=normalize(html.match(/<title>([^<]+)<\/title>/)[1]);
 const meta=decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
 const name=normalize(html.match(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/)[1]);
 const canonical=html.match(/rel="canonical" href="([^"]*)"/)[1];
 const schemas=[...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 const product=schemas.find(s=>s["@type"]==="Product");
 const faq=schemas.find(s=>s["@type"]==="FAQPage");
 assert.equal(title,d.seoTitle,slug+" title mismatch");
 assert.equal(meta,d.seoDescription,slug+" meta mismatch");
 assert.equal(name,d.name,slug+" visible name mismatch");
 assert.equal(product.name,d.name,slug+" schema name mismatch");
 assert.equal(product.description,d.description,slug+" schema copy mismatch");
 assert(normalize(html).includes(normalize(d.description)),slug+" visible description missing");
 assert.equal(canonical,"https://bazzaro.in/product/"+slug+"/");
 assert.equal(product.url,canonical);
 if(d.reviewStatus!=="image-mismatch"){assert.equal(product.offers.priceCurrency,"INR");assert.equal(product.offers.shippingDetails.deliveryTime,undefined);}
 assert(faq.mainEntity.length===3);
 for(const q of faq.mainEntity) {assert(normalize(html).includes(normalize(q.name)));assert(normalize(html).includes(normalize(q.acceptedAnswer.text)));}
 const record=photos[slug];assert(record);
 assert(product.image?.includes("https://bazzaro.in"+record.original),slug+" missing original reference schema");
 assert(normalize(html).includes(normalize(record.alt)),slug+" primary alt missing");
 assert(html.includes(record.primary),slug+" primary asset missing");actualAlt++;
 titleSet.add(title);metaSet.add(meta);nameSet.add(name);descriptionSet.add(product.description);
}
for(const set of [titleSet,metaSet,nameSet,descriptionSet])assert.equal(set.size,23);

console.log("23 published unique titles/meta/visible names/descriptions/canonical/schema/FAQ; 12 retired routes excluded; "+actualAlt+" materialized primary image alt checks.");
