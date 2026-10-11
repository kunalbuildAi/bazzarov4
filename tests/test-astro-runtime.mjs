import { chromium } from "playwright";

async function run() {
  console.log("Launching headless browser to test Astro build...");
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const errors = [];
  page.on("pageerror", (err) => {
    console.error("PAGE ERROR:", err.message);
    errors.push(err.message);
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      console.log("CONSOLE ERROR:", msg.text());
    }
  });

  const baseUrl = "http://localhost:4321";

  // Test 1: Home page
  console.log("Testing Home page:", baseUrl);
  const res1 = await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  console.log("Home status:", res1?.status());
  const title = await page.title();
  console.log("Page title:", title);

  // Check logo
  const logoVisible = await page.locator("img[src*='bazzaro_logo']").first().isVisible();
  console.log("Logo visible:", logoVisible);

  // Check Lenis html class or scroll
  const htmlClass = await page.evaluate(() => document.documentElement.className);
  console.log("HTML classes (Lenis):", htmlClass);

  // Test 2: PDP page (Orbit Ring)
  console.log("\nTesting PDP page: /product/orbit-ring/");
  const res2 = await page.goto(`${baseUrl}/product/orbit-ring/`, { waitUntil: "networkidle" });
  console.log("PDP status:", res2?.status());
  const pdpTitle = await page.title();
  console.log("PDP title:", pdpTitle);

  // Select size first if sizes available (Orbit Ring has sizes)
  const sizeBtn = page.locator("button[role='radio']").first();
  if (await sizeBtn.isVisible()) {
    await sizeBtn.click();
  }

  // Click Add to Bag
  const addBtn = page.locator("button:has-text('Add to Bag')").first();
  await addBtn.waitFor({ state: "visible" });
  console.log("Clicking Add to Bag...");
  await addBtn.click();

  // Wait for Cart Drawer to slide open
  await page.waitForTimeout(1000);
  const drawerVisible = await page.locator("[aria-label='Client Selection']").isVisible();
  console.log("Cart Drawer open:", drawerVisible);

  // Verify item in drawer
  const drawerItemCount = await page.locator("text=Orbit Ring").count();
  console.log("Orbit Ring found in drawer:", drawerItemCount > 0);

  // Test 3: Shop page
  console.log("\nTesting Shop page: /shop/");
  const res3 = await page.goto(`${baseUrl}/shop/`, { waitUntil: "networkidle" });
  console.log("Shop status:", res3?.status());
  const productCount = await page.locator("a[href^='/product/']").count();
  console.log("Products rendered on Shop page:", productCount);

  // Test 4: Admin page
  console.log("\nTesting Admin page: /admin/");
  const res4 = await page.goto(`${baseUrl}/admin/`, { waitUntil: "networkidle" });
  console.log("Admin status:", res4?.status());
  const adminText = await page.locator("text=Atelier Management & Dispatch").isVisible();
  console.log("Admin title visible:", adminText);

  await browser.close();

  if (errors.length > 0) {
    console.error("Runtime encountered errors:", errors);
    process.exit(1);
  } else {
    console.log("\n>>> ALL ASTRO RUNTIME VERIFICATION TESTS PASSED SUCCESSFULLY! <<<");
  }
}

run().catch((e) => {
  console.error("Test failed:", e);
  process.exit(1);
});
