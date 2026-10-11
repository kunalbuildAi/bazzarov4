"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { CartDrawer, DrawerMode } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/ui/SearchOverlay";
import { Product } from "@/lib/types";

const primaryLinks = [
  { label: "New In", href: "/collection/new-in/" },
  { label: "Jewellery", href: "/collection/solis-joaillerie/" },
  { label: "Tote Bags", href: "/collection/archival-carry/" },
  { label: "Collections", href: "/collections/" },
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
  // On home top (!scrolled): seamlessly blends with the caramel hero field.
  // On home scrolled or on any inner page: frosted luminous ivory surface.
  const isLightBar = !isHome || scrolled;

  return (
    <>
      <header
        className={`w-full transition-all duration-300 z-40 ${
          isLightBar
            ? "sticky top-0 bg-[#FFFDF8]/95 backdrop-blur-md text-[#2B211B] border-b border-[#DCCDBB]/70 shadow-[0_2px_16px_rgba(43,33,27,0.04)]"
            : "relative bg-brand-caramel text-brand-ivory border-b border-ivory-15"
        }`}
      >
        <div className="w-full px-6 sm:px-10 lg:px-16 py-5 md:py-6 flex items-center justify-between">
          {/* Navigation Left: Primary Departments */}
          <nav aria-label="Collections" className="hidden md:flex items-center space-x-7 lg:space-x-9">
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`micro-label font-normal transition-colors duration-200 ${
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
          <div className="md:hidden flex items-center">
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen(true)}
              className={`micro-label tracking-widest cursor-pointer focus:outline-none transition-colors ${
                isLightBar ? "text-[#2B211B]" : "text-brand-ivory"
              }`}
            >
              Menu
            </button>
          </div>

          {/* Center Brand Mark for Small Screens and Scrolled State */}
          <div className={`flex items-center justify-center ${!isLightBar ? "md:hidden" : ""}`}>
            <Link href="/" className="inline-block group py-0.5" aria-label="bazzaro home">
              <Image
                src={isLightBar ? "/images/bazzaro_logo_dark_v2.png" : "/images/bazzaro_logo_ivory_v2.png"}
                alt="bazzaro — UNIQUELY YOU"
                width={140}
                height={50}
                priority
                className="h-7 sm:h-8 lg:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Navigation Right: Utilities & Cart */}
          <div className="flex items-center space-x-5 sm:space-x-7 lg:space-x-8">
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
                  className={`micro-label font-normal transition-colors duration-200 ${
                    isLightBar
                      ? "text-[#2B211B]/80 hover:text-brand-cocoa"
                      : "text-brand-ivory hover:text-white"
                  }`}
                >
                  Search
                </button>
              )}
            />

            {/* Wishlist Trigger */}
            <button
              type="button"
              onClick={() => openCart("wishlist")}
              className={`micro-label font-normal transition-colors duration-200 flex items-center gap-1.5 ${
                isLightBar
                  ? "text-[#2B211B]/80 hover:text-brand-cocoa"
                  : "text-brand-ivory hover:text-white"
              }`}
            >
              <span>Wishlist</span>
              <span className="opacity-75">({wishlist.length})</span>
            </button>

            {/* Bag Trigger */}
            <button
              type="button"
              onClick={() => openCart("cart")}
              className={`micro-label font-normal transition-colors duration-200 flex items-center gap-1.5 ${
                isLightBar
                  ? "text-[#2B211B]/90 hover:text-brand-cocoa font-medium"
                  : "text-brand-ivory hover:text-white"
              }`}
            >
              <span>Bag</span>
              <span className="opacity-90">({cartCount})</span>
            </button>
          </div>
        </div>
      </header>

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
