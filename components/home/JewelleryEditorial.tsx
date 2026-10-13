import Link from "next/link";

export function JewelleryEditorial() {
  return (
    <section
      id="jewellery"
      className="relative w-full antialiased bg-[#F6F1E8] overflow-hidden selection:bg-[#806044] selection:text-[#FFF9EF]"
    >
      {/* Subtle luxury atelier dot-grid background overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.28] select-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(138, 109, 79, 0.22) 1.2px, transparent 1.2px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Abstract organic contour wave shapes in background */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-50"
        preserveAspectRatio="none"
        viewBox="0 0 1440 960"
      >
        <path
          d="M0,450 C320,400 480,620 880,560 C1180,510 1320,620 1440,590 L1440,960 L0,960 Z"
          fill="#ECE4D6"
          opacity="0.75"
        />
        <path
          d="M0,640 C280,600 580,750 1020,680 C1240,650 1360,710 1440,690 L1440,960 L0,960 Z"
          fill="#E3D7C5"
          opacity="0.55"
        />
        <path
          d="M-80,240 C340,210 680,430 1080,340 C1280,290 1420,360 1520,330"
          fill="none"
          stroke="#D8C7B5"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.45"
        />
      </svg>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-14 pt-8 md:pt-12 pb-14 md:pb-20 flex flex-col justify-between min-h-[92vh]">
        {/* =========================================================================
            TOP EDITORIAL HEADER ROW
           ========================================================================= */}
        <div className="w-full flex justify-between items-baseline border-b border-[#2B211B]/15 pb-4 md:pb-5">
          <div className="flex items-baseline gap-3 sm:gap-5">
            <span className="font-sans text-xs sm:text-[13px] font-semibold tracking-[0.35em] uppercase text-[#2B211B]">
              BAZZARO / 01
            </span>
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.24em] uppercase text-[#8C6D4F] font-medium">
              VOL. 26 · AUTUMN ARCHIVE
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 text-[11px] tracking-[0.22em] uppercase text-[#2B211B]/70 font-sans">
            <span>ON BODY EXPRESSION</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#8C6D4F]"></span>
            <span>LIQUID GOLD VERMEIL</span>
          </div>
        </div>

        {/* =========================================================================
            MOBILE LAYOUT (< md):
            Matches user's reference screenshot with precision
           ========================================================================= */}
        <div className="md:hidden w-full pt-8 pb-4">
          {/* Upper Section: Typography + Overlapping Portrait */}
          <div className="relative min-h-[350px] sm:min-h-[420px] w-full">
            {/* Layer 1: Giant Bodoni Typography */}
            <div className="relative z-0 select-none pointer-events-none pt-4 pr-12">
              <h2 className="font-serif-display text-[19vw] leading-[0.84] tracking-[-0.04em] text-[#2B211B] uppercase font-normal">
                <span className="block">MADE TO</span>
                <span className="block tracking-[-0.03em] pl-1 text-[#2B211B]">
                  BE NOTICED
                </span>
              </h2>

              {/* Accent solid bronze dot below BE N */}
              <div className="w-2.5 h-2.5 rounded-full bg-[#9E7A53] mt-3.5 ml-2.5" />
            </div>

            {/* Layer 2: Dominant Hero Portrait overlapping right side */}
            <div className="absolute right-0 top-1 w-[64%] sm:w-[58%] aspect-[3/4] z-10 shadow-2xl bg-[#D8C4AA] overflow-hidden border border-white/20">
              <img
                src="/images/monograph_model.jpg"
                alt="Editorial high-fashion model wearing sculptural gold contour earrings and textured ring"
                className="w-full h-full object-cover object-center filter contrast-[1.03] brightness-[0.98]"
                loading="eager"
              />
              <div className="absolute bottom-0 inset-x-0 bg-[#34241B]/85 backdrop-blur-md px-3 py-2 text-[9px] uppercase tracking-[0.22em] text-[#FFF9EF] font-medium border-t border-white/10">
                FIG. A · THE SCULPTED CONTOUR
              </div>
            </div>
          </div>

          {/* Lower Section: Two Editorial Cards (Macro & Candid) */}
          <div className="relative z-20 flex items-start justify-between gap-3 pt-6">
            {/* Left Card: Extreme Jewellery Macro with White Frame */}
            <div className="w-[52%] bg-white p-1 border border-[#E5DACD] shadow-xl rounded-[2px] transition-transform duration-300">
              <div className="relative aspect-square overflow-hidden bg-[#FFFDF8]">
                <img
                  src="/images/monograph_macro.jpg"
                  alt="Extreme macro of hammered vermeil rings on linen"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                {/* Circular gold star badge */}
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#9E7A53] text-[#FFFDF8] flex items-center justify-center text-[9px] shadow-sm">
                  ✦
                </div>
              </div>
              {/* White bottom caption */}
              <div className="bg-white pt-2 pb-1 px-1 flex justify-between items-center text-[8.5px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-[#2B211B]">HAMMERED VERMEIL</span>
                <span className="text-[#8C6D4F]">CLOSE MACRO</span>
              </div>
            </div>

            {/* Right Card: Candid Sunlight Portrait */}
            <div className="w-[44%] mt-8 aspect-[3/4] relative overflow-hidden bg-[#D8C4AA] border-2 border-white/80 shadow-lg rounded-[2px]">
              <img
                src="/images/monograph_candid.jpg"
                alt="Candid luxury portrait in golden hour sunlight"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute bottom-2.5 left-2.5 text-[8.5px] uppercase tracking-[0.2em] text-[#FFF9EF] font-medium drop-shadow-md">
                STILLNESS &amp; LIGHT
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            DESKTOP LAYOUT (>= md):
            Expansive high-fashion magazine composition
           ========================================================================= */}
        <div className="hidden md:block relative w-full my-auto py-14 lg:py-20 min-h-[640px] lg:min-h-[720px]">
          {/* LAYER 1: BEHIND TYPOGRAPHY */}
          <div className="relative z-0 select-none pointer-events-none">
            <h2 className="font-serif-display text-[12.5vw] lg:text-[142px] leading-[0.82] tracking-[-0.04em] text-[#2B211B] uppercase font-normal">
              <span className="block">MADE TO</span>
              <span className="block tracking-[-0.03em] pl-[5vw] lg:pl-20 text-[#2B211B]">
                BE NOTICED<span className="text-[#9E7A53] inline-block transform translate-x-3">.</span>
              </span>
            </h2>

            {/* Accent solid bronze dot below BE N */}
            <div className="w-3.5 h-3.5 rounded-full bg-[#9E7A53] mt-5 ml-[5vw] lg:ml-20" />
          </div>

          {/* LAYER 2: DOMINANT HERO PORTRAIT */}
          <div className="absolute left-[38%] lg:left-[40%] top-[-2%] lg:top-[-4%] w-[42%] lg:w-[38%] max-w-[520px] z-10 shadow-2xl transition-transform duration-700 ease-out hover:scale-[1.015]">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#D8C4AA] border border-white/20">
              <img
                src="/images/monograph_model.jpg"
                alt="Editorial high-fashion close-up of Indian woman wearing sculptural gold contour earrings and textured bark ring"
                className="w-full h-full object-cover object-center filter contrast-[1.03] brightness-[0.98]"
                loading="eager"
              />
              <div className="absolute inset-0 border border-white/20 pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 bg-[#34241B]/85 backdrop-blur-md px-3.5 py-2 text-[10px] uppercase tracking-[0.25em] text-[#FFF9EF] font-medium border border-white/15">
                FIG. A · THE SCULPTED CONTOUR
              </div>
            </div>
          </div>

          {/* LAYER 3: EXTREME JEWELLERY MACRO WITH WHITE FRAME */}
          <div className="absolute left-[3%] bottom-[2%] lg:bottom-[4%] w-[27%] lg:w-[25%] max-w-[330px] z-20 shadow-[0_25px_50px_-12px_rgba(43,33,27,0.30)] transition-transform duration-500 ease-out hover:-translate-y-2">
            <div className="bg-white p-1.5 shadow-xl border border-[#E5DACD] rounded-[2px]">
              <div className="relative aspect-square overflow-hidden bg-[#FFFDF8]">
                <img
                  src="/images/monograph_macro.jpg"
                  alt="Extreme macro photograph of organic fluid gold rings on sand linen"
                  className="w-full h-full object-cover object-center transform scale-105 hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-[#9E7A53] text-[#FFF9EF] w-6 h-6 rounded-full flex items-center justify-center text-[10px] shadow-sm">
                  ✦
                </div>
              </div>
              <div className="bg-white pt-3 pb-1.5 px-1.5 flex justify-between items-center text-[10px] tracking-[0.18em] uppercase">
                <span className="font-semibold text-[#2B211B]">HAMMERED VERMEIL</span>
                <span className="text-[#8C6D4F] font-medium">CLOSE MACRO</span>
              </div>
            </div>
          </div>

          {/* LAYER 4: CANDID / DETAIL PHOTOGRAPH */}
          <div className="absolute right-[2%] -bottom-8 lg:-bottom-6 w-[23%] lg:w-[21%] max-w-[280px] z-20 shadow-xl transition-transform duration-500 hover:rotate-1">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#D8C4AA] border-2 border-white/80 rounded-[2px]">
              <img
                src="/images/monograph_candid.jpg"
                alt="Candid luxury editorial photograph of modern Indian woman in golden hour sunlight"
                className="w-full h-full object-cover object-center filter saturate-[1.05]"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.22em] text-[#FFF9EF] drop-shadow-md font-medium">
                STILLNESS &amp; LIGHT
              </div>
            </div>
          </div>

          {/* Floating coordinate accent pill */}
          <div className="absolute left-[32%] bottom-[12%] z-15 text-[10px] tracking-[0.3em] uppercase text-[#FFF9EF] font-medium bg-[#34241B]/85 backdrop-blur-sm px-4 py-2 border border-white/20 shadow-md">
            ED. 26 // 18K VERMEIL ON RAW BRASS
          </div>
        </div>

        {/* =========================================================================
            EDITORIAL FOOTER & CTA ROW
           ========================================================================= */}
        <div className="relative z-30 w-full pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-[#2B211B]/15">
          <div className="max-w-md">
            <p className="text-xs sm:text-sm tracking-[0.04em] font-light leading-relaxed text-[#5C4A3E]">
              Sculpted with tactile stillness. Jewellery crafted in fluid liquid vermeil to exist at the threshold
              of art object and daily habit.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <Link
              href="/collection/solis-joaillerie/"
              className="group inline-flex items-center gap-3 text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold text-[#2B211B] hover:text-[#8C6D4F] transition-all"
            >
              <span className="border-b border-[#2B211B] pb-1 group-hover:border-[#8C6D4F] group-hover:tracking-[0.28em] transition-all duration-300">
                DISCOVER JEWELLERY
              </span>
              <span className="text-base sm:text-lg transform group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Sub-footer copyright & atelier markings */}
        <div className="w-full pt-6 flex justify-between items-center text-[9px] tracking-[0.25em] text-[#8C6D4F]/80 uppercase">
          <span>BAZZARO OBJECTS · ALL RIGHTS RESERVED</span>
          <span className="hidden sm:inline">CURATED IN MUMBAI &amp; PARIS</span>
        </div>
      </div>
    </section>
  );
}

