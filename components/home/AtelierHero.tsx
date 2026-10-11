import Image from "next/image";
import Link from "next/link";

export function AtelierHero() {
  return (
    <section id="hero" className="relative w-full overflow-hidden">
      <div
        className="relative w-full min-h-[92vh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-brand-caramel"
        data-purpose="editorial-hero-container"
      >
        {/* Asymmetrical Split: Editorial Portrait (62%) vs Tactile Caramel Typographic Field (38%) */}
        <div
          className="relative flex-1 flex flex-col-reverse lg:flex-row w-full h-full"
          data-purpose="editorial-split-layout"
        >
          {/* Typographic Negative Space / Brand Field */}
          <div
            className="relative z-20 w-full lg:w-[38%] xl:w-[36%] flex flex-col justify-between px-6 sm:px-10 lg:pl-16 lg:pr-10 py-10 lg:py-14 bg-brand-caramel"
            data-purpose="brand-typographic-field"
          >
            {/* Brand Mark & Logo Block */}
            <div className="w-full space-y-3" data-purpose="brand-identification">
              <div className="w-52 sm:w-60 md:w-64 overflow-hidden select-none">
                <Image
                  alt="bazzaro UNIQUELY YOU logo"
                  className="w-full h-auto object-contain drop-shadow-sm"
                  priority
                  src="/images/bazzaro_logo_ivory_v2.png"
                  width={260}
                  height={93}
                />
              </div>
            </div>

            {/* Central Editorial Narrative & Copy */}
            <div className="my-10 lg:my-auto max-w-md" data-purpose="editorial-copywriting">
              {/* Category Eyebrow */}
              <p className="micro-label text-brand-canvas font-medium tracking-ultra mb-4 sm:mb-5">
                Collection 02 / The Form &amp; Contour
              </p>

              {/* Grand High-Contrast Fashion Headline */}
              <h1 className="font-editorial-serif text-5xl sm:text-6xl xl:text-7xl font-normal leading-[0.98] tracking-tight text-brand-ivory mb-6">
                Beyond<br />
                <span className="italic font-light">Ordinary.</span>
              </h1>

              {/* Restrained Editorial Narrative */}
              <p className="text-ivory-80 text-sm sm:text-base font-light tracking-wide leading-relaxed max-w-sm mb-10">
                Jewellery &amp; objects for everyday expression. Sculpted in liquid vermeil, crafted with
                stillness and tactile warmth.
              </p>

              {/* Editorial Action Triggers */}
              <div
                className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7"
                data-purpose="editorial-actions"
              >
                {/* Crisp Rectangular Ivory CTA Button */}
                <Link
                  className="inline-flex items-center justify-center px-8 py-4 bg-brand-ivory text-brand-espresso micro-label font-medium tracking-widest2 hover:bg-white hover:shadow-sm active:scale-[0.99] transition-all duration-200 text-center"
                  href="/collection/solis-joaillerie/"
                >
                  Shop Jewellery ↗
                </Link>

                {/* Understated Quiet Text CTA */}
                <Link
                  className="inline-flex items-center gap-2 micro-label text-brand-ivory font-light hover:text-white group transition-colors py-2"
                  href="#tote-bags"
                >
                  <span className="border-b border-ivory-15 pb-0.5 group-hover:border-brand-ivory transition-colors">
                    Explore Totes
                  </span>
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </Link>
              </div>
            </div>

            {/* Left Field Footnote Indicator */}
            <div
              className="hidden lg:flex items-center space-x-3 text-brand-ivory/60 micro-label"
              data-purpose="volume-stamp"
            >
              <span className="w-2 h-2 rounded-full border border-brand-ivory/40 flex items-center justify-center">
                <span className="w-0.5 h-0.5 bg-brand-ivory rounded-full"></span>
              </span>
              <span>Vol. 02 — Autumn / Winter</span>
            </div>
          </div>

          {/* Editorial High-Fashion Visual */}
          <div
            className="relative w-full lg:w-[62%] xl:w-[64%] h-[60vh] sm:h-[68vh] lg:min-h-full overflow-hidden"
            data-purpose="hero-imagery-frame"
          >
            <div className="relative w-full h-full min-h-[460px] lg:min-h-full">
              <Image
                alt="Editorial high-fashion close-up photography of modern Indian woman wearing delicate minimalist gold sculptural earrings and textured gold ring"
                className="object-cover object-[center_28%] lg:object-[center_22%] scale-[1.01] transition-transform duration-1000 ease-out hover:scale-[1.02]"
                priority
                src="/images/hero_model_2k.jpg"
                fill
                sizes="(max-width: 1024px) 100vw, 64vw"
              />

              {/* Delicate Sparkle Motif (✦) */}
              <div
                aria-hidden="true"
                className="absolute top-8 left-8 lg:top-1/3 lg:-left-2.5 z-20 pointer-events-none select-none text-brand-ivory text-sm sm:text-base drop-shadow-sm opacity-90"
              >
                ✦
              </div>

              {/* Film Tint Border on Left Edge */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-px bg-brand-espresso/15 pointer-events-none"></div>

              {/* Micro Editorial Inset Tag inside Photography */}
              <div className="absolute bottom-6 right-6 lg:bottom-12 lg:right-16 z-20 text-right pointer-events-none select-none">
                <p className="micro-label text-brand-ivory drop-shadow-sm tracking-widest2">
                  Wave Form Earrings &amp; Bark Ring
                </p>
                <p className="text-[9px] tracking-widest uppercase text-brand-ivory/80 mt-1">
                  01 of 120 Limited Editions
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Bottom Ticker Bar */}
        <footer
          className="relative z-30 w-full px-6 md:px-12 lg:px-16 py-4 border-t border-ivory-15 flex flex-col sm:flex-row items-center justify-between text-brand-ivory/70 text-[10px] sm:text-[11px] tracking-widest uppercase"
          data-purpose="editorial-footer-bar"
        >
          <div className="flex items-center space-x-6 mb-2 sm:mb-0">
            <span className="text-brand-ivory font-normal">Vol. 02 — Autumn / Winter</span>
            <span className="hidden md:inline-block text-brand-ivory/30">•</span>
            <span className="hidden md:inline-block">Curated In Mumbai &amp; Paris</span>
          </div>
          <div className="hidden lg:block text-center text-brand-ivory/40">
            <span>✦ BAZZARO ATELIER ✦</span>
          </div>
          <div className="flex items-center space-x-6">
            <span>Handcrafted in Limited Runs</span>
            <span className="text-brand-ivory/30">•</span>
            <Link
              className="text-brand-ivory hover:underline underline-offset-4 decoration-brand-ivory/40"
              href="/lookbook/"
            >
              Archive Edition
            </Link>
          </div>
        </footer>
      </div>
    </section>
  );
}
