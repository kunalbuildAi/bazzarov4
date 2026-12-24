import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read = p => readFileSync("dist"+p+"index.html", "utf8");
const sitemap = readFileSync("dist/sitemap-0.xml","utf8");
const checks = [
  ["huggie-vs-hoop-earrings", "/category/jewellery/huggie-earrings/", "/product/riviera-ribbed-huggies/"],
  ["earrings-for-office-and-evenings", "/category/jewellery/drop-earrings/", "/product/quadra-hammered-studs/"],
  ["choosing-the-right-tote-size", "/category/canvas/", "/product/garden-bloom-tote/"],
];
const journal=read("/guides/");
for(const [slug,category,product] of checks){
  const route="/guide/"+slug+"/", html=read(route);
  assert(sitemap.includes("https://bazzaro.in"+route), slug+" missing from sitemap");
  assert(html.includes('rel="canonical" href="https://bazzaro.in'+route+'"'), slug+" lacks correct canon");
  assert(!html.includes('name="robots" content="noindex'), slug+" unexpectedly excluded");
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1);
  assert(journal.includes('href="'+route+'"'), slug+" not discoverable via journal");
  assert(read(category).includes('href="'+route+'"'), slug+" not linked from relevant category");
  assert(html.includes('href="'+category+'"'));
  assert(html.includes('href="'+product+'"'));
  read(product);
  assert(html.includes('"@type":"Article"'), slug+" lacks Article schema");
}
console.log("SEO growth guides: sitemap, canonical, article schema, H1, indexability, internal links, and linked product existence passed.");
