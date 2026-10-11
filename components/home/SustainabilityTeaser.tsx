import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Leaf, Sparkles, CheckCircle2 } from "lucide-react";

export function SustainabilityTeaser() {
  return (
    <div className="border border-ink/15 bg-cream hover:border-ink rounded-brand overflow-hidden transition-all duration-500 shadow-md">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
        {/* Visual Showcase */}
        <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[420px] w-full overflow-hidden bg-ink">
          <Image
            src="/images/products/artists-canvas-mockup-tote.jpg"
            alt="BAZZARO 100% heavyweight cotton canvas studio craftsmanship"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent pointer-events-none" />

          {/* Floating Craft Badge */}
          <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-cream/95 backdrop-blur-md px-4 py-1.5 text-[10px] font-medium tracking-wide text-ink shadow-sm border border-cream">
            <Leaf size={13} className="text-red shrink-0" />
            <span className="font-mono uppercase tracking-wider">100% Unbleached Cotton Duck</span>
          </div>

          {/* Floating Quote Stamp */}
          <div className="absolute bottom-5 left-5 right-5 p-4 rounded-sm bg-ink/75 backdrop-blur-md border border-cream/15 text-cream">
            <p className="font-serif italic text-sm text-cream/90">
              &ldquo;One product, crafted without synthetic shortcuts or planned obsolescence.&rdquo;
            </p>
            <span className="block mt-1 text-[10px] uppercase font-mono tracking-widest text-cream/50">
              BAZZARO Atelier Studio · Est. India
            </span>
          </div>
        </div>

        {/* Narrative & Metrics */}
        <div className="p-8 sm:p-12 lg:p-14 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-red" />
              <span className="text-[10px] uppercase tracking-[0.24em] text-red font-medium">
                Environmental Charter
              </span>
            </div>

            <h2
              id="heading-crafted-purpose"
              className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[0.95] tracking-tight text-ink"
            >
              Crafted With Purpose.
              <br />
              <span className="italic font-normal text-ink/80">Made to Endure.</span>
            </h2>

            <p className="text-sm sm:text-[15px] text-ink/75 leading-relaxed">
              Every BAZZARO tote originates from 100% natural, biodegradable cotton canvas and non-toxic water-based screenprinting inks. We engineer durable, washable everyday carry that softens gracefully with wear without shedding synthetic microplastics into waterways.
            </p>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 py-4 border-y border-ink/10">
            <div className="p-3 bg-cream-dark/30 rounded-sm border border-ink/5">
              <span className="font-display text-2xl sm:text-3xl text-ink font-normal">100%</span>
              <p className="text-[10px] uppercase tracking-wider text-ink/60 mt-1 font-mono">
                Natural Cotton
              </p>
            </div>
            <div className="p-3 bg-cream-dark/30 rounded-sm border border-ink/5">
              <span className="font-display text-2xl sm:text-3xl text-ink font-normal">0%</span>
              <p className="text-[10px] uppercase tracking-wider text-ink/60 mt-1 font-mono">
                Plastic Fibers
              </p>
            </div>
            <div className="p-3 bg-cream-dark/30 rounded-sm border border-ink/5">
              <span className="font-display text-2xl sm:text-3xl text-ink font-normal">₹600</span>
              <p className="text-[10px] uppercase tracking-wider text-ink/60 mt-1 font-mono">
                Direct Value
              </p>
            </div>
          </div>

          {/* Key commitments checklist */}
          <div className="space-y-2 text-xs text-ink/70">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={13} className="text-red shrink-0" />
              <span>Unbleached biodegradable kraft packaging with paper tape</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={13} className="text-red shrink-0" />
              <span>Quadruple-stitched box-X stress points tested for 10kg carry</span>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/sustainability"
              className="group inline-flex items-center gap-3 bg-ink px-7 py-4 text-[11px] font-medium uppercase tracking-widest-plus text-cream transition-all duration-300 hover:bg-red shadow-sm hover:shadow-md"
            >
              <span>Explore our environmental charter</span>
              <ArrowUpRight
                size={15}
                strokeWidth={1.75}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

