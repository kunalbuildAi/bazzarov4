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
      {/* Slim, Minimalist Announcement Strip */}
      {showAnnouncement && (
        <div className="w-full bg-[#2B211B] text-[#FFF9EF] py-1.5 px-4 text-center relative text-[10px] font-sans tracking-[0.2em] uppercase flex items-center justify-center border-b border-[#3D2E24] z-50">
          <span>Complimentary Insured Delivery Across India Above ₹999</span>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white text-sm p-1 leading-none cursor-pointer transition-colors"
          >
            ×
          </button>
        </div>
      )}

      <header className="w-full transition-all duration-300 z-40 sticky top-0 bg-[#FFFDF8]/95 backdrop-blur-md text-[#2B211B] border-b border-[#DCCDBB]/60 shadow-[0_2px_12px_rgba(43,33,27,0.03)]">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12 py-3 md:py-3.5 grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center relative">
          {/* Mobile Menu Button (Left on mobile) */}
          <div className="md:hidden flex items-center z-10">
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen(true)}
              className="p-1.5 -ml-1 text-[#2B211B] hover:text-brand-cocoa focus:outline-none transition-colors cursor-pointer"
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
          <nav aria-label="Collections" className="hidden md:flex items-center space-x-6 lg:space-x-8 justify-start min-w-0">
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] lg:text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-200 whitespace-nowrap text-[#2B211B]/80 hover:text-[#2B211B]"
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
                alt="bazzaro — UNIQUELY YOU"
                width={130}
                height={42}
                priority
                className="h-5 sm:h-6 md:h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-102"
              />
            </Link>
          </div>

          {/* Navigation Right: Sleek Minimal Utility Icons */}
          <div className="flex items-center justify-end space-x-1 sm:space-x-2 md:space-x-2.5 min-w-0 z-10">
            {/* Search Trigger */}
            <SearchOverlay
              trigger={(openSearch) => (
                <button
                  type="button"
                  onClick={openSearch}
                  aria-label="Search collection"
                  className="p-2 text-[#2B211B]/80 hover:text-[#2B211B] transition-colors rounded-full hover:bg-black/5 cursor-pointer"
                >
                  <Search size={18} strokeWidth={1.6} />
                </button>
              )}
            />

            {/* Account / Profile Trigger */}
            <Link
              href="/account/"
              aria-label={isLoggedIn ? `Account (${user?.fullName || "Member"})` : "Sign In"}
              className="p-2 text-[#2B211B]/80 hover:text-[#2B211B] transition-colors rounded-full hover:bg-black/5 relative"
            >
              <User size={18} strokeWidth={1.6} />
              {isLoggedIn && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#58643C]" />
              )}
            </Link>

            {/* Wishlist Trigger */}
            <button
              type="button"
              onClick={() => openCart("wishlist")}
              aria-label={`Wishlist (${wishlist.length})`}
              className="p-2 text-[#2B211B]/80 hover:text-[#2B211B] transition-colors rounded-full hover:bg-black/5 relative cursor-pointer"
            >
              <Heart size={18} strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#DE7C5A] text-white text-[9px] font-sans font-semibold flex items-center justify-center leading-none">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Bag Trigger */}
            <button
              type="button"
              onClick={() => openCart("cart")}
              aria-label={`Shopping Bag (${cartCount})`}
              className="p-2 text-[#2B211B] hover:text-[#DE7C5A] transition-colors rounded-full hover:bg-black/5 relative cursor-pointer"
            >
              <ShoppingBag size={18} strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#2B211B] text-[#FFFDF8] text-[9px] font-sans font-semibold flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              )}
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

        <div className="border-t border-white/10 pt-6 text-[10px] uppercase tracking-widest text-[#FFF9EF]/60 flex items-center justify-between">
          <span>BAZZARO ATELIER</span>
          <span>MUMBAI &middot; PARIS</span>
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
