import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
const server=spawn('python3',['-m','http.server','4377','--bind','127.0.0.1','--directory','dist'],{stdio:'ignore'});
let browser;
try {
 await new Promise(r=>setTimeout(r,1000));
 browser=await chromium.launch({...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}),headless:true,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/*',route=>route.request().url().startsWith('http://127.0.0.1:4377/')?route.continue():route.abort());
 await page.goto('http://127.0.0.1:4377/corporate-gifting/',{waitUntil:'networkidle'});
 await page.locator('h1').waitFor();
 assert.match(await page.locator('h1').innerText(),/Corporate gifts for teams and clients/);
 await page.locator('a').filter({hasText:'Enquire about canvas totes'}).click();
 assert.equal(await page.locator('#g-gift').inputValue(),'Canvas totes');
 await page.locator('#g-name').fill('Test Buyer');await page.locator('#g-company').fill('Preview Business');await page.locator('#g-email').fill('test@example.invalid');await page.locator('#g-quantity').fill('25');await page.locator('#g-budget').fill('1500');
 await page.getByRole('button',{name:'Prepare enquiry email'}).click();
 const draft=await page.getByRole('link',{name:'Open email draft'}).getAttribute('href');
 assert.match(draft,/^mailto:concierge@bazzaro.in\?/);assert.match(decodeURIComponent(draft),/Quantity: 25/);assert.match(decodeURIComponent(draft),/Gifts: Canvas totes/);assert.match(decodeURIComponent(draft),/Budget per gift \(INR\): 1500/);
 assert(await page.getByText('Nothing has been sent yet.',{exact:false}).isVisible());
 await page.locator('#g-quantity').fill('30');assert.equal(await page.getByRole('link',{name:'Open email draft'}).count(),0);
 await page.locator('summary').filter({hasText:'Can I choose different products for my team?'}).click();assert(await page.getByText('Tell us which designs you like',{exact:false}).isVisible());
 await page.reload({waitUntil:'networkidle'});await page.evaluate(()=>window.scrollTo(0,0));
 await page.screenshot({path:'/tmp/bazzaro-corporate-desktop.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});await page.reload({waitUntil:'networkidle'});await page.evaluate(()=>window.scrollTo(0,0));
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const images=await page.locator('main img').evaluateAll(imgs=>imgs.filter(i=>i.getBoundingClientRect().width>0).map(i=>({src:i.getAttribute('src'),complete:i.complete,naturalWidth:i.naturalWidth})));
 // Load all lazy assets before checking them.
 await page.locator('#gift-sets').scrollIntoViewIfNeeded();await page.waitForTimeout(250);
 const core=await page.locator('img[src*="croissant-dome-hoops-4"],img[src*="croissant-dome-hoops-2"],img[src*="garden-bloom-tote-4"]').evaluateAll(imgs=>imgs.map(i=>({src:i.src,ok:i.complete&&i.naturalWidth>0})));
 assert.equal(core.length,3);assert(core.every(i=>i.ok),JSON.stringify(core));
 await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:'/tmp/bazzaro-corporate-mobile.png',fullPage:true});
 assert.equal(errors.length,0,errors.join('\n'));
 console.log('Corporate gifting desktop/mobile: form, email draft (not sent), FAQ, image load and responsive layout passed.');
} finally { await browser?.close();server.kill(); }
