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
    category: "Fine Jewellery & 18K Vermeil",
    items: [
      {
        q: "What is 18K Gold Vermeil and how does it differ from regular gold plating?",
        a: "Gold vermeil is a regulated luxury standard. While ordinary fashion jewellery consists of flash-plated brass with only 0.1–0.2 microns of gold, BAZZARO vermeil features a core of solid 925 recycled sterling silver layered with a generous 2.5 microns of genuine 18-karat gold. It offers the heirloom weight, hypoallergenic safety, and lasting radiance of fine gold at accessible atelier pricing.",
      },
      {
        q: "Are BAZZARO earrings hypoallergenic and safe for sensitive ears?",
        a: "Yes, 100%. All BAZZARO earrings are crafted with a solid 925 sterling silver base and 18K gold vermeil plating, completely free of nickel, lead, cadmium, and brass alloys. They are dermatologically tested and safe for sensitive, easily irritated earlobes.",
      },
      {
        q: "Will 18K gold vermeil earrings tarnish or turn skin green?",
        a: "No. Unlike cheap brass or copper alloy jewellery that oxidizes and causes green discoloration on skin, genuine 18K vermeil on solid 925 silver does not turn green. In addition, BAZZARO applies a clear, skin-safe anti-tarnish molecular barrier that shields against humidity, perspiration, and environmental oxidation.",
      },
      {
        q: "Can I wear BAZZARO earrings in the shower or during workouts?",
        a: "Our vermeil pieces are water-resilient and sweat-resistant. While occasional splashes or rain will not harm them, we advise removing your jewellery before swimming in chlorinated pools, hot sulfur baths, or applying alcohol-based perfumes to preserve the high-polish satin finish over decades.",
      },
      {
        q: "Are BAZZARO pieces hallmarked and certified?",
        a: "Yes. Every piece of joaillerie is laser-hallmarked with our official Maison seal and '925' purity mark confirming certified sterling silver core integrity. Each order includes a serialized Certificate of Authenticity specifying metal purity and provenance.",
      },
      {
        q: "How should I care for and clean my vermeil pieces?",
        a: "To preserve your piece's molten luster, avoid direct contact with alcohol-based perfumes, chlorinated pools, and abrasive cleansers. Gently buff with the complimentary microfiber atelier polishing cloth provided in every box. Store individually in your linen keepsake pouch when not worn.",
      },
      {
        q: "Do you offer a replating or restoration concierge?",
        a: "Yes. We stand behind our creations for life. If after years of continuous wear you wish to restore the liquid 18K gold vermeil coat, our Jaipur atelier provides an archival dip-replating service at modest atelier cost.",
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
        a: "Absolutely. Our Gifting Directorate curates signature suites combining vermeil objet, personalized wax-sealed greeting scrolls, and custom debossed archival totes. We cater to orders ranging from 25 to 5,000+ units.",
      },
      {
        q: "Are company monograms and custom foils available?",
        a: "Yes. For corporate commissions, we offer custom hot-stamped gold foil logos on our linen boxes and custom embroidery or screenprinting on tote silhouettes. Contact concierge@bazzaro.com for our editorial lookbook and tiers.",
      },
    ],
  },
  {
    category: "Insured Transit & Deliveries",
    items: [
      {
        q: "What are your delivery timelines and courier partners?",
        a: "Orders are prepared within 24 hours at our fulfillment salon and dispatched via insured air express (Blue Dart / Delhivery). Pan-India delivery takes 2–4 business days. International deliveries to over 40 countries take 4–7 business days.",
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
        a: "Reach out to concierge@bazzaro.com or message our WhatsApp desk with your order number. We will arrange a complimentary insured courier pickup directly from your doorstep.",
      },
    ],
  },
];

export function getAllFaqItems(): { q: string; a: string }[] {
  return FAQ_DATA.flatMap((c) => c.items);
}

