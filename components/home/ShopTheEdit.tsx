import Image from "next/image";
import Link from "next/link";

export function ShopTheEdit() {
  return (
    <section id="new-in" className="w-full bg-canvas text-ink relative border-t border-line/40">
      <div id="shop-jewellery" className="absolute -top-12"></div>
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
        {/* Editorial Section Header */}
        <header className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-12 lg:mb-16 border-b border-line pb-6">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.28em] text-muted font-sans font-medium">02</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-caramel/60 inline-block"></span>
            <h2 className="serif-display text-2xl lg:text-3xl font-light tracking-wide text-ink">
              SHOP THE EDIT
            </h2>
          </div>
          <div className="mt-2 sm:mt-0">
            <span className="text-[11px] uppercase tracking-[0.25em] text-muted/80 font-sans">
              Curated Portfolios · Autumn 2026
            </span>
          </div>
        </header>

        {/* Asymmetrical Editorial Collage (Four Oversized Photographic Tiles) */}
        <div className="grid grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* TILE 1: EARRINGS (Left Column, 5 cols) */}
          <div className="col-span-12 lg:col-span-5 flex flex-col">
            <Link
              href="/collection/solis-joaillerie/"
              className="editorial-tile group"
              aria-label="Explore Earrings Collection"
            >
              <div className="editorial-img-container aspect-[3/4] relative w-full">
                <Image
                  src="/images/shop_earrings.jpg"
                  alt="Sculptural gold earrings close-up profile"
                  className="editorial-img"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute top-5 left-5 pointer-events-none z-10">
                  <span className="text-[11px] font-sans tracking-[0.25em] text-ivory/80 uppercase">Vol. I</span>
                </div>
              </div>

              <div className="pt-6 pb-2 flex items-center justify-between border-b border-line/60">
                <div className="flex items-center gap-2.5">
                  <span className="category-title serif-display text-2xl lg:text-3xl font-light tracking-wide text-ink">
                    EARRINGS
                  </span>
                  <svg className="sparkle-icon w-3.5 h-3.5 text-brand-caramel" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
                  </svg>
                </div>
                <span className="text-xs font-sans tracking-widest text-muted/70 group-hover:text-ink transition-colors duration-300">
                  01
                </span>
              </div>
            </Link>
          </div>

          {/* RIGHT COMPOSITION (Tiles 2, 3, 4 with deliberate asymmetry & offset, 7 cols) */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-14 lg:gap-16">
            <div className="grid grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* TILE 2: RINGS */}
              <div className="col-span-12 sm:col-span-6 flex flex-col">
                <Link
                  href="/collection/solis-joaillerie/"
                  className="editorial-tile group"
                  aria-label="Explore Rings Collection"
                >
                  <div className="editorial-img-container aspect-square relative w-full">
                    <Image
                      src="/images/shop_rings.jpg"
                      alt="Macro photograph of fluid hammered gold rings on hand"
                      className="editorial-img"
                      fill
                      sizes="(max-width: 640px) 100vw, 30vw"
                    />
                    <div className="absolute top-4 left-4 pointer-events-none z-10">
                      <span className="text-[10px] font-sans tracking-[0.25em] text-ink/70 uppercase bg-canvas/40 px-2 py-0.5 backdrop-blur-[2px]">
                        Macro
                      </span>
                    </div>
                  </div>

                  <div className="pt-5 pb-2 flex items-center justify-between border-b border-line/60">
                    <div className="flex items-center gap-2.5">
                      <span className="category-title serif-display text-xl lg:text-2xl font-light tracking-wide text-ink">
                        RINGS
                      </span>
                      <svg className="sparkle-icon w-3 h-3 text-brand-caramel" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
                      </svg>
                    </div>
                    <span className="text-xs font-sans tracking-widest text-muted/70 group-hover:text-ink transition-colors duration-300">
                      02
                    </span>
                  </div>
                </Link>
              </div>

              {/* TILE 3: PENDANTS */}
              <div className="col-span-12 sm:col-span-6 flex flex-col sm:pt-10 lg:pt-12">
                <Link
                  href="/collection/solis-joaillerie/"
                  className="editorial-tile group"
                  aria-label="Explore Pendants Collection"
                >
                  <div className="editorial-img-container aspect-[4/3] relative w-full">
                    <Image
                      src="/images/shop_pendants.jpg"
                      alt="Minimalist gold vermeil pendant on sunlit collarbone"
                      className="editorial-img"
                      fill
                      sizes="(max-width: 640px) 100vw, 30vw"
                    />
                    <div className="absolute top-4 left-4 pointer-events-none z-10">
                      <span className="text-[10px] font-sans tracking-[0.25em] text-ivory/80 uppercase">Form</span>
                    </div>
                  </div>

                  <div className="pt-5 pb-2 flex items-center justify-between border-b border-line/60">
                    <div className="flex items-center gap-2.5">
                      <span className="category-title serif-display text-xl lg:text-2xl font-light tracking-wide text-ink">
                        PENDANTS
                      </span>
                      <svg className="sparkle-icon w-3 h-3 text-brand-caramel" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
                      </svg>
                    </div>
                    <span className="text-xs font-sans tracking-widest text-muted/70 group-hover:text-ink transition-colors duration-300">
                      03
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            {/* TILE 4: TOTE BAGS (Offset composition) */}
            <div className="w-full flex justify-end offset-composition">
              <div className="w-full sm:w-10/12 lg:w-9/12">
                <Link
                  href="/collection/archival-carry/"
                  className="editorial-tile group"
                  aria-label="Explore Tote Bags Collection"
                >
                  <div className="editorial-img-container aspect-[3/4] relative w-full">
                    <Image
                      src="/images/shop_totes.jpg"
                      alt="Lifestyle photograph of model in earthy linen carrying structured canvas and leather tote"
                      className="editorial-img"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div className="absolute bottom-5 left-5 pointer-events-none z-10">
                      <span className="text-[10px] font-sans tracking-[0.25em] text-ivory/90 uppercase bg-ink/40 px-2.5 py-1 backdrop-blur-sm">
                        Carried &amp; Lived
                      </span>
                    </div>
                  </div>

                  <div className="pt-5 pb-2 flex items-center justify-between border-b border-line/60">
                    <div className="flex items-center gap-2.5">
                      <span className="category-title serif-display text-2xl lg:text-3xl font-light tracking-wide text-ink">
                        TOTE BAGS
                      </span>
                      <svg className="sparkle-icon w-3.5 h-3.5 text-brand-caramel" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
                      </svg>
                    </div>
                    <span className="text-xs font-sans tracking-widest text-muted/70 group-hover:text-ink transition-colors duration-300">
                      04
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Spacing & Minimal Brand Footnote */}
        <div className="mt-20 pt-8 border-t border-line/50 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-muted/70 tracking-widest font-sans uppercase">
          <div className="flex items-center gap-3">
            <span>Bazzaro Objects</span>
            <span>—</span>
            <span>Handcrafted in Vermeil &amp; Organic Canvas</span>
          </div>
          <div className="mt-3 sm:mt-0 flex items-center gap-2">
            <span>Beyond Ordinary</span>
            <svg className="w-2.5 h-2.5 text-brand-caramel inline" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.4 9.6L24 12L14.4 14.4L12 24L9.6 14.4L0 12L9.6 9.6L12 0Z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
