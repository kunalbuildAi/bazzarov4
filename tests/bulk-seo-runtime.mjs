import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {readFileSync} from 'node:fs';
const site=process.env.BASE_URL??'http://127.0.0.1:4878';
const paths=[...readFileSync('dist/sitemap-0.xml','utf8').matchAll(/<loc>https:\/\/bazzaro\.in(.*?)<\/loc>/g)].map(m=>m[1]).filter(p=>/^\/(?:edit\/|edits\/|style-guides\/)/.test(p));
assert.equal(paths.length,47);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH??'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try {
 for(const viewport of [{width:390,height:844},{width:1440,height:900}]){
  const context=await browser.newContext({viewport});
  await context.route('**/*',route=>route.request().url().startsWith(site)?route.continue():route.abort());
  const page=await context.newPage();const errors=[];page.on('pageerror',error=>errors.push(error.message));
  for(const p of paths){
   const response=await page.goto(site+p,{waitUntil:'domcontentloaded'});assert.equal(response.status(),200,p);
   await page.locator('main h1').waitFor({state:'visible'});
   const h=await page.locator('main h1').count();assert.equal(h,1,p);
   for(const img of await page.locator('main img').all()) {await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());}
   assert(await page.locator('main img').count()>0,'No images '+p);
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);assert(!overflow,'Horizontal overflow '+p+' '+viewport.width);
   assert.equal(await page.locator('main').count(),1);
   if (['/edit/chunky-hoop-earrings/','/style-guides/how-to-choose-earrings-as-a-gift/','/style-guides/gold-tone-vs-gold-plated-vs-solid-gold/','/style-guides/earring-posts-and-backings-explained/','/edits/','/style-guides/how-to-measure-tote-handle-drop/','/style-guides/how-to-organise-a-canvas-tote/','/style-guides/how-to-compare-corporate-gift-quotes/','/style-guides/how-to-style-earrings-with-glasses/','/style-guides/how-to-read-earring-product-photographs/','/style-guides/how-to-choose-earrings-for-a-saree/','/style-guides/employee-welcome-kit-checklist/','/style-guides/how-to-store-earrings-for-travel/','/style-guides/how-to-choose-a-tote-bag-as-a-gift/','/style-guides/event-gifting-quantity-planning/','/style-guides/earring-weight-vs-size/','/style-guides/how-to-check-tote-opening-and-closure/','/style-guides/stainless-steel-vs-sterling-silver-earrings/','/style-guides/earrings-and-headphones/','/style-guides/tote-bag-for-library-and-bookshop/','/style-guides/how-to-style-earrings-with-short-hair/','/style-guides/how-to-brief-a-corporate-gifting-supplier/','/style-guides/geometric-vs-organic-jewellery-shapes/','/style-guides/canvas-tote-care-during-rainy-season/','/style-guides/one-statement-accessory-or-layered-jewellery/','/style-guides/how-to-read-a-tote-print/','/style-guides/canvas-tote-vs-shoulder-bag/','/style-guides/stud-earrings-vs-hoop-earrings/','/style-guides/will-an-a4-folder-fit-in-a-canvas-tote/','/style-guides/textured-vs-smooth-earrings/','/style-guides/hoop-earring-inner-vs-outer-diameter/','/style-guides/corporate-gift-sample-approval-checklist/','/style-guides/employee-farewell-and-thank-you-gift-planning/','/style-guides/canvas-tote-vs-jute-bag/','/style-guides/tote-bag-for-metro-commute/','/style-guides/event-gift-distribution-checklist/'].includes(p)) {
     const result=await new AxeBuilder({page}).include('#main').analyze();const critical=result.violations.filter(x=>['serious','critical'].includes(x.impact));assert.equal(critical.length,0,p+' accessibility '+JSON.stringify(critical.map(x=>x.id)));}
   console.log(viewport.width,p,'OK');
  }
  assert.deepEqual(errors,[]);await context.close();
 }
}finally{await browser.close()}
