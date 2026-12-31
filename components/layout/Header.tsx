"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { CartDrawer, DrawerMode } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/ui/SearchOverlay";
import { Search, Heart, ShoppingBag, User } from "lucide-react";
import { useAuth } from "@/lib/auth";

const primaryLinks = [
  { label: "Shop", href: "/shop/" },
  { label: "Jewellery", href: "/category/jewellery/" },
  { label: "Tote Bags", href: "/category/canvas/" },
  { label: "Gifting", href: "/corporate-gifting" },
  { label: "Blog", href: "/guides/" },
];


/** Standing offers for the ticker. Only list what checkout honours today. */
const OFFERS = [
  "Free delivery on orders above ₹999",
  "Online checkout temporarily paused",
  "Gold-tone stainless steel earrings",
  "Printed canvas tote bags",
];

const mobileLinks = [
  { label: "Shop All", href: "/shop/" },
  { label: "New Arrivals", href: "/collection/new-in/" },
  { label: "Jewellery", href: "/category/jewellery/" },
  { label: "Canvas Tote Bags", href: "/category/canvas/" },
  { label: "Corporate Gifting", href: "/corporate-gifting" },
  { label: "Blog", href: "/guides/" },
  { label: "About Us", href: "/about/" },
  { label: "Contact Us", href: "/contact/" },
  { label: "My Account", href: "/account/" },
  { label: "Store Locations", href: "/locations/" },
];

export function Header({
  featured = [],
}: {
  featured?: { product: Product; imageSrc: string | null }[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<DrawerMode>("cart");
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const { cartCount, wishlist, cartRequest } = useStore();
  const { user, isLoggedIn } = useAuth();

  function openCart(mode: DrawerMode) {
    setDrawerMode(mode);
    setDrawerOpen(true);
    setMenuOpen(false);
  }

  // Open cart drawer when requested externally (e.g., product page CTA)
  useEffect(() => {
    if (cartRequest > 0) {
      const id = setTimeout(() => {
        setDrawerMode("cart");
        setDrawerOpen(true);
        setMenuOpen(false);
      }, 0);
      return () => clearTimeout(id);
    }
  }, [cartRequest]);

  // Scroll detection for dynamic styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Escape key handler for mobile drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      {/* Offer ticker: true, standing offers only */}
      <div className="relative z-50 w-full overflow-hidden bg-brand text-white" role="region" aria-label="Offers">
        <p className="sr-only">{OFFERS.join(". ")}</p>
        <div className="marquee-track py-2" style={{ animationDuration: "45s" }} aria-hidden="true">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {[...OFFERS, ...OFFERS].map((offer, i) => (
                <li
                  key={`${copy}-${i}`}
                  className="flex items-center gap-7 whitespace-nowrap px-7 font-sans text-[11px] font-bold uppercase tracking-[0.08em]"
                >
                  <span>{offer}</span>
                  <span className="size-1 rounded-full bg-current opacity-60" aria-hidden="true" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <header className="w-full transition-all duration-300 z-40 sticky top-0 bg-canvas/95 backdrop-blur-md text-ink border-b border-line">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12 py-2.5 md:py-3 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center relative">
          {/* Mobile Menu Button (Left on mobile) */}
          <div className="md:hidden flex items-center z-10">
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen(true)}
              className="p-1.5 -ml-1 text-ink hover:text-brand-cocoa focus:outline-none transition-colors cursor-pointer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              >
                <line x1="3" y1="7" x2="21" y2="7" />
                <line x1="3" y1="17" x2="21" y2="17" />
              </svg>
            </button>
          </div>

          {/* Navigation Left: Shopping Categories (Desktop only) */}
          <nav aria-label="Collections" className="hidden md:flex items-center space-x-2 lg:space-x-4 xl:space-x-8 justify-start min-w-0">
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[12px] lg:text-[13px] uppercase tracking-[0.04em] font-bold transition-colors duration-200 whitespace-nowrap text-ink hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Center Brand Mark (Guaranteed zero collision in center column) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 md:static md:translate-x-0 md:translate-y-0 flex items-center justify-center flex-shrink-0 px-4 lg:px-8 z-0 pointer-events-auto">
            <Link href="/" className="inline-block group py-0.5" aria-label="bazzaro home">
              <Image
                src="/images/bazzaro_logo_dark_v2.png"
                alt="bazzaro : UNIQUELY YOU"
                width={130}
                height={42}
                priority
                className="h-6 sm:h-7 md:h-9 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Navigation Right: Sleek Minimal Utility Icons */}
          <div className="flex items-center justify-end space-x-1 sm:space-x-2 md:space-x-2.5 min-w-0 z-10">
            {/* Account / Profile Trigger */}
            <Link
              href="/account/"
              aria-label={isLoggedIn ? `Account (${user?.fullName || "Member"})` : "Sign In"}
              className="p-2 text-ink hover:text-brand transition-colors rounded-full relative"
            >
              <User size={20} strokeWidth={1.8} />
              {isLoggedIn && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-olive-deep" />
              )}
            </Link>

            {/* Wishlist Trigger */}
            <button
              type="button"
              onClick={() => openCart("wishlist")}
              aria-label={`Wishlist (${wishlist.length})`}
              className="p-2 text-ink hover:text-brand transition-colors rounded-full relative cursor-pointer"
            >
              <Heart size={20} strokeWidth={1.8} />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 size-4 rounded-full bg-brand text-white text-micro font-sans font-semibold flex items-center justify-center leading-none">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Bag Trigger */}
            <button
              type="button"
              onClick={() => openCart("cart")}
              aria-label={`Shopping Bag (${cartCount})`}
              className="p-2 text-ink hover:text-brand transition-colors rounded-full relative cursor-pointer"
            >
              <ShoppingBag size={20} strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 size-4 rounded-full bg-brand text-white text-micro font-sans font-semibold flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12 pb-2.5 md:pb-3">
          <SearchOverlay
            trigger={(openSearch) => (
              <button
                type="button"
                onClick={openSearch}
                className="flex w-full items-center gap-3 rounded-brand border border-line bg-surface px-4 py-2.5 text-left font-sans text-sm text-muted transition-colors hover:border-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
              >
                <Search size={16} strokeWidth={2} className="shrink-0 text-brand" aria-hidden="true" />
                <span>Search for hoops, drops, huggies, totes…</span>
              </button>
            )}
          />
        </div>
      </header>

      {/* Mobile Navigation Overlay Drawer (Directly mirroring index_final.html) */}
      <aside
        id="mobile-menu-drawer"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-50 bg-ink text-ivory flex flex-col justify-between p-8 transform transition-transform duration-500 ease-in-out md:hidden  ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="inline-block group py-0.5"
            aria-label="bazzaro home"
          >
            <Image
              src="/images/bazzaro_logo_ivory_v2.png"
              alt="bazzaro : UNIQUELY YOU"
              width={130}
              height={46}
              className="h-8 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="text-xs uppercase tracking-widest text-ivory/70 hover:text-white p-2 focus:outline-none"
          >
            ✕ Close
          </button>
        </div>

        <nav className="flex flex-col space-y-5 my-auto text-xl sm:text-2xl font-sans font-medium tracking-tight">
          {mobileLinks.map((item) => {
            const isAccount = item.href === "/account/";
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-ivory hover:text-champagne transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                {isAccount && isLoggedIn && (
                  <span className="text-micro font-sans tracking-widest uppercase px-2.5 py-0.5 rounded-brand bg-champagne/20 text-champagne border border-champagne/30 font-normal">
                    {user?.fullName?.split(" ")[0] || "Active"}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 pt-6 text-micro uppercase tracking-widest text-ivory/60 flex items-center justify-between">
          <span>Free delivery above ₹999</span>
          <span>hello@bazzaro.in</span>
        </div>
      </aside>

      {/* Cart & Wishlist Drawers */}
      <CartDrawer
        open={drawerOpen}
        mode={drawerMode}
        onClose={() => setDrawerOpen(false)}
        onModeChange={(newMode) => setDrawerMode(newMode)}
      />
    </>
  );
}
