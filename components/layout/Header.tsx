"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Search, User, Heart, ShoppingBag, X } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { cn } from "@/lib/cn";
import { useStore } from "@/lib/store";
import { Logo } from "@/components/ui/Logo";
import { HamburgerIcon } from "@/components/ui/HamburgerIcon";
import { CartDrawer, DrawerMode } from "@/components/layout/CartDrawer";
import { Product } from "@/lib/types";
import { SearchOverlay } from "@/components/ui/SearchOverlay";
import { formatPrice } from "@/lib/format";

const primaryLinks = [
  { label: "New In", href: "/collection/new-in/" },
  ...categories.map((c) => ({ label: c.name, href: `/category/${c.slug}/` })),
];

const secondaryLinks = [
  { label: "Shop All", href: "/shop/" },
  { label: "Categories", href: "/categories/" },
  { label: "Brands", href: "/brands/" },
  { label: "Collections", href: "/collections/" },
  { label: "Guides", href: "/guides/" },
  { label: "Store Locations", href: "/locations/" },
  { label: "FAQ", href: "/faq/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export function Header({
  featured = [],
}: {
  featured?: { product: Product; imageSrc: string | null }[];
}) {
  const [open, setOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<DrawerMode>("cart");
  const scrimRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const linksRef = useRef<(HTMLLIElement | null)[]>([]);
  const { cartCount, wishlist, cartRequest } = useStore();

  function openDrawer(mode: DrawerMode) {
    setDrawerMode(mode);
    setDrawerOpen(true);
    setOpen(false);
  }

  // Open the cart drawer on request from anywhere (e.g. a "Buy Now" button
  // on the product page). Deferred a tick to avoid setState-in-effect.
  useEffect(() => {
    if (cartRequest > 0) {
      const id = setTimeout(() => {
        setDrawerMode("cart");
        setDrawerOpen(true);
        setOpen(false);
      }, 0);
      return () => clearTimeout(id);
    }
  }, [cartRequest]);

  // Focus management: move focus into the drawer on open, trap Tab,
  // close on Escape, restore focus to the menu button on close (WCAG 2.4.3).
  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    if (!drawer) return;
    const menuButton = menuButtonRef.current;

    const raf = requestAnimationFrame(() => drawer.focus());

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const d = drawerRef.current;
      if (!d) return;
      const focusable = Array.from(
        d.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])"
        )
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", handleKeyDown);
      menuButton?.focus();
    };
  }, [open]);

  useGSAP(
    () => {
      const scrim = scrimRef.current;
      const drawer = drawerRef.current;
      if (!scrim || !drawer) return;
      const links = linksRef.current.filter(Boolean) as HTMLLIElement[];
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (open) {
        document.body.style.overflow = "hidden";
        gsap.set([scrim, drawer], { display: "block" });
        if (reduced) {
          gsap.set(scrim, { autoAlpha: 1 });
          gsap.set(drawer, { x: 0 });
          gsap.set(links, { autoAlpha: 1, x: 0 });
          return;
        }
        gsap.fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: "power2.out" });
        gsap.fromTo(drawer, { x: "-100%" }, { x: 0, duration: 0.5, ease: "expo.out" });
        gsap.fromTo(
          links,
          { autoAlpha: 0, x: -16 },
          { autoAlpha: 1, x: 0, duration: 0.45, ease: "expo.out", stagger: 0.035, delay: 0.15 }
        );
      } else {
        document.body.style.overflow = "";
        if (reduced) {
          gsap.set([scrim, drawer], { display: "none" });
          return;
        }
        gsap.to(scrim, { autoAlpha: 0, duration: 0.3, ease: "power2.in" });
        gsap.to(drawer, {
          x: "-100%",
          duration: 0.4,
          ease: "power3.in",
          onComplete: () => gsap.set([scrim, drawer], { display: "none" }),
        });
      }
    },
    { dependencies: [open] }
  );

  return (
    <header
      className="sticky top-0 z-50 bg-cream border-b border-line"
      style={{ viewTransitionName: "site-header" } as React.CSSProperties}
    >
      <div className="bg-ink text-cream text-center text-[11px] uppercase tracking-widest-plus py-2 px-4">
        Free shipping on orders over ₹2,999
      </div>


      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="grid grid-cols-3 items-center h-16 md:h-20">
          <button
            ref={menuButtonRef}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-3 justify-self-start"
          >
            <HamburgerIcon open={open} />
            <span className="hidden md:inline text-[11px] uppercase tracking-widest-plus">
              Menu
            </span>
          </button>

          <Link href="/" className="justify-self-center">
            <Logo />
          </Link>

          <div className="flex items-center gap-4 md:gap-5 justify-self-end">
            <SearchOverlay />
            <Link
              href="/account/"
              aria-label="Account"
              className="hidden sm:flex items-center justify-center text-ink/60 hover:text-red transition-colors"
            >
              <User size={19} strokeWidth={1.5} />
            </Link>
            <button
              type="button"
              aria-label={`Wishlist, ${wishlist.length} saved item${wishlist.length === 1 ? "" : "s"}`}
              onClick={() => openDrawer("wishlist")}
              className="relative flex items-center justify-center hover:text-red transition-colors"
            >
              <Heart size={19} strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red px-1 text-[10px] leading-none text-cream">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label={`Open bag, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
              onClick={() => openDrawer("cart")}
              className="relative flex items-center justify-center hover:text-red transition-colors"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red px-1 text-[10px] leading-none text-cream">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop scrim */}
      <div
        ref={scrimRef}
        onClick={() => setOpen(false)}
        className="fixed inset-0 z-[59] bg-ink/50 backdrop-blur-sm"
        style={{ display: "none" }}
      />

      {/* Slide-in drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        tabIndex={-1}
        className="fixed inset-y-0 left-0 z-[60] w-[86vw] max-w-[420px] bg-cream border-r-2 border-ink flex flex-col outline-none"
        style={{ display: "none" }}
      >
        <div className="flex items-center justify-between h-16 md:h-20 px-6 border-b border-line shrink-0">
          <Logo size="sm" />
          <button aria-label="Close menu" onClick={() => setOpen(false)} className="hover:text-red transition-colors">
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-8">
          <ul className="flex flex-col gap-3">
            {primaryLinks.map((item, i) => (
              <li
                key={item.href}
                ref={(el) => {
                  linksRef.current[i] = el;
                }}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl md:text-3xl hover:text-red transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="h-px bg-line my-6" />

          <ul className="flex flex-col gap-3">
            {secondaryLinks.map((item, i) => (
              <li
                key={item.href}
                ref={(el) => {
                  linksRef.current[primaryLinks.length + i] = el;
                }}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-[13px] uppercase tracking-widest-plus text-ink/60 hover:text-red transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {featured.length > 0 && (
            <div className="mt-8">
              <span className="text-[11px] uppercase tracking-widest-plus text-ink/60 block mb-3">
                New this season
              </span>
              <ul className="grid grid-cols-2 gap-3">
                {featured.map(({ product: p, imageSrc }) => (
                    <li key={p.slug}>
                      <Link
                        href={`/product/${p.slug}/`}
                        onClick={() => setOpen(false)}
                        className="group block"
                      >
                        <div className="relative aspect-[3/4] overflow-hidden rounded-brand bg-cream-dark">
                          {imageSrc ? (
                            <Image
                              src={imageSrc}
                              alt={p.name}
                              fill
                              sizes="(max-width: 420px) 50vw, 200px"
                              unoptimized
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-widest text-ink/50 p-2 text-center">
                              {p.name}
                            </div>
                          )}
                        </div>
                        <p className="text-[12px] text-ink mt-2 leading-tight group-hover:text-red transition-colors line-clamp-2">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-ink/60">
                          {formatPrice(p.price, p.currency)}
                        </p>

                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </nav>

        <div className="px-6 py-6 border-t border-line text-sm text-ink/60 shrink-0">
          <div className="flex items-center gap-2">
            <Logo variant="mark" size="sm" />
            <p className="font-display text-ink text-base tracking-tight">BAZZARO</p>
          </div>
          <p className="mt-1 text-xs">Every Tote ₹600 · Pan-India Dispatch</p>
          <p className="mt-1 text-xs">hello@bazzaro.com</p>
        </div>
      </div>

      <CartDrawer
        open={drawerOpen}
        mode={drawerMode}
        onClose={() => setDrawerOpen(false)}
        onModeChange={setDrawerMode}
      />
    </header>
  );
}
