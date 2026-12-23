import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {validatedPublishedGuides,preferReviewedGuide} from "../lib/guideSync.ts";
import {productJsonLd, organizationJsonLd, articleJsonLd, serializeJsonLd} from "../lib/jsonld.ts";
const product={slug:"sample", name:"Sample earrings",description:"Sample",price:999,categorySlug:"jewellery",currency:"INR",colors:["Gold"],stock:0};
test("visible delivery and stock policy in search metadata",()=>{
 const p=productJsonLd({product,image:"/images/sample.jpg"});
 assert.equal(p.offers.shippingDetails.shippingRate.value,99);
 assert.equal(p.offers.hasMerchantReturnPolicy.merchantReturnDays,7);
 assert.equal(p.offers.hasMerchantReturnPolicy.merchantReturnLink,"https://bazzaro.in/shipping/");
 assert.equal(p.offers.availability,"https://schema.org/OutOfStock");
 assert.equal(productJsonLd({product:{...product,price:999.01,stock:3}}).offers.shippingDetails.shippingRate.value,0);
 assert.equal(productJsonLd({product:{...product,stock:undefined}}).offers.availability,"https://schema.org/OutOfStock");
 assert.equal(p.mpn,undefined);assert.equal(p.offers.priceValidUntil,undefined);
});
test("unverified legal address and accepted payment methods excluded",()=>{
 const d=organizationJsonLd();assert.equal(d.address,undefined);assert.equal(d.legalName,undefined);assert.equal(d.paymentAccepted,undefined);
 assert.equal(d.hasMerchantReturnPolicy.merchantReturnDays,7);
});
test("article uses actual published date and brand identity",()=>{
 const d=articleJsonLd({slug:"example",title:"Example",excerpt:"Example",publishedAt:"2026-06-15"});
 assert.equal(d.datePublished,"2026-06-15");assert.equal(d.author.name,"BAZZARO");
});
test("public search crawlers allowed and API excluded",()=>{
 const robots=readFileSync("public/robots.txt","utf8");assert.match(robots,/User-agent: \*\nAllow: \/\nDisallow: \/api\//);assert(!robots.includes("Disallow: /\n"));
 const rewrites=JSON.parse(readFileSync("vercel.json","utf8")).rewrites;
 assert.deepEqual(rewrites.map(x=>x.source),["/api/commerce/bazzaro/v1/products","/api/commerce/bazzaro/v1/guides"]);
});

test("WordPress journal sync rejects invalid and duplicate routes",()=>{
 const g={slug:"earring-care",title:"Care guide",excerpt:"Care",category:"Care",publishedAt:"2026-01-01",readTime:"2 min read",content:["Use a soft cloth."]};
 assert.deepEqual(validatedPublishedGuides([g]),[g]);
 for(const rows of [[g,g],[{...g,slug:"../admin"}],[{...g,publishedAt:"2026-02-31"}],[{...g,content:[{}]}]]) assert.equal(validatedPublishedGuides(rows),null);
});

test("remote JSON-LD text cannot escape its script element",()=>{
 const value={description:"</script><script>bad()</script>&"};
 const serialized=serializeJsonLd(value);
 assert(!serialized.includes("<"));assert(!serialized.includes("&"));assert.deepEqual(JSON.parse(serialized),value);
});

test("known stale WordPress claims use reviewed guide copy without blocking clean updates",()=>{
 const reviewed={slug:"earring-care",title:"Care guide",excerpt:"Care for gold-tone earrings",category:"Care",publishedAt:"2026-01-01",readTime:"2 min read",content:["Use a soft cloth."]};
 const stale={...reviewed,publishedAt:"2026-03-01",excerpt:"100% waterproof",content:["Guaranteed sweatproof."]};
 assert.deepEqual(preferReviewedGuide(stale,reviewed),{...reviewed,publishedAt:"2026-03-01"});
 const clean={...reviewed,content:["Wipe after use."]};assert.deepEqual(preferReviewedGuide(clean,reviewed),clean);
 assert.deepEqual(preferReviewedGuide(stale,undefined),stale);
});
