import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowUpRight, Sparkles } from "lucide-react";

const PILLARS = [
  {
    num: "01",
    title: "Surgical 316L Stainless Steel",
    subtitle: "100% Waterproof, Anti-Tarnish & Sweatproof",
    description:
      "Every piece is precision-crafted from medical-grade 316L surgical stainless steel. It will never corrode, rust, tarnish, or turn skin green—engineered for daily showers, workouts, and swimming.",
  },
  {
    num: "02",
    title: "Vacuum PVD Molecular Finish",
    subtitle: "Durable protective bond engineered for daily life",
    description:
      "Unlike standard electroplating that fades or peels within months, our vacuum Physical Vapor Deposition (PVD) process molecularly fuses protective gold-tone and metallic finishes to surgical steel for enduring scratch resistance.",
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
    title: "Direct Atelier Integrity",
    subtitle: "Honest pricing with zero middleman markup",
    description:
      "We design and retail directly from our independent atelier. No distributor markups, no synthetic fast-fashion waste, and recyclable plastic-free presentation packaging.",
  },
];

const MILESTONES = [
  { year: "2023", title: "The Foundation", desc: "Developing durable, hypoallergenic 316L surgical stainless steel everyday earrings that resist water and sweat." },
  { year: "2024", title: "Atelier Prototyping", desc: "Refining lost-wax casting and high-vacuum PVD finishes for long-lasting anti-tarnish jewelry." },
  { year: "2025", title: "Archival Carry Launch", desc: "Debuting our 18oz architectural canvas series with custom solid brass hardware." },
  { year: "2026", title: "Beyond Ordinary", desc: "Expanding nationwide delivery across India with bespoke presentation gifting suites." },
];

export function AboutPageView() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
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
                <span className="micro-label">Atelier · India</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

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
                <p className="font-editorial-serif text-xl italic mt-1">Surgical 316L stainless steel everyday jewellery</p>
              </div>
            </div>

            <div className="space-y-6 md:pl-6">
              <span className="micro-label text-cocoa">OUR PHILOSOPHY</span>
              <h2 className="serif-display text-3xl sm:text-5xl leading-tight">
                Where sculptured form meets enduring strength.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-ink/75 font-sans leading-relaxed">
                <p>
                  Most modern accessories are rushed into existence with synthetic coatings and cheap base alloys that oxidize within weeks. We chose the counter-rhythm.
                </p>
                <p>
                  Each BAZZARO piece is sculpted from medical-grade 316L stainless steel. We finish each silhouette to a clean satin or high-mirror sheen, ensuring comfortable, irritation-free wear for even the most sensitive skin.
                </p>
                <p>
                  Whether it is our waterproof 316L stainless steel Croissant Dôme hoops or an 18oz architectural cotton tote, our works are created for people who notice nuance: the balanced weight in the ear, the satisfying snap of clasps, and the quiet confidence of objects made to last.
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

      <section className="py-16 bg-espresso text-ivory">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="pt-4 lg:pt-0">
              <p className="serif-display text-3xl sm:text-4xl text-champagne">2.5 µm</p>
              <p className="micro-label text-ivory/60 mt-2">316L 316L stainless steel</p>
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
