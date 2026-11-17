import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export function CorporateGifting() {
  return (
    <section
      id="corporate-gifting"
      className="relative bg-ink text-surface font-sans antialiased overflow-hidden border-t border-ink"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28">
        {/* Subtle Category Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-12 lg:mb-16 border-b border-surface/10 gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.25em] text-champagne font-medium">
              Bespoke Services
            </span>
            <span className="text-surface/30">•</span>
            <span className="text-xs uppercase tracking-[0.2em] text-surface/60">
              Corporate &amp; Celebratory Curation
            </span>
          </div>

          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-surface/50">
            <span>Min. Order 20 Units</span>
            <span className="text-surface/20">•</span>
            <span>Pan-India Delivery</span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic Brand Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.08] tracking-tight text-surface">
                Bespoke gifting for teams &amp; milestones.
              </h2>
              <p className="font-sans text-sm sm:text-base text-surface/75 font-light leading-relaxed max-w-md">
                Thoughtfully crafted presentation suites pairing our waterproof 316L surgical stainless steel jewellery and archival organic canvas carry, packaged in signature keepsake boxes.
              </p>
            </div>

            {/* Structured Value Inclusions */}
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-surface/10">
              <div>
                <span className="text-micro font-sans uppercase tracking-[0.2em] text-champagne font-medium block mb-1">
                  01 · Presentation
                </span>
                <h4 className="text-sm font-medium text-surface mb-0.5">Custom Rigid Boxes</h4>
                <p className="text-xs text-surface/50 font-light leading-relaxed">
                  Solid keepsake boxes lined in tactile suede with custom ribboning.
                </p>
              </div>

              <div>
                <span className="text-micro font-sans uppercase tracking-[0.2em] text-champagne font-medium block mb-1">
                  02 · Identity
                </span>
                <h4 className="text-sm font-medium text-surface mb-0.5">Bespoke Branding</h4>
                <p className="text-xs text-surface/50 font-light leading-relaxed">
                  Metallic foil monogramming, wax seals, and personalized correspondence.
                </p>
              </div>

              <div>
                <span className="text-micro font-sans uppercase tracking-[0.2em] text-champagne font-medium block mb-1">
                  03 · Curation
                </span>
                <h4 className="text-sm font-medium text-surface mb-0.5">Dual-Object Pairing</h4>
                <p className="text-xs text-surface/50 font-light leading-relaxed">
                  Tailored combinations of fine jewellery pieces and everyday canvas totes.
                </p>
              </div>

              <div>
                <span className="text-micro font-sans uppercase tracking-[0.2em] text-champagne font-medium block mb-1">
                  04 · Logistics
                </span>
                <h4 className="text-sm font-medium text-surface mb-0.5">Multi-City Delivery</h4>
                <p className="text-xs text-surface/50 font-light leading-relaxed">
                  Individual direct-to-home dispatch across India with GST-compliant invoicing.
                </p>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                href="/corporate-gifting"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-champagne hover:bg-champagne text-ink text-xs font-sans font-semibold tracking-[0.18em] uppercase transition-all duration-300 group"
              >
                <span>Explore Gifting Suite</span>
                <ArrowRight size={14} className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href="mailto:concierge@bazzaro.in?subject=Corporate%20Gifting%20Consultation"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-surface/25 hover:border-surface bg-transparent text-surface text-xs font-sans tracking-[0.18em] uppercase transition-all duration-300"
              >
                <Mail size={13} className="mr-2 opacity-70" />
                <span>Request a Quote</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Photographic Feature */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden bg-ink border border-surface/15 shadow-2xl group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/gifting_hero.jpg"
                  alt="Bazzaro luxury presentation box with 316L stainless steel jewellery, canvas tote, brass bookmark and wax seal envelope"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>

              {/* Clean Editorial Caption Below Image */}
              <div className="px-5 py-3.5 bg-ink border-t border-surface/10 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-surface/60 gap-2">
                <span className="font-sans font-light">
                  The Signature Presentation Suite · Rigid gift box, brass wax seal, and archival stationery
                </span>
                <span className="text-micro uppercase tracking-[0.2em] text-champagne font-medium whitespace-nowrap">
                  Sample sets available
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
