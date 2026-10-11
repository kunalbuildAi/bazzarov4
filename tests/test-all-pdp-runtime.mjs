import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const errors = [];
  page.on("pageerror", (err) => {
    console.error("PAGE_ERROR:", err.message);
    errors.push(err.message);
  });
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      console.error("CONSOLE_ERROR:", msg.text());
      errors.push(msg.text());
    }
  });

  const slugs = [
    "sculpted-drop-earrings",
    "orbit-ring",
    "everyday-pendant",
    "form-ring",
    "cuff-monograph",
    "strand-collar",
    "heirloom-signet",
    "arch-hoops",
    "archival-everyday-tote",
    "rosa-floral-tote",
    "vintage-rose-tote",
    "botanical-blush-tote",
    "garden-bloom-tote",
    "manga-scene-tote",
    "be-kind-tote",
    "rustic-bloom-tote",
    "hogwarts-blue-tote",
    "stay-safe-tote",
    "wildflower-tote",
    "penguin-parade-tote",
    "hogwarts-white-tote",
    "classic-canvas-mockup-tote",
    "chemistry-nerd-tote",
    "anime-art-tote",
    "artists-canvas-mockup-tote",
    "we-are-all-won-tote"
  ];

  console.log(`Testing ${slugs.length} products...`);
  for (const slug of slugs) {
    const res = await page.goto(`http://localhost:3000/product/${slug}/`, { waitUntil: "networkidle" });
    const status = res.status();
    const h1 = await page.$eval("h1", el => el.innerText).catch(() => "NO H1");
    if (status !== 200 || h1 === "NO H1") {
      console.error(`FAILED: ${slug} -> Status: ${status}, H1: ${h1}`);
      errors.push(`${slug} failed with status ${status}`);
    }
  }

  await browser.close();

  if (errors.length > 0) {
    console.error("Found errors:", errors);
    process.exit(1);
  } else {
    console.log("ALL 25 PRODUCTS LOADED WITH HTTP 200 AND VALID H1!");
  }
}

main().catch(console.error);
