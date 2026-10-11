import Image from "next/image";
import Link from "next/link";

export function JewelleryEditorial() {
  return (
    <section id="jewellery" className="relative w-full antialiased selection:bg-[#806044] selection:text-[#FFF9EF]">
      {/* Top Context Bar */}
      <div className="w-full border-b border-[#DCCDBB]/60 px-8 py-3.5 flex justify-between items-center text-[11px] tracking-[0.2em] uppercase text-[#75685D] font-medium bg-[#F4EBDD]/90 backdrop-blur-sm z-30">
        <div className="flex items-center gap-3">
          <span className="text-[#A9855F]">✦</span>
          <span>CAMPAIGN CHAPTER 04</span>
          <span className="text-[#DCCDBB]">—</span>
          <span className="tracking-widest">EDITORIAL MONOGRAPH</span>
        </div>
        <div className="hidden sm:flex items-center gap-8 text-[11px] tracking-[0.2em]">
          <Link href="#new-in" className="hover:text-[#2B211B] cursor-pointer transition-colors">THE EDIT</Link>
          <Link href="#obsessions" className="hover:text-[#2B211B] cursor-pointer transition-colors">OBSESSIONS</Link>
          <span className="text-[#2B211B] font-semibold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A9855F]"></span>
            NOTICED
          </span>
          <Link href="/lookbook/" className="hover:text-[#2B211B] cursor-pointer transition-colors">LOOKBOOK</Link>
        </div>
      </div>

      {/* Main Campaign Editorial Section */}
      <div className="relative min-h-[110vh] w-full overflow-hidden bg-gradient-to-b from-[#F4EBDD] via-[#ECE1D0] to-[#A9855F] paper-texture flex flex-col justify-between pt-10 pb-16 px-6 md:px-14">
        {/* Giant faint 4-point sparkle watermark motif */}
        <div
          aria-hidden="true"
          className="absolute -right-24 top-1/4 w-[620px] h-[620px] pointer-events-none opacity-[0.055] select-none text-[#2B211B] z-0"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current transform rotate-12">
            <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
          </svg>
        </div>

        {/* Editorial Header Row */}
        <div className="relative z-10 w-full flex justify-between items-start max-w-[1400px] mx-auto border-b border-[#2B211B]/15 pb-6">
          <div className="flex items-baseline gap-4">
            <span className="text-xs font-semibold tracking-[0.35em] uppercase text-[#2B211B]">BAZZARO / 01</span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#806044]">VOL. 26 · AUTUMN ARCHIVE</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-[11px] tracking-[0.2em] uppercase text-[#2B211B]/70">
            <span>ON BODY EXPRESSION</span>
            <span className="w-1 h-1 rounded-full bg-[#806044]"></span>
            <span>LIQUID GOLD VERMEIL</span>
          </div>
        </div>

        {/* Central Composition Area: Overlapping Imagery & Typography */}
        <div className="relative w-full max-w-[1400px] mx-auto flex-grow my-auto py-12 md:py-16 min-h-[560px] md:min-h-[660px]">
          {/* LAYER 1: BEHIND TYPOGRAPHY */}
          <div className="relative z-0 select-none pointer-events-none mt-2 md:mt-0">
            <h2 className="font-serif-display text-[15vw] md:text-[13.5vw] leading-[0.82] tracking-[-0.04em] text-[#2B211B] uppercase font-normal">
              <span className="block">MADE TO</span>
              <span className="block tracking-[-0.03em] pl-[4vw] md:pl-[6vw] text-[#2B211B]/95">
                BE NOTICED<span className="text-[#A9855F] inline-block transform translate-x-2">.</span>
              </span>
            </h2>
          </div>

          {/* LAYER 2: DOMINANT HERO PORTRAIT */}
          <div className="absolute left-[34%] md:left-[38%] top-[2%] md:top-[-4%] w-[58%] md:w-[44%] max-w-[580px] z-10 shadow-2xl transition-transform duration-700 ease-out hover:scale-[1.015]">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#D8C4AA]">
              <Image
                src="/images/monograph_model.jpg"
                alt="Editorial high-fashion close-up of Indian woman wearing sculptural gold contour earrings and textured bark ring"
                className="w-full h-full object-cover object-center filter contrast-[1.03] brightness-[0.98]"
                fill
                sizes="(max-width: 768px) 58vw, 44vw"
              />
              <div className="absolute inset-0 border border-[#FFF9EF]/20 pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 bg-[#2B211B]/40 backdrop-blur-md px-3 py-1.5 text-[9px] uppercase tracking-[0.25em] text-[#FFF9EF] font-medium border border-[#FFF9EF]/15">
                FIG. A · THE SCULPTED CONTOUR
              </div>
            </div>
          </div>

          {/* LAYER 3: EXTREME JEWELLERY MACRO */}
          <div className="absolute left-0 md:left-[4%] bottom-[-8%] md:bottom-[4%] w-[42%] md:w-[26%] max-w-[340px] z-20 shadow-[0_25px_50px_-12px_rgba(43,33,27,0.35)] transition-transform duration-500 ease-out hover:-translate-y-2">
            <div className="relative aspect-square overflow-hidden bg-[#FFFDF8] border-4 border-[#FFFDF8]">
              <Image
                src="/images/monograph_macro.jpg"
                alt="Extreme macro photograph of organic fluid gold rings on sand linen"
                className="w-full h-full object-cover object-center transform scale-105 hover:scale-110 transition-transform duration-700"
                fill
                sizes="(max-width: 768px) 42vw, 26vw"
              />
              <div className="absolute top-3 right-3 bg-[#A9855F] text-[#FFF9EF] w-6 h-6 rounded-full flex items-center justify-center text-[10px]">
                ✦
              </div>
              <div className="absolute bottom-3 left-3 right-3 bg-[#FFFDF8]/95 backdrop-blur-sm p-2 flex justify-between items-center text-[10px] tracking-[0.18em] uppercase text-[#2B211B]">
                <span className="font-medium">HAMMERED VERMEIL</span>
                <span className="text-[#806044]">CLOSE MACRO</span>
              </div>
            </div>
          </div>

          {/* LAYER 4: CANDID / DETAIL PHOTOGRAPH */}
          <div className="absolute right-0 md:right-[2%] -bottom-16 md:-bottom-12 w-[34%] md:w-[22%] max-w-[280px] z-20 shadow-xl transition-transform duration-500 hover:rotate-1">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#D8C4AA] border-2 border-[#FFF9EF]/40">
              <Image
                src="/images/monograph_candid.jpg"
                alt="Candid luxury editorial photograph of modern Indian woman in golden hour sunlight"
                className="w-full h-full object-cover object-center filter saturate-[1.05]"
                fill
                sizes="(max-width: 768px) 34vw, 22vw"
              />
              <div className="absolute bottom-2.5 left-2.5 text-[9px] uppercase tracking-[0.2em] text-[#FFF9EF] drop-shadow-md">
                STILLNESS &amp; LIGHT
              </div>
            </div>
          </div>

          {/* Floating coordinate accent */}
          <div className="hidden lg:block absolute left-[31%] bottom-[14%] z-15 text-[10px] tracking-[0.3em] uppercase text-[#FFF9EF] font-medium bg-[#806044]/80 backdrop-blur-sm px-3.5 py-1.5 border border-[#FFF9EF]/20">
            ED. 26 // 18K VERMEIL ON RAW BRASS
          </div>
        </div>

        {/* Editorial Footer & Single CTA */}
        <div className="relative z-30 w-full max-w-[1400px] mx-auto pt-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-[#FFF9EF]/30 text-[#FFF9EF]">
          <div className="max-w-md">
            <p className="text-xs md:text-sm tracking-[0.04em] font-light leading-relaxed text-[#FFF9EF]/90">
              Sculpted with tactile stillness. Jewellery crafted in fluid liquid vermeil to exist at the threshold
              of art object and daily habit.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <Link
              href="/collection/solis-joaillerie/"
              className="group inline-flex items-center gap-3 text-sm md:text-base tracking-[0.25em] uppercase font-semibold text-[#FFF9EF] hover:text-[#FFFDF8] transition-all"
            >
              <span className="border-b border-[#FFF9EF] pb-1 group-hover:border-[#FFFDF8] group-hover:tracking-[0.3em] transition-all duration-300">
                DISCOVER JEWELLERY
              </span>
              <span className="text-lg md:text-xl transform group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-4 left-8 text-[9px] tracking-[0.3em] text-[#FFF9EF]/50 uppercase">
          BAZZARO OBJECTS · ALL RIGHTS RESERVED
        </div>
      </div>
    </section>
  );
}
