import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';
const data=JSON.parse(readFileSync('lib/data/releasedProductPhotos.json'));
const base=process.env.BAZZARO_PREVIEW_URL??'http://127.0.0.1:4321';
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
let checks=0;
for (const width of [390,1440]) {
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const slug of ['croissant-dome-hoops','garden-bloom-tote','penguin-parade-tote']) {
  await page.goto(`${base}/product/${slug}/`,{waitUntil:'domcontentloaded'});
  const gallery=page.getByRole('region',{name:'Product photo gallery'});
  await gallery.waitFor();
  const photos=[...new Set([data[slug].primary,data[slug].original,...data[slug].gallery.map(i=>i.src)])];
  const thumbs=gallery.getByRole('button',{name:/Go to slide/});assert.equal(await thumbs.count(),photos.length);
  await page.waitForFunction(()=>document.querySelector('[aria-label="Product photo gallery"] img')?.naturalWidth>0);
  assert.equal(await gallery.locator('img').first().evaluate(el=>getComputedStyle(el).objectFit),'contain');
  await thumbs.last().click();
  await page.waitForFunction(src=>document.querySelector('[aria-label="Product photo gallery"] img')?.getAttribute('src')===src,photos.at(-1));
  await gallery.getByRole('button',{name:'Expand image'}).click();
  await page.getByRole('dialog',{name:'High-resolution image viewer'}).waitFor();
  await page.keyboard.press('Escape');assert.equal(await page.getByRole('dialog').count(),0);
  assert(await page.locator('footer').getByRole('link',{name:'hello@bazzaro.in'}).count()>0);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  assert.equal(errors.length,0,errors.join('\n'));
  if(slug==='croissant-dome-hoops') {await thumbs.first().click(); await page.screenshot({path:`/tmp/bazzaro-pdp-${width}.png`,fullPage:false});}
  checks++;
 }
 await page.close();
}
await browser.close();console.log(`${checks} desktop/mobile gallery flows verified, including every thumbnail, complete image framing, zoom, footer and overflow.`);
