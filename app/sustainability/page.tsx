import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowUpRight, Leaf, ShieldCheck, RefreshCw, Gem, Sparkles, Feather } from "lucide-react";

export const metadata: Metadata = {
  title: "Conscious Craft & Metallurgy — BAZZARO",
  description:
    "Learn about BAZZARO's metallurgical integrity: 316L surgical stainless steel, RJC-certified 18K PVD gold stainless steel, 18oz GOTS canvas, and circular lifetime repair.",
};

const PILLARS = [
  {
    icon: Gem,
    title: "100% Recycled surgical stainless steel Core",
    subtitle: "RJC-Certified Precious Metallurgy",
    description:
      "All BAZZARO anti-tarnish stainless steel pieces begin with 100% post-consumer 316L surgical stainless steel, refined in RJC-certified facilities to drastically diminish mined environmental impact.",
  },
  {
    icon: Sparkles,
    title: "Generous 18K PVD gold layer",
    subtitle: "Enduring Heirloom Standard",
    description:
      "Unlike high-street flash electroplating that flakes into microplastics within months, our heavy 2.5-micron 18K gold layer is built for decades of resilient, skin-friendly daily adornment.",
  },
  {
    icon: Leaf,
    title: "18oz GOTS Organic Canvas",
    subtitle: "Unbleached Cotton & Botanical Inks",
    description:
      "Our carry silhouettes use heavy unbleached cotton duck canvas free from chlorine bleaching, dyed with OEKO-TEX certified non-toxic water-based vegetable and mineral pigments.",
  },
  {
    icon: RefreshCw,
    title: "Lifetime Re-Plating & Repair",
    subtitle: "Zero Planned Obsolescence",
    description:
      "We believe heirloom pieces should never end up in landfills. Our Jaipur atelier offers lifetime replating, stone resetting, and seam reinforcement for every item we have ever crafted.",
  },
];

export default function SustainabilityPage() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-16 md:pt-16 md:pb-24">
        <Container>
          <Breadcrumbs items={[{ label: "Conscious Craft" }]} />

          <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-end">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
                <Sparkles size={11} className="text-caramel" />
                <span>Environmental &amp; Artisan Ethics</span>
              </div>
              <h1 className="serif-display text-4xl sm:text-6xl lg:text-7xl mt-5 leading-[1.02] tracking-tight">
                Sustainable by Weight, <br />
                <span className="italic font-normal text-cocoa">Not by Trend.</span>
              </h1>
              <p className="font-editorial-serif text-xl sm:text-2xl text-ink/80 mt-6 leading-relaxed max-w-2xl">
                We design with the quiet patience of antiquity. Every raw metal ingot, gemstone setting, and canvas roll is chosen for circular longevity and ethical stewardship.
              </p>
            </div>

            <div className="bg-surface rounded-2xl p-7 border border-line shadow-card relative">
              <span className="foil-stamp text-xs">CIRCULAR COMMITMENT</span>
              <p className="text-sm font-sans text-ink/70 mt-3 leading-relaxed">
                “A piece that endures for fifty years has an infinitesimally smaller carbon footprint than ten disposable alternatives. True sustainability is building things that people refuse to throw away.”
              </p>
              <div className="mt-5 pt-4 border-t border-line/60 flex items-center justify-between text-xs text-cocoa">
                <span className="font-medium">BAZZARO Metallurgy Charter</span>
                <span className="micro-label">Paris · Jaipur</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Visual Diptych */}
      <section className="py-16 md:py-24 border-b border-line">
        <Container>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface border border-line shadow-card">
              <Image
                src="/images/monograph_candid.jpg"
                alt="BAZZARO Lost-Wax Casting and Metallurgy"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-ivory">
                <p className="micro-label tracking-widest text-champagne/90">RESPONSIBLE JEWELLERY COUNCIL</p>
                <p className="font-editorial-serif text-xl italic mt-1">Certified 316L surgical stainless steel metallurgy</p>
              </div>
            </div>

            <div className="space-y-6 md:pl-6">
              <span className="micro-label text-cocoa">ETHICAL PRINCIPLES</span>
              <h2 className="serif-display text-3xl sm:text-5xl leading-tight">
                Crafting with radical transparency from mine to atelier.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-ink/75 font-sans leading-relaxed">
                <p>
                  The jewellery industry has long been clouded by opaque supply chains, toxic chemical washes, and exploitative practices. BAZZARO was built on the inverse foundation: complete visibility of our sources.
                </p>
                <p>
                  Every gram of silver used in our anti-tarnish stainless steel collections is refined from existing precious metal streams, reducing carbon emissions by over 80% compared to virgin mined silver. Our 18K gold layer is deposited in closed-loop bath systems that filter and recover 99.8% of process waters.
                </p>
                <p>
                  In our textile division, our 18oz cotton is harvested by fair-trade cooperatives in Gujarat and spun without synthetic sizing agents or formaldehyde coatings. When you carry BAZZARO, you carry an uncompromised commitment to our planet.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4 Pillars Grid */}
      <section className="py-20 md:py-28 border-b border-line bg-surface/50">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="micro-label text-caramel">STANDARDS &amp; INTEGRITY</span>
            <h2 className="serif-display text-3xl sm:text-5xl mt-3">Four Commitments to the Earth</h2>
            <p className="font-editorial-serif text-lg text-ink/70 mt-3">
              Built into every design specification and foundry partnership.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="bg-surface rounded-2xl p-7 border border-line shadow-card hover:shadow-card-hover hover:border-caramel/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-caramel/15 border border-caramel/25 flex items-center justify-center text-cocoa mb-4">
                      <Icon size={18} />
                    </div>
                    <h3 className="serif-display text-xl text-ink">{p.title}</h3>
                    <p className="micro-label text-cocoa/80 mt-1">{p.subtitle}</p>
                    <p className="text-xs sm:text-sm text-ink/70 mt-4 leading-relaxed font-sans">
                      {p.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Zero Plastic Packaging Monograph */}
      <section className="py-20 md:py-28 border-b border-line">
        <Container>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div className="space-y-6">
              <span className="micro-label text-caramel">ZERO-PLASTIC INITIATIVE</span>
              <h2 className="serif-display text-3xl sm:text-5xl leading-tight">
                Presentation boxes you will never want to discard.
              </h2>
              <p className="text-sm sm:text-base text-ink/75 font-sans leading-relaxed">
                Most luxury ecommerce deliveries arrive wrapped in multiple layers of petroleum bubble wrap, poly mailers, and plastic tapes.
              </p>
              <p className="text-sm sm:text-base text-ink/75 font-sans leading-relaxed">
                Every BAZZARO delivery arrives in 100% plastic-free packaging:
              </p>
              <ul className="space-y-3 font-sans text-sm text-ink/75 border-l-2 border-caramel/40 pl-5">
                <li>✦ <strong>Rigid Presentation Box:</strong> Made from 100% recycled unbleached fiber board, wrapped in fine linen-embossed paper.</li>
                <li>✦ <strong>Archival Cotton Pouches:</strong> Reusable natural unbleached cotton pouches for lifetime jewellery travel and scratch prevention.</li>
                <li>✦ <strong>Water-Activated Kraft Tape:</strong> Recyclable natural paper tape reinforced with biodegradable plant fiber strands.</li>
                <li>✦ <strong>Wax-Sealed Certificates:</strong> Beeswax-blend seals and recycled cotton-rag stationery.</li>
              </ul>
            </div>

            <div className="relative aspect-square rounded-2xl overflow-hidden border border-line shadow-card">
              <Image
                src="/images/gifting_diwali.jpg"
                alt="BAZZARO Zero-Plastic Keepsake Packaging"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Call to action */}
      <section className="py-16 bg-espresso text-ivory text-center">
        <Container className="max-w-3xl">
          <span className="micro-label text-champagne">JOIN THE SLOW REVOLUTION</span>
          <h3 className="serif-display text-3xl sm:text-4xl mt-3">Invest in Pieces Built to Endure</h3>
          <p className="font-editorial-serif text-lg text-ivory/75 mt-3">
            Explore our permanent joaillerie editions and archival canvas carry silhouettes.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/shop/"
              className="px-8 py-3.5 rounded-full bg-caramel text-ivory text-xs uppercase tracking-widest-plus hover:bg-champagne hover:text-espresso transition-all font-medium inline-flex items-center gap-2"
            >
              Shop Conscious Carry
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
