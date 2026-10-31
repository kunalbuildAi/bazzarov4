import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Sparkles, ArrowUpRight, ShieldCheck, Gem, Package, RotateCcw } from "lucide-react";
import { FAQ_DATA } from "@/lib/data/faq";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  "Fine Jewellery & waterproof 316L stainless steel": Gem,
  "Archival 18oz Canvas Carry": Package,
  "Corporate & Bespoke Gifting": Sparkles,
  "Insured Transit & Deliveries": ShieldCheck,
  "Returns & Exchanges": RotateCcw,
};

export function FAQPageView() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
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

      <section className="py-14 md:py-20">
        <Container>
          <div className="space-y-16">
            {FAQ_DATA.map((sec) => {
              const Icon = CATEGORY_ICONS[sec.category] || Sparkles;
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
                        className="bg-surface rounded-xl p-6 border border-line shadow-card hover:border-caramel/40 transition-colors"
                      >
                        <h3 className="font-medium text-base text-ink leading-snug">
                          {item.q}
                        </h3>
                        <p className="mt-3 text-sm text-ink/70 leading-relaxed font-sans font-light">
                          {item.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Need help footer card */}
          <div className="mt-20 border border-line bg-surface rounded-2xl p-8 md:p-12 text-center max-w-2xl mx-auto shadow-card">
            <span className="micro-label text-cocoa">ATELIER CONCIERGE</span>
            <h3 className="serif-display text-2xl md:text-3xl mt-2 text-ink">
              Have a Specific Inquiry?
            </h3>
            <p className="text-sm text-ink/70 mt-3 font-light leading-relaxed">
              Our atelier team in Mumbai and Paris is available via WhatsApp or email to assist with sizing, custom corporate gifting, or styling guidance.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:concierge@bazzaro.in"
                className="px-6 py-3 bg-ink text-ivory text-xs uppercase tracking-widest rounded-full hover:bg-ink/90 transition-colors"
              >
                Email Concierge
              </a>
              <Link
                href="/contact/"
                className="px-6 py-3 border border-line text-ink text-xs uppercase tracking-widest rounded-full hover:border-ink transition-colors"
              >
                Contact Salon
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
