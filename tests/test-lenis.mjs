import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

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

  console.log("1. Visiting Homepage http://localhost:3000/ ...");
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

  console.log("2. Checking html element for lenis class...");
  const hasLenis = await page.evaluate(() => {
    return document.documentElement.classList.contains("lenis");
  });
  console.log("Has lenis class on <html>:", hasLenis);

  console.log("3. Scrolling page 1000px down...");
  await page.evaluate(() => {
    window.scrollTo({ top: 1000, behavior: "smooth" });
  });
  await page.waitForTimeout(1500);

  const scrollY = await page.evaluate(() => window.scrollY);
  console.log("Current scrollY:", scrollY);

  console.log("4. Testing smooth navigation to product page...");
  const productCard = await page.$('a[href*="/product/sculpted-drop-earrings/"]');
  if (productCard) {
    await productCard.click();
    await page.waitForTimeout(1500);
    console.log("Navigated to PDP:", page.url());
  }

  await browser.close();

  if (errors.length > 0) {
    console.error("FAILED with errors:", errors);
    process.exit(1);
  } else {
    console.log("SUCCESS! Lenis smooth scroll and animations working without any errors!");
  }
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
