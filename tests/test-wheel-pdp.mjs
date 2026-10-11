import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  console.log("1. Visiting Product Page http://localhost:3000/product/sculpted-drop-earrings/ ...");
  await page.goto("http://localhost:3000/product/sculpted-drop-earrings/", { waitUntil: "networkidle" });

  console.log("2. Simulating wheel down by 600px on PDP...");
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(1000);

  const pdpScroll = await page.evaluate(() => window.scrollY);
  console.log("PDP scrollY:", pdpScroll);

  console.log("3. Visiting Shop Page http://localhost:3000/shop/ ...");
  await page.goto("http://localhost:3000/shop/", { waitUntil: "networkidle" });

  console.log("4. Simulating wheel down by 600px on Shop page...");
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(1000);

  const shopScroll = await page.evaluate(() => window.scrollY);
  console.log("Shop scrollY:", shopScroll);

  await browser.close();

  if (pdpScroll > 0 && shopScroll > 0) {
    console.log("SUCCESS! All pages scroll properly with Lenis!");
  } else {
    console.error("FAIL! Scrolling failed on PDP or Shop!");
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
