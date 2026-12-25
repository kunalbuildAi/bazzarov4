import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync('dist/'+f,'utf8');
const sitemap=read('sitemap-0.xml'), hub=read('style-guides/index.html');
for(const [slug,count] of [['hoop-diameter-calculator',2],['tote-dimension-fit-calculator',8],['corporate-gift-budget-calculator',4]]){
 const url='https://bazzaro.in/'+slug+'/',html=read(slug+'/index.html');
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];assert(main,slug);
 assert(sitemap.includes('<loc>'+url+'</loc>'));assert(html.includes('rel="canonical" href="'+url+'"'));assert(hub.includes('href="/'+slug+'/"'));
 assert.equal((main.match(/<h1(?:\s|>)/g)||[]).length,1);
 assert.equal((main.match(/type="number"/g)||[]).length,count);
 assert.equal((main.match(/<label for="[^"]+"/g)||[]).length,count);
 assert(main.includes('aria-live="polite"'));assert(main.includes('numbers entered here are not submitted'));assert(main.includes('checkout is temporarily paused'));
 assert(!main.includes('<form'));assert(!main.includes('type="submit"'));assert(!html.includes('name="robots" content="noindex'));
}
console.log('Three planning calculators: crawlable links, canonicals, labeled inputs and local-only calculation surfaces verified.');
