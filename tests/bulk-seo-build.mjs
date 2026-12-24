import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const root=process.env.BAZZARO_BUILD_DIR??'dist';
const read=p=>readFileSync(join(root,p),'utf8');
const sitemap=read('sitemap-0.xml');
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);
const base='https://bazzaro.in';
const edited=urls.filter(u=>u.startsWith(base+'/edit/'));
const guideUrls=urls.filter(u=>u.startsWith(base+'/style-guides/')&&u!==base+'/style-guides/');
const hubUrls=[base+'/edits/',base+'/style-guides/'];
const titles=new Set();
const descriptions=new Set();
const originalPhotos=JSON.parse(readFileSync('lib/data/releasedProductPhotos.json','utf8'));
const photoSet=new Set(Object.values(originalPhotos).map(x=>x.original));
assert.equal(edited.length,9,'All 9 validated commercial edits should build on released default catalogue');
assert.equal(guideUrls.length,22);
for(const url of [...edited,...guideUrls,...hubUrls]) {
 const path=url.slice(base.length); const html=read(path.slice(1)+'index.html');
 assert(html.includes('rel="canonical" href="'+url+'"'),'Missing canonical: '+url);
 assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,'H1: '+url);
 assert.equal((html.match(/<main(?:\s|>)/g)||[]).length,1,'Main landmark: '+url);
 assert(!html.includes('name="robots" content="noindex'),'Unexpected noindex: '+url);
 const title=html.match(/<title>([^<]*)<\/title>/)?.[1];const desc=html.match(/<meta name="description" content="([^"]+)"/g)?.[0];
 assert(title&&!titles.has(title),'Missing/duplicate title');titles.add(title);
 assert(desc&&!descriptions.has(desc),'Missing/duplicate meta');descriptions.add(desc);
 const schemas=[...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 assert(schemas.some(x=>x['@type']==='BreadcrumbList'),'Breadcrumbs absent: '+url);
 // Shell may use unrelated decorative and responsive images; audit our new content only.
 const body=html.match(/<main id="main"[^>]*>([\s\S]*?)<\/main>/)?.[1];assert(body,'Missing main content');
 const imageRefs=[...body.matchAll(/<img\b[^>]*\bsrc="([^\"]+)"[^>]*>/g)].map(m=>m[1]);
 assert(imageRefs.length>0,'No catalogue photos: '+url);
 for(const img of imageRefs){assert(photoSet.has(img),'Non-original/unreviewed photo: '+img);assert(existsSync(join(root,img.slice(1))),'Image did not build: '+img)}
 for(const m of body.matchAll(/href="(\/(?:edit\/|edits\/|style-guides\/|category\/|guide\/|product\/|shipping\/|corporate-gifting\/|shop\/|guides\/)[^"]*)"/g)){
  assert(existsSync(join(root,m[1].slice(1),'index.html')),'Broken content link '+m[1]+' from '+url);
 }
 if(edited.includes(url)){
  const collection=schemas.find(x=>x['@type']==='CollectionPage');
  assert.equal(collection.url,url);
  assert(collection.mainEntity.numberOfItems>=3,'Sparse edit: '+url);
  const skus=collection.mainEntity.itemListElement.map(x=>x.url.split('/').filter(Boolean).at(-1));
  assert.equal(new Set(skus).size,skus.length,'Duplicate SKU');
  for (const sku of skus){assert(originalPhotos[sku],'Unreviewed SKU '+sku);assert(body.includes('/product/'+sku+'/'),'Unlinked schema product '+sku)}
  if(url.endsWith('/gifts-under-1500/')) for (const sku of skus){
    const p=read('product/'+sku+'/index.html');const pd=[...p.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(x=>x['@type']==='Product');
    assert(pd.offers.price<1500,'Over-price product '+sku);
  }
  assert(body.includes('Online checkout is temporarily paused.'),'Missing checkout pause');
  console.log('edit',url,skus.length,'products');
 }
 if(guideUrls.includes(url)){
  const a=schemas.find(x=>x['@type']==='Article');assert(a&&a.url===url);assert(a.wordCount>=1400,'Guide shorter than 1,400 words: '+url);
  const copy=body.match(/<div[^>]+data-guide-copy[^>]*>([\s\S]*?)<\/div>/)?.[1];assert(copy,'Missing visible guide copy');
  const visible=copy.replace(/<[^>]*>/g,' ').replace(/&\w+;|&#\d+;/g,' ').trim().split(/\s+/).length;
  if(url.includes('gold-tone-vs-gold-plated')) assert(body.includes('https://www.bis.gov.in/hallmarking-overview/') && body.includes('https://consumer.ftc.gov/articles/buying-platinum-gold-and-silver-jewelry')) ;
  if(url.includes('earring-posts-and-backings')) assert(body.includes('https://www.eternoindia.com/') && body.includes('https://www.mannajewellers.com/'));
  assert(visible>=1400,'Visible copy short: '+url+' '+visible);console.log('guide',url,visible,'rendered words');
 }
}
const homepage=read('index.html');
for(const u of hubUrls) assert(homepage.includes('href="'+u.slice(base.length)+'"'),'Hub is orphaned '+u);
for(const url of edited)assert(read('edits/index.html').includes('href="'+url.slice(base.length)+'"'));
for(const url of guideUrls)assert(read('style-guides/index.html').includes('href="'+url.slice(base.length)+'"'));
console.log('SEO batch: '+(edited.length+guideUrls.length+hubUrls.length)+' unique indexable additions, '+urls.length+' sitemap URLs; titles/meta/canonicals/schema/links/images/word count verified.');
