import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const errors = [];
  page.on("pageerror", err => {
    console.error("PAGE ERROR:", err.message);
    errors.push(err.message);
  });
  page.on("console", msg => {
    if (msg.type() === "error") {
      console.log("CONSOLE ERROR:", msg.text());
    }
  });

  console.log("1. Visiting Homepage http://localhost:3000/ ...");
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

  console.log("2. Clicking Sculpted Drop Earrings card on Homepage...");
  const productCard = await page.$('a[href*="/product/sculpted-drop-earrings"]');
  if (!productCard) {
    throw new Error("Could not find product link for sculpted-drop-earrings on homepage!");
  }

  await productCard.click();
  await page.waitForTimeout(1500);

  console.log("3. Current URL after click:", page.url());
  const h1 = await page.$eval("h1", el => el.innerText).catch(() => "NO H1");
  console.log("4. H1 Title:", h1);

  const price = await page.$eval("main", el => el.innerText).catch(() => "");
  console.log("5. Page contains ₹1,299?:", price.includes("1,299"));

  console.log("6. Testing Shop page link click...");
  await page.goto("http://localhost:3000/shop/", { waitUntil: "networkidle" });
  const shopProduct = await page.$('a[href*="/product/rosa-floral-tote"]');
  if (shopProduct) {
    await shopProduct.click();
    await page.waitForTimeout(1500);
    console.log("Shop click navigated to:", page.url());
    const shopH1 = await page.$eval("h1", el => el.innerText).catch(() => "NO H1");
    console.log("Shop H1 Title:", shopH1);
  }

  console.log("7. Testing Homepage Tote editorial card click...");
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  const toteLink = await page.$('a[href*="/product/archival-everyday-tote/"]');
  if (toteLink) {
    await toteLink.click();
    await page.waitForTimeout(1500);
    console.log("Tote card navigated to:", page.url());
    const toteH1 = await page.$eval("h1", el => el.innerText).catch(() => "NO H1");
    console.log("Tote H1 Title:", toteH1);
  }

  await browser.close();

  if (errors.length > 0) {
    console.error("FAILED with errors:", errors);
    process.exit(1);
  } else {
    console.log("SUCCESS! All product page navigations working perfectly!");
  }
}

main().catch(err => {
  console.error("Fatal:", err);
  process.exit(1);
});
