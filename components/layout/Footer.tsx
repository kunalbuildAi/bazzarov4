"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus("success");
    }
  };

  return (
    <footer id="finale" className="w-full bg-canvas text-ink antialiased flex flex-col justify-between border-t border-line/50">
      {/* PART 1: THE EDITORIAL INVITATION (Luminous Parchment #F4EBDD) */}
      <div className="relative w-full bg-[#F4EBDD] text-ink pt-16 md:pt-24 pb-20 md:pb-24 px-6 md:px-14 lg:px-20 border-b border-line">
        {/* Top Folio / Micro Metadata Header */}
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between pb-10 border-b border-line/60 mb-14">
          <div className="flex items-center space-x-3">
            <span className="text-brand-caramel text-xs">✦</span>
            <span className="micro-label text-muted">
              STAY IN THE BAZZARO WORLD
            </span>
          </div>
          <div className="mt-2 md:mt-0 micro-label text-muted/70">
            FOLIO 10 // EPILOGUE &amp; SIGN-OFF
          </div>
        </div>

        {/* Centerpiece Editorial Invitation */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <h2 className="font-editorial-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#2B211B] leading-none mb-6">
            THE ORDINARY CAN WAIT.{" "}
            <span className="inline-block text-[#C7AA7A] font-light align-baseline ml-1 transform hover:rotate-45 transition-transform duration-500 cursor-default select-none">
              ✦
            </span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-muted max-w-xl mx-auto mb-12 font-light text-center">
            Private seasonal dispatches, first access to small-batch jewellery releases, and quiet notes from
            our atelier.
          </p>

          {/* Underline-Only Subscription Form */}
          {status === "success" ? (
            <div className="p-4 bg-brand-ivory text-brand-cocoa border border-brand-caramel/40 text-center max-w-md mx-auto">
              <p className="micro-label font-semibold text-xs text-brand-cocoa">
                ✦ Welcome to the Bazzaro Atelier dispatches.
              </p>
            </div>
          ) : (
            <form className="w-full max-w-xl mx-auto" onSubmit={handleSubmit}>
              <div className="relative group flex items-end border-b border-[#806044]/40 hover:border-[#2B211B] focus-within:border-[#2B211B] pb-3 transition-colors duration-300">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-transparent border-none p-0 text-[#2B211B] placeholder-[#806044]/60 text-sm sm:text-base focus:ring-0 focus:outline-none"
                />
                <button
                  type="submit"
                  className="ml-4 flex-shrink-0 micro-label text-[#2B211B] hover:text-[#A9855F] font-semibold transition-colors duration-200 pb-0.5 flex items-center gap-1.5 group-hover:translate-x-1"
                >
                  <span>JOIN</span>
                  <span className="text-base leading-none">→</span>
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between text-left">
                <span className="text-[11px] text-muted">
                  No noise, no spam. Unsubscribe at any cadence.
                </span>
                <span className="micro-label text-brand-cocoa hidden sm:inline-block">
                  ✦ ATELIER PRIVILEGE
                </span>
              </div>
            </form>
          )}
        </div>

        {/* Directory Columns */}
        <div className="max-w-5xl mx-auto mt-16 pt-12 border-t border-line/60 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          <div>
            <h3 className="micro-label text-brand-cocoa mb-4 font-semibold">Collections</h3>
            <ul className="space-y-2.5 text-muted">
              <li><Link href="/collection/solis-joaillerie/" className="hover:text-ink transition-colors">Jewellery Edit</Link></li>
              <li><Link href="/shop/?category=jewellery" className="hover:text-ink transition-colors">Sculptural Rings</Link></li>
              <li><Link href="/collection/solis-joaillerie/" className="hover:text-ink transition-colors">Everyday Pendants</Link></li>
              <li><Link href="/collection/solis-joaillerie/" className="hover:text-ink transition-colors">Drop Earrings</Link></li>
              <li><Link href="/collection/archival-carry/" className="hover:text-ink transition-colors">Canvas &amp; Leather Totes</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="micro-label text-brand-cocoa mb-4 font-semibold">Corporate &amp; Atelier</h3>
            <ul className="space-y-2.5 text-muted">
              <li><Link href="/collection/gifting-editions/" className="hover:text-ink transition-colors">B2B Corporate Gifting</Link></li>
              <li><Link href="/collection/gifting-editions/" className="hover:text-ink transition-colors">Diwali &amp; Festive Hampers</Link></li>
              <li><Link href="/lookbook/" className="hover:text-ink transition-colors">Atelier Monograph</Link></li>
              <li><Link href="/about" className="hover:text-ink transition-colors">About the Maison</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="micro-label text-brand-cocoa mb-4 font-semibold">Client Care</h3>
            <ul className="space-y-2.5 text-muted">
              <li><Link href="/contact" className="hover:text-ink transition-colors">Concierge Assistance</Link></li>
              <li><Link href="/shipping" className="hover:text-ink transition-colors">Complimentary Shipping</Link></li>
              <li><Link href="/shipping" className="hover:text-ink transition-colors">Returns &amp; Exchanges</Link></li>
              <li><Link href="/faq" className="hover:text-ink transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="micro-label text-brand-cocoa mb-4 font-semibold">Maison Coordinates</h3>
            <div className="space-y-2 text-muted">
              <p>Curated in Mumbai, Paris &amp; New Delhi</p>
              <p>Handcrafted in limited runs of 120 numbered editions.</p>
              <a href="mailto:concierge@bazzaro.com" className="text-brand-cocoa underline hover:text-ink block pt-2">
                concierge@bazzaro.com
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center border-t border-line/40 text-[#81756a] micro-label gap-3">
          <span>DISPATCH EDITION: AUTUMN / WINTER ARCHIVE</span>
          <span>EST. 2024 · MAISON SPEC. 04</span>
        </div>
      </div>

      {/* PART 2: THE BAZZARO BRAND MONUMENT (Signature Caramel Field #A9855F) */}
      <div className="relative w-full bg-[#A9855F] text-[#FFF9EF] px-6 md:px-14 lg:px-20 pt-20 pb-12 flex flex-col justify-between items-center overflow-hidden">
        <div className="absolute inset-0 bg-[#A9855F] opacity-95 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/10 pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center space-x-6 text-[#FFF9EF]/60 text-xs mb-8">
            <span>✦</span>
            <span className="h-[1px] w-12 bg-[#FFF9EF]/20"></span>
            <span className="micro-label tracking-widest uppercase text-[#FFF9EF]/80">
              FINE JEWELLERY &amp; SCULPTURAL ATELIER
            </span>
            <span className="h-[1px] w-12 bg-[#FFF9EF]/20"></span>
            <span>✦</span>
          </div>

          {/* BAZZARO LOGO ASSET */}
          <div className="my-6 flex flex-col items-center group">
            <div className="w-64 sm:w-72 md:w-80 h-auto p-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <Image
                alt="bazzaro UNIQUELY YOU logo"
                className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-sm"
                src="/images/bazzaro_logo_ivory_v2.png"
                width={320}
                height={114}
              />
            </div>
          </div>

          <div className="w-24 h-[1px] bg-[#FFF9EF]/30 my-8"></div>

          {/* Directory */}
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 micro-label text-[#FFF9EF]/85 tracking-widest uppercase">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-opacity duration-200 opacity-80"
            >
              Instagram
            </a>
            <span className="text-[#FFF9EF]/30 text-xs select-none">·</span>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-opacity duration-200 opacity-80"
            >
              Pinterest
            </a>
            <span className="text-[#FFF9EF]/30 text-xs select-none">·</span>
            <Link
              href="/contact"
              className="hover:text-white transition-opacity duration-200 opacity-80"
            >
              Contact
            </Link>
            <span className="text-[#FFF9EF]/30 text-xs select-none">·</span>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-opacity duration-200 opacity-80 flex items-center gap-1"
            >
              <span>Concierge (WhatsApp)</span>
              <span className="text-[10px] text-[#FFF9EF]/70">↗</span>
            </a>
          </nav>
        </div>

        {/* Bottom Footer Metadata */}
        <div className="relative z-10 w-full max-w-6xl mx-auto mt-16 pt-8 border-t border-[#FFF9EF]/15">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div className="text-xs text-[#FFF9EF]/70 font-light">
              © {new Date().getFullYear()} BAZZARO OBJECTS. CRAFTED IN NEW DELHI &amp; JAIPUR. ALL RIGHTS RESERVED.
            </div>

            {/* Payment Emblems */}
            <div className="flex items-center space-x-3 opacity-70 hover:opacity-90 transition-opacity select-none text-[10px] tracking-wider text-[#FFF9EF]">
              <span className="border border-[#FFF9EF]/30 px-2 py-0.5">UPI</span>
              <span className="border border-[#FFF9EF]/30 px-2 py-0.5">RUPAY</span>
              <span className="border border-[#FFF9EF]/30 px-2 py-0.5">VISA</span>
              <span className="border border-[#FFF9EF]/30 px-2 py-0.5">MASTERCARD</span>
              <span className="border border-[#FFF9EF]/30 px-2 py-0.5">NETBANKING</span>
            </div>

            {/* Policy Links */}
            <div className="flex items-center space-x-4 text-xs text-[#FFF9EF]/70 font-light">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <span>·</span>
              <Link href="/shipping" className="hover:text-white transition-colors">Shipping &amp; Returns</Link>
              <span>·</span>
              <Link href="/admin" className="hover:text-white transition-colors opacity-80">Atelier Admin</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
