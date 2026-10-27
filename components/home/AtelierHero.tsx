"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Package,
  Pause,
  Play,
  Sparkles,
  Truck,
} from "lucide-react";

// ---------------------------------------------------------------------------
// HERO — "the pour" (see DESIGN.md)
// One idea: each collection is poured into the frame, the mould drains, the
// next one is already in place. The autoplay measure on the rail is the only
// thing that moves at rest; paused, the stage is a still poster.
// ---------------------------------------------------------------------------

/** How long a collection holds the frame. The rail measure reflects this. */
const SLIDE_MS = 5200;

/** Focus ring that stays legible over campaign imagery (WCAG 2.4.7 / 2.4.11). */
const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF9EF]";

// Mobile-only circular category quick-navigation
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
    href: "/category/jewellery/",
    imageSrc: "/images/shop_rings.jpg",
    tag: "Gold",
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
    tag: "Popular",
  },
  {
    id: "totes",
    label: "Canvas Totes",
    sublabel: "18oz Heavy Duty",
    href: "/category/canvas/",
    imageSrc: "/images/tote_hero.jpg",
    tag: "18oz",
  },
  {
    id: "gifting",
    label: "Corporate Gifting",
    sublabel: "Custom Sets",
    href: "/corporate-gifting",
    imageSrc: "/images/gifting_diwali.jpg",
    tag: "Diwali",
  },
  {
    id: "new-in",
    label: "New Arrivals",
    sublabel: "Fresh Releases",
    href: "/collection/new-in/",
    imageSrc: "/images/hero_model_highres.jpg",
    tag: "New",
  },
];

interface CollectionSlide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  eyebrow: string;
  title: string;
  cta: string;
  objectPosition: string;
}

const SLIDES: CollectionSlide[] = [
  {
    id: "totes",
    imageSrc: "/images/tote_campaign_wide.webp",
    imageAlt: "BAZZARO archival heavyweight canvas carryall, SS26 campaign",
    href: "/collection/archival-carry/",
    eyebrow: "SS26 · 18oz heavyweight canvas",
    title: "Archival Carry",
    cta: "Explore collection",
    objectPosition: "object-[center_30%]",
  },
  {
    id: "joaillerie",
    imageSrc: "/images/joaillerie_campaign_wide.webp",
    imageAlt: "BAZZARO Solis joaillerie in 18K gold vermeil",
    href: "/collection/solis-joaillerie/",
    eyebrow: "18K gold vermeil · Solis edit",
    title: "Solis Joaillerie",
    cta: "Explore jewellery",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "gifting",
    imageSrc: "/images/gifting_diwali.webp",
    imageAlt: "BAZZARO bespoke and corporate gifting suite",
    href: "/corporate-gifting",
    eyebrow: "Bespoke & corporate suite",
    title: "Art of Gifting",
    cta: "Explore suites",
    objectPosition: "object-center",
  },
];
// Trust perks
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
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const segFills = useRef<Array<HTMLSpanElement | null>>([]);
  const cycle = useRef<gsap.core.Timeline | null>(null);

  const busy = useRef(false);
  const indexRef = useRef(0);
  const reducedRef = useRef(false);
  const pausedRef = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const goRef = useRef<(target: number) => void>(() => {});

  const prefersReduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Keep refs in step with state so the autoplay cycle reads current values.
  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      reducedRef.current = mq.matches;
      setReduced(mq.matches);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // -------------------------------------------------------------------------
  // The signature: the pour. Curtain rises from the bottom edge, the outgoing
  // label lifts out ahead of it, the frame swaps behind it, it drains upward.
  // -------------------------------------------------------------------------
  const goTo = useCallback((target: number) => {
    const total = SLIDES.length;
    const current = indexRef.current;
    const dest = ((target % total) + total) % total;
    if (dest === current || busy.current) return;

    if (reducedRef.current) {
      setIndex(dest);
      return;
    }

    busy.current = true;

    const outgoing = metaRef.current?.querySelectorAll<HTMLElement>("[data-meta-line]");
    const curtain = curtainRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false;
      },
    });

    if (outgoing && outgoing.length > 0) {
      tl.to(outgoing, {
        yPercent: -115,
        autoAlpha: 0,
        duration: 0.32,
        stagger: 0.04,
        ease: "power3.in",
      });
    }

    if (curtain) {
      tl.to(
        curtain,
        { yPercent: 0, duration: 0.5, ease: "expo.inOut" },
        outgoing && outgoing.length > 0 ? "-=0.12" : 0
      );
    }

    tl.add(() => setIndex(dest));

    if (curtain) {
      tl.to(curtain, { yPercent: -101, duration: 0.62, ease: "expo.inOut" }, "+=0.04");
      tl.set(curtain, { yPercent: 101 });
    }
  }, []);

  useEffect(() => {
    goRef.current = goTo;
  }, [goTo]);

  // -------------------------------------------------------------------------
  // Motion: intro settles once, the collection label settles on every change.
  // Both read matchMedia directly so reduced-motion visitors never see a
  // hidden first frame.
  // -------------------------------------------------------------------------
  useGSAP(
    () => {
      const curtain = curtainRef.current;
      if (curtain) gsap.set(curtain, { yPercent: 101 });

      const intro = introRef.current?.querySelectorAll<HTMLElement>("[data-intro-line]");
      const reduce = prefersReduced();

      if (intro && intro.length > 0) {
        if (reduce) {
          gsap.set(intro, { yPercent: 0, autoAlpha: 1 });
        } else {
          gsap.fromTo(
            intro,
            { yPercent: 118, autoAlpha: 0 },
            {
              yPercent: 0,
              autoAlpha: 1,
              duration: 1.1,
              stagger: 0.09,
              ease: "expo.out",
              delay: 0.1,
            }
          );
        }
      }
    },
    { scope: stageRef }
  );

  useGSAP(
    () => {
      const lines = metaRef.current?.querySelectorAll<HTMLElement>("[data-meta-line]");
      if (!lines || lines.length === 0) return;

      if (prefersReduced()) {
        gsap.set(lines, { yPercent: 0, autoAlpha: 1 });
        return;
      }

      gsap.fromTo(
        lines,
        { yPercent: 118, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, ease: "expo.out", delay: 0.22 }
      );
    },
    { dependencies: [index], scope: stageRef }
  );

  // -------------------------------------------------------------------------
  // Autoplay: a real measure on the rail, not a decoration. Killed under
  // reduced motion; held by the pause control.
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (reduced) return;

    const fill = segFills.current[index] ?? null;
    const duration = SLIDE_MS / 1000;

    segFills.current.forEach((el) => {
      if (el) gsap.set(el, { scaleX: 0 });
    });

    const tl = gsap.timeline({
      paused: pausedRef.current,
      onComplete: () => goRef.current(indexRef.current + 1),
    });

    if (fill) {
      tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration, ease: "none" });
    } else {
      tl.to({}, { duration });
    }

    cycle.current = tl;
    return () => {
      tl.kill();
      cycle.current = null;
    };
  }, [index, reduced]);

  useEffect(() => {
    const tl = cycle.current;
    if (!tl) return;
    if (paused) tl.pause();
    else tl.resume();
  }, [paused]);

  // -------------------------------------------------------------------------
  // Input
  // -------------------------------------------------------------------------
  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(dx) > 48) goTo(indexRef.current + (dx > 0 ? 1 : -1));
    touchStartX.current = null;
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(indexRef.current - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(indexRef.current + 1);
    }
  };

  const slide = SLIDES[index];

  return (
    <section className="w-full bg-[#FFFDF8] text-brand-espresso">
      {/* =========================================================================
          SECTION 1: MOBILE ONLY (< md) CIRCULAR STORY QUICK-NAV (ABOVE THE HERO)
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
          SECTION 2: THE HERO — full-bleed poster, four-corner frame.
          Frame one is complete with JavaScript off and under reduced motion.
         ========================================================================= */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured collections"
        className="relative w-full overflow-hidden bg-brand-espresso select-none"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onKeyDown={onKeyDown}
      >
        <div className="relative w-full h-[78svh] min-h-[540px] max-h-[880px]">
          {/* Frames. Only the current one is visible and exposed to assistive tech. */}
          {SLIDES.map((item, i) => (
            <div
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${SLIDES.length}: ${item.title}`}
              aria-hidden={i === index || undefined}
              className={`absolute inset-0 ${i === index ? "visible" : "invisible"}`}
            >
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                priority={i === 0}
                sizes="100vw"
                className={`object-cover ${item.objectPosition}`}
              />
            </div>
          ))}

          {/* Scrim: one layer, never re-animates into a different character. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(43,33,27,0.84) 0%, rgba(43,33,27,0.48) 34%, rgba(43,33,27,0.14) 62%, rgba(43,33,27,0.08) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-32 z-10 pointer-events-none"
            style={{
              background: "linear-gradient(to bottom, rgba(43,33,27,0.5), rgba(43,33,27,0))",
            }}
          />

          {/* The pour: warm metal with a meniscus on its leading edge. */}
          <div
            ref={curtainRef}
            aria-hidden="true"
            className="absolute inset-0 z-30 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, #A9855F 0%, #C9B393 42%, #E4D3BC 78%, #FFFDF8 100%)",
              borderRadius: "100% 100% 0 0 / 3.5rem 3.5rem 0 0",
            }}
          />

          {/* Top of the frame: origin, counter, pause */}
          <div className="absolute inset-x-0 top-0 z-40 flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-14 pointer-events-none">
            <p className="micro-label text-[10px] sm:text-[11px] text-[#FFF9EF]/85 [text-shadow:0_1px_12px_rgba(43,33,27,0.5)]">
              Mumbai · Paris
            </p>
            <div className="flex items-center gap-3 pointer-events-auto">
              <p className="font-sans text-[11px] tabular-nums tracking-[0.18em] text-[#FFF9EF]/85 [text-shadow:0_1px_12px_rgba(43,33,27,0.5)]">
                {String(index + 1).padStart(2, "0")}
                <span className="text-[#FFF9EF]/45"> / {String(SLIDES.length).padStart(2, "0")}</span>
              </p>
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-pressed={paused}
                className={`hero-round w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#FFF9EF]/30 text-[#FFF9EF] flex items-center justify-center transition-colors duration-300 active:bg-[#FFF9EF]/25 ${FOCUS_RING}`}
              >
                {paused ? (
                  <Play size={13} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Pause size={13} strokeWidth={1.5} aria-hidden="true" />
                )}
                <span className="sr-only">{paused ? "Play slideshow" : "Pause slideshow"}</span>
              </button>
            </div>
          </div>

          {/* Lower left: the house line, set as a poster */}
          <div
            ref={introRef}
            className="absolute bottom-0 left-0 z-40 w-full max-w-[min(94vw,46rem)] px-5 pb-[4.75rem] sm:px-8 sm:pb-24 lg:px-14 lg:pb-28 pointer-events-none"
          >
            <h1 className="font-serif font-medium text-[#FFF9EF] text-[clamp(2.9rem,10.5vw,8.5rem)] leading-[0.88] tracking-[-0.035em]">
              <span className="block overflow-hidden">
                <span data-intro-line className="block">
                  Beyond
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-intro-line className="block">
                  Ordinary
                </span>
              </span>
            </h1>
            <span className="block overflow-hidden mt-4 sm:mt-5">
              <span
                data-intro-line
                className="block font-sans font-light text-[13px] sm:text-[15px] leading-[1.55] text-[#FFF9EF]/85 max-w-[38ch]"
              >
                Jewellery &amp; objects for everyday expression, sculpted in liquid vermeil.
              </span>
            </span>
          </div>

          {/* Lower right: the collection in the frame. Changes with the pour. */}
          <div
            ref={metaRef}
            className="absolute bottom-0 right-0 z-40 w-full max-w-[min(94vw,24rem)] px-5 pb-[4.75rem] sm:px-8 sm:pb-24 lg:px-14 lg:pb-28 pointer-events-none"
          >
            <span className="block overflow-hidden">
              <span
                data-meta-line
                className="block micro-label text-[10px] sm:text-[11px] text-[#C7AA7A]"
              >
                {slide.eyebrow}
              </span>
            </span>
            <span className="block overflow-hidden mt-2 sm:mt-2.5">
              <h2
                data-meta-line
                className="block font-serif font-medium text-[#FFF9EF] text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[0.95] tracking-[-0.02em]"
              >
                {slide.title}
              </h2>
            </span>
            <span className="block overflow-hidden mt-4 sm:mt-5">
              <Link
                data-meta-line
                href={slide.href}
                className={`hero-cta group pointer-events-auto inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-[#FFF9EF] ${FOCUS_RING}`}
              >
                <span className="relative">
                  {slide.cta}
                  <span
                    aria-hidden="true"
                    className="hero-cta__rule absolute left-0 -bottom-1 h-px w-full bg-[#FFF9EF]"
                  />
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="hero-cta__arrow"
                />
              </Link>
            </span>
          </div>

          {/* Rail: previous, next, and one numbered cast per collection */}
          <div className="absolute inset-x-0 bottom-0 z-40 flex items-end gap-4 sm:gap-6 px-5 pb-3 sm:px-8 sm:pb-4 lg:px-14 lg:pb-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(indexRef.current - 1)}
                aria-label="Previous collection"
                className={`hero-round w-11 h-11 sm:w-9 sm:h-9 rounded-full border border-[#FFF9EF]/30 text-[#FFF9EF] flex items-center justify-center transition-colors duration-300 active:bg-[#FFF9EF]/25 ${FOCUS_RING}`}
              >
                <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(indexRef.current + 1)}
                aria-label="Next collection"
                className={`hero-round w-11 h-11 sm:w-9 sm:h-9 rounded-full border border-[#FFF9EF]/30 text-[#FFF9EF] flex items-center justify-center transition-colors duration-300 active:bg-[#FFF9EF]/25 ${FOCUS_RING}`}
              >
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-end gap-3 sm:gap-6">
              {SLIDES.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${item.title}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`group hero-seg flex-1 min-w-0 max-w-[8rem] text-left pt-3 pb-1 ${FOCUS_RING}`}
                >
                  <span
                    className={`block font-sans text-[9px] tabular-nums tracking-[0.2em] transition-colors duration-300 ${
                      i === index
                        ? "text-[#C7AA7A]"
                        : "text-[#FFF9EF]/55 group-hover:text-[#FFF9EF]/85"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`hero-seg__track mt-1.5 block h-px w-full ${
                      i === index ? "bg-[#FFF9EF]/60" : "bg-[#FFF9EF]/25"
                    }`}
                  >
                    <span
                      ref={(el) => {
                        segFills.current[i] = el;
                      }}
                      aria-hidden="true"
                      className="block h-px w-full origin-left bg-[#C7AA7A]"
                      style={{ transform: "scaleX(0)" }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          TRUST ASSURANCE STRIP:
          - MOBILE (< md): Infinite seamless luxury marquee ticker
          - DESKTOP (>= md): Elegant 4-column divided assurance bar
         ========================================================================= */}
      {/* Mobile Marquee (< md) */}
      <div className="md:hidden w-full overflow-hidden border-b border-[#EADFCF]/60 bg-[#FFFDF8] py-2.5 select-none">
        <div className="marquee-track flex items-center">
          <div className="flex items-center shrink-0">
            {TRUST_PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div key={idx} className="flex items-center gap-2 pr-6 shrink-0">
                  <div className="w-5 h-5 rounded-full bg-brand-sand/60 flex items-center justify-center text-brand-cocoa border border-[#DCCDBB]/60">
                    <Icon size={11} strokeWidth={1.5} />
                  </div>
                  <span className="font-sans text-[10px] font-semibold text-brand-espresso tracking-wider uppercase whitespace-nowrap">
                    {perk.title}
                  </span>
                  <span className="text-[9px] text-[#2B211B]/60 whitespace-nowrap">
                    · {perk.desc}
                  </span>
                  <span className="text-citrus-lime text-[9px] ml-4 select-none">✦</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {TRUST_PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div key={`dup-${idx}`} className="flex items-center gap-2 pr-6 shrink-0">
                  <div className="w-5 h-5 rounded-full bg-brand-sand/60 flex items-center justify-center text-brand-cocoa border border-[#DCCDBB]/60">
                    <Icon size={11} strokeWidth={1.5} />
                  </div>
                  <span className="font-sans text-[10px] font-semibold text-brand-espresso tracking-wider uppercase whitespace-nowrap">
                    {perk.title}
                  </span>
                  <span className="text-[9px] text-[#2B211B]/60 whitespace-nowrap">
                    · {perk.desc}
                  </span>
                  <span className="text-citrus-lime text-[9px] ml-4 select-none">✦</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop 4-Column Grid (>= md) */}
      <div className="hidden md:block w-full bg-[#FFFDF8] border-b border-[#EADFCF]/70 py-4 px-6 lg:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6 divide-x divide-[#EADFCF]/70">
          {TRUST_PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className={`flex items-center gap-3 ${idx > 0 ? "pl-6" : ""}`}>
                <div className="w-8 h-8 rounded-full bg-brand-sand/60 flex items-center justify-center flex-shrink-0 text-brand-cocoa border border-[#DCCDBB]/60">
                  <Icon size={15} strokeWidth={1.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="micro-label text-[11px] font-semibold text-brand-espresso tracking-wider uppercase truncate">
                    {perk.title}
                  </h4>
                  <p className="text-[10px] text-[#2B211B]/70 tracking-wide mt-0.5 truncate">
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
