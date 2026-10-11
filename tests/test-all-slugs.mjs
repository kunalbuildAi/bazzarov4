import fs from "node:fs";

const content = fs.readFileSync("lib/data/products.ts", "utf8");
const slugs = Array.from(content.matchAll(/"?slug"?:\s*["']([^"']+)["']/g)).map(m => m[1]);
const uniqueSlugs = Array.from(new Set(slugs));
console.log("Total unique product slugs found in products.ts:", uniqueSlugs.length);

async function main() {
  let failed = 0;
  for (const s of uniqueSlugs) {
    try {
      const res = await fetch(`http://localhost:3000/product/${s}/`);
      if (!res.ok) {
        console.log("FAILED HTTP STATUS:", s, res.status);
        failed++;
      } else {
        const text = await res.text();
        if (text.includes("This page could not be found") || text.includes("404")) {
          // Verify if it rendered an actual h1 for the product
          if (!text.includes("<h1")) {
            console.log("404 NOT FOUND BODY:", s);
            failed++;
          }
        }
      }
    } catch (e) {
      console.log("FETCH ERROR:", s, e.message);
      failed++;
    }
  }
  console.log(`Done testing all ${uniqueSlugs.length} slugs! Failed: ${failed}`);
}

main().catch(console.error);
