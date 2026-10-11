import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  page.on("pageerror", (err) => console.log("PAGE_ERROR:", err.message));
  page.on("console", (msg) => console.log("CONSOLE:", msg.type(), msg.text()));

  console.log("Navigating to http://localhost:3000/ ...");
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

  console.log("Looking for product cards on homepage...");
  const cards = await page.$$("article a[href*='/product/']");
  console.log("Found product links:", cards.length);

  for (let i = 0; i < Math.min(3, cards.length); i++) {
    const href = await cards[i].getAttribute("href");
    console.log(`Card ${i} href:`, href);
  }

  console.log("Clicking first card...");
  const firstCard = cards[0];
  await firstCard.click();
  await page.waitForTimeout(2000);

  console.log("URL after click:", page.url());

  await browser.close();
}

main().catch(console.error);
