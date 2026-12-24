import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const site=process.env.BASE_URL??'http://127.0.0.1:4878';
const expected=[['/','How much do BAZZARO canvas tote bags cost?'],['/category/canvas/','Art print canvas tote bags'],['/guide/choosing-the-right-tote-size/','Canvas Tote Bag Size Guide for College and Work'],['/corporate-gifting/','Can I request luxury corporate gifts or a bespoke gift hamper?']];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH??'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try {
  for (const viewport of [{width:390,height:844},{width:1440,height:900}]){
    const c=await browser.newContext({viewport});
    await c.route('**/*',route=>route.request().url().startsWith(site)?route.continue():route.abort());
    const page=await c.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
    for (const [path, title] of expected){
      const response=await page.goto(site+path,{waitUntil:'domcontentloaded'});
      assert.equal(response.status(),200,path);
      const heading=(path==='/'||path==='/corporate-gifting/' ? page.locator('summary').filter({hasText:title}) : page.getByText(title,{exact:true})).first();
      await heading.waitFor({state:'visible'});
      await heading.scrollIntoViewIfNeeded();
      assert.equal(await page.locator('main h1').count(),1,path);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,path+' overflow');
      if(path==='/'||path==='/corporate-gifting/') {await heading.click();const value=page.locator('details[open]').filter({hasText:title});assert.equal(await value.count(),1);}
      if(path==='/category/canvas/'){const result=await new AxeBuilder({page}).include('section[aria-label="Canvas tote prices and art prints"]').analyze();assert.equal(result.violations.filter(x=>['serious','critical'].includes(x.impact)).length,0);}
      console.log(viewport.width,path,'visible direct answer / no overflow');
    }
    assert.deepEqual(errors,[]);
    await c.close();
  }
}finally{await browser.close();}
