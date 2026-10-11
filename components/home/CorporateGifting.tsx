import Image from "next/image";
import Link from "next/link";

export function CorporateGifting() {
  return (
    <section
      id="corporate-gifting"
      className="relative bg-cocoa-deep text-ivory font-sans antialiased selection:bg-champagne/30 selection:text-ivory overflow-hidden"
    >
      <div className="relative bg-paper-grain py-16 md:py-24 px-6 md:px-14 lg:px-20 border-t border-b border-cocoa-border overflow-hidden">
        {/* Architectural foil grid & corner registration marks */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="h-full w-full border border-champagne/30 m-4 md:m-8 box-border"></div>
          <div className="absolute top-8 left-8 text-[10px] tracking-widest text-champagne/60 font-mono">
            REC. 09 // EDITORIAL DIWALI
          </div>
          <div className="absolute top-8 right-8 text-[10px] tracking-widest text-champagne/60 font-mono">
            B2B BESPOKE SUITE
          </div>
          <div className="absolute bottom-8 left-8 text-[10px] tracking-widest text-champagne/60 font-mono">
            CURATED IN NEW DELHI &amp; JAIPUR
          </div>
          <div className="absolute bottom-8 right-8 text-[10px] tracking-widest text-champagne/60 font-mono">
            VOL. 26 // AUTUMN
          </div>
        </div>

        {/* Background Foil Sparkle Watermarks */}
        <div aria-hidden="true" className="absolute -top-16 -right-16 text-champagne/5 pointer-events-none select-none text-[260px] font-serif leading-none">
          ✦
        </div>
        <div aria-hidden="true" className="absolute -bottom-20 -left-10 text-marigold-muted/5 pointer-events-none select-none text-[220px] font-serif leading-none">
          ✦
        </div>

        <div className="max-w-[1360px] mx-auto relative z-10">
          {/* Header Eyebrow & Issue Stamp */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-cocoa-border/80 pb-6 mb-12 md:mb-16 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-cocoa-surface/80 border border-champagne/30 text-champagne-light text-[10px] md:text-xs font-medium tracking-[0.22em] uppercase mb-4 backdrop-blur-sm">
                <span className="text-marigold-glow">✦</span>
                <span>BAZZARO FOR BUSINESS</span>
                <span className="text-champagne/40">|</span>
                <span className="text-ivory/60">FESTIVE &amp; DIWALI EDITION</span>
              </div>
              <p className="text-ivory-dim text-xs md:text-sm tracking-widest uppercase font-light">
                CRAFTED FOR LEADERS, CURATED FOR REMEMBRANCE
              </p>
            </div>

            <div className="flex items-center gap-6 text-[11px] md:text-xs tracking-wider text-ivory/50">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-champagne"></span>
                MINIMUM ORDER: 25 SETS
              </span>
              <span className="hidden sm:inline text-cocoa-border">•</span>
              <span className="hidden sm:inline">CUSTOM EMBOSSING &amp; MONOGRAM</span>
              <span className="hidden sm:inline text-cocoa-border">•</span>
              <span className="text-champagne-light">ALL-INDIA BULK DISPATCH</span>
            </div>
          </div>

          {/* Main Editorial Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Typography & Intentional Proposition (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 lg:space-y-10 order-2 lg:order-1">
              <div className="space-y-6">
                <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.35rem] leading-[0.98] text-ivory tracking-tight">
                  GIFT <br />
                  <span className="italic font-normal foil-stamp">BEYOND</span> <br />
                  ORDINARY<span className="text-champagne">.</span>
                </h2>

                <div className="w-16 h-[1px] bg-gradient-to-r from-champagne to-transparent"></div>

                <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-ivory-soft leading-snug">
                  Diwali gifting for teams, clients &amp; people who matter.
                </p>

                <p className="text-sm md:text-base text-ivory-dim/90 font-light leading-relaxed max-w-md">
                  Step away from generic sweets and disposable hampers. Bazzaro curates heirloom vermeil
                  jewellery, heavyweight organic canvas totes, and tactile packaging crafted to remain on
                  desks, wrists, and shoulders long after the festival lights soften.
                </p>
              </div>

              {/* Curated Inclusions Micro-List */}
              <div className="pt-2 border-t border-cocoa-border/60">
                <div className="grid grid-cols-2 gap-4 py-4 text-xs tracking-wide text-ivory-soft/80">
                  <div className="flex items-start gap-2.5">
                    <span className="text-champagne text-xs mt-0.5">✦</span>
                    <div>
                      <span className="block font-medium text-ivory">Bespoke Rigid Boxes</span>
                      <span className="text-[11px] text-ivory/50">Custom caramel &amp; cocoa foil slipcases</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-marigold-glow text-xs mt-0.5">✦</span>
                    <div>
                      <span className="block font-medium text-ivory">Dual-Object Pairing</span>
                      <span className="text-[11px] text-ivory/50">Sculpted vermeil + leather canvas tote</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-champagne text-xs mt-0.5">✦</span>
                    <div>
                      <span className="block font-medium text-ivory">Foil Monogramming</span>
                      <span className="text-[11px] text-ivory/50">Corporate brass wax seal &amp; stationery</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-marigold-glow text-xs mt-0.5">✦</span>
                    <div>
                      <span className="block font-medium text-ivory">White-Glove Logistics</span>
                      <span className="text-[11px] text-ivory/50">Individual multi-city home deliveries</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <a
                  href="mailto:concierge@bazzaro.com?subject=Bazzaro%20Corporate%20Gifting%20Inquiry"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-champagne to-champagne-light hover:from-champagne-light hover:to-white text-cocoa-deep font-sans text-xs md:text-sm font-semibold tracking-[0.16em] uppercase transition-all duration-300 shadow-lg shadow-black/40 hover:shadow-champagne/20 group text-center"
                >
                  <span>REQUEST A QUOTE</span>
                  <span className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1 font-mono text-xs">
                    →
                  </span>
                </a>

                <Link
                  href="/collection/gifting-editions/"
                  className="inline-flex items-center justify-center px-6 py-4 border border-foil bg-cocoa-surface/40 hover:bg-cocoa-rich text-ivory font-sans text-xs md:text-sm tracking-[0.16em] uppercase transition-all duration-300 group text-center"
                >
                  <span className="group-hover:text-champagne-light transition-colors">
                    EXPLORE GIFTING SUITE
                  </span>
                  <span className="ml-2 text-champagne transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-2 text-[11px] text-ivory/40">
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-champagne/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  GST Compliant Invoicing
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-champagne/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  Quote within 4 business hours
                </span>
              </div>
            </div>

            {/* Right Column: Flat Lay (7 cols) */}
            <div className="lg:col-span-7 relative order-1 lg:order-2">
              <div className="relative bg-cocoa-surface border border-cocoa-border p-3 md:p-5 shadow-2xl shadow-black/80 group">
                <div className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden bg-cocoa-deep">
                  <Image
                    src="/images/gifting_hero.jpg"
                    alt="Bazzaro Corporate & Festive Diwali Gifting Flat Lay with bespoke luxury gift box, gold vermeil earrings, leather tote, brass bookmark and wax seal envelope"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa-deep/70 via-transparent to-transparent pointer-events-none"></div>

                  <div className="absolute top-6 left-6 hidden sm:flex items-center gap-2 bg-cocoa-deep/85 backdrop-blur-md px-3 py-1.5 border border-champagne/30 text-[11px] tracking-wider text-ivory-soft z-10">
                    <span className="w-2 h-2 rounded-full bg-marigold-glow animate-pulse"></span>
                    <span>EDITION 09 · FESTIVE HAMPER</span>
                  </div>

                  <div className="absolute bottom-6 right-6 hidden sm:flex items-center gap-3 bg-cocoa-deep/90 backdrop-blur-md px-3.5 py-2 border border-champagne/40 z-10">
                    <div className="text-right">
                      <div className="text-[10px] tracking-widest uppercase text-champagne font-mono">
                        TIER APPRECIATION
                      </div>
                      <div className="text-xs font-serif text-ivory">₹2,800 – ₹7,500 / recipient</div>
                    </div>
                    <div className="w-px h-6 bg-cocoa-border"></div>
                    <span className="text-marigold-glow text-sm">✦</span>
                  </div>
                </div>

                <div className="pt-4 pb-1 px-2 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-ivory-dim gap-2">
                  <div className="flex items-center gap-2 font-serif italic text-ivory-soft">
                    <span>Fig. 09 — The Founder&apos;s Festive Ensemble</span>
                    <span className="text-champagne text-[10px] not-italic">✦</span>
                    <span className="text-[11px] text-ivory/50 not-italic font-sans">
                      Handcrafted vermeil, raw brass, 18oz organic canvas
                    </span>
                  </div>
                  <div className="text-[10px] tracking-widest uppercase text-champagne/70 font-mono">
                    SAMPLE SUITE AVAILABLE ON REQUEST
                  </div>
                </div>
              </div>

              {/* Decorative Swatch Badge */}
              <div className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-6 hidden md:block bg-cocoa-rich/95 backdrop-blur-lg border border-champagne/40 p-4 shadow-xl max-w-[210px] z-20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-mono tracking-widest uppercase text-champagne">
                    PACKAGING ARCHIVE
                  </span>
                  <span className="text-xs text-marigold-glow">✦</span>
                </div>
                <p className="font-serif text-sm text-ivory leading-tight mb-2">
                  Deep Cocoa Rigid Board &amp; Caramel Suede Foam
                </p>
                <div className="flex items-center gap-1.5">
                  <div className="w-4 h-4 rounded-full bg-[#34261f] border border-champagne/40" title="Cocoa Box"></div>
                  <div className="w-4 h-4 rounded-full bg-[#a9855f] border border-champagne/40" title="Caramel Interior"></div>
                  <div className="w-4 h-4 rounded-full bg-[#c7aa7a] border border-champagne/40" title="Champagne Ribbon"></div>
                  <div className="w-4 h-4 rounded-full bg-[#fff9ef] border border-champagne/40" title="Ivory Envelope"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Assurance Bar */}
          <div className="mt-16 md:mt-20 pt-8 border-t border-cocoa-border/70 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-ivory/60 font-light">
            <div className="flex items-center gap-3">
              <span className="font-serif italic text-champagne text-base">“Objects become memories.”</span>
              <span className="text-cocoa-border">•</span>
              <span>Bespoke seasonal corporate curation</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 tracking-wider uppercase text-[11px] text-ivory-dim">
              <a href="mailto:concierge@bazzaro.com?subject=Sample%20Box%20Request" className="hover:text-champagne transition-colors">
                Request Sample Box
              </a>
              <span className="text-cocoa-border">/</span>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="hover:text-champagne transition-colors">
                Corporate Concierge (WhatsApp)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
