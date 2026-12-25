import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFileSync} from 'node:fs';
const base=process.env.TEST_BASE??'http://127.0.0.1:4321';
const urls=[...readFileSync('dist/sitemap-0.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname).filter(p=>p.startsWith('/buyer-tools/'));
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true});
let verified=0;
for(const width of [390,1440]){
 const page=await browser.newPage({viewport:{width,height:844},acceptDownloads:true});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 for(const url of urls){
   errors.length=0;
   const response=await page.goto(base+url,{waitUntil:'domcontentloaded',timeout:30000});assert.equal(response.status(),200,url);
   const bounds=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert(bounds.scroll<=bounds.width+1,url+' overflow '+JSON.stringify(bounds));
   assert.equal(await page.locator('h1').count(),1);
   const tool=page.locator('[data-workbook]');
   if(await tool.count()){
     const step=tool.locator('[data-step]').first();await step.check();
     await tool.locator('[data-answer]').first().fill('Private test note');
     await page.waitForFunction(()=>document.querySelector('[data-progress]')?.textContent?.startsWith('1 of 5'));
     const dlPromise=page.waitForEvent('download');await tool.locator('[data-download]').click();const dl=await dlPromise;
     const stream=await dl.createReadStream();let data='';for await(const c of stream)data+=c.toString();
     assert(data.includes('[x]')&&data.includes('Private test note'),url+' download');
     await tool.locator('[data-reset]').click();assert.equal(await step.isChecked(),false);assert.equal(await tool.locator('[data-answer]').first().inputValue(),'');
   }else if(url!='/buyer-tools/'){
     assert.equal(await page.locator('main img').count(),2);
     await page.locator('main img').first().evaluate(el=>el.decode());await page.locator('main img').last().evaluate(el=>el.decode());
   }
   assert.equal(errors.length,0,url+' '+errors.join(', '));verified++;
 }
 await page.close();
}
await browser.close();console.log('Interactive buyer pages verified: '+verified+' route/viewport combinations; real checklist, local download, reset and product image decode checks passed.');
