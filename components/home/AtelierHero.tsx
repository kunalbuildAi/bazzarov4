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
  ShieldCheck,
  Truck,
} from "lucide-react";

/** How long a collection holds the frame in ms. */
const SLIDE_MS = 5000;

/** Desktop header height measurement for viewport clamp calculation. */
const HEADER_HEIGHT_DESKTOP = "58px";

/** Focus ring that stays legible over campaign imagery (WCAG 2.4.7 / 2.4.11). */
const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory";

/** Focus ring for light parchment/canvas ground. */
const FOCUS_RING_LIGHT =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cocoa";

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
    sublabel: "Waterproof 316L Steel",
    href: "/category/jewellery/",
    imageSrc: "/images/shop_earrings.jpg",
    tag: "316L",
  },
  {
    id: "earrings",
    label: "Earrings",
    sublabel: "Molten Drops",
    href: "/category/jewellery/earrings/",
    imageSrc: "/images/products/croissant-dome-hoops.jpg",
    tag: "Trending",
  },
  {
    id: "solis-joaillerie",
    label: "Chunky Hoops",
    sublabel: "Signature Edit",
    href: "/collection/solis-joaillerie/",
    imageSrc: "/images/shop_rings.jpg",
  },
  {
    id: "best-sellers",
    label: "Best Sellers",
    sublabel: "Most Loved",
    href: "/collection/best-sellers/",
    imageSrc: "/images/products/goccia-teardrop-hoops.jpg",
    tag: "Loved",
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
    imageSrc: "/images/gifting_hero.jpg",
    tag: "Custom",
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
    id: "joaillerie",
    imageSrc: "/images/joaillerie_campaign_wide.webp",
    imageAlt: "BAZZARO Waterproof Surgical 316L Stainless Steel Jewellery",
    href: "/category/jewellery/earrings/",
    eyebrow: "Surgical 316L Stainless Steel",
    title: "Waterproof Jewellery",
    cta: "Explore earrings",
    objectPosition: "object-[center_20%]",
  },
  {
    id: "totes",
    imageSrc: "/images/tote_campaign_wide.webp",
    imageAlt: "BAZZARO archival heavyweight organic cotton canvas carryall",
    href: "/category/canvas/",
    eyebrow: "18oz Organic Cotton Canvas",
    title: "Archival Carryall",
    cta: "Explore canvas totes",
    objectPosition: "object-[center_30%]",
  },
  {
    id: "best-sellers",
    imageSrc: "/images/hero_model_2k.jpg",
    imageAlt: "BAZZARO Most Loved Jewellery and Carry Best Sellers",
    href: "/collection/best-sellers/",
    eyebrow: "Daily Luxury · Studio Icons",
    title: "Most Coveted",
    cta: "Discover best sellers",
    objectPosition: "object-[center_25%]",
  },
];

interface DesktopSlide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  cta: string;
  href: string;
  objectPosition: string;
}

const DESKTOP_SLIDES: DesktopSlide[] = [
  {
    id: "jewellery",
    imageSrc: "/images/hero_model_desktop.webp",
    imageAlt:
      "Close portrait of a woman wearing a gold-tone sculptural earring and a textured ring",
    eyebrow: "Surgical 316L Stainless Steel",
    title: "Waterproof Jewellery",
    cta: "Explore earrings",
    href: "/category/jewellery/earrings/",
    objectPosition: "50% 55%",
  },
  {
    id: "totes",
    imageSrc: "/images/tote_campaign_wide.webp",
    imageAlt: "BAZZARO archival heavyweight organic cotton canvas carryall",
    eyebrow: "18oz Organic Cotton Canvas",
    title: "Archival Carryall",
    cta: "Explore canvas totes",
    href: "/category/canvas/",
    objectPosition: "46% 40%",
  },
  {
    id: "hoops",
    imageSrc: "/images/joaillerie_campaign_wide.webp",
    imageAlt: "BAZZARO Waterproof Surgical 316L Stainless Steel Jewellery",
    eyebrow: "Surgical 316L Stainless Steel",
    title: "Chunky Hoops",
    cta: "Explore chunky hoops",
    href: "/collection/solis-joaillerie/",
    objectPosition: "52% 35%",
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
    icon: ShieldCheck,
    title: "Waterproof 316L Steel",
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

  // Mobile refs
  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const segFills = useRef<Array<HTMLSpanElement | null>>([]);
  const cycle = useRef<gsap.core.Timeline | null>(null);

  // Desktop refs
  const deskStageRef = useRef<HTMLDivElement>(null);
  const deskIntroRef = useRef<HTMLDivElement>(null);
  const deskCaptionRef = useRef<HTMLDivElement>(null);
  const deskFills = useRef<Array<HTMLSpanElement | null>>([]);
  const deskSlideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const deskImgRefs = useRef<Array<HTMLDivElement | null>>([]);
  const deskLineRef = useRef<HTMLDivElement>(null);

  const indexRef = useRef(0);
  const prevIndexRef = useRef(0);
  const isFirstRender = useRef(true);
  const touchStartX = useRef<number | null>(null);

  const prefersReduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const goTo = useCallback((target: number) => {
    const total = SLIDES.length;
    const dest = ((target % total) + total) % total;
    setIndex(dest);
  }, []);

  // -------------------------------------------------------------------------
  // Mobile Intro typography animation: subtle, luxurious entrance on page load
  // -------------------------------------------------------------------------
  useGSAP(
    () => {
      const intro = introRef.current?.querySelectorAll<HTMLElement>("[data-intro-line]");
      if (prefersReduced()) {
        if (intro) gsap.set(intro, { yPercent: 0, autoAlpha: 1 });
        return;
      }

      if (intro && intro.length > 0) {
        gsap.fromTo(
          intro,
          { yPercent: 80, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            delay: 0.1,
          }
        );
      }
    },
    { scope: stageRef }
  );

  // -------------------------------------------------------------------------
  // Mobile Meta collection text animation: smooth glide in on slide change
  // -------------------------------------------------------------------------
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
        { yPercent: 35, autoAlpha: 0 },
        {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power2.out",
        }
      );
    },
    { dependencies: [index], scope: stageRef }
  );

  // -------------------------------------------------------------------------
  // Desktop Intro typography animation: entrance on page load
  // -------------------------------------------------------------------------
  useGSAP(
    () => {
      const intro = deskIntroRef.current?.querySelectorAll<HTMLElement>("[data-desk-intro-line]");
      if (prefersReduced()) {
        if (intro) gsap.set(intro, { yPercent: 0, autoAlpha: 1 });
        return;
      }

      if (intro && intro.length > 0) {
        gsap.fromTo(
          intro,
          { yPercent: 80, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            delay: 0.1,
          }
        );
      }
    },
    { scope: deskStageRef }
  );

  // -------------------------------------------------------------------------
  // Desktop Slide Rise Transition & Caption Reveal on Slide Change
  // -------------------------------------------------------------------------
  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        prevIndexRef.current = index;
        return;
      }

      const prev = prevIndexRef.current;
      prevIndexRef.current = index;

      if (prev === index) return;

      const incoming = deskSlideRefs.current[index];
      const outgoing = deskSlideRefs.current[prev];
      const incomingInner = deskImgRefs.current[index];
      const line = deskLineRef.current;

      const lines = deskCaptionRef.current?.querySelectorAll<HTMLElement>("[data-desk-meta-line]");

      if (prefersReduced()) {
        if (incoming) {
          gsap.set(incoming, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, zIndex: 5 });
        }
        if (outgoing) {
          gsap.set(outgoing, { opacity: 0, zIndex: 0 });
        }
        if (lines) {
          gsap.set(lines, { yPercent: 0, autoAlpha: 1 });
        }
        return;
      }

      // 1. Caption text lift-out and settle-in
      if (lines && lines.length > 0) {
        gsap.to(lines, {
          yPercent: -35,
          autoAlpha: 0,
          duration: 0.25,
          ease: "power2.in",
          onComplete: () => {
            gsap.fromTo(
              lines,
              { yPercent: 35, autoAlpha: 0 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.6,
                stagger: 0.07,
                ease: "expo.out",
              }
            );
          },
        });
      }

      // 2. Rise animation: clipPath reveal from bottom + scale settle + champagne leading edge
      if (incoming && outgoing) {
        gsap.set(incoming, { zIndex: 10, opacity: 1, clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set(outgoing, { zIndex: 5 });

        gsap.to(incoming, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "expo.inOut",
          onComplete: () => {
            gsap.set(outgoing, { opacity: 0, zIndex: 0 });
            gsap.set(incoming, { zIndex: 5 });
          },
        });

        if (incomingInner) {
          gsap.fromTo(
            incomingInner,
            { scale: 1.08 },
            { scale: 1, duration: 1.4, ease: "expo.out" }
          );
        }

        if (line) {
          gsap.fromTo(
            line,
            { top: "100%", opacity: 1 },
            {
              top: "0%",
              opacity: 1,
              duration: 1.1,
              ease: "expo.inOut",
              onComplete: () => {
                gsap.to(line, { opacity: 0, duration: 0.2 });
              },
            }
          );
        }
      }
    },
    { dependencies: [index], scope: deskStageRef }
  );

  // -------------------------------------------------------------------------
  // Autoplay cycle with smooth progress tracking for mobile & desktop
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (reduced) return;

    const duration = SLIDE_MS / 1000;

    segFills.current.forEach((el, i) => {
      if (el) gsap.set(el, { scaleX: i < index ? 1 : 0 });
    });
    deskFills.current.forEach((el, i) => {
      if (el) gsap.set(el, { scaleX: i < index ? 1 : 0 });
    });

    const tl = gsap.timeline({
      paused: paused,
      onComplete: () => {
        setIndex((prev) => (prev + 1) % SLIDES.length);
      },
    });

    const mobileFill = segFills.current[index];
    const deskFill = deskFills.current[index];

    if (mobileFill && deskFill) {
      tl.fromTo([mobileFill, deskFill], { scaleX: 0 }, { scaleX: 1, duration, ease: "linear" });
    } else if (mobileFill) {
      tl.fromTo(mobileFill, { scaleX: 0 }, { scaleX: 1, duration, ease: "linear" });
    } else if (deskFill) {
      tl.fromTo(deskFill, { scaleX: 0 }, { scaleX: 1, duration, ease: "linear" });
    } else {
      tl.to({}, { duration });
    }

    cycle.current = tl;
    return () => {
      tl.kill();
      cycle.current = null;
    };
  }, [index, paused, reduced]);

  // Touch gesture support
  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) {
      goTo(indexRef.current + (dx > 0 ? 1 : -1));
    }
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
  const deskSlide = DESKTOP_SLIDES[index];

  return (
    <section className="w-full bg-surface text-ink">
      {/* =========================================================================
          SECTION 1: MOBILE ONLY (< md) CIRCULAR STORY QUICK-NAV
         ========================================================================= */}
      <div className="md:hidden w-full border-b border-line/70 bg-surface py-2.5 px-3">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth px-1">
          {CATEGORY_CIRCLES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="flex flex-col items-center gap-1 group flex-shrink-0 cursor-pointer w-[68px]"
            >
              <div className="relative">
                <div className="w-[60px] h-[60px] rounded-full p-[2px] bg-gradient-to-tr from-sand via-canvas to-brand-caramel/40 group-hover:from-brand-caramel group-hover:to-champagne transition-all duration-300">
                  <div className="w-full h-full rounded-full overflow-hidden bg-sand relative">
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
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-ink text-ivory font-sans text-micro uppercase tracking-wider px-1.5 py-0.2 rounded-brand font-semibold whitespace-nowrap">
                    {cat.tag}
                  </span>
                )}
              </div>

              <span className="micro-label text-micro font-medium tracking-tight text-ink/90 group-hover:text-brand-cocoa transition-colors text-center truncate max-w-[68px] mt-0.5">
                {cat.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* =========================================================================
          SECTION 2A: MOBILE / TABLET HERO (< lg) : Silky Cinematic Carousel
         ========================================================================= */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured collections"
        className="relative w-full overflow-hidden bg-ink select-none lg:hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onKeyDown={onKeyDown}
      >
        <div className="relative w-full h-[78svh] min-h-[540px] max-h-[880px]">
          {/* Slides: Smooth GPU-accelerated crossfade with subtle Ken Burns drift */}
          {SLIDES.map((item, i) => {
            const isActive = i === index;
            return (
              <div
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${SLIDES.length}: ${item.title}`}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-900 ease-in-out will-change-[opacity] ${
                  isActive
                    ? "opacity-100 z-10 pointer-events-auto"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className={`object-cover ${item.objectPosition} transition-transform duration-[6000ms] ease-out will-change-transform ${
                    isActive ? "scale-100" : "scale-105"
                  }`}
                />
              </div>
            );
          })}

          {/* Vignette & Contrast Scrims */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(43,33,27,0.85) 0%, rgba(43,33,27,0.45) 35%, rgba(43,33,27,0.15) 60%, rgba(43,33,27,0.1) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-28 z-20 pointer-events-none"
            style={{
              background: "linear-gradient(to bottom, rgba(43,33,27,0.45), rgba(43,33,27,0))",
            }}
          />

          {/* Top Info Bar: Location, Counter, and Play/Pause */}
          <div className="absolute inset-x-0 top-0 z-40 flex items-start justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-14 pointer-events-none">
            <p className="micro-label text-micro sm:text-[11px] text-ivory/85 [text-shadow:0_1px_12px_rgba(43,33,27,0.5)]">
              Independent Atelier · India
            </p>
            <div className="flex items-center gap-3 pointer-events-auto">
              <p className="font-sans text-[11px] tabular-nums tracking-[0.18em] text-ivory/85 [text-shadow:0_1px_12px_rgba(43,33,27,0.5)]">
                {String(index + 1).padStart(2, "0")}
                <span className="text-ivory/45"> / {String(SLIDES.length).padStart(2, "0")}</span>
              </p>
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-pressed={paused}
                className={`hero-round w-9 h-9 sm:w-8.5 sm:h-8.5 rounded-full border border-ivory/30 text-ivory flex items-center justify-center transition-colors duration-300 hover:border-ivory/70 active:bg-ivory/20 cursor-pointer ${FOCUS_RING}`}
              >
                {paused ? (
                  <Play size={12} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Pause size={12} strokeWidth={1.5} aria-hidden="true" />
                )}
                <span className="sr-only">{paused ? "Play slideshow" : "Pause slideshow"}</span>
              </button>
            </div>
          </div>

          {/* Lower left: The house editorial line */}
          <div
            ref={introRef}
            className="absolute bottom-0 left-0 z-40 w-full max-w-[min(94vw,46rem)] px-5 pb-[4.75rem] sm:px-8 sm:pb-24 lg:px-14 lg:pb-28 pointer-events-none"
          >
            <h1 className="font-serif font-medium text-ivory text-[clamp(2.8rem,10vw,8.5rem)] leading-[0.88] tracking-[-0.035em]">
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
                className="block font-sans font-light text-[13px] sm:text-[15px] leading-[1.55] text-ivory/85 max-w-[38ch]"
              >
                Waterproof 316L surgical stainless steel earrings &amp; archival organic canvas carry.
              </span>
            </span>
          </div>

          {/* Lower right: Active collection text */}
          <div
            ref={metaRef}
            className="absolute bottom-0 right-0 z-40 w-full max-w-[min(94vw,24rem)] px-5 pb-[4.75rem] sm:px-8 sm:pb-24 lg:px-14 lg:pb-28 pointer-events-none"
          >
            <div className="overflow-hidden">
              <span
                data-meta-line
                className="block micro-label text-micro sm:text-[11px] text-champagne"
              >
                {slide.eyebrow}
              </span>
            </div>
            <div className="overflow-hidden mt-2 sm:mt-2.5">
              <h2
                data-meta-line
                className="block font-serif font-medium text-ivory text-[clamp(1.5rem,3.2vw,2.6rem)] leading-[0.95] tracking-[-0.02em]"
              >
                {slide.title}
              </h2>
            </div>
            <div className="overflow-hidden mt-4 sm:mt-5">
              <Link
                data-meta-line
                href={slide.href}
                className={`hero-cta group pointer-events-auto inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-ivory ${FOCUS_RING}`}
              >
                <span className="relative">
                  {slide.cta}
                  <span
                    aria-hidden="true"
                    className="hero-cta__rule absolute left-0 -bottom-1 h-px w-full bg-ivory"
                  />
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="hero-cta__arrow transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Bottom Rail: Prev / Next buttons and 3 numbered progress bars */}
          <div className="absolute inset-x-0 bottom-0 z-40 flex items-end gap-4 sm:gap-6 px-5 pb-3 sm:px-8 sm:pb-4 lg:px-14 lg:pb-5">
            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                type="button"
                onClick={() => goTo(indexRef.current - 1)}
                aria-label="Previous collection"
                className={`hero-round w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-ivory/30 text-ivory flex items-center justify-center transition-colors duration-200 hover:border-ivory/70 active:bg-ivory/20 cursor-pointer ${FOCUS_RING}`}
              >
                <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(indexRef.current + 1)}
                aria-label="Next collection"
                className={`hero-round w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-ivory/30 text-ivory flex items-center justify-center transition-colors duration-200 hover:border-ivory/70 active:bg-ivory/20 cursor-pointer ${FOCUS_RING}`}
              >
                <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-end gap-3 sm:gap-6 pointer-events-auto">
              {SLIDES.map((item, i) => {
                const isCurrent = i === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${item.title}`}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`group hero-seg flex-1 min-w-0 max-w-[8rem] text-left pt-3 pb-1 cursor-pointer ${FOCUS_RING}`}
                  >
                    <span
                      className={`block font-sans text-micro tabular-nums tracking-[0.2em] transition-colors duration-300 ${
                        isCurrent
                          ? "text-champagne font-semibold"
                          : "text-ivory/55 group-hover:text-ivory/85"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`hero-seg__track mt-1.5 block h-px w-full overflow-hidden ${
                        isCurrent ? "bg-ivory/50" : "bg-ivory/20"
                      }`}
                    >
                      <span
                        ref={(el) => {
                          segFills.current[i] = el;
                        }}
                        aria-hidden="true"
                        className="block h-px w-full origin-left bg-champagne"
                        style={{ transform: i < index ? "scaleX(1)" : "scaleX(0)" }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION 2B: DESKTOP HERO (>= lg) : Split Architectural Stage
         ========================================================================= */}
      <div
        ref={deskStageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured collections"
        className="hidden lg:grid grid-cols-12 w-full bg-canvas text-ink border-b border-line select-none relative"
        style={{
          minHeight: `clamp(620px, calc(100svh - ${HEADER_HEIGHT_DESKTOP}), 860px)`,
          height: `clamp(620px, calc(100svh - ${HEADER_HEIGHT_DESKTOP}), 860px)`,
        }}
        onKeyDown={onKeyDown}
        tabIndex={0}
      >
        {/* Left Column: cols 1 to 7 */}
        <div className="col-span-7 flex flex-col justify-between py-12 lg:py-14 pl-14 pr-10 xl:pr-14 h-full min-w-0 z-10">
          {/* Top: Micro Label */}
          <div>
            <p className="micro-label text-muted">
              Independent Atelier · India
            </p>
          </div>

          {/* Middle: House Headline & Sub-line */}
          <div ref={deskIntroRef} className="my-auto py-6">
            <p
              role="heading"
              aria-level={1}
              className="font-serif font-medium text-ink text-[clamp(4.5rem,7.4vw,8.25rem)] leading-[0.9] tracking-[-0.03em]"
            >
              <span className="block overflow-hidden">
                <span data-desk-intro-line className="block">
                  Beyond
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-desk-intro-line className="block">
                  Ordinary
                </span>
              </span>
            </p>

            <div className="overflow-hidden mt-4 sm:mt-5">
              <p
                data-desk-intro-line
                className="font-sans font-light text-[17px] leading-[1.55] text-ink/75 max-w-[40ch]"
              >
                Waterproof 316L surgical stainless steel earrings &amp; archival organic canvas carry.
              </p>
            </div>

            {/* CTA row: primary button + secondary text link */}
            <div className="flex items-center gap-6 mt-8">
              <Link
                href="/category/jewellery/"
                className={`bg-brand-cocoa text-ivory rounded-brand px-8 py-4 font-sans text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors duration-200 hover:bg-ink min-h-[44px] flex items-center justify-center ${FOCUS_RING_LIGHT}`}
              >
                Shop jewellery
              </Link>
              <Link
                href="/category/canvas/"
                className={`hero-cta group inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-ink min-h-[44px] ${FOCUS_RING_LIGHT}`}
              >
                <span className="relative">
                  Shop canvas totes
                  <span
                    aria-hidden="true"
                    className="hero-cta__rule absolute left-0 -bottom-1 h-px w-full bg-ink"
                  />
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="hero-cta__arrow transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Bottom: Collection Index & Slide Control */}
          <div className="w-full max-w-xl">
            {/* Header line above index */}
            <div className="flex items-center justify-between pb-2">
              <span className="micro-label text-muted">Collections</span>
              <div className="flex items-center gap-3">
                <p className="font-sans text-[11px] tabular-nums tracking-[0.18em] text-muted">
                  {String(index + 1).padStart(2, "0")}
                  <span className="text-muted/40"> / {String(DESKTOP_SLIDES.length).padStart(2, "0")}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setPaused((value) => !value)}
                  aria-pressed={paused}
                  className={`w-9 h-9 rounded-full border border-line text-ink flex items-center justify-center transition-colors duration-200 hover:bg-ink hover:text-ivory active:bg-ink/90 cursor-pointer ${FOCUS_RING_LIGHT}`}
                >
                  {paused ? (
                    <Play size={12} strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <Pause size={12} strokeWidth={1.5} aria-hidden="true" />
                  )}
                  <span className="sr-only">{paused ? "Play slideshow" : "Pause slideshow"}</span>
                </button>
              </div>
            </div>

            {/* Three Collection Rows */}
            <div className="flex flex-col">
              {DESKTOP_SLIDES.map((item, i) => {
                const isCurrent = i === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${item.title}`}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`w-full text-left py-3 border-t border-line relative min-h-[44px] flex items-center justify-between group cursor-pointer transition-colors ${FOCUS_RING_LIGHT}`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-sans tabular-nums text-micro tracking-[0.2em] transition-colors duration-200 ${
                          isCurrent
                            ? "text-brand-cocoa font-semibold"
                            : "text-muted group-hover:text-ink"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-serif text-2xl transition-colors duration-200 truncate ${
                          isCurrent
                            ? "text-ink font-medium"
                            : "text-ink/55 group-hover:text-ink"
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>

                    {/* Progress Hairline along row's bottom edge */}
                    <span className="absolute inset-x-0 bottom-0 h-px w-full overflow-hidden bg-line">
                      <span
                        ref={(el) => {
                          deskFills.current[i] = el;
                        }}
                        aria-hidden="true"
                        className="block h-px w-full origin-left bg-brand-cocoa"
                        style={{ transform: i < index ? "scaleX(1)" : "scaleX(0)" }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: cols 8 to 12 - Tall Photo Plate */}
        <div className="col-span-5 relative overflow-hidden bg-sand border-l border-line h-full">
          {/* Stacking Desktop Image Plates */}
          {DESKTOP_SLIDES.map((item, i) => {
            const isCurrent = i === index;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  deskSlideRefs.current[i] = el;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${DESKTOP_SLIDES.length}: ${item.title}`}
                aria-hidden={!isCurrent}
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                  opacity: i === 0 ? 1 : 0,
                  zIndex: i === 0 ? 5 : 0,
                }}
              >
                <div
                  ref={(el) => {
                    deskImgRefs.current[i] = el;
                  }}
                  className="w-full h-full relative will-change-transform"
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    priority={i === 0}
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    sizes="(min-width: 1024px) 42vw"
                    className="object-cover"
                    style={{ objectPosition: item.objectPosition }}
                  />
                </div>
              </div>
            );
          })}

          {/* Champagne leading edge during rise motion */}
          <div
            ref={deskLineRef}
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-champagne z-20 pointer-events-none opacity-0"
          />

          {/* Caption Card Overlapping the Seam */}
          <div
            ref={deskCaptionRef}
            className="absolute -left-14 bottom-12 bg-surface border border-line rounded-brand p-7 w-[22rem] z-30 pointer-events-auto"
          >
            <div className="overflow-hidden">
              <span
                data-desk-meta-line
                className="block micro-label text-brand-cocoa font-semibold"
              >
                {deskSlide.eyebrow}
              </span>
            </div>

            <div className="overflow-hidden mt-2">
              <p
                data-desk-meta-line
                className="font-serif text-[2rem] leading-[0.98] text-ink font-medium"
              >
                {deskSlide.title}
              </p>
            </div>

            <div className="overflow-hidden mt-4">
              <Link
                data-desk-meta-line
                href={deskSlide.href}
                className={`hero-cta group inline-flex items-center gap-3 font-sans text-[11px] uppercase tracking-[0.2em] text-ink min-h-[44px] ${FOCUS_RING_LIGHT}`}
              >
                <span className="relative">
                  {deskSlide.cta}
                  <span
                    aria-hidden="true"
                    className="hero-cta__rule absolute left-0 -bottom-1 h-px w-full bg-ink"
                  />
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="hero-cta__arrow transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION 3: TRUST ASSURANCE STRIP
         ========================================================================= */}
      {/* Mobile Marquee (< md) */}
      <div className="md:hidden w-full overflow-hidden border-b border-line/60 bg-surface py-2.5 select-none">
        <div className="marquee-track flex items-center">
          <div className="flex items-center shrink-0">
            {TRUST_PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div key={idx} className="flex items-center gap-2 pr-6 shrink-0">
                  <div className="w-5 h-5 rounded-full bg-sand/60 flex items-center justify-center text-brand-cocoa border border-line/60">
                    <Icon size={11} strokeWidth={1.5} />
                  </div>
                  <span className="font-sans text-micro font-semibold text-ink tracking-wider uppercase whitespace-nowrap">
                    {perk.title}
                  </span>
                  <span className="text-micro text-ink/60 whitespace-nowrap">
                    · {perk.desc}
                  </span>
                  <span aria-hidden className="mx-4 inline-block h-3.5 w-px bg-champagne align-middle" />
                </div>
              );
            })}
          </div>
          <div className="flex items-center shrink-0" aria-hidden="true">
            {TRUST_PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <div key={`dup-${idx}`} className="flex items-center gap-2 pr-6 shrink-0">
                  <div className="w-5 h-5 rounded-full bg-sand/60 flex items-center justify-center text-brand-cocoa border border-line/60">
                    <Icon size={11} strokeWidth={1.5} />
                  </div>
                  <span className="font-sans text-micro font-semibold text-ink tracking-wider uppercase whitespace-nowrap">
                    {perk.title}
                  </span>
                  <span className="text-micro text-ink/60 whitespace-nowrap">
                    · {perk.desc}
                  </span>
                  <span aria-hidden className="mx-4 inline-block h-3.5 w-px bg-champagne align-middle" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop 4-Column Grid (>= md) */}
      <div className="hidden md:block w-full bg-surface border-b border-line/70 py-4 px-6 lg:px-14">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6 divide-x divide-line/70">
          {TRUST_PERKS.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className={`flex items-center gap-3 ${idx > 0 ? "pl-6" : ""}`}>
                <div className="w-8 h-8 rounded-full bg-sand/60 flex items-center justify-center flex-shrink-0 text-brand-cocoa border border-line/60">
                  <Icon size={15} strokeWidth={1.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="micro-label text-[11px] font-semibold text-ink tracking-wider uppercase truncate">
                    {perk.title}
                  </h4>
                  <p className="text-micro text-ink/70 tracking-wide mt-0.5 truncate">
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
