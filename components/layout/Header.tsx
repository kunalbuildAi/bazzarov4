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
];

const secondaryLinks = [
  { label: "Blog", href: "/guides/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

const mobileLinks = [
  { label: "Shop All", href: "/shop/" },
  { label: "New Arrivals", href: "/collection/new-in/" },
  { label: "Jewellery", href: "/category/jewellery/" },
  { label: "Canvas Tote Bags", href: "/category/canvas/" },
  { label: "Corporate Gifting", href: "/corporate-gifting" },
  { label: "Blog & Guides", href: "/guides/" },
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

  // Header surface styling:
  // Always luminous frosted ivory surface with dark brand mark (Salty-style clean modern header).
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const isLightBar = true;

  return (
    <>
      {/* Slim Announcement Strip (bazzaro_design_v2.md Section 5.1) */}
      {showAnnouncement && (
        <div className="w-full bg-[#2B211B] text-[#FFF9EF] py-2 px-4 text-center relative text-[10px] sm:text-[11px] font-sans tracking-widest uppercase flex items-center justify-center border-b border-[#3D2E24] z-50">
          <div className="flex items-center gap-2">
            <span className="text-citrus-lime">✦</span>
            <span>Complimentary Insured Air Delivery Across India on Orders Above ₹999</span>
            <span className="hidden md:inline text-white/30">•</span>
            <span className="hidden md:inline text-[#FFF9EF]/80">18K Vermeil &amp; Handcrafted Carry</span>
          </div>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-xs p-1 cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      <header className="w-full transition-all duration-300 z-40 sticky top-0 bg-[#FFFDF8]/95 backdrop-blur-md text-[#2B211B] border-b border-[#DCCDBB]/70 shadow-[0_2px_16px_rgba(43,33,27,0.04)]">
        <div className="w-full px-4 sm:px-6 lg:px-12 py-3.5 md:py-4.5 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center relative">
          {/* Mobile Menu Button (Left on mobile) */}
          <div className="md:hidden flex items-center z-10">
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen(true)}
              className="micro-label tracking-widest cursor-pointer focus:outline-none transition-colors py-1 text-[#2B211B]"
            >
              Menu
            </button>
          </div>

          {/* Navigation Left: Shopping Categories (Desktop only) */}
          <nav aria-label="Collections" className="hidden md:flex items-center space-x-5 lg:space-x-7 justify-start min-w-0">
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="micro-label font-normal transition-colors duration-200 whitespace-nowrap text-[#2B211B]/80 hover:text-brand-cocoa"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Center Brand Mark (Guaranteed zero collision in center column) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 md:static md:translate-x-0 md:translate-y-0 flex items-center justify-center flex-shrink-0 px-4 lg:px-8 z-0 pointer-events-auto">
            <Link href="/" className="inline-block group py-1" aria-label="bazzaro home">
              <Image
                src="/images/bazzaro_logo_dark_v2.png"
                alt="bazzaro — UNIQUELY YOU"
                width={140}
                height={46}
                priority
                className="h-6 sm:h-7 md:h-8 lg:h-8.5 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Navigation Right: Editorial Links & Utilities */}
          <div className="flex items-center justify-end space-x-3.5 sm:space-x-5 lg:space-x-6 min-w-0 z-10">
            {/* Desktop secondary editorial links (Blog, About, Contact) */}
            <nav aria-label="Company" className="hidden xl:flex items-center space-x-4 lg:space-x-6 mr-1">
              {secondaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="micro-label font-normal transition-colors duration-200 whitespace-nowrap text-[#2B211B]/70 hover:text-brand-cocoa"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              className="micro-label font-light hidden sm:inline-flex items-center gap-1 transition-opacity text-[#2B211B]/70 hover:text-brand-cocoa"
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

            {/* Account / Sign In Trigger */}
            <Link
              href="/account/"
              aria-label={isLoggedIn ? `Account (${user?.fullName || "Member"})` : "Sign In"}
              className={`micro-label font-normal transition-colors duration-200 flex items-center gap-1.5 py-1 ${
                isLightBar
                  ? "text-[#2B211B]/80 hover:text-brand-cocoa"
                  : "text-brand-ivory hover:text-white"
              }`}
            >
              <User size={17} strokeWidth={1.5} className="md:hidden" />
              <span className="hidden md:inline-flex items-center gap-1.5">
                {isLoggedIn ? (
                  <span className="font-medium text-[#2B211B]">{user?.fullName?.split(" ")[0] || "Account"}</span>
                ) : (
                  <span>Sign In</span>
                )}
              </span>
            </Link>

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
                  <span className="absolute -top-1 -right-1.5 text-[8px] font-mono leading-none px-1.5 py-0.5 rounded-full bg-brand-caramel text-white font-semibold shadow-xs">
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
          {mobileLinks.map((item) => {
            const isAccount = item.href === "/account/";
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-[#FFF9EF] hover:text-[#C7AA7A] transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                {isAccount && isLoggedIn && (
                  <span className="text-[10px] font-sans tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-[#C7AA7A]/20 text-[#C7AA7A] border border-[#C7AA7A]/30 font-normal">
                    {user?.fullName?.split(" ")[0] || "Active"}
                  </span>
                )}
              </Link>
            );
          })}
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
