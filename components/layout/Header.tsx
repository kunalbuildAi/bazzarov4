"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { CartDrawer, DrawerMode } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/ui/SearchOverlay";
import { Product } from "@/lib/types";
import { Search, Heart, ShoppingBag } from "lucide-react";

const primaryLinks = [
  { label: "New In", href: "/collection/new-in/" },
  { label: "Jewellery", href: "/collection/solis-joaillerie/" },
  { label: "Tote Bags", href: "/collection/archival-carry/" },
  { label: "Corporate Gifting", href: "/corporate-gifting" },
  { label: "The Atelier", href: "/about/" },
];

const mobileLinks = [
  { label: "The SS26 Drop", href: "/collection/new-in/" },
  { label: "Solis Joaillerie", href: "/collection/solis-joaillerie/" },
  { label: "Archival Carry (18oz)", href: "/collection/archival-carry/" },
  { label: "All Collections", href: "/collections/" },
  { label: "The Haute Monograph", href: "/lookbook/" },
  { label: "Corporate Gifting", href: "/#corporate-gifting" },
  { label: "The Maison Story", href: "/about/" },
  { label: "Client Suite", href: "/account/" },
  { label: "Atelier Salons", href: "/locations/" },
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

  // Header surface styling:
  // Always luminous frosted ivory surface with dark brand mark (Salty-style clean modern header).
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const isLightBar = true;

  return (
    <>
      <div
        className={`w-full transition-all duration-300 z-40 ${
          isHome
            ? scrolled
              ? "fixed top-0 left-0 right-0 bg-[#FFFDF8]/95 backdrop-blur-md text-[#2B211B] border-b border-[#DCCDBB]/70 shadow-[0_2px_16px_rgba(43,33,27,0.06)]"
              : "absolute top-0 left-0 right-0 bg-transparent text-[#2B211B] border-b border-transparent shadow-none"
            : "sticky top-0 bg-[#FFFDF8]/95 backdrop-blur-md text-[#2B211B] border-b border-[#DCCDBB]/70 shadow-[0_2px_16px_rgba(43,33,27,0.04)]"
        }`}
      >
        {/* Slim Announcement Strip (bazzaro_design_v2.md Section 5.1) */}
        {showAnnouncement && (
          <div
            className={`w-full py-1.5 sm:py-2 px-4 text-center relative text-[10px] sm:text-[11px] font-sans tracking-widest uppercase flex items-center justify-center transition-colors duration-300 ${
              isHome && !scrolled
                ? "bg-transparent text-[#2B211B]/85 border-b border-black/5"
                : "bg-[#2B211B] text-[#FFF9EF] border-b border-[#3D2E24]"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className={isHome && !scrolled ? "text-brand-caramel" : "text-[#C7AA7A]"}>✦</span>
              <span>Complimentary Insured Air Delivery Across India on Orders Above ₹999</span>
              <span className={`hidden md:inline ${isHome && !scrolled ? "text-black/30" : "text-white/30"}`}>•</span>
              <span className={`hidden md:inline ${isHome && !scrolled ? "text-[#2B211B]/75" : "text-[#FFF9EF]/80"}`}>18K Vermeil &amp; Handcrafted Carry</span>
            </div>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className={`absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-xs p-1 cursor-pointer ${
                isHome && !scrolled ? "text-[#2B211B]/60 hover:text-[#2B211B]" : "text-white/60 hover:text-white"
              }`}
            >
              ×
            </button>
          </div>
        )}

        <header className="w-full">
        <div className="w-full px-4 sm:px-8 lg:px-14 py-4 md:py-5 flex items-center justify-between relative">
          {/* Navigation Left: Primary Departments */}
          <nav aria-label="Collections" className="hidden md:flex items-center space-x-5 lg:space-x-8 flex-1 min-w-0">
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`micro-label font-normal transition-colors duration-200 whitespace-nowrap ${
                  isLightBar
                    ? "text-[#2B211B]/80 hover:text-brand-cocoa"
                    : "text-brand-ivory hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button (Minimalist Micro) */}
          <div className="md:hidden flex items-center z-10">
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen(true)}
              className={`micro-label tracking-widest cursor-pointer focus:outline-none transition-colors py-1 ${
                isLightBar ? "text-[#2B211B]" : "text-brand-ivory"
              }`}
            >
              Menu
            </button>
          </div>

          {/* Center Brand Mark (Always Visible & Centered with Zero Collision) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 md:static md:translate-x-0 md:translate-y-0 flex items-center justify-center flex-shrink-0 px-3 z-0 pointer-events-auto">
            <Link href="/" className="inline-block group py-1" aria-label="bazzaro home">
              <Image
                src={isLightBar ? "/images/bazzaro_logo_dark_v2.png" : "/images/bazzaro_logo_ivory_v2.png"}
                alt="bazzaro — UNIQUELY YOU"
                width={140}
                height={46}
                priority
                className="h-6 sm:h-7 md:h-8 lg:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Navigation Right: Utilities & Cart */}
          <div className="flex items-center justify-end space-x-3.5 sm:space-x-5 lg:space-x-7 flex-1 min-w-0 z-10">
            <button
              type="button"
              className={`micro-label font-light hidden sm:inline-flex items-center gap-1 transition-opacity ${
                isLightBar
                  ? "text-[#2B211B]/70 hover:text-brand-cocoa"
                  : "text-brand-ivory hover:text-white"
              }`}
            >
              <span>INR ₹</span>
            </button>

            {/* Search Trigger */}
            <SearchOverlay
              trigger={(openSearch) => (
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Search collection"
                  className={`micro-label font-normal transition-colors duration-200 flex items-center gap-1.5 py-1 ${
                    isLightBar
                      ? "text-[#2B211B]/80 hover:text-brand-cocoa"
                      : "text-brand-ivory hover:text-white"
                  }`}
                >
                  <Search size={17} strokeWidth={1.5} className="md:hidden" />
                  <span className="hidden md:inline">Search</span>
                </button>
              )}
            />

            {/* Wishlist Trigger */}
            <button
              type="button"
              onClick={() => openCart("wishlist")}
              aria-label={`Wishlist (${wishlist.length})`}
              className={`micro-label font-normal transition-colors duration-200 flex items-center gap-1.5 py-1 ${
                isLightBar
                  ? "text-[#2B211B]/80 hover:text-brand-cocoa"
                  : "text-brand-ivory hover:text-white"
              }`}
            >
              <span className="md:hidden relative flex items-center">
                <Heart size={17} strokeWidth={1.5} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1.5 text-[8px] font-mono leading-none px-1 py-0.5 rounded-full bg-champagne text-brand-espresso font-semibold">
                    {wishlist.length}
                  </span>
                )}
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5">
                <span>Wishlist</span>
                <span className="opacity-75">({wishlist.length})</span>
              </span>
            </button>

            {/* Bag Trigger */}
            <button
              type="button"
              onClick={() => openCart("cart")}
              aria-label={`Shopping Bag (${cartCount})`}
              className={`micro-label font-normal transition-colors duration-200 flex items-center gap-1.5 py-1 ${
                isLightBar
                  ? "text-[#2B211B]/90 hover:text-brand-cocoa font-medium"
                  : "text-brand-ivory hover:text-white"
              }`}
            >
              <span className="md:hidden flex items-center gap-1">
                <ShoppingBag size={17} strokeWidth={1.5} />
                <span className="text-[11px] font-mono opacity-90">({cartCount})</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5">
                <span>Bag</span>
                <span className="opacity-90">({cartCount})</span>
              </span>
            </button>
          </div>
        </div>
      </header>
    </div>

      {/* Mobile Navigation Overlay Drawer (Directly mirroring index_final.html) */}
      <aside
        id="mobile-menu-drawer"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-50 bg-[#2B211B] text-[#FFF9EF] flex flex-col justify-between p-8 transform transition-transform duration-500 ease-in-out md:hidden shadow-2xl ${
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
              alt="bazzaro — UNIQUELY YOU"
              width={130}
              height={46}
              className="h-8 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="text-xs uppercase tracking-widest text-[#FFF9EF]/70 hover:text-white p-2 focus:outline-none"
          >
            ✕ Close
          </button>
        </div>

        <nav className="flex flex-col space-y-6 my-auto text-xl sm:text-2xl font-serif">
          {mobileLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#FFF9EF] hover:text-[#C7AA7A] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/10 pt-6 text-[11px] uppercase tracking-widest text-[#FFF9EF]/60 flex items-center justify-between">
          <span>Vol. 02 — Autumn / Winter</span>
          <span>INR ₹</span>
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
