import Link from "next/link";

export function ToteBagsEditorial() {
  return (
    <section
      id="tote-bags"
      className="relative w-full antialiased bg-[#F3F5EC] overflow-hidden selection:bg-[#58643C] selection:text-[#FFF9EF] border-t border-[#DCCDBB]"
    >
      <div id="explore-totes" className="absolute -top-12"></div>

      {/* Subtle luxury atelier dot-grid background overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.25] select-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(127, 137, 80, 0.22) 1.2px, transparent 1.2px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Abstract organic contour wave shapes in background */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-45"
        preserveAspectRatio="none"
        viewBox="0 0 1440 960"
      >
        <path
          d="M0,520 C340,460 520,680 920,610 C1200,560 1340,660 1440,640 L1440,960 L0,960 Z"
          fill="#E6E9CF"
          opacity="0.65"
        />
        <path
          d="M0,690 C300,640 620,780 1060,720 C1280,690 1380,740 1440,730 L1440,960 L0,960 Z"
          fill="#CBD5A7"
          opacity="0.35"
        />
        <path
          d="M-80,300 C360,260 700,480 1100,400 C1300,350 1440,410 1520,380"
          fill="none"
          stroke="#A8B77C"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.4"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-14 pt-8 md:pt-12 pb-14 md:pb-20 flex flex-col justify-between min-h-[92vh]">
        {/* =========================================================================
            TOP EDITORIAL HEADER ROW
           ========================================================================= */}
        <div className="relative z-30 w-full flex justify-between items-baseline border-b border-[#2B211B]/15 pb-4 md:pb-5 mb-2 md:mb-4">
          <div className="flex items-baseline gap-3 sm:gap-5">
            <span className="font-sans text-xs sm:text-[13px] font-semibold tracking-[0.35em] uppercase text-[#2B211B]">
              BAZZARO / 02
            </span>
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#58643C] font-semibold bg-[#E6E9CF]/80 px-2.5 py-0.5 rounded-full border border-[#CBD5A7]/60">
              BOTANICAL &amp; CANVAS CARRY
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-[11px] tracking-[0.22em] uppercase text-[#2B211B]/70 font-sans">
            <span>HEAVYWEIGHT 18OZ CANVAS</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#7F8950]"></span>
            <span>SADDLE LEATHER STRAPS</span>
          </div>
        </div>

        {/* =========================================================================
            MOBILE LAYOUT (< md):
            Clean luxury magazine composition
           ========================================================================= */}
        <div className="md:hidden w-full pt-8 pb-4">
          {/* Upper Section: Typography + Overlapping Hero Photo */}
          <div className="relative min-h-[350px] sm:min-h-[420px] w-full">
            {/* Layer 1: Giant Bodoni Typography */}
            <div className="relative z-0 select-none pointer-events-none pt-4 pr-12">
              <h2 className="font-serif-display text-[18vw] leading-[0.84] tracking-[-0.04em] text-[#2B211B] uppercase font-normal">
                <span className="block">CARRY</span>
                <span className="block tracking-[-0.03em] pl-1 text-[#2B211B]">
                  FORWARD
                </span>
              </h2>

              {/* Accent solid terracotta dot */}
              <div className="w-2.5 h-2.5 rounded-full bg-[#DE7C5A] mt-3.5 ml-2.5" />
            </div>

            {/* Layer 2: Dominant Hero Lifestyle Photo */}
            <div className="absolute right-0 top-1 w-[64%] sm:w-[58%] aspect-[3/4] z-10 shadow-2xl bg-[#D8C4AA] overflow-hidden border border-white/20">
              <img
                src="/images/tote_hero.jpg"
                alt="Woman carrying the Bazzaro canvas everyday tote"
                className="w-full h-full object-cover object-center filter contrast-[1.02] brightness-[0.98]"
                loading="eager"
              />
              <div className="absolute bottom-0 inset-x-0 bg-[#34241B]/85 backdrop-blur-md px-3 py-2 text-[9px] uppercase tracking-[0.22em] text-[#FFF9EF] font-medium border-t border-white/10">
                THE ARCHIVAL TOTE
              </div>
            </div>
          </div>

          {/* Lower Section: Two Editorial Cards (Packshot & Detail) */}
          <div className="relative z-20 flex items-start justify-between gap-3 pt-6">
            {/* Left Card: Isolated Packshot with White Frame */}
            <div className="w-[52%] bg-white p-1 border border-[#E5DACD] shadow-xl rounded-[2px] transition-transform duration-300">
              <div className="relative aspect-square overflow-hidden bg-[#FAF2E8]/60">
                <img
                  src="/images/tote_packshot.jpg"
                  alt="Bazzaro canvas and leather tote packshot"
                  className="w-full h-full object-contain p-2"
                  loading="lazy"
                />
                {/* Circular star badge */}
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#DE7C5A] text-[#FFFDF8] flex items-center justify-center text-[9px] shadow-sm">
                  ✦
                </div>
              </div>
              {/* White bottom caption */}
              <div className="bg-white pt-2 pb-1 px-1 flex justify-between items-center text-[8.5px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-[#2B211B]">ORGANIC CANVAS</span>
                <span className="text-[#DE7C5A]">₹3,499</span>
              </div>
            </div>

            {/* Right Card: Detail Photograph */}
            <div className="w-[44%] mt-8 aspect-[3/4] relative overflow-hidden bg-[#D8C4AA] border-2 border-white/80 shadow-lg rounded-[2px]">
              <img
                src="/images/tote_campaign_wide.jpg"
                alt="Canvas tote bag movement and natural drape"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute bottom-2.5 left-2.5 text-[8.5px] uppercase tracking-[0.2em] text-[#FFF9EF] font-medium drop-shadow-md">
                16&quot; LAPTOP CAPACITY
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            DESKTOP LAYOUT (>= md):
            Expansive high-fashion magazine spread
           ========================================================================= */}
        <div className="hidden md:block relative w-full my-auto py-10 lg:py-16 min-h-[640px] lg:min-h-[720px]">
          {/* LAYER 1: BEHIND TYPOGRAPHY */}
          <div className="relative z-0 select-none pointer-events-none">
            <h2 className="font-serif-display text-[12.5vw] lg:text-[142px] leading-[0.82] tracking-[-0.04em] text-[#2B211B] uppercase font-normal">
              <span className="block">CARRY</span>
              <span className="block tracking-[-0.03em] pl-[5vw] lg:pl-20 text-[#2B211B]">
                FORWARD<span className="text-[#DE7C5A] inline-block transform translate-x-3">.</span>
              </span>
            </h2>

            {/* Accent solid terracotta dot */}
            <div className="w-3.5 h-3.5 rounded-full bg-[#DE7C5A] mt-5 ml-[5vw] lg:ml-20" />
          </div>

          {/* LAYER 2: DOMINANT HERO LIFESTYLE PHOTO */}
          <div className="absolute left-[38%] lg:left-[40%] top-6 lg:top-8 w-[42%] lg:w-[38%] max-w-[520px] z-10 shadow-2xl transition-transform duration-700 ease-out hover:scale-[1.015]">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#D8C4AA] border border-white/20">
              <img
                src="/images/tote_hero.jpg"
                alt="Woman carrying the Bazzaro canvas everyday tote"
                className="w-full h-full object-cover object-center filter contrast-[1.02] brightness-[0.98]"
                loading="eager"
              />
              <div className="absolute inset-0 border border-white/20 pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 bg-[#34241B]/85 backdrop-blur-md px-3.5 py-2 text-[10px] uppercase tracking-[0.25em] text-[#FFF9EF] font-medium border border-white/15">
                THE ARCHIVAL EVERYDAY TOTE
              </div>
            </div>
          </div>

          {/* LAYER 3: PACKSHOT WITH WHITE FRAME */}
          <div className="absolute left-[3%] bottom-[2%] lg:bottom-[4%] w-[27%] lg:w-[25%] max-w-[330px] z-20 shadow-[0_25px_50px_-12px_rgba(43,33,27,0.30)] transition-transform duration-500 ease-out hover:-translate-y-2">
            <Link
              href="/product/archival-everyday-tote/"
              className="block bg-white p-1.5 shadow-xl border border-[#E5DACD] rounded-[2px] group"
            >
              <div className="relative aspect-square overflow-hidden bg-[#FAF2E8]/60">
                <img
                  src="/images/tote_packshot.jpg"
                  alt="Studio packshot of the Bazzaro canvas everyday carry tote"
                  className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-[#DE7C5A] text-[#FFF9EF] w-6 h-6 rounded-full flex items-center justify-center text-[10px] shadow-sm">
                  ✦
                </div>
              </div>
              <div className="bg-white pt-3 pb-1.5 px-1.5 flex justify-between items-center text-[10px] tracking-[0.18em] uppercase">
                <span className="font-semibold text-[#2B211B] group-hover:text-brand-cocoa transition-colors">
                  THE EVERYDAY CARRY
                </span>
                <span className="text-[#DE7C5A] font-bold">₹3,499</span>
              </div>
            </Link>
          </div>

          {/* LAYER 4: CAMPAIGN DETAIL PHOTOGRAPH */}
          <div className="absolute right-[2%] -bottom-8 lg:-bottom-6 w-[23%] lg:w-[21%] max-w-[280px] z-20 shadow-xl transition-transform duration-500 hover:rotate-1">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#D8C4AA] border-2 border-white/80 rounded-[2px]">
              <img
                src="/images/tote_campaign_wide.jpg"
                alt="Canvas tote bag movement and natural drape"
                className="w-full h-full object-cover object-center filter saturate-[1.05]"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.22em] text-[#FFF9EF] drop-shadow-md font-medium">
                NATURAL MOVEMENT &amp; DRAPE
              </div>
            </div>
          </div>

          {/* Floating feature pill */}
          <div className="absolute left-[32%] bottom-[12%] z-15 text-[10px] tracking-[0.28em] uppercase text-[#FFF9EF] font-medium bg-[#34241B]/85 backdrop-blur-sm px-4 py-2 border border-white/20 shadow-md">
            18OZ CANVAS · SADDLE LEATHER
          </div>
        </div>

        {/* =========================================================================
            EDITORIAL FOOTER & CTA ROW
           ========================================================================= */}
        <div className="relative z-30 w-full pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-[#2B211B]/15">
          <div className="max-w-md">
            <p className="text-xs sm:text-sm tracking-[0.04em] font-light leading-relaxed text-[#5C4A3E]">
              Crafted from heavy 18oz organic canvas and burnished saddle leather. Sized with ample volume for a
              16-inch laptop, daily essentials, and weekend escapes.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <Link
              href="/category/canvas/"
              className="group inline-flex items-center gap-3 text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold text-[#2B211B] hover:text-[#DE7C5A] transition-all"
            >
              <span className="border-b border-[#2B211B] pb-1 group-hover:border-[#DE7C5A] group-hover:tracking-[0.28em] transition-all duration-300">
                EXPLORE CANVAS TOTES
              </span>
              <span className="text-base sm:text-lg transform group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Sub-footer copyright & markings */}
        <div className="w-full pt-6 flex justify-between items-center text-[9px] tracking-[0.25em] text-[#DE7C5A]/80 uppercase">
          <span>BAZZARO OBJECTS · ALL RIGHTS RESERVED</span>
          <span className="hidden sm:inline">COMPLIMENTARY SHIPPING IN INDIA</span>
        </div>
      </div>
    </section>
  );
}

