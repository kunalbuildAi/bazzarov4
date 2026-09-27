/**
 * Accessibility audit using @axe-core/playwright.
 *
 * Walks the major routes, runs axe on each, and writes a JSON report.
 * Run with:  npx playwright test scripts/a11y-audit.ts
 *
 * Dev server must be running at http://localhost:3000 first.
 * If 3000 is busy (other chat), override with BASE_URL env.
 */

import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const ROUTES = [
  "/",
  "/shop/",
  "/product/canvas-mini-tote/",
  "/collections/",
  "/lookbook/",
  "/account/",
  "/account/orders/",
  "/wishlist/",
  "/search/?q=leather",
  "/contact/",
  "/faq/",
  "/about/",
  "/guides/",
];

interface PageResult {
  url: string;
  violations: Array<{
    id: string;
    impact: string;
    description: string;
    nodes: number;
    helpUrl: string;
  }>;
  passes: number;
  incomplete: number;
}

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  const results: PageResult[] = [];

  for (const route of ROUTES) {
    const url = `${BASE}${route}`;
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
      // Give dynamic content a beat.
      await page.waitForTimeout(400);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

      results.push({
        url,
        violations: result.violations.map((v) => ({
          id: v.id,
          impact: v.impact ?? "unknown",
          description: v.description,
          nodes: v.nodes.length,
          helpUrl: v.helpUrl,
        })),
        passes: result.passes.length,
        incomplete: result.incomplete.length,
      });
      console.log(
        `✓ ${route} — ${result.violations.length} violations, ${result.passes.length} passes`
      );
    } catch (err) {
      console.error(`✗ ${route} — ${(err as Error).message}`);
      results.push({
        url,
        violations: [
          {
            id: "navigation-error",
            impact: "critical",
            description: (err as Error).message,
            nodes: 0,
            helpUrl: "",
          },
        ],
        passes: 0,
        incomplete: 0,
      });
    }
  }

  await browser.close();

  const totalViolations = results.reduce(
    (s, r) => s + r.violations.reduce((a, v) => a + v.nodes, 0),
    0
  );
  const byId: Record<string, number> = {};
  for (const r of results) {
    for (const v of r.violations) {
      byId[v.id] = (byId[v.id] ?? 0) + v.nodes;
    }
  }

  const summary = {
    scannedAt: new Date().toISOString(),
    base: BASE,
    routeCount: ROUTES.length,
    totalViolations,
    byRule: Object.entries(byId)
      .sort(([, a], [, b]) => b - a)
      .map(([id, count]) => ({ id, count })),
    routes: results,
  };

  const out = join(process.cwd(), "seo-report");
  const path = join(out, "a11y-audit.json");
  try {
    require("node:fs").mkdirSync(out, { recursive: true });
  } catch {
    /* dir exists */
  }
  writeFileSync(path, JSON.stringify(summary, null, 2));
  console.log(`\nWrote ${path}`);
  console.log(`Total violations: ${totalViolations}`);
  console.log("Top rules:");
  for (const r of summary.byRule.slice(0, 10)) {
    console.log(`  ${r.id}: ${r.count}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
