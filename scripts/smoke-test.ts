/**
 * Bazzaro smoke test — full happy path.
 *
 * Run:  npx tsx scripts/smoke-test.ts
 *
 * Requires dev server running at http://localhost:3000 (or BASE_URL).
 */

import { chromium, Page } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";

async function step(page: Page, name: string, fn: () => Promise<void>) {
  process.stdout.write(`  ${name} … `);
  try {
    await fn();
    console.log("ok");
  } catch (err) {
    console.log(`FAIL — ${(err as Error).message}`);
    throw err;
  }
}

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log(`Smoke test against ${BASE}\n`);

  console.log("Home →");
  await step(page, "loads", async () => {
    await page.goto(BASE, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("h1");
  });

  console.log("\nPDP →");
  await step(page, "loads", async () => {
    await page.goto(`${BASE}/product/canvas-mini-tote/`, {
      waitUntil: "domcontentloaded",
    });
    await page.waitForSelector("text=Add to Cart");
  });
  await step(page, "add to bag", async () => {
    await page.click("text=Add to Cart");
    await page.waitForSelector("text=Added to Bag");
  });
  await step(page, "open bag drawer", async () => {
    await page.click("button[aria-label*='Open bag']");
    await page.waitForSelector("text=Your Bag");
  });
  await step(page, "drawer shows the item", async () => {
    await page.waitForSelector("text=Canvas Mini Tote");
  });

  console.log("\nCheckout →");
  await step(page, "navigate to checkout", async () => {
    await page.click("text=Checkout");
    await page.waitForURL(/\/checkout/);
  });
  await step(page, "form renders", async () => {
    await page.waitForSelector("input[name='email']");
  });
  await step(page, "fill and place order", async () => {
    await page.fill("input[name='email']", "demo@bazzaro.com");
    await page.fill("input[name='name']", "Demo User");
    await page.fill("input[name='address']", "412 Greene Street");
    await page.fill("input[name='city']", "New York");
    await page.fill("input[name='postcode']", "10012");
    await page.fill("input[name='cardNumber']", "4111111111111111");
    await page.fill("input[name='expiry']", "12/30");
    await page.fill("input[name='cvc']", "123");
    await page.click("button:has-text('Place order')");
    await page.waitForURL(/\/checkout\/success/, { timeout: 5000 });
  });

  console.log("\nSuccess page →");
  await step(page, "shows Thank you", async () => {
    await page.waitForSelector("text=Thank you");
  });
  await step(page, "shows order id", async () => {
    await page.waitForSelector("text=/Order BAZ-/");
  });

  await browser.close();
  console.log("\n✓ All smoke checks passed");
}

main().catch((err) => {
  console.error("\nSmoke test FAILED:", err);
  process.exit(1);
});
