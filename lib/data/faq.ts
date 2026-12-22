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
    category: "Stainless Steel Jewellery",
    items: [
      {
        q: "What material is BAZZARO jewellery crafted from?",
        a: "Our jewellery uses 316L stainless steel with a gold-tone finish. Follow the product care instructions and avoid harsh chemicals.",
      },
      {
        q: "How does your gold-tone finish compare to standard fashion plating?",
        a: "Our gold-tone earrings use a stainless steel base. Finish durability depends on care and wear; avoid harsh chemicals and consult the care instructions for each piece.",
      },
      {
        q: "Can I wear BAZZARO earrings in the shower, pool, or gym?",
        a: "To keep your finish looking its best, remove jewellery before swimming, bathing or strenuous exercise. Dry it after incidental moisture and avoid direct contact with perfume, lotions and cleaning chemicals.",
      },
      {
        q: "Will BAZZARO stainless steel earrings turn my skin green?",
        a: "Stainless steel is corrosion-resistant, but individual skin reactions and finishing materials vary. We do not guarantee that any jewellery will be suitable for every skin type.",
      },
      {
        q: "Are BAZZARO earrings safe for sensitive earlobes?",
        a: "Our jewellery uses 316L stainless steel. Skin sensitivities vary; if you have a known metal allergy, check the specific material details before wearing.",
      },
      {
        q: "How should I clean and care for my stainless steel jewellery?",
        a: "Wipe your jewellery with a soft cloth after wear. If needed, use a slightly damp cloth and mild soap, then dry thoroughly. Store separately to help protect the finish.",
      },
    ],
  },
  {
    category: "Archival 18oz Canvas Carry",
    items: [
      {
        q: "What makes BAZZARO canvas totes distinct from common canvas bags?",
        a: "Compare the individual tote listings for material weight, dimensions, stitching, pockets and closures. These details vary by style; measure your laptop before choosing a bag.",
      },
      {
        q: "How should I clean and maintain my archival canvas tote?",
        a: "Spot cleaning with cool water and mild soap is recommended. Test on a small inconspicuous area first. Never tumble dry. Allow the bag to air dry naturally to retain its structured silhouette.",
      },
      {
        q: "Does the canvas soften and develop a patina?",
        a: "Yes. Heavy unbleached cotton is like raw selvedge denim: it breaks in gracefully according to your carrying posture with regular wear.",
      },
    ],
  },
  {
    category: "Corporate & Custom Gifting",
    items: [
      {
        q: "Can we order custom gifting suites for Diwali, weddings, or corporate milestones?",
        a: "Absolutely. Our Gifting Directorate curates signature suites combining waterproof stainless steel jewellery, personalized wax-sealed greeting scrolls, and custom debossed archival totes. We cater to orders ranging from 25 to 5,000+ units.",
      },
      {
        q: "Are company monograms and custom foils available?",
        a: "Yes. For corporate commissions, we offer custom hot-stamped metallic foil logos on our linen boxes and custom embroidery or screenprinting on tote silhouettes. Contact concierge@bazzaro.in for our editorial lookbook and tiers.",
      },
    ],
  },
  {
    category: "Insured Transit & Deliveries",
    items: [
      {
        q: "What are your delivery timelines and courier partners?",
        a: "Orders are prepared within 24 hours at our fulfillment salon and dispatched via insured air express (Blue Dart / Delhivery). Pan-India delivery takes 2–4 business days. International deliveries take 4–7 business days.",
      },
      {
        q: "Is shipping insured against loss or damage?",
        a: "100% of BAZZARO dispatches are fully insured in transit until signed for at your address. Each order is delivered in tamper-evident, sealed exterior mailers containing our signature presentation box.",
      },
      {
        q: "What are the shipping fees across India?",
        a: "We offer complimentary insured express shipping across India on all orders over ₹999. For orders of ₹999 or less, a ₹99 shipping fee applies.",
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
        a: "Reach out to concierge@bazzaro.in or message our WhatsApp desk with your order number. Our team will confirm eligibility and pickup instructions.",
      },
    ],
  },
];

export function getAllFaqItems(): { q: string; a: string }[] {
  return FAQ_DATA.flatMap((c) => c.items);
}
