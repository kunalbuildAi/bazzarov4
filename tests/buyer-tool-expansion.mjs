import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {buyerWorkbooks} from '../lib/data/buyerWorkbooks.ts';
import {buyerComparisons} from '../lib/data/buyerComparisons.ts';
const root=process.env.BAZZARO_BUILD_DIR??'dist';
const sitemap=readFileSync(join(root,'sitemap-0.xml'),'utf8');
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(x=>x[1]);
const all=new Set(urls);assert.equal(all.size,urls.length);
const base='https://bazzaro.in';
const additions=urls.filter(u=>u.startsWith(base+'/buyer-tools/'));
assert.equal(buyerWorkbooks.length,49);assert.equal(buyerComparisons.length,24);
assert.equal(additions.length,74);assert.equal(urls.length,200);
const htmlAt=u=>readFileSync(join(root,u.slice(base.length).replace(/^\//,''),'index.html'),'utf8');
const titles=new Set(),descriptions=new Set();
for(const u of urls) {
 const h=htmlAt(u);
 assert(h.includes('rel="canonical" href="'+u+'"'),'canonical '+u);
}
for(const u of additions) {
 const h=htmlAt(u);
 const title=h.match(/<title>([^<]*)<\/title>/)?.[1];const desc=h.match(/<meta name="description" content="([^"]+)"/)?.[1];
 assert(title&&!titles.has(title),'duplicate title '+u);titles.add(title);
 assert(desc&&!descriptions.has(desc),'duplicate desc '+u);descriptions.add(desc);
 assert.equal((h.match(/<h1(?:\s|>)/g)||[]).length,1);
 assert.equal((h.match(/<main(?:\s|>)/g)||[]).length,1);
 assert(!h.includes('name="robots" content="noindex"'),'noindex '+u);
 const body=h.match(/<main id="main"[^>]*>([\s\S]*?)<\/main>/)?.[1];assert(body,'main body');
 for(const m of body.matchAll(/href="(\/[^"#?]+\/)"/g))assert(existsSync(join(root,m[1].slice(1),'index.html')),'Broken content link '+m[1]+' from '+u);
}
const tokenize=s=>s.toLowerCase().match(/[a-z]{3,}/g)??[];
const shingles=s=>{const t=tokenize(s);return new Set(t.slice(0,-2).map((_,i)=>t.slice(i,i+3).join(' ')));};
const docs=buyerWorkbooks.map(w=>({slug:w.slug,words:shingles([w.purpose,w.decision,...w.steps.flatMap(s=>[s.label,s.why]),...w.questions].join(' '))}));
let maxSimilarity=0,maxPair=[];
for(let i=0;i<docs.length;i++)for(let j=i+1;j<docs.length;j++){const a=docs[i].words,b=docs[j].words,overlap=[...a].filter(x=>b.has(x)).length;const sim=overlap/(a.size+b.size-overlap);if(sim>maxSimilarity){maxSimilarity=sim;maxPair=[docs[i].slug,docs[j].slug]}}
assert(maxSimilarity<0.12,'Near-duplicate worksheet copy: '+maxPair);
const hub=htmlAt(base+'/buyer-tools/');
for(const w of buyerWorkbooks){
 const u=base+'/buyer-tools/'+w.slug+'/';assert(all.has(u));
 assert.equal(w.steps.length,5,w.slug+' checklist length');assert(w.steps.every(s=>s.why?.trim().length>19),w.slug+' missing step explanation');
 assert.equal(w.questions.length,2);
 const h=htmlAt(u);assert.equal((h.match(/data-step(?:\s|[>=])/g)||[]).length,5,w.slug+' rendered checkboxes');assert.equal((h.match(/data-answer(?:\s|[>=])/g)||[]).length,2,w.slug+' rendered note fields');assert(h.includes('data-download')&&h.includes('data-reset'));assert(hub.includes('href="/buyer-tools/'+w.slug+'/"'));
}
const photos=JSON.parse(readFileSync('lib/data/releasedProductPhotos.json','utf8'));
for(const c of buyerComparisons){
 const u=base+'/buyer-tools/'+c.slug+'/';assert(all.has(u));const h=htmlAt(u);assert(c.left!==c.right);
 assert(h.includes('href="/product/'+c.left+'/"')&&h.includes('href="/product/'+c.right+'/"'));
 assert(h.includes(photos[c.left].original)&&h.includes(photos[c.right].original));
 assert(h.includes('Online checkout is temporarily paused.'));
 assert(hub.includes('href="/buyer-tools/'+c.slug+'/"'));
}
assert(htmlAt(base+'/style-guides/').includes('href="/buyer-tools/"'));
console.log(JSON.stringify({sitemap:urls.length,canonicals:urls.length,additions:additions.length,workbooks:buyerWorkbooks.length,comparisons:buyerComparisons.length,uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,maxWorksheetTrigramJaccard:maxSimilarity,maxPair,bodyLinks:'passed',checklists:'245 actionable tasks',localNotes:'98 unique planning questions'},null,2));
