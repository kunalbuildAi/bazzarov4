import Image from "next/image";

export function TheMoment() {
  return (
    <section
      id="moment"
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#2B211B] text-brand-ivory font-sans antialiased selection:bg-brand-caramel selection:text-white"
    >
      {/* Full-Bleed Cinematic Background Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Image
          src="/images/moment_poster.jpg"
          alt="The Bazzaro Moment - Modern Indian woman in golden hour sunlight wearing sculpted gold earring"
          className="object-cover object-center scale-[1.01] transition-transform duration-[4000ms] ease-out hover:scale-[1.03]"
          fill
          sizes="100vw"
        />
        {/* Subtle Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none"></div>
      </div>

      {/* Editorial Header Strip */}
      <header className="relative z-10 w-full px-8 md:px-16 pt-8 md:pt-12 flex items-center justify-between pointer-events-none">
        <div className="flex items-center space-x-3 text-[11px] md:text-xs uppercase tracking-ultra font-sans text-brand-ivory/80">
          <span>Interlude 08</span>
          <span className="text-brand-ivory/40">/</span>
          <span className="tracking-widest">Autumn Archive</span>
        </div>

        <div className="flex items-center space-x-2 text-[11px] md:text-xs uppercase tracking-ultra font-sans text-brand-ivory/80">
          <span>Bazzaro</span>
          <svg className="w-3.5 h-3.5 text-brand-ivory light-sparkle inline-block" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
          </svg>
        </div>
      </header>

      {/* Main Typographic Poster Presence */}
      <div className="relative z-10 w-full px-8 md:px-16 lg:px-20 my-auto flex flex-col justify-center max-w-7xl">
        <div className="mb-3 md:mb-6 flex items-center space-x-3">
          <svg
            className="w-5 h-5 md:w-6 md:h-6 text-brand-ivory light-sparkle transition-transform duration-700 hover:rotate-90"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
          </svg>
          <span className="text-xs md:text-sm font-sans uppercase tracking-[0.35em] text-brand-ivory/90 font-medium">
            The Manifesto
          </span>
        </div>

        <h2 className="font-serif text-[12vw] sm:text-[11vw] md:text-[9.5vw] lg:text-[8.5vw] leading-[0.88] tracking-[-0.03em] text-brand-ivory poster-text-shadow font-normal uppercase max-w-5xl">
          Beyond<br />
          <span className="italic font-light tracking-[-0.04em]">Ordinary.</span>
        </h2>

        <div className="mt-6 md:mt-10 max-w-xl">
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-brand-ivory/95 leading-snug poster-text-shadow">
            “Objects become memories.”
          </p>
        </div>
      </div>

      {/* Editorial Footer Anchor */}
      <footer className="relative z-10 w-full px-8 md:px-16 pb-8 md:pb-12 flex flex-col sm:flex-row items-start sm:items-end justify-between border-t border-brand-ivory/15 pt-6 text-[10px] sm:text-[11px] md:text-xs uppercase tracking-ultra font-sans text-brand-ivory/70 pointer-events-none">
        <div className="flex items-center space-x-4">
          <span>Quiet Luxury</span>
          <span className="w-1 h-1 rounded-full bg-brand-ivory/40"></span>
          <span>Everyday Expressions</span>
        </div>

        <div className="mt-3 sm:mt-0 flex items-center space-x-2 text-brand-ivory/80">
          <span>Bazzaro Objects</span>
          <span className="text-brand-ivory/40">•</span>
          <span>All Rights Reserved</span>
        </div>
      </footer>
    </section>
  );
}
