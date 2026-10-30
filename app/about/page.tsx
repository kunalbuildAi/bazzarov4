import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowUpRight, Sparkles, Gem, ShieldCheck, Feather } from "lucide-react";

export const metadata: Metadata = {
  title: "About the Maison — The Atelier & Craft",
  description:
    "Discover BAZZARO — fine jewellery and artisanal carry born between Parisian restraint and Jaipur's master metallurgy. Beyond Ordinary.",
};

const PILLARS = [
  {
    num: "01",
    title: "Dual Heritage Metallurgy",
    subtitle: "Parisian architecture × Jaipur gemstone mastery",
    description:
      "Every curve is sketched in our Paris design studio and sculpted with generational master artisans in Jaipur. Hand-carved wax moulds, lost-wax casting, and liquid-thick 18K PVD gold stainless steel over 316L surgical stainless steel.",
  },
  {
    num: "02",
    title: "Liquid 18K PVD gold stainless steel",
    subtitle: "18K PVD gold vacuum-bonded over surgical 316L stainless steel",
    description:
      "Unlike standard electroplating that fades within seasons, our heavy-weight 2.5-micron 18K PVD gold stainless steel layer is engineered for longevity. Hypoallergenic, nickel-free, and water-resilient for lifelong tactile wear.",
  },
  {
    num: "03",
    title: "Archival Organic Canvas",
    subtitle: "18oz GOTS-certified unbleached cotton duck",
    description:
      "Our tote silhouettes are architectural objects crafted from heavyweight unbleached 18oz cotton canvas, finished with box-cross saddle stitching, interior brass zip security, and non-toxic botanical water-based dyes.",
  },
  {
    num: "04",
    title: "Conscious Production",
    subtitle: "Zero seasonal deadstock & ethical sourcing",
    description:
      "We operate on limited micro-editions. 100% RJC-certified recycled precious metals, conflict-free ethically cut gemstones, and plastic-free linen-embossed keepsake packaging.",
  },
];

const MILESTONES = [
  { year: "2023", title: "The Foundation", desc: "First sketches of the Croissant Dôme hoops and sculptural anti-tarnish stainless steel talismans in Paris." },
  { year: "2024", title: "The Jaipur Atelier", desc: "Forging our direct artisan collective in Rajasthan for zero-middleman lost-wax casting." },
  { year: "2025", title: "Carry Different Launch", desc: "Debuting our 18oz architectural canvas series with custom solid brass hardware." },
  { year: "2026", title: "Beyond Ordinary", desc: "Launching our global digital maison and bespoke gifting concierge across 40+ countries." },
];

export default function AboutPage() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-16 md:pt-16 md:pb-24">
        <Container>
          <Breadcrumbs items={[{ label: "The Maison" }]} />

          <div className="mt-8 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-end">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
                <Sparkles size={11} className="text-caramel" />
                <span>Chapter 00 · The Maison Story</span>
              </div>
              <h1 className="serif-display text-4xl sm:text-6xl lg:text-7xl mt-5 leading-[1.02] tracking-tight">
                Beyond Ordinary. <br />
                <span className="italic font-normal text-cocoa">Craft as Devotion.</span>
              </h1>
              <p className="font-editorial-serif text-xl sm:text-2xl text-ink/80 mt-6 leading-relaxed max-w-2xl">
                BAZZARO was founded on a quiet refusal of the ephemeral. We engineer wearable sculpture, fine anti-tarnish stainless steel talismans, and archival canvas carry designed to outlive trends.
              </p>
            </div>

            <div className="bg-surface rounded-2xl p-7 border border-line shadow-card relative">
              <span className="foil-stamp text-xs">MAISON DE CRÉATION</span>
              <p className="text-sm font-sans text-ink/70 mt-3 leading-relaxed">
                “True luxury is not defined by excess, but by the weight of intention. Every piece we make carries the hands of its makers and the silence of enduring design.”
              </p>
              <div className="mt-5 pt-4 border-t border-line/60 flex items-center justify-between text-xs text-cocoa">
                <span className="font-medium">BAZZARO Creative Directorate</span>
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
                src="/images/hero_model_2k.jpg"
                alt="BAZZARO High Jewellery Atelier Craftsmanship"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-ivory">
                <p className="micro-label tracking-widest text-champagne/90">ATELIER ARCHIVES</p>
                <p className="font-editorial-serif text-xl italic mt-1">18K PVD gold cast from hand-carved wax</p>
              </div>
            </div>

            <div className="space-y-6 md:pl-6">
              <span className="micro-label text-cocoa">OUR PHILOSOPHY</span>
              <h2 className="serif-display text-3xl sm:text-5xl leading-tight">
                Where brutalist restraint meets molten warmth.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-ink/75 font-sans leading-relaxed">
                <p>
                  Most modern accessories are hurried into existence by automated assembly lines and synthetic finishes designed to peel in six months. We chose the counter-rhythm.
                </p>
                <p>
                  Each BAZZARO piece begins as a sculpted wax model in our studio. Our master metal-smiths cast using the age-old lost wax method, carefully quenching and hand-finishing each piece with diamond paste to achieve our signature buttery satin sheen.
                </p>
                <p>
                  Whether it is our 18K PVD gold stainless steel Solis Ring or an 18oz architectural cotton tote, our works are created for people who notice nuance: the weight in the hand, the satisfying snap of solid hardware, and the quiet beauty of patina over years of wear.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-6">
                <Link
                  href="/collections/"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-all duration-300"
                >
                  Explore Editions
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  href="/lookbook/"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest-plus text-cocoa hover:text-espresso transition-colors py-2 border-b border-cocoa/40"
                >
                  View Lookbook
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* The 4 Atelier Pillars */}
      <section className="py-20 md:py-28 border-b border-line bg-surface/50">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="micro-label text-caramel">TENETS OF INTEGRITY</span>
            <h2 className="serif-display text-3xl sm:text-5xl mt-3">Four Pillars of the Atelier</h2>
            <p className="font-editorial-serif text-lg text-ink/70 mt-3">
              Uncompromising standards from raw ore to your keepsake box.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((p) => (
              <div
                key={p.num}
                className="bg-surface rounded-2xl p-7 border border-line shadow-card hover:shadow-card-hover hover:border-caramel/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="serif-display text-2xl text-caramel font-light">{p.num}</span>
                  <h3 className="serif-display text-xl text-ink mt-3">{p.title}</h3>
                  <p className="micro-label text-cocoa/80 mt-1">{p.subtitle}</p>
                  <p className="text-xs sm:text-sm text-ink/70 mt-4 leading-relaxed font-sans">
                    {p.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The Visual Journey / Second Diptych */}
      <section className="py-20 md:py-28 border-b border-line">
        <Container>
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
            <div className="space-y-6">
              <span className="micro-label text-caramel">CHRONOLOGY</span>
              <h2 className="serif-display text-3xl sm:text-5xl leading-tight">
                From an intimate sketchbook to a global atelier.
              </h2>
              <div className="space-y-6 mt-8">
                {MILESTONES.map((m) => (
                  <div key={m.year} className="flex gap-5 border-l-2 border-caramel/40 pl-5">
                    <div>
                      <span className="serif-display text-lg text-cocoa font-medium">{m.year}</span>
                      <h4 className="font-sans font-semibold text-sm text-ink">{m.title}</h4>
                      <p className="text-xs text-ink/70 mt-1 leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-line shadow-card">
                <Image
                  src="/images/monograph_candid.jpg"
                  alt="Sculptural anti-tarnish stainless steel Detail"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-line shadow-card mt-8">
                <Image
                  src="/images/tote_hero.jpg"
                  alt="BAZZARO Archival 18oz Tote Bag"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats Monograph Banner */}
      <section className="py-16 bg-espresso text-ivory">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="pt-4 lg:pt-0">
              <p className="serif-display text-3xl sm:text-4xl text-champagne">2.5 µm</p>
              <p className="micro-label text-ivory/60 mt-2">18K 18K PVD gold</p>
            </div>
            <div className="pt-4 lg:pt-0">
              <p className="serif-display text-3xl sm:text-4xl text-champagne">18 oz</p>
              <p className="micro-label text-ivory/60 mt-2">Organic Duck Canvas</p>
            </div>
            <div className="pt-4 lg:pt-0">
              <p className="serif-display text-3xl sm:text-4xl text-champagne">100%</p>
              <p className="micro-label text-ivory/60 mt-2">Recycled surgical stainless steel</p>
            </div>
            <div className="pt-4 lg:pt-0">
              <p className="serif-display text-3xl sm:text-4xl text-champagne">40+</p>
              <p className="micro-label text-ivory/60 mt-2">Countries Delivered</p>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
