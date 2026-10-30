import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export function CorporateGifting() {
  return (
    <section
      id="corporate-gifting"
      className="relative bg-[#221A15] text-[#FFFDF8] font-sans antialiased overflow-hidden border-t border-[#3D2E24]"
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28">
        {/* Subtle Category Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-12 lg:mb-16 border-b border-[#FFFDF8]/10 gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C7AA7A] font-medium">
              Bespoke Services
            </span>
            <span className="text-[#FFFDF8]/30">•</span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#FFFDF8]/60">
              Corporate &amp; Celebratory Curation
            </span>
          </div>

          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-[#FFFDF8]/50">
            <span>Min. Order 20 Units</span>
            <span className="text-[#FFFDF8]/20">•</span>
            <span>Pan-India Delivery</span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Authentic Brand Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.08] tracking-tight text-[#FFFDF8]">
                Heirloom gifting for teams &amp; clients.
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#FFFDF8]/75 font-light leading-relaxed max-w-md">
                Move past generic hampers and disposable tokens. Bazzaro designs lasting presentation
                suites pairing our 18K 18K PVD gold stainless steel jewellery and organic canvas bags, crafted to remain
                treasured long after the occasion.
              </p>
            </div>

            {/* Structured Value Inclusions */}
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#FFFDF8]/10">
              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C7AA7A] font-medium block mb-1">
                  01 · Presentation
                </span>
                <h4 className="text-sm font-medium text-[#FFFDF8] mb-0.5">Custom Rigid Boxes</h4>
                <p className="text-xs text-[#FFFDF8]/50 font-light leading-relaxed">
                  Solid keepsake boxes lined in tactile suede with custom ribboning.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C7AA7A] font-medium block mb-1">
                  02 · Identity
                </span>
                <h4 className="text-sm font-medium text-[#FFFDF8] mb-0.5">Bespoke Branding</h4>
                <p className="text-xs text-[#FFFDF8]/50 font-light leading-relaxed">
                  Metallic foil monogramming, wax seals, and personalized correspondence.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C7AA7A] font-medium block mb-1">
                  03 · Curation
                </span>
                <h4 className="text-sm font-medium text-[#FFFDF8] mb-0.5">Dual-Object Pairing</h4>
                <p className="text-xs text-[#FFFDF8]/50 font-light leading-relaxed">
                  Tailored combinations of fine jewellery pieces and everyday canvas totes.
                </p>
              </div>

              <div>
                <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#C7AA7A] font-medium block mb-1">
                  04 · Logistics
                </span>
                <h4 className="text-sm font-medium text-[#FFFDF8] mb-0.5">Multi-City Delivery</h4>
                <p className="text-xs text-[#FFFDF8]/50 font-light leading-relaxed">
                  Individual direct-to-home dispatch across India with GST-compliant invoicing.
                </p>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                href="/corporate-gifting"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#C7AA7A] hover:bg-[#D8C096] text-[#221A15] text-xs font-sans font-semibold tracking-[0.18em] uppercase transition-all duration-300 group"
              >
                <span>Explore Gifting Suite</span>
                <ArrowRight size={14} className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href="mailto:concierge@bazzaro.in?subject=Corporate%20Gifting%20Consultation"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-[#FFFDF8]/25 hover:border-[#FFFDF8] bg-transparent text-[#FFFDF8] text-xs font-sans tracking-[0.18em] uppercase transition-all duration-300"
              >
                <Mail size={13} className="mr-2 opacity-70" />
                <span>Request a Quote</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Photographic Feature */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden bg-[#1A1410] border border-[#FFFDF8]/15 shadow-2xl group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src="/images/gifting_hero.jpg"
                  alt="Bazzaro luxury presentation box with 18K PVD gold stainless steel jewellery, canvas tote, brass bookmark and wax seal envelope"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>

              {/* Clean Editorial Caption Below Image */}
              <div className="px-5 py-3.5 bg-[#1C1511] border-t border-[#FFFDF8]/10 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#FFFDF8]/60 gap-2">
                <span className="font-sans font-light">
                  The Signature Presentation Suite · Rigid gift box, brass wax seal, and archival stationery
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C7AA7A] font-medium whitespace-nowrap">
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
