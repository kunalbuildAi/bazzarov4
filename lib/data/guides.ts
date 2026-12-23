import { Guide } from "@/lib/types";
import { wordpressEnabled, fetchWordPressGuides } from "@/lib/wordpress";
import { preferReviewedGuide } from "@/lib/guideSync";

export const guides: Guide[] = [
  {
    slug: "stainless-steel-pvd-care",
    title: "Stainless Steel Gold-Tone Care: The Anti-Tarnish Manual",
    excerpt: "A practical routine for caring for stainless steel earrings and keeping gold-tone finishes looking their best.",
    category: "Jewellery Care",
    publishedAt: "2026-06-15",
    readTime: "4 min read",
    content: [
      "Stainless steel is corrosion-resistant, but no jewellery finish is indestructible. Gold-tone surfaces can be affected by repeated exposure to moisture, sweat, abrasion and cosmetics.",
      "For longer-lasting finishes, remove earrings before bathing, swimming or exercising when possible. Dry them after incidental moisture exposure, and avoid direct contact with perfume and cleaning products.",
      "To maintain mirror luster, simply rinse with lukewarm water and mild organic soap if needed, then wipe dry with a soft cloth. Store each pair in its unbleached linen pouch when traveling to prevent scratch friction from keys or other hard items.",
    ],
  },
  {
    slug: "lost-wax-casting-atelier",
    title: "Precision Metallurgy: From Sculpted Wax to Surgical Steel",
    excerpt:
      "How lost-wax casting can create sculptural shapes and the design details to consider when shopping for earrings.",
    category: "Craftsmanship",
    publishedAt: "2026-06-01",
    readTime: "5 min read",
    content: [
      "Lost-wax casting begins with a model, traditionally shaped from wax. The method can reproduce sculptural forms and organic curves. Actual manufacturing methods vary by product.",
      "Once perfected, the wax form is encased in a ceramic investment plaster and placed in a high-temperature kiln. The wax melts away entirely, hence 'lost wax', leaving behind a pristine negative cavity of microscopic precision.",
      "After casting, metal pieces can be polished and finished. When choosing earrings, check the actual product material, dimensions, closure type and finish; a finish description does not prove a lifetime warranty.",
    ],
  },
  {
    slug: "bespoke-gifting-etiquette",
    title: "The Art of Corporate & Wedding Gifting",
    excerpt:
      "Why mass-produced corporate swag is obsolete, and how to create lasting memory with personalized wax-sealed luxury suites.",
    category: "Gifting Suites",
    publishedAt: "2026-05-20",
    readTime: "4 min read",
    content: [
      "In an era overwhelmed by ephemeral plastic novelty items, executive recipients appreciate weight and silence. A thoughtful gift should feel like an heirloom from the very moment the wax seal is broken.",
      "For corporate or wedding gifting, choose pieces based on the recipient and the occasion. Contact BAZZARO to confirm product materials, available packaging and customization options.",
      "Confirm quantities, delivery timelines, packaging and any custom work with the gifting team before placing an order.",
    ],
  },
  {
    slug: "how-to-style-a-tote-bag",
    title: "How to Style Architectural 18oz Canvas",
    excerpt:
      "A structured canvas silhouette is an architectural carrying object. Here is how to pair it with fluid tailoring and raw denim.",
    category: "Styling",
    publishedAt: "2026-05-02",
    readTime: "4 min read",
    content: [
      "Heavyweight 18oz canvas reads best when it does not fight the rest of your silhouette. Pair it with raw selvedge denim, oversized trench coats, or clean monochrome tailoring.",
      "Carried by the reinforced top handles, the tote sits close to the body and creates an intentional vertical line. Slung over the shoulder, the 28cm handle drop settles naturally under the arm.",
      "Allow the canvas to break in gracefully. Like raw Japanese denim, unbleached cotton duck canvas softens and records the contours of your daily commutes without sacrificing structural integrity.",
    ],
  },
  {
    slug: "caring-for-canvas-totes",
    title: "A Guide to Caring for Archival Canvas Carry",
    excerpt:
      "Simple cleaning and storage habits for heavyweight canvas tote bags.",
    category: "Care",
    publishedAt: "2026-04-18",
    readTime: "3 min read",
    content: [
      "Natural unbleached duck canvas softens gracefully over time. Small smudges can be spot-cleaned with a cool damp cloth and mild organic soap rather than washing the entire tote.",
      "Printed or dyed canvas can be sensitive to harsh chemicals. Avoid chlorine bleach and solvents; test a mild cleaner on an inconspicuous spot first.",
      "Air dry flat or hang away from harsh direct sunlight. Never tumble dry: gentle air drying keeps the canvas weave taut and the solid brass hardware spotless.",
    ],
  },
  {
    slug: "choosing-the-right-tote-size",
    title: "Choosing the Right Canvas Carry Volume",
    excerpt:
      "Everyday carry, studio portfolios, or weekend travel: how to select the right proportion.",
    category: "Guides",
    publishedAt: "2026-04-01",
    readTime: "4 min read",
    content: [
      "Measure your laptop and daily essentials before you choose a tote. Compare their dimensions against the listed bag dimensions, including the opening and any padded compartment.",
      "Check the individual listing for pockets and closures, especially if you carry keys, a phone or travel documents.",
      "Check the handle drop and whether the bag can be comfortably carried over the clothes you normally wear.",
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export async function getGuidesAsync(): Promise<Guide[]> {
  if (!wordpressEnabled) return guides;
  const remote = await fetchWordPressGuides();
  return remote.length ? remote.map(guide => preferReviewedGuide(guide, getGuide(guide.slug))) : guides;
}
