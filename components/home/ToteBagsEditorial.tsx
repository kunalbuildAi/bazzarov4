import Image from "next/image";
import Link from "next/link";

export function ToteBagsEditorial() {
  return (
    <section
      id="tote-bags"
      className="relative w-full min-h-screen flex flex-col justify-between bg-canvas text-ink selection:bg-[#A9855F] selection:text-[#FFF9EF] border-t border-line/60"
    >
      <div id="explore-totes" className="absolute -top-12"></div>

      {/* Top Editorial Header & Category Nav Bar */}
      <header className="w-full px-8 lg:px-14 py-7 flex items-center justify-between border-b border-[#DCCDBB]/70 z-30">
        <div className="flex items-center gap-6">
          <span className="text-[11px] tracking-[0.28em] uppercase font-semibold text-[#806044]">EDITION 06</span>
          <span className="text-[#DCCDBB] text-xs">/</span>
          <span className="text-[11px] tracking-[0.22em] uppercase text-[#75685D]">UTILITY &amp; FORM</span>
          <span className="hidden md:inline-block text-[#DCCDBB] text-xs">•</span>
          <span className="hidden md:inline-block text-[11px] tracking-[0.25em] text-[#806044]">
            HEAVYWEIGHT ORGANIC CANVAS
          </span>
        </div>

        <div className="flex items-center gap-10">
          <div className="hidden sm:flex items-center gap-8 text-[11px] tracking-[0.24em] uppercase text-[#75685D]">
            <Link href="#tote-bags" className="text-[#2B211B] font-semibold border-b border-[#2B211B] pb-0.5">
              THE TOTE
            </Link>
            <Link href="/collections" className="hover:text-[#2B211B] transition-colors">
              COLLECTION
            </Link>
          </div>
          <div className="flex items-center gap-2 text-xs tracking-widest uppercase font-serif text-[#2B211B]">
            <span>BAZZARO</span>
            <span className="text-[#A9855F]">✦</span>
          </div>
        </div>
      </header>

      {/* Main Hero Editorial Section */}
      <div className="w-full relative px-6 md:px-12 lg:px-16 py-8 lg:py-14 max-w-[1720px] mx-auto flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-8 items-center relative">
          {/* LEFT COLUMN: Editorial Typography Anchor (Cols 1-4) */}
          <div className="col-span-12 lg:col-span-4 z-20 flex flex-col justify-between h-full pr-0 lg:pr-8">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#A9855F]"></span>
                <span className="text-[11px] tracking-[0.32em] uppercase font-bold text-[#806044]">
                  CARRY DIFFERENT
                </span>
                <span className="text-[#A9855F] text-xs">✦</span>
              </div>

              <h2 className="font-serif text-5xl sm:text-6xl xl:text-7xl leading-[0.94] tracking-tight text-[#2B211B] mb-7">
                THE<br />
                <span className="italic font-normal">EVERYDAY</span><br />
                TOTE.
              </h2>

              <p className="text-base lg:text-lg text-[#75685D] leading-relaxed max-w-sm mb-10 font-normal">
                Designed to go wherever you do. Built with tactile 18oz organic canvas, burnished saddle
                leather, and intentional architectural volume.
              </p>

              <div className="pt-2">
                <Link
                  href="/collection/archival-carry/"
                  className="group inline-flex items-center gap-4 text-xs lg:text-sm font-semibold tracking-[0.24em] uppercase text-[#2B211B] pb-1 border-b-2 border-[#2B211B] hover:text-[#806044] hover:border-[#806044] transition-all"
                >
                  <span>EXPLORE ARCHIVAL TOTES</span>
                  <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                </Link>
              </div>
            </div>

            <div className="mt-14 lg:mt-24 pt-8 border-t border-[#DCCDBB]/60 flex items-center justify-between text-[#75685D] text-xs">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#806044] font-semibold">CRAFT</p>
                <p className="text-[13px] font-medium text-[#2B211B] mt-0.5">
                  Vegetable-tanned leather &amp; raw brass
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#806044] font-semibold">CAPACITY</p>
                <p className="text-[13px] font-medium text-[#2B211B] mt-0.5">
                  16&quot; Laptop + daily essentials
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Lifestyle Photograph + Overlapping Packshot (Cols 5-12) */}
          <div className="col-span-12 lg:col-span-8 relative">
            <div className="relative w-full rounded-sm overflow-visible">
              {/* Dominant Background Lifestyle Photo */}
              <div className="relative w-full h-[520px] sm:h-[620px] xl:h-[700px] overflow-hidden rounded-sm group shadow-sm bg-[#D8C4AA]">
                <Image
                  src="/images/tote_hero.jpg"
                  alt="Editorial lifestyle photograph of modern Indian woman carrying the Bazzaro canvas and leather tote"
                  className="w-full h-full object-cover object-center zoom-hover brightness-[0.98] contrast-[1.02]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />

                <div className="absolute top-6 right-6 bg-[#2B211B]/85 backdrop-blur-sm text-[#FFF9EF] px-4 py-2 text-[10px] tracking-[0.26em] uppercase flex items-center gap-2 z-10">
                  <span>IN SITU</span>
                  <span className="text-[#C7AA7A]">✦</span>
                  <span>JAIPUR STONE ARCH</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2B211B]/40 to-transparent pointer-events-none"></div>

                <div className="absolute bottom-6 left-6 text-[#FFF9EF] text-[11px] tracking-[0.24em] uppercase font-light z-10">
                  FIG. 06 — NATURAL MOVEMENT &amp; STRAP DROP
                </div>
              </div>

              {/* Overlapping Isolated Tote Packshot Cutout */}
              <div className="relative lg:absolute -mt-20 lg:mt-0 lg:-bottom-12 lg:-left-20 xl:-left-24 w-11/12 sm:w-80 md:w-96 xl:w-[440px] z-30 transition-transform duration-500 hover:-translate-y-2">
                <Link
                  href="/product/archival-everyday-tote/"
                  className="block relative bg-[#FFFDF8] p-5 sm:p-6 rounded-sm shadow-2xl border border-[#DCCDBB]/80 backdrop-blur-sm group cursor-pointer"
                  aria-label="View The Everyday Carry Tote"
                >
                  {/* Packshot Image */}
                  <div className="relative aspect-square overflow-hidden bg-[#F4EBDD]/40 rounded-sm">
                    <Image
                      src="/images/tote_packshot.jpg"
                      alt="Studio packshot of the Bazzaro canvas and leather tote bag with brass hardware"
                      className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      fill
                      sizes="440px"
                    />

                    {/* Hotspot Annotation 1 */}
                    <div className="absolute top-1/4 right-3 flex items-center gap-2 group/ann cursor-default z-10">
                      <div className="w-2 h-2 rounded-full bg-[#2B211B] ring-4 ring-[#FFFDF8] shadow-sm animate-pulse"></div>
                      <div className="hidden sm:block bg-[#2B211B] text-[#FFF9EF] text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 rounded-sm shadow-md whitespace-nowrap">
                        ROOMY INTERIOR · ZIP CLOSURE
                      </div>
                    </div>

                    {/* Hotspot Annotation 2 */}
                    <div className="absolute bottom-6 left-3 flex items-center gap-2 group/ann cursor-default z-10">
                      <div className="w-2 h-2 rounded-full bg-[#A9855F] ring-4 ring-[#FFFDF8] shadow-sm"></div>
                      <div className="hidden sm:block bg-[#2B211B] text-[#FFF9EF] text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 rounded-sm shadow-md whitespace-nowrap">
                        42CM × 34CM × 14CM
                      </div>
                    </div>
                  </div>

                  {/* Tote Specs & Details */}
                  <div className="mt-4 pt-4 border-t border-[#DCCDBB]/70 flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-lg text-[#2B211B] font-medium leading-none group-hover:text-brand-cocoa transition-colors">
                        The Everyday Carry
                      </h3>
                      <p className="text-[11px] text-[#75685D] tracking-wide mt-1">
                        Caramel Leather &amp; Cream Canvas
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-serif font-bold text-[#2B211B]">₹3,499</span>
                      <span className="block text-[10px] tracking-[0.2em] text-[#806044] uppercase">
                        IN STOCK
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="mt-3 flex items-center justify-between px-2 text-[10px] tracking-[0.22em] uppercase text-[#75685D]">
                  <span className="flex items-center gap-1.5">
                    <span className="text-[#A9855F]">✦</span>
                    26CM COMFORT SHOULDER DROP
                  </span>
                  <span className="font-medium text-[#2B211B]">ED. TOTE 01</span>
                </div>
              </div>

              {/* Vertical Typography Bookmark on Far Right Edge */}
              <div className="hidden xl:flex absolute -right-12 top-1/2 -translate-y-1/2 items-center gap-4 vertical-rl text-[10px] tracking-[0.32em] uppercase text-[#75685D]">
                <span>BAZZARO OBJECTS</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#A9855F]"></span>
                <span>AUTUMN ARCHIVE 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Ticker Bar */}
      <footer className="w-full px-8 lg:px-14 py-5 border-t border-[#DCCDBB]/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#75685D] bg-[#F4EBDD]/60 z-20">
        <div className="flex items-center gap-4">
          <span className="text-[#806044] font-medium tracking-wider">06 // ARCHIVE</span>
          <span>•</span>
          <span className="tracking-wide">Natural heavy canvas, reinforced base, reinforced brass rivets</span>
        </div>
        <div className="flex items-center gap-6 text-[11px] tracking-[0.2em] uppercase">
          <span>COMPLIMENTARY SHIPPING IN INDIA</span>
          <span className="text-[#A9855F]">✦</span>
          <span>7-DAY RETURNS</span>
        </div>
      </footer>
    </section>
  );
}
