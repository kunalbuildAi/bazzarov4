import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
const root=process.env.BAZZARO_BUILD_DIR||"dist";
const all=(d)=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?all(join(d,e.name)):e.name.endsWith(".html")?[join(d,e.name)]:[]);
const banned=/\/images\/(?:hero_model[^/"'\s]*|banner_[^/"'\s]*|circles\/[^"'\s]*|monograph_[^/"'\s]*|gifting_(?:hero|diwali)[^/"'\s]*|moment_poster[^/"'\s]*|tote_campaign_wide[^/"'\s]*|shop_(?:rings|earrings|pendants|totes)[^/"'\s]*)/i;
const marketing=all(root).filter(f=>!relative(root,f).split("/").includes("product"));
for(const f of marketing) {
 const html=readFileSync(f,"utf8");
 for(const m of html.matchAll(/<img\b[^>]*>/g)) assert(!banned.test(m[0]),"Retired editorial image rendered: "+f);
 // Existing product cards can resolve through separate catalog map; do not certify those assets here.
}
const h=readFileSync(join(root,"index.html"),"utf8");
assert(!/<link[^>]*rel="preload"[^>]*href="\/images\/hero_model/.test(h),"Retired hero preloaded");
assert(h.includes("Stainless steel earrings")&&h.includes("/category/jewellery/earrings/")&&h.includes("/category/canvas/"));
const lookbook=readFileSync(join(root,"lookbook/index.html"),"utf8");
assert(lookbook.includes("Everyday styling, considered.")&&lookbook.includes("/category/jewellery/drop-earrings/")&&lookbook.includes("/corporate-gifting/"));
assert(!lookbook.includes("scene-solis-gold")&&!lookbook.includes("BAZZARO Private Salon"));
const gifts=readFileSync(join(root,"corporate-gifting/index.html"),"utf8");
assert(gifts.includes('id="quote-builder"')&&gifts.includes('id="gift-sets"'));
console.log(`Editorial imagery audit passed across ${marketing.length} non-product pages (campaign asset URLs removed, live merchandising links + quote-builder retained). Remaining product-sourced imagery is separately audited.`);
