import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Sparkles, HelpCircle, ArrowUpRight, ShieldCheck, Gem, Package, RotateCcw } from "lucide-react";

export const metadata: Metadata = {
  title: "FAQ & Atelier Compendium — BAZZARO",
  description:
    "Everything you need to know regarding 18K PVD gold stainless steel jewellery care, archival canvas maintenance, insured shipping, bespoke gifting, and hallmark authenticity.",
};

const FAQ_SECTIONS = [
  {
    category: "Fine Jewellery & 18K PVD gold stainless steel",
    icon: Gem,
    items: [
      {
        q: "What is 18K 18K PVD gold stainless steel and how does it differ from regular gold plating?",
        a: "18K PVD gold stainless steel is a regulated luxury standard. While ordinary fashion jewellery consists of flash-plated brass with only 0.1–0.2 microns of gold, BAZZARO anti-tarnish stainless steel features a core of solid 925 recycled sterling silver layered with a generous 2.5 microns of genuine 18-karat gold. It offers the heirloom weight, hypoallergenic safety, and lasting radiance of fine gold at accessible atelier pricing.",
      },
      {
        q: "Are BAZZARO pieces hallmarked and certified?",
        a: "Yes. Every piece of joaillerie is laser-hallmarked with our official Maison seal and '925' purity mark confirming certified sterling silver core integrity. Each order includes a serialized Certificate of Authenticity specifying metal purity and gemstone provenance.",
      },
      {
        q: "How do I determine my ring or cuff size?",
        a: "We provide an accurate printable sizing guide and millimeter measurements on every product dossier. Our open cuffs (such as the Solis Cuff) are gently malleable to fit wrists from 14cm to 19cm comfortably. For personalized sizing advice, consult our WhatsApp Concierge.",
      },
      {
        q: "How should I care for and clean my anti-tarnish stainless steel pieces?",
        a: "To preserve your piece's molten luster, avoid direct contact with alcohol-based perfumes, chlorinated pools, and abrasive cleansers. Gently buff with the complimentary microfiber atelier polishing cloth provided in every box. Store individually in your linen keepsake pouch when not worn.",
      },
      {
        q: "Do you offer a replating or restoration concierge?",
        a: "Yes. We stand behind our creations for life. If after years of continuous wear you wish to restore the liquid 18K 18K PVD gold stainless steel coat, our Jaipur atelier provides an archival dip-replating service at modest atelier cost.",
      },
    ],
  },
  {
    category: "Archival 18oz Canvas Carry",
    icon: Package,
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
    icon: Sparkles,
    items: [
      {
        q: "Can we order bespoke gifting suites for Diwali, weddings, or corporate milestones?",
        a: "Absolutely. Our Gifting Directorate curates signature suites combining anti-tarnish stainless steel objet, personalized wax-sealed greeting scrolls, and custom debossed archival totes. We cater to orders ranging from 25 to 5,000+ units.",
      },
      {
        q: "Are company monograms and custom foils available?",
        a: "Yes. For corporate commissions, we offer custom hot-stamped gold foil logos on our linen boxes and custom embroidery or screenprinting on tote silhouettes. Contact gifting@bazzaro.com for our editorial lookbook and tiers.",
      },
    ],
  },
  {
    category: "Insured Transit & Deliveries",
    icon: ShieldCheck,
    items: [
      {
        q: "What are your delivery timelines and courier partners?",
        a: "Orders are prepared within 24 hours at our fulfillment salon and dispatched via insured air express (Blue Dart / DHL Express). Pan-India delivery takes 2–4 business days. International deliveries to over 40 countries take 4–7 business days.",
      },
      {
        q: "Is shipping insured against loss or damage?",
        a: "100% of BAZZARO dispatches are fully insured in transit until signed for at your address. Each order is delivered in tamper-evident, sealed exterior mailers containing our signature presentation box.",
      },
      {
        q: "What are the shipping fees?",
        a: "We offer complimentary insured express shipping across India on all orders over ₹2,999. For orders below, a flat dispatch fee of ₹149 applies.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    icon: RotateCcw,
    items: [
      {
        q: "What is the BAZZARO returns policy?",
        a: "We offer a 14-day return or exchange policy for unworn jewellery and unused totes in their original presentation packaging with safety security tags intact. Custom monogrammed items and pierced earrings are final sale due to hygiene standards.",
      },
      {
        q: "How do I initiate a return?",
        a: "Reach out to concierge@bazzaro.com or message our WhatsApp desk with your order number. We will arrange a complimentary insured courier pickup directly from your doorstep.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Atelier Compendium & FAQ" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>Questions &amp; Specifications</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              The Compendium
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              Clear answers on metallurgical standards, anti-tarnish stainless steel preservation, bespoke gifting suites, and worldwide insured transit.
            </p>
          </div>
        </Container>
      </section>

      {/* FAQ Grid */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="space-y-16">
            {FAQ_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              return (
                <div key={sec.category} className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-line pb-4">
                    <div className="w-8 h-8 rounded-full bg-caramel/15 border border-caramel/25 flex items-center justify-center text-cocoa">
                      <Icon size={16} />
                    </div>
                    <h2 className="serif-display text-2xl sm:text-3xl text-ink">
                      {sec.category}
                    </h2>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {sec.items.map((item) => (
                      <div
                        key={item.q}
                        className="bg-surface rounded-2xl p-6 sm:p-7 border border-line shadow-card hover:border-caramel/30 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <h3 className="font-sans font-semibold text-base text-ink leading-snug">
                            {item.q}
                          </h3>
                          <p className="font-sans text-xs sm:text-sm text-ink/75 mt-3 leading-relaxed">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Help Banner */}
          <div className="mt-20 bg-espresso text-ivory rounded-2xl p-8 sm:p-12 text-center border border-white/10 shadow-card">
            <span className="micro-label text-champagne">STILL SEEKING GUIDANCE?</span>
            <h3 className="serif-display text-2xl sm:text-4xl mt-3">Speak With an Atelier Liaison</h3>
            <p className="font-editorial-serif text-lg text-ivory/75 mt-2 max-w-xl mx-auto">
              Our specialists in Mumbai &amp; Paris are available to walk you through ring sizes, gemstone specifications, or corporate orders.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-caramel text-ivory text-xs uppercase tracking-widest-plus hover:bg-champagne hover:text-espresso transition-all"
              >
                Contact Concierge
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
