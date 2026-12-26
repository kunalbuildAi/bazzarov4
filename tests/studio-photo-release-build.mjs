import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { join } from "node:path";
const root=process.env.BAZZARO_BUILD_DIR||"dist";
const photos=JSON.parse(readFileSync("lib/data/releasedProductPhotos.json","utf8"));
const editorial=JSON.parse(readFileSync("lib/data/productEditorialCopy.json","utf8"));
const read=p=>readFileSync(join(root,p),"utf8");
assert.equal(Object.keys(photos).length,23);
assert.equal(Object.values(photos).filter(x=>x.isStudio).length,20);
const home=read("index.html"),shop=read("shop/index.html"),feed=read("feed.xml");
const sitemap=read("sitemap-0.xml");
const retired=JSON.parse(readFileSync("lib/data/retiredProductSlugs.json","utf8"));
assert.equal(retired.length,12);
assert.equal(Object.keys(editorial).length,23);
for(const slug of retired) {
 assert(!editorial[slug] && !photos[slug]);
 assert(!existsSync(join(root,"product/"+slug+"/index.html")),slug);
 assert(!shop.includes('/product/'+slug+'/'),slug+" linked by shop");
 assert(!feed.includes('<g:id>'+slug+'</g:id>'),slug+" in feed");
 assert(!sitemap.includes('/product/'+slug+'/'),slug+" in sitemap");
}
for(const [slug,d] of Object.entries(editorial)){
 assert.equal(d.reviewStatus,"reference-review");
 const path="product/"+slug+"/index.html";
 const p=photos[slug];assert(p);
 for(const url of new Set([p.primary,p.original,...p.gallery.map(x=>x.src)])){
  const local=join(root,url.slice(1));assert(existsSync(local),url);assert(statSync(local).size>5000,url);
 }
 const html=read(path);
 for(const img of p.gallery) assert(html.includes(img.src),slug+" missing gallery image "+img.src);
 assert(!html.includes("First photo uses an AI-assisted white-background studio visual"));
 assert(html.includes("All product views"));
 const galleryFirst=html.indexOf('src="'+p.primary+'"');
 assert(galleryFirst>=0,slug+" primary not rendered");
 if(p.isStudio){
  const original=html.indexOf('src="'+p.original+'"');
  assert(original>galleryFirst,slug+" original precedes studio");
  assert(html.includes("Studio illustration"),slug+" missing disclosure");
  assert(p.primary.startsWith("/images/studio-primary/"));
 }
 assert(shop.includes(p.primary),slug+" missing primary in shop");
 assert(feed.includes('<g:id>'+slug+'</g:id>'));
 assert(sitemap.includes('/product/'+slug+'/'));
}
assert(home.includes('/images/studio-primary/goccia-teardrop-hoops.webp'));
assert(home.includes('/images/studio-primary/rustic-bloom-tote.webp'));
assert(home.includes('Studio illustrations'));
assert(home.includes('Online checkout temporarily paused'));
console.log('23 liveable products; 20 new studio photos first, 3 original-only, 12 retired absent from shop/PDP/feed/sitemap. Homepage and file checks passed.');
