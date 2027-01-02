export interface FAQItem {
  q: string;
  a: string;
}

export interface FAQCategory {
  category: string;
  items: FAQItem[];
}

export const FAQ_DATA: FAQCategory[] = [
  {
    category: "Jewellery & Material Care",
    items: [
      {
        q: "What material is BAZZARO jewellery crafted from?",
        a: "See each product listing for its material and finish information. If a component or finish is not confirmed, ask BAZZARO before purchasing.",
      },
      {
        q: "How does your gold-tone finish compare to standard fashion plating?",
        a: "Finish durability depends on the specific composition, care and wear. Avoid harsh chemicals and confirm the care instructions for each piece.",
      },
      {
        q: "Can I wear BAZZARO earrings in the shower, pool, or gym?",
        a: "To keep your finish looking its best, remove jewellery before swimming, bathing or strenuous exercise. Dry it after incidental moisture and avoid direct contact with perfume, lotions and cleaning chemicals.",
      },
      {
        q: "Can earrings cause skin reactions?",
        a: "Individual skin reactions and finishing materials vary. We do not guarantee that any jewellery will be suitable for every skin type.",
      },
      {
        q: "Are BAZZARO earrings safe for sensitive earlobes?",
        a: "Skin sensitivities vary; if you have a known metal allergy, confirm the specific material details before wearing.",
      },
      {
        q: "How should I clean and care for my jewellery?",
        a: "Wipe your jewellery with a soft cloth after wear. If needed, use a slightly damp cloth and mild soap, then dry thoroughly. Store separately to help protect the finish.",
      },
    ],
  },
  {
    category: "Canvas Tote Bags",
    items: [
      {
        q: "What makes BAZZARO canvas totes distinct from common canvas bags?",
        a: "Compare the individual tote listings for material weight, dimensions, stitching, pockets and closures. These details vary by style; measure your laptop before choosing a bag.",
      },
      {
        q: "How should I clean and maintain my canvas tote?",
        a: "Spot cleaning with cool water and mild soap is recommended. Test on a small inconspicuous area first. Never tumble dry. Allow the bag to air dry naturally to retain its structured silhouette.",
      },
      {
        q: "Does the canvas soften and develop a patina?",
        a: "Canvas may soften with use. The effect depends on its construction and finish; check the individual tote specifications.",
      },
    ],
  },
  {
    category: "Corporate & Custom Gifting",
    items: [
      {
        q: "Can we order custom gifting suites for Diwali, weddings, or corporate milestones?",
        a: "Email BAZZARO about your occasion, quantity, desired date and budget. Available products, quantity and packaging need confirmation.",
      },
      {
        q: "Are company monograms and custom foils available?",
        a: "Contact hello@bazzaro.in to ask about customisation options. Confirm availability and pricing for your particular request before committing.",
      },
    ],
  },
  {
    category: "Delivery & Order Updates",
    items: [
      {
        q: "What are your delivery timelines and courier partners?",
        a: "Online checkout is temporarily paused. Request confirmed delivery coverage, timing and courier information for your destination by email.",
      },
      {
        q: "Is shipping insured against loss or damage?",
        a: "Transit coverage and packaging details are not yet confirmed here. For a specific existing order, email hello@bazzaro.in with its reference.",
      },
      {
        q: "What are the shipping fees across India?",
        a: "Delivery is free above ₹999; ₹99 applies at ₹999 or below. Confirm delivery availability before purchase.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    items: [
      {
        q: "What is the BAZZARO returns policy?",
        a: "We offer a 7-day exchange or store-credit window for unworn jewellery and unused totes in their original presentation packaging with security tags intact. Custom monogrammed items are final sale.",
      },
      {
        q: "How do I request an exchange or store credit?",
        a: "Email hello@bazzaro.in with your order number. Our team will confirm eligibility and pickup instructions.",
      },
    ],
  },
];

export function getAllFaqItems(): { q: string; a: string }[] {
  return FAQ_DATA.flatMap((c) => c.items);
}
