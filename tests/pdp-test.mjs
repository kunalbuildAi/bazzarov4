import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1800 } });

  // 1. Check Product Page
  await page.goto("http://localhost:3000/product/classic-canvas-tote", { waitUntil: "networkidle" });
  await page.screenshot({ path: "public/inr-pdp-preview.jpg" });
  console.log("Captured INR PDP screenshot");

  // 2. Open Cart Drawer by clicking Add to Bag
  const addBtn = await page.$('button[aria-label="Add Organic Canvas Organizer Pouch to bag"]');
  if (addBtn) {
    await addBtn.click();
    await page.waitForTimeout(600);
    await page.screenshot({ path: "public/inr-cart-preview.jpg" });
    console.log("Captured INR Cart Drawer screenshot");
  }

  // 3. Check Home Page
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.screenshot({ path: "public/inr-home-preview.jpg" });
  console.log("Captured INR Home page screenshot");

  await browser.close();
}

main().catch(console.error);
