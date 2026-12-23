import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
const root = process.env.BAZZARO_BUILD_DIR || "dist";
const read = (p) => readFileSync(join(root,p),"utf8");
const sitemap = read("sitemap-0.xml");
const home = read("index.html");

for (const [style, pattern, minimum] of [
  ["hoop-earrings", /\b(?:hoops?|huggies?)\b/i, 1],
  ["huggie-earrings", /\bhuggies?\b/i, 1],
  ["drop-earrings", /\bdrops?\b/i, 1],
]) {
  const path = "/category/jewellery/"+style+"/";
  const html = read(path.slice(1)+"index.html");
  assert(sitemap.includes("https://bazzaro.in"+path), "Missing style in sitemap: "+style);
  assert(html.includes('rel="canonical" href="https://bazzaro.in'+path+'"'), "Missing self canonical: "+style);
  assert(!html.includes('name="robots" content="noindex'), "Style is noindex: "+style);
  assert(home.includes('href="'+path+'"'), "Home does not link style: "+style);
  const schemas = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  const list = schemas.find(x=>x["@type"]==="CollectionPage")?.mainEntity;
  assert(list?.numberOfItems >= minimum, "Style assortment is empty: "+style);
  for (const item of list.itemListElement) {
    assert(pattern.test(item.name+" "+item.url), "Wrong product in "+style+": "+item.name);
  }
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,"Style must have one H1");
  console.log(style, list.numberOfItems, "products, canonical and sitemap verified");
}
assert(/<title>[^<]*Canvas Tote Bags/.test(read("category/canvas/index.html")));
assert(/<title>[^<]*Stainless Steel Earrings/.test(read("category/jewellery/earrings/index.html")));
assert(!home.includes('/search/?q=hoops')&&!home.includes('/search/?q=huggies')&&!home.includes('/search/?q=drops'));
console.log("Keyword landing page checks passed.");
