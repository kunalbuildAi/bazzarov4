import assert from "node:assert/strict";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { spawn } from "node:child_process";
import { mkdirSync,readFileSync } from "node:fs";
const port=4383,base=`http://127.0.0.1:${port}`;
const output=process.env.BAZZARO_SCREENSHOT_DIR||"/tmp/bazzaro-conversion-screens";
const server=spawn("python3",["-m","http.server",String(port),"--bind","127.0.0.1","--directory","dist"],{stdio:"ignore"});
const product={key:"corda-braided-rope-hoops:One Size:Gold-Tone",productSlug:"corda-braided-rope-hoops",name:"Corda Braided Rope Hoop Earrings",price:999,currency:"INR",qty:1,size:"One Size",color:"Gold-Tone"};
const second={...product,key:"astraea-star-hoops:One Size:Gold-Tone",productSlug:"astraea-star-hoops",name:"Astraea Sculpted Star Hoop Earrings",price:949};
let browser;
try{
 await new Promise(r=>setTimeout(r,800));
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||"/usr/bin/chromium",headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
 mkdirSync(output,{recursive:true});
 const errors=[],writes=[];
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 await context.addInitScript(({item})=>{if(!sessionStorage.getItem("conversion-fixture-installed")){localStorage.setItem("bazzaro-cart-v1",JSON.stringify([item]));sessionStorage.setItem("conversion-fixture-installed","1");}}, {item:product});
 await context.route("**/*",route=>{const req=route.request();if(req.method()!=="GET"&&req.method()!=="HEAD"){writes.push(req.method());return route.abort();}return req.url().startsWith(base+"/")?route.continue():route.abort();});
 const page=await context.newPage();
 page.on("pageerror",e=>errors.push(String(e)));
 const navigate=async path=>{await page.goto(base+path,{waitUntil:"networkidle"});};
 const money=async p=>await p.locator("aside").innerText();
 await navigate("/shop/");
 await page.getByRole("button",{name:"Shopping Bag (1)"}).click();
 const drawer=page.getByRole("dialog",{name:"Your Bag"});
 await drawer.waitFor();assert(await drawer.getByText("Estimated total").isVisible());assert((await drawer.innerText()).includes("₹1,098"));
 assert(await drawer.getByRole("link",{name:"Review bag"}).isVisible());
 await drawer.screenshot({path:output+"/drawer-desktop.png"});
 await drawer.getByRole("link",{name:"Review bag"}).click();
 await page.getByRole("heading",{name:"Your bag",exact:true}).waitFor();
 assert.match(await money(page),/₹1,098/);assert.match(await page.getByRole("main").innerText(),/₹0.01 to qualify/);
 assert(await page.getByRole("link",{name:"Review checkout",exact:true}).isVisible());
 await page.getByRole("button",{name:"Increase quantity of Corda Braided Rope Hoop Earrings"}).click();
 assert.match(await money(page),/₹1,998/);assert.match(await page.getByRole("main").innerText(),/qualifies for free delivery/);
 await page.getByRole("button",{name:"Decrease quantity of Corda Braided Rope Hoop Earrings"}).click();
 assert.match(await money(page),/₹1,098/);
 await page.reload({waitUntil:"networkidle"});await page.getByRole("heading",{name:"Your bag",exact:true}).waitFor();assert.match(await money(page),/₹1,098/);
 // Real product route + persisted bag fixture. Stock is unavailable in the default build,
 // so no fake live inventory or Add-to-cart assertion is made.
 await page.getByRole("link",{name:"Review checkout",exact:true}).click();
 await page.getByRole("heading",{name:"Checkout",exact:true}).waitFor();
 assert(await page.getByRole("button",{name:"Checkout unavailable",exact:true}).isDisabled());
 assert.match(await money(page),/₹1,098/);
 assert.equal(await page.locator("main input, main form").count(),0);
 assert.match(await page.getByRole("main").innerText(),/No guest or prepaid order can be submitted here/);
 await page.getByRole("link",{name:"Edit bag",exact:true}).click();
 await page.getByRole("heading",{name:"Your bag",exact:true}).waitFor();
 // Seed a second catalogue-matching item solely for wide/narrow visual review.
 await page.evaluate(second=>{const old=JSON.parse(localStorage.getItem("bazzaro-cart-v1"));localStorage.setItem("bazzaro-cart-v1",JSON.stringify([...old,second]));},second);
 await page.reload({waitUntil:"networkidle"});
 await page.getByText("2 items in your bag.",{exact:false}).waitFor();
 assert.match(await money(page),/₹1,948/);
 const checkAssets=async()=>{const imgs=await page.locator("main img").evaluateAll(els=>els.map(i=>({src:i.getAttribute("src"),ok:i.complete&&i.naturalWidth>0})));assert(imgs.every(i=>i.ok),JSON.stringify(imgs));};
 const assess=async (name,path,viewport)=>{
   await page.setViewportSize(viewport);await navigate(path);
   await page.getByRole("main").waitFor();
   if(path==="/cart/")await page.getByText("2 items in your bag.",{exact:false}).waitFor();
   if(path==="/checkout/")await page.getByRole("button",{name:"Checkout unavailable",exact:true}).waitFor();
   if(path.startsWith("/checkout/success/"))await page.getByText("Order status not verified here",{exact:true}).waitFor();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(path==="/cart/"&&viewport.width<1024)assert(await page.getByRole("link",{name:"Review checkout from mobile bag summary"}).isVisible());
   await checkAssets();
   const audit=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
   const serious=audit.violations.filter(v=>v.impact==="critical"||v.impact==="serious");
   assert.equal(serious.length,0,JSON.stringify(serious.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
   await page.screenshot({path:output+"/"+name+".png",fullPage:true,animations:"disabled"});
 };
 for(const [device,viewport] of [["desktop",{width:1440,height:900}],["mobile",{width:375,height:812}]]){
   await assess("cart-"+device,"/cart/",viewport);
   await assess("checkout-"+device,"/checkout/",viewport);
   await assess("status-"+device,"/checkout/success/?orderId=59&paid=true",viewport);
 }
 // Forged local receipt and query never trigger confirmed message.
 await page.evaluate(()=>localStorage.setItem("bazzaro-last-order-v1",JSON.stringify({id:"59",status:"paid",total:1425})));
 await navigate("/checkout/success/?orderId=59&paid=true");
 assert(await page.getByText("Order status not verified here",{exact:true}).isVisible());
 assert.equal(await page.getByText("Thank you for your order",{exact:true}).count(),0);
 await navigate("/cart/");
 await page.getByRole("button",{name:"Remove Astraea Sculpted Star Hoop Earrings from bag"}).click();
 assert.match(await money(page),/₹1,098/);
 await page.getByRole("button",{name:"Remove Corda Braided Rope Hoop Earrings from bag"}).click();
 await page.getByRole("heading",{name:"Your bag is empty",exact:true}).waitFor();
 // Invalid/retired item persists visibly for manual removal; no hidden price fabrication.
 await page.evaluate(()=>localStorage.setItem("bazzaro-cart-v1",JSON.stringify([{key:"retired",productSlug:"botanical-blush-tote",name:"Retired test item",price:999,currency:"INR",qty:1}])));
 await navigate("/cart/");
 assert(await page.getByText("This item is no longer listed. Remove it before checkout.").isVisible());
 assert(await page.getByText("Review the highlighted items",{exact:false}).isVisible());
 for(const route of ["cart/index.html","checkout/index.html","checkout/success/index.html"])assert.match(readFileSync("dist/"+route,"utf8"),/name="robots" content="noindex, nofollow"/);
 assert(!readFileSync("dist/sitemap-0.xml","utf8").includes("https://bazzaro.in/cart/"));
 assert.deepEqual(writes,[]);assert.deepEqual(errors,[]);
 console.log("Conversion runtime: real drawer → cart review → paused checkout, quantity, shipping threshold, persistence, removal, retired item, forged receipt, mobile and desktop viewport, core image load, axe serious/critical and noindex checks passed. No external resource or order writes.");
}finally{await browser?.close();server.kill();}
