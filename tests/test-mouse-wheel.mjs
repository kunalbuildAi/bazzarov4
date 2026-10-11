import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  page.on("pageerror", (err) => console.error("PAGE ERROR:", err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") console.log("CONSOLE ERROR:", msg.text());
  });

  console.log("1. Visiting Homepage http://localhost:3000/ ...");
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });

  const initialScrollY = await page.evaluate(() => window.scrollY);
  console.log("Initial scrollY:", initialScrollY);

  console.log("2. Simulating mouse wheel down by 500px...");
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(1000);

  const scrollYAfterWheel = await page.evaluate(() => window.scrollY);
  console.log("ScrollY after mouse wheel:", scrollYAfterWheel);

  console.log("3. Simulating another mouse wheel down by 800px...");
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(1000);

  const finalScrollY = await page.evaluate(() => window.scrollY);
  console.log("Final scrollY:", finalScrollY);

  await browser.close();

  if (scrollYAfterWheel > 0 && finalScrollY > scrollYAfterWheel) {
    console.log("SUCCESS! Mouse wheel scrolling works smoothly and increases scrollY correctly!");
  } else {
    console.error("FAIL! Scrolling did not work. scrollYAfterWheel:", scrollYAfterWheel, "finalScrollY:", finalScrollY);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
