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
    category: "Stainless Steel & 316L stainless steel Jewellery",
    items: [
      {
        q: "What material is BAZZARO jewellery crafted from?",
        a: "All BAZZARO jewellery is crafted from surgical-grade 316L stainless steel bonded with advanced vacuum PVD (Physical Vapor Deposition) stainless steel plating. It is 100% waterproof, sweatproof, rust-resistant, hypoallergenic, and will never turn your skin green.",
      },
      {
        q: "How does surgical 316L stainless steel finish compare to ordinary gold plating?",
        a: "Standard flash gold plating on cheap brass or alloy wears off in weeks. Vacuum PVD (Physical Vapor Deposition) is an industrial high-vacuum coating process that vaporizes stainless steel and molecularly bonds it to 316L stainless steel. The result is a finish up to 10 times more scratch-resistant and durable than standard electroplating.",
      },
      {
        q: "Can I wear BAZZARO earrings in the shower, pool, or gym?",
        a: "Yes, 100%. Our 316L stainless steel pieces are fully waterproof and sweatproof. You can shower, swim, work out, and apply perfumes or lotions without worrying about tarnishing, fading, or corrosion.",
      },
      {
        q: "Will BAZZARO stainless steel earrings turn my skin green?",
        a: "Never. Green skin discoloration occurs when cheap copper or brass alloys oxidize upon contact with skin sweat. BAZZARO jewellery contains zero copper, brass, or cheap base alloys. Surgical 316L stainless steel is biologically inert and will never discolor your skin.",
      },
      {
        q: "Are BAZZARO earrings safe for sensitive earlobes?",
        a: "Yes, absolutely. 316L stainless steel is medical and surgical grade—the exact grade used in surgical tools and piercing studs. It is completely nickel-free, lead-free, and hypoallergenic, making it ideal for easily irritated or sensitive ears.",
      },
      {
        q: "How should I clean and care for my stainless steel jewellery?",
        a: "Because 316L stainless steel is naturally rust-proof and tough, maintenance is effortless. Simply rinse with warm water and mild soap if needed, then wipe dry with a soft cloth. Store in your complimentary linen pouch when traveling.",
      },
    ],
  },
  {
    category: "Archival 18oz Canvas Carry",
    items: [
      {
        q: "What makes BAZZARO canvas totes distinct from common canvas bags?",
        a: "Our totes are engineered as architectural carrying objects. We utilize 18oz unbleached GOTS-certified organic cotton duck canvas (over 500 GSM), reinforced with heavy box-cross structural saddle stitching, custom antiqued solid brass hardware, and concealed interior zip pockets tailored for a 16-inch laptop.",
      },
      {
        q: "How should I clean and maintain my archival canvas tote?",
        a: "Because we use water-based non-toxic botanical pigments and natural unbleached fibers, spot cleaning with cool water and mild organic soap is recommended. Never tumble dry. Allow the bag to air dry naturally to retain its structured silhouette.",
      },
      {
        q: "Does the canvas soften and develop a patina?",
        a: "Yes. Heavy unbleached cotton is like raw selvedge denim: it breaks in gracefully according to your carrying posture while preserving its structural strength for decades.",
      },
    ],
  },
  {
    category: "Corporate & Bespoke Gifting",
    items: [
      {
        q: "Can we order bespoke gifting suites for Diwali, weddings, or corporate milestones?",
        a: "Absolutely. Our Gifting Directorate curates signature suites combining waterproof stainless steel jewellery, personalized wax-sealed greeting scrolls, and custom debossed archival totes. We cater to orders ranging from 25 to 5,000+ units.",
      },
      {
        q: "Are company monograms and custom foils available?",
        a: "Yes. For corporate commissions, we offer custom hot-stamped gold foil logos on our linen boxes and custom embroidery or screenprinting on tote silhouettes. Contact concierge@bazzaro.in for our editorial lookbook and tiers.",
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
        a: "We offer complimentary insured express shipping across India on all orders over ₹999. For orders below, a flat dispatch fee of ₹99 applies.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    items: [
      {
        q: "What is the BAZZARO returns policy?",
        a: "We offer a 7-day hassle-free return or exchange window for unworn jewellery and unused totes in their original presentation packaging with security tags intact. Custom monogrammed items are final sale.",
      },
      {
        q: "How do I initiate a return or exchange?",
        a: "Reach out to concierge@bazzaro.in or message our WhatsApp desk with your order number. We will arrange a complimentary insured courier pickup directly from your doorstep.",
      },
    ],
  },
];

export function getAllFaqItems(): { q: string; a: string }[] {
  return FAQ_DATA.flatMap((c) => c.items);
}
