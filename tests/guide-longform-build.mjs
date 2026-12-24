import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
const registry=JSON.parse(readFileSync("lib/data/releasedProductPhotos.json","utf8"));
// Exact current original asset bytes from the prior reviewed SEO candidate.
const originalAssetHashes={
  "riviera-ribbed-huggies": "dc34d02d6fa500585bdd5d8eaa006971dcd880d3ade853764a9811cc8ae68cd7",
  "aurelia-tubular-hoops": "d3a0575c8fbcb12bb40b983c56f0b6e9b70f56d7559fea4a89b0e06f2a0a00ae",
  "quadra-hammered-studs": "690f362d3974c4bbf370283c6180399a5c1095fff19fea394aa22fb2a5d30dff",
  "lunaire-double-disc-drops": "20020f750fb22af4d2ff7e6deedb6fd7818e6c03e3b15b3ce3b99ae335853d25",
  "garden-bloom-tote": "2c9f011a591de73b03c58b29446f17c37b4252bb6baeb1280f7574421b929bfa",
  "be-kind-tote": "b4dd774039e00e32a9f9a9b0e97692b43d20bd34b7d9d10b06b6a783292e98c8"
};
const checks=[
  ["huggie-vs-hoop-earrings",["riviera-ribbed-huggies","aurelia-tubular-hoops"],["What is the difference between huggies and hoop earrings?","What size should huggie earrings be?","How big are BAZZARO huggie and hoop earrings?","What is the best size for hoop earrings?"]],
  ["earrings-for-office-and-evenings",["quadra-hammered-studs","lunaire-double-disc-drops"],["Which earrings work for office wear?","Everyday earrings with a kurta","Earrings for celebrations"]],
  ["choosing-the-right-tote-size",["garden-bloom-tote","be-kind-tote"],["What size canvas tote bag is good for college?","Can a canvas tote hold a laptop for work?","Do you need a college tote bag with a zip?"]],
];
const sitemap=readFileSync("dist/sitemap-0.xml","utf8");
for(const [slug,products,headings] of checks){
  const route="/guide/"+slug+"/";
  const html=readFileSync("dist"+route+"index.html","utf8");
  const copy=html.match(/<article data-guide-copy[^>]*>([\s\S]*?)<\/article>/);
  assert(copy,slug+" needs a semantic longform article");
  const text=copy[1].replace(/<[^>]+>/g," ").replace(/&#(?:x[\da-f]+|\d+);|&[a-z]+;/gi,"x");
  const count=text.trim().split(/\s+/).length;
  assert(count>=1400 && count<=1650,slug+" page length out of editorial target: "+count);
  assert((copy[1].match(/<h2\b/g)||[]).length>=6,slug+" insufficient semantic heading structure");
  for(const heading of headings) assert(text.includes(heading),slug+" misses related-search question "+heading);
  assert(sitemap.includes("https://bazzaro.in"+route),"Missing sitemap page");
  assert(html.includes('rel="canonical" href="https://bazzaro.in'+route+'"'),"Wrong canonical");
  assert(html.includes('"@type":"Article"'),"No Article schema");
  for(const product of products){
    const source=registry[product].original;
    assert(source.startsWith("/images/products/") && !source.includes("studio-primary"),"Not an original catalogue source");
    assert(html.includes('src="'+source+'"'),"Missing reviewed original "+source);
    assert(html.includes('href="/product/'+product+'/"'),"Missing real product link");
    const image=readFileSync("public"+source);
    assert(image.length>5000);
    assert.equal(createHash("sha256").update(image).digest("hex"),originalAssetHashes[product],source+" changed from reviewed original bytes");
    assert(existsSync("dist"+source),"Missing original photo in static release");
    assert(existsSync("dist/product/"+product+"/index.html"),"Missing product page");
  }
  const photoSection=html.match(/aria-label="Catalogue comparison photos"[^>]*>([\s\S]*?)<\/figure><\/div>/);
  assert(photoSection && !photoSection[1].includes("/images/studio-primary/"),"Missing photo section or unexpected generated studio asset");
  console.log(slug+": "+count+" words, headings, original catalogue photo hashes, links, article schema, canonical and sitemap passed");
}
