import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.BAZZARO_BUILD_DIR || 'dist';
const page=readFileSync(join(root,'corporate-gifting/index.html'),'utf8');
assert(page.includes('Corporate gifts for teams and clients.'));
assert(page.includes('Prepare enquiry email'));
assert(page.includes('not submitted to a server'));
assert(!/BZ-CORP-9482|Quotation Request Received|4 business hours|Full Tax Credit|GOTS Organic Duck Canvas|White-Glove Air|The Talisman Executive Suite/.test(page));
for(const src of ['/images/products/croissant-dome-hoops-4.jpg','/images/products/croissant-dome-hoops-2.jpg','/images/products/garden-bloom-tote-4.jpg']) {
 assert(page.includes('src="'+src+'"'),src); assert(existsSync(join(root,src.slice(1))),src);
}
for(const href of ['/category/canvas/','/category/jewellery/']) assert(existsSync(join(root,href.slice(1),'index.html')),href);
assert(page.includes('Corporate Gifting in India | Jewellery &amp; Canvas Totes | BAZZARO'));
console.log('Corporate gifting: original catalogue imagery, working category links, honest email form and SEO checks passed.');
