import assert from "node:assert/strict";
import {readFileSync,readdirSync,existsSync} from "node:fs";
import {join} from "node:path";
const root = process.env.BAZZARO_BUILD_DIR || "dist";
const read = (path) => readFileSync(join(root,path),"utf8");
const sitemap = read("sitemap-0.xml");
for (const path of ["/cart/","/account/","/account/orders/","/account/addresses/","/checkout/","/checkout/success/","/search/","/wishlist/","/admin/"]) {
  assert(!sitemap.includes("https://bazzaro.in"+path), "Private/transactional route in sitemap: "+path);
  const html=read(path.slice(1)+"index.html");
  assert(/<meta[^>]+name="robots"[^>]+content="noindex, nofollow"/.test(html),"Missing noindex: "+path);
}
const shop=read("shop/index.html");
assert(shop.includes("imageSrcBySlug"),"Shop has no serialized product images");
const files = readdirSync(join(root,"_astro"));
const shopBundle=files.find(n=>n.startsWith("ShopPageView.") && n.endsWith(".js"));
assert(shopBundle,"Missing shop client bundle");
assert(!read("_astro/"+shopBundle).includes("process.cwd"),"Server filesystem code shipped in shop island");
const checkoutBundle=files.find(n=>n.startsWith("CheckoutPageView.") && n.endsWith(".js"));
assert(checkoutBundle,"Missing checkout bundle");
const checkout=read("_astro/"+checkoutBundle);
assert(!checkout.includes("Card Number or UPI ID")&&!checkout.includes("Expiry (MM / YY)"),"Unsafe card fields still in checkout bundle");
const home=read("index.html");
assert.equal((home.match(/<h1(?:\s|>)/g)||[]).length,1,"Homepage should have one H1");
// Match the deployed homepage SEO release rather than the retired editorial headline.
assert(/<h1[^>]*>Stainless steel earrings<br\s*\/?>(?:&amp;|&) canvas tote bags\.<\/h1>/.test(home),"Current homepage hero not rendered");
const admin=read("admin/index.html");
assert(!admin.includes("137.23.36.156")&&!admin.includes("pk_8fa95"),"Static admin still exposes operator infrastructure");
const shipping=read("shipping/index.html");
assert(shipping.includes("₹99 shipping at ₹999 or below"),"Confirmed shipping policy missing");
assert(!shipping.includes("14-DAY")&&!shipping.includes("14 days"),"Conflicting 14-day exchange policy");
console.log("Static build audit passed: sitemap/noindex, serialized shop images, browser-safe catalogue, checkout fields, hero, admin and policy.");
console.log("Representative product assets present:",existsSync(join(root,"images/products/fleur-baroque-pearl-drops.jpg")));

const otpBundle=files.find(n=>n.startsWith("OtpLoginView.") && n.endsWith(".js"));
assert(otpBundle,"Missing authentication bundle");
assert(!read("_astro/"+otpBundle).includes("any 6 digits to test")&&!read("_astro/"+otpBundle).includes("Simulation Mode:"),"Local OTP simulation still available");
const wpBundle=files.find(n=>n.startsWith("wordpress.") && n.endsWith(".js"));
assert(wpBundle,"Missing backend client bundle");
assert(!read("_astro/"+wpBundle).includes("URLSearchParams") || !read("_astro/"+wpBundle).includes("orders?"),"Legacy email/phone-based order lookup persisted");
console.log("Auth bundle and order lookup static checks passed.");
