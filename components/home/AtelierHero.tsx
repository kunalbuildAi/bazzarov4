"use client";

import Image from "next/image";
import Link from "next/link";
import { Truck, Sparkles, Award, Package } from "lucide-react";

interface CategoryCircle {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  imageSrc: string;
  tag?: string;
}

const CATEGORY_CIRCLES: CategoryCircle[] = [
  {
    id: "all-jewellery",
    label: "All Jewellery",
    sublabel: "18K Gold Vermeil",
    href: "/collection/solis-joaillerie/",
    imageSrc: "/images/shop_rings.jpg",
    tag: "SS26",
  },
  {
    id: "earrings",
    label: "Earrings",
    sublabel: "Molten Drops",
    href: "/category/jewellery/earrings/",
    imageSrc: "/images/shop_earrings.jpg",
    tag: "Trending",
  },
  {
    id: "necklaces",
    label: "Necklaces",
    sublabel: "Liquid Pendants",
    href: "/category/jewellery/necklaces/",
    imageSrc: "/images/shop_pendants.jpg",
  },
  {
    id: "rings",
    label: "Rings",
    sublabel: "Sculpted Bands",
    href: "/category/jewellery/rings/",
    imageSrc: "/images/obsessions_orbit_ring_packshot.jpg",
    tag: "Hot",
  },
  {
    id: "totes",
    label: "Canvas Totes",
    sublabel: "18oz Heavy Organic",
    href: "/category/canvas/",
    imageSrc: "/images/tote_hero.jpg",
    tag: "18oz",
  },
  {
    id: "gifting",
    label: "Corporate Gifting",
    sublabel: "Bespoke Suites",
    href: "/corporate-gifting",
    imageSrc: "/images/gifting_diwali.jpg",
    tag: "Diwali",
  },
  {
    id: "new-in",
    label: "The SS26 Drop",
    sublabel: "Latest Atelier Edit",
    href: "/collection/new-in/",
    imageSrc: "/images/hero_model_highres.jpg",
    tag: "New",
  },
];

const TRUST_PERKS = [
  {
    icon: Truck,
    title: "Insured Air Delivery",
    desc: "Free on orders over ₹999 across India",
  },
  {
    icon: Sparkles,
    title: "2.5µm 18K Gold Vermeil",
    desc: "Tarnish-resistant & skin friendly",
  },
  {
    icon: Award,
    title: "Direct Atelier Pricing",
    desc: "Zero luxury middleman markups",
  },
  {
    icon: Package,
    title: "Signature Keepsake Box",
    desc: "Velvet presentation coffret included",
  },
];

export function AtelierHero() {
  return (
    <section className="w-full bg-[#FFFDF8] text-brand-espresso select-none">
      {/* =========================================================================
          MOBILE ONLY (< md): CIRCULAR STORY QUICK-NAV
          Silky smooth horizontal touch-scroll, zero ugly scrollbars, fixed widths.
         ========================================================================= */}
      <div className="md:hidden w-full border-b border-[#EADFCF]/70 bg-[#FFFDF8] py-2.5 px-3">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth px-1">
          {CATEGORY_CIRCLES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="flex flex-col items-center gap-1 group flex-shrink-0 cursor-pointer w-[68px]"
            >
              <div className="relative">
                <div className="w-[60px] h-[60px] rounded-full p-[2px] bg-gradient-to-tr from-[#DCCDBB] via-[#F4EBE0] to-brand-caramel/40 group-hover:from-brand-caramel group-hover:to-champagne transition-all duration-300 shadow-sm">
                  <div className="w-full h-full rounded-full overflow-hidden bg-brand-sand relative">
                    <Image
                      src={cat.imageSrc}
                      alt={cat.label}
                      width={60}
                      height={60}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                  </div>
                </div>

                {cat.tag && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-brand-espresso text-brand-ivory font-mono text-[7.5px] uppercase tracking-wider px-1.5 py-0.2 rounded-full font-semibold shadow-xs whitespace-nowrap">
                    {cat.tag}
                  </span>
                )}
              </div>

              <span className="micro-label text-[10px] font-medium tracking-tight text-[#2B211B]/90 group-hover:text-brand-cocoa transition-colors text-center truncate max-w-[68px] mt-0.5">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* =========================================================================
          DESKTOP (>= md): ELEVATED 7-COLUMN ATELIER CATEGORY BAR
          Dedicated luxury 7-column grid showcase, balanced across full width,
          concentric gold halos, smooth hover lift, rich sublabels, zero scrolling.
         ========================================================================= */}
      <div className="hidden md:block w-full border-b border-[#EADFCF]/70 bg-[#FFFDF8] py-4.5 lg:py-6 px-4 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-7 gap-2 lg:gap-5 items-stretch">
            {CATEGORY_CIRCLES.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="group flex flex-col items-center justify-between text-center p-2 lg:p-3 rounded-2xl hover:bg-[#F9F3EA]/70 transition-all duration-300 cursor-pointer relative"
              >
                {/* Circular Portrait Frame with Concentric Gold Halo Ring */}
                <div className="relative mb-2.5">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full p-[2px] bg-gradient-to-tr from-[#DCCDBB] via-[#F4EBE0] to-brand-caramel/40 group-hover:from-brand-caramel group-hover:to-champagne transition-all duration-300 shadow-sm group-hover:shadow-[0_8px_20px_rgba(169,133,95,0.22)] group-hover:-translate-y-1 transform">
                    <div className="w-full h-full rounded-full overflow-hidden bg-brand-sand relative">
                      <Image
                        src={cat.imageSrc}
                        alt={cat.label}
                        width={84}
                        height={84}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>

                  {/* Micro Pill Badge */}
                  {cat.tag && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-brand-espresso text-brand-ivory font-mono text-[8px] lg:text-[8.5px] uppercase tracking-wider px-2 py-0.5 rounded-full font-semibold shadow-xs group-hover:bg-brand-cocoa transition-colors whitespace-nowrap">
                      {cat.tag}
                    </span>
                  )}
                </div>

                {/* Primary Category Label & Subtitle */}
                <div className="flex flex-col items-center">
                  <span className="font-serif text-[12px] lg:text-[13.5px] font-semibold tracking-wide text-brand-espresso group-hover:text-brand-cocoa transition-colors whitespace-nowrap">
                    {cat.label}
                  </span>
                  <span className="text-[9px] lg:text-[10px] font-mono uppercase tracking-wider text-muted/75 group-hover:text-brand-espresso/90 transition-colors whitespace-nowrap mt-0.5">
                    {cat.sublabel}
                  </span>
                </div>

                {/* Micro Animated Hover Accent Line */}
                <span className="w-0 group-hover:w-6 h-[1.5px] bg-brand-caramel transition-all duration-300 mt-2 opacity-0 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION 2: LUXURY ASSURANCE & TRUST STRIP (DIRECT BENEFIT STRIP)
         ========================================================================= */}
      <div className="w-full bg-[#FFFDF8] border-b border-[#EADFCF]/70 py-4 sm:py-5 px-4 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#EADFCF]/70">
          {TRUST_PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div
                key={perk.title}
                className={`flex items-center gap-3 pt-3 sm:pt-0 ${
                  idx > 0 ? "sm:pl-6" : ""
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-brand-sand/60 flex items-center justify-center flex-shrink-0 text-brand-cocoa border border-[#DCCDBB]/60">
                  <Icon size={17} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="micro-label text-[11px] font-semibold text-brand-espresso tracking-wider uppercase">
                    {perk.title}
                  </h4>
                  <p className="text-[10px] text-[#2B211B]/70 tracking-wide mt-0.5 line-clamp-1">
                    {perk.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
