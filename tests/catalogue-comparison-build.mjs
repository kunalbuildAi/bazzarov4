import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync('dist/'+f,'utf8');
const sitemap=read('sitemap-0.xml'),hub=read('style-guides/index.html');
const copy=JSON.parse(readFileSync('lib/data/productEditorialCopy.json','utf8'));
const photos=JSON.parse(readFileSync('lib/data/releasedProductPhotos.json','utf8'));
for(const [slug,cat,count] of [['earring-size-comparison',['jewellery'],17],['tote-size-comparison',['botanical-floral','graphic-prints'],6]]){
 const url='https://bazzaro.in/'+slug+'/',html=read(slug+'/index.html');
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];assert(main,slug);
 assert(sitemap.includes('<loc>'+url+'</loc>'));assert(html.includes('rel="canonical" href="'+url+'"'));assert(hub.includes('href="/'+slug+'/"'));
 const cards=[...main.matchAll(/<article[^>]*data-slug="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
 assert.equal(cards.length,count);assert.equal(new Set(cards.map(c=>c[1])).size,count);
 for(const [,p,body] of cards){assert(cat.includes(copy[p].sourceCategory));assert(body.includes(copy[p].sourceDimensions));assert(body.includes(photos[p].original));assert(body.includes('/product/'+p+'/'));assert(sitemap.includes('<loc>https://bazzaro.in/product/'+p+'/</loc>'));}
 assert.equal((main.match(/<h1(?:\s|>)/g)||[]).length,1);assert(main.includes('data-dimension-filter'));assert(main.includes('aria-live="polite"'));assert(!main.includes('type="submit"'));assert(main.includes('checkout is temporarily paused'));
 console.log(slug,'exact reviewed catalogue items verified:',count);
}
