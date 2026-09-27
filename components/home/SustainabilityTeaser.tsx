import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Leaf, Shield, Globe } from "lucide-react";

export function SustainabilityTeaser() {
  return (
    <div className="border border-ink/15 bg-cream-dark/20 rounded-sm overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
        {/* Visual Showcase */}
        <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[380px] w-full overflow-hidden bg-ink">
          <Image
            src="/images/products/artists-canvas-mockup-tote.jpg"
            alt="BAZZARO 100% heavyweight cotton canvas studio art tote craftsmanship"
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />

          <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-cream/90 backdrop-blur-md px-3.5 py-1.5 text-[10px] font-medium tracking-wide text-ink shadow-sm border border-cream">
            <Leaf size={13} className="text-red" />
            <span>100% Natural Cotton</span>
          </div>
        </div>

        {/* Narrative & Metrics */}
        <div className="p-8 sm:p-12 lg:p-16 space-y-6">
          <span className="text-[11px] uppercase tracking-widest-plus text-red font-medium">
            Sustainability &amp; Purpose
          </span>

          <h2
            id="heading-crafted-purpose"
            className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.05] tracking-tight text-ink"
          >
            Crafted With Purpose
          </h2>

          <p className="text-sm sm:text-base font-serif italic text-ink/80">
            Art made to be lived with, not discarded.
          </p>

          <p className="text-sm sm:text-base text-ink/70 leading-relaxed max-w-lg">
            Every BAZZARO tote originates from 100% natural biodegradable cotton canvas and non-toxic water-based screenprinting inks. We engineer durable, washable carry that softens with daily wear without leaving synthetic microplastics behind.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-ink/10">
            <div>
              <span className="font-display text-2xl sm:text-3xl text-ink">100%</span>
              <p className="text-[10px] uppercase tracking-wider text-ink/60 mt-1">
                Natural Cotton
              </p>
            </div>
            <div>
              <span className="font-display text-2xl sm:text-3xl text-ink">0%</span>
              <p className="text-[10px] uppercase tracking-wider text-ink/60 mt-1">
                Plastic Fibers
              </p>
            </div>
            <div>
              <span className="font-display text-2xl sm:text-3xl text-ink">₹600</span>
              <p className="text-[10px] uppercase tracking-wider text-ink/60 mt-1">
                Direct Pricing
              </p>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/sustainability"
              className="group inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[11px] font-medium uppercase tracking-widest-plus text-cream transition-all duration-300 hover:bg-red shadow-sm hover:shadow-md"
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
