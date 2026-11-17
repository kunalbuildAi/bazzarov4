"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Package,
  Award,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Building,
  Mail,
  Phone,
  Calendar,
  Gift,
} from "lucide-react";

interface GiftSet {
  id: string;
  title: string;
  tier: string;
  priceNote: string;
  description: string;
  image: string;
  inclusions: string[];
}

const GIFT_SETS: GiftSet[] = [
  {
    id: "talisman",
    title: "The Talisman Executive Suite",
    tier: "Tier I · Minimum 25 Sets",
    priceNote: "Indicative: ₹2,400 – ₹3,200 / set",
    description:
      "Handcrafted velvet coffret featuring pure 316L stainless steel earrings, hammered talisman pendant, and custom brass wax seal.",
    image: "/images/gifting_diwali.jpg",
    inclusions: [
      "2.5µm 316L surgical stainless steel Jewellery Piece",
      "Rigid Caramel & Cocoa Keepsake Presentation Box",
      "Brass Wax Seal with Custom Corporate Monogram",
      "Insured Doorstep Air Dispatch Across India",
    ],
  },
  {
    id: "carryall",
    title: "The Daily Carryall Pairing",
    tier: "Tier II · Minimum 25 Sets",
    priceNote: "Indicative: ₹1,450 – ₹1,950 / set",
    description:
      "18oz heavyweight double-fill duck canvas tote paired with debossed leather bag tag and solid brass desk bookmark.",
    image: "/images/tote_hero.jpg",
    inclusions: [
      "100% GOTS Organic Duck Canvas 18oz Tote",
      "Debossed Custom Corporate Leather Luggage Tag",
      "Solid Brass Atelier Bookmark & Stationery",
      "Individual Kraft Gift Packaging & Ribbon",
    ],
  },
  {
    id: "haute",
    title: "The Complete Atelier Hamper",
    tier: "Tier III · Bespoke Milestone",
    priceNote: "Indicative: ₹3,800 – ₹5,500 / set",
    description:
      "Our signature festive milestone pairing: dual anti-tarnish stainless steel jewellery pieces, heavyweight weekend tote, and bespoke CEO note.",
    image: "/images/gifting_hero.jpg",
    inclusions: [
      "Croissant Dôme Hoops & Velvet Keepsake Box Duo",
      "Archival Heavyweight Canvas Tote Bag",
      "Handmade Seed Paper Founder Letter with Foil Logo",
      "Individual Multi-City Pan-India Home Delivery",
    ],
  },
];

const FAQS = [
  {
    q: "What is the minimum order quantity (MOQ) for corporate orders?",
    a: "Our baseline corporate MOQ starts at 25 sets for standard catalogue packaging. For bespoke custom-dyed packaging or custom metal casting, our minimum order quantity is 50 sets.",
  },
  {
    q: "Do you provide GST invoices with input tax credit?",
    a: "Yes, 100% of corporate orders receive formal GST-compliant B2B invoices with your company's GSTIN and state code for full input tax credit claim.",
  },
  {
    q: "Can you dispatch individually to employee and client home addresses?",
    a: "Yes. We operate white-glove multi-destination air logistics. You provide an encrypted spreadsheet of recipient addresses, and our operations team dispatches insured couriers directly to each recipient's doorstep with tracking links.",
  },
  {
    q: "What custom branding options are available?",
    a: "We offer brass wax seals with your company crest, gold/silver foil hot stamping on keepsake gift boxes, debossed leather tags, and bespoke founder note cards printed on archival deckle-edge paper.",
  },
  {
    q: "What is the typical production and delivery lead time?",
    a: "Standard corporate collections dispatch within 5–7 business days from sample approval. Custom branded suites typically require 10–14 business days.",
  },
];

export function CorporateGiftingPageView() {
  const [selectedSet, setSelectedSet] = useState("talisman");
  const [quantityBand, setQuantityBand] = useState("50-200");
  const [budgetBand, setBudgetBand] = useState("2000-3500");
  const [neededDate, setNeededDate] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cities, setCities] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !company) return;
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-[#FFFDF8] text-brand-espresso">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#2B211B] text-[#FFF9EF] py-16 sm:py-24 lg:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden">
        {/* Subtle foil star watermarks */}
        <div className="absolute top-10 right-10 text-[#C7AA7A]/10 text-9xl font-serif select-none pointer-events-none">
          ✦
        </div>
        <div className="absolute -bottom-10 left-10 text-[#C7AA7A]/10 text-8xl font-serif select-none pointer-events-none">
          ✦
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-[#C7AA7A]/40 text-[#C7AA7A] text-[10px] sm:text-[11px] font-mono uppercase tracking-widest">
              <span>✦</span>
              <span>B2B Bespoke Suite · Diwali &amp; Annual Milestone</span>
            </div>

            <h1 className="font-editorial-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-tight">
              Gifts your team <br />
              <span className="italic font-light text-[#C7AA7A]">will actually keep.</span>
            </h1>

            <p className="text-[#FFF9EF]/80 text-base sm:text-lg font-light leading-relaxed max-w-xl">
              Move beyond disposable hampers and generic gift cards. Bazzaro curates heirloom 316L
              anti-tarnish stainless steel jewellery and 18oz organic canvas carry designed for lasting daily appreciation.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#quote-builder"
                className="px-8 py-4 bg-[#806044] hover:bg-[#674c35] text-[#FFF9EF] font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-lg shadow-black/40"
              >
                Build Your Gift Quote
              </a>
              <a
                href="#gift-sets"
                className="px-7 py-4 border border-[#C7AA7A]/60 hover:bg-white/10 text-[#FFF9EF] font-medium text-xs tracking-widest uppercase transition-all duration-300"
              >
                View Curated Sets
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 text-xs text-[#FFF9EF]/70">
              <div>
                <p className="font-bold text-[#FFF9EF] text-sm">25 Sets</p>
                <p className="text-[11px] text-[#FFF9EF]/60">Minimum Order</p>
              </div>
              <div>
                <p className="font-bold text-[#FFF9EF] text-sm">GST Invoice</p>
                <p className="text-[11px] text-[#FFF9EF]/60">Full Tax Credit</p>
              </div>
              <div>
                <p className="font-bold text-[#FFF9EF] text-sm">All-India</p>
                <p className="text-[11px] text-[#FFF9EF]/60">Doorstep Dispatch</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#C7AA7A]/40 shadow-2xl">
              <Image
                src="/images/gifting_diwali.jpg"
                alt="Bazzaro Festive Diwali Corporate Gifting Coffret"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE CORE USE CASES */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto border-b border-[#EADFCF]/70">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-brand-caramel">
            Designed for Meaningful Recognition
          </p>
          <h2 className="font-editorial-serif text-3xl sm:text-4xl font-normal text-brand-espresso">
            Built for occasions that matter.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FAF5ED] p-8 rounded-xl border border-[#DCCDBB]/60 space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#A9855F]/20 text-brand-cocoa flex items-center justify-center font-serif font-bold text-lg">
              01
            </div>
            <h3 className="font-editorial-serif text-xl font-medium text-brand-espresso">
              Employee Festive Diwali Gifts
            </h3>
            <p className="text-sm text-brand-espresso/75 leading-relaxed font-light">
              Reward teams with heirloom jewellery and practical everyday carry that feels personal,
              tactile, and cherished across diverse age groups.
            </p>
          </div>

          <div className="bg-[#FAF5ED] p-8 rounded-xl border border-[#DCCDBB]/60 space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#A9855F]/20 text-brand-cocoa flex items-center justify-center font-serif font-bold text-lg">
              02
            </div>
            <h3 className="font-editorial-serif text-xl font-medium text-brand-espresso">
              Client &amp; Partner Appreciation
            </h3>
            <p className="text-sm text-brand-espresso/75 leading-relaxed font-light">
              Make a distinguished impression on board members, Tier-1 clients, and enterprise
              partners with bespoke rigid presentation chests and brass wax seals.
            </p>
          </div>

          <div className="bg-[#FAF5ED] p-8 rounded-xl border border-[#DCCDBB]/60 space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#A9855F]/20 text-brand-cocoa flex items-center justify-center font-serif font-bold text-lg">
              03
            </div>
            <h3 className="font-editorial-serif text-xl font-medium text-brand-espresso">
              Executive &amp; Founder Milestones
            </h3>
            <p className="text-sm text-brand-espresso/75 leading-relaxed font-light">
              Celebrate work anniversaries, funding milestones, leadership summits, and retreats with
              custom debossed luxury suites and personalized letters.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CURATED GIFT SETS */}
      <section id="gift-sets" className="py-16 sm:py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#EADFCF]/70 pb-6 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-brand-caramel">
              Catalogue Formats
            </p>
            <h2 className="font-editorial-serif text-3xl sm:text-4xl font-normal text-brand-espresso mt-1">
              Curated Corporate Suites
            </h2>
          </div>
          <p className="text-xs text-brand-espresso/60 uppercase tracking-wider">
            All prices indicative · Final tier quotes based on volume &amp; customization
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {GIFT_SETS.map((set) => (
            <div
              key={set.id}
              className="bg-[#FFFDF8] rounded-2xl border border-[#DCCDBB] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-sand">
                  <Image src={set.image} alt={set.title} fill className="object-cover" />
                  <span className="absolute top-3 left-3 bg-[#2B211B]/85 text-[#FFF9EF] font-mono text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {set.tier}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-editorial-serif text-xl font-medium text-brand-espresso">
                      {set.title}
                    </h3>
                    <p className="font-mono text-xs text-brand-cocoa font-semibold mt-1">
                      {set.priceNote}
                    </p>
                  </div>

                  <p className="text-xs text-brand-espresso/75 leading-relaxed font-light">
                    {set.description}
                  </p>

                  <div className="pt-2 border-t border-[#EADFCF] space-y-2">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-brand-espresso/50">
                      Inclusions:
                    </p>
                    {set.inclusions.map((inc) => (
                      <div key={inc} className="flex items-start gap-2 text-xs text-brand-espresso/80">
                        <span className="text-brand-caramel text-xs mt-0.5">✦</span>
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <a
                  href="#quote-builder"
                  onClick={() => setSelectedSet(set.id)}
                  className="w-full inline-flex items-center justify-center py-3 bg-[#2B211B] text-[#FFF9EF] hover:bg-[#806044] text-xs font-semibold tracking-widest uppercase transition-colors rounded-sm"
                >
                  Configure This Set
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE B2B QUOTE BUILDER (Screen 06 of bazzaro_design_v2.md) */}
      <section
        id="quote-builder"
        className="py-16 sm:py-24 px-6 sm:px-10 lg:px-16 bg-[#F4EBDD] border-t border-b border-[#DCCDBB]"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-caramel">
              Step-by-Step Quote Configurator
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-4xl font-normal text-brand-espresso">
              Request Your Custom B2B Proposal
            </h2>
            <p className="text-xs text-brand-espresso/70 leading-relaxed">
              Tell us your volume, required dates, and preferred suites. Our enterprise concierge
              prepares a detailed PDF quotation with mockup previews within 4 business hours.
            </p>
          </div>

          {submitted ? (
            <div className="bg-[#FFFDF8] p-10 rounded-2xl border border-[#48624A] text-center space-y-4 shadow-lg animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[#48624A]/15 text-[#48624A] flex items-center justify-center mx-auto text-3xl">
                ✓
              </div>
              <h3 className="font-editorial-serif text-2xl font-medium text-brand-espresso">
                Quotation Request Received
              </h3>
              <p className="text-sm text-brand-espresso/80 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{name}</strong> from <strong>{company}</strong>. Reference ID:{" "}
                <span className="font-mono font-bold text-brand-cocoa">BZ-CORP-9482</span>. Your
                assigned corporate concierge will email your custom proposal to{" "}
                <strong>{email}</strong> within 4 business hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-[#2B211B] text-[#FFF9EF] text-xs uppercase tracking-widest font-semibold rounded-sm"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-[#FFFDF8] p-6 sm:p-10 rounded-2xl border border-[#DCCDBB] shadow-md space-y-8"
            >
              {/* STEP 1: SELECT GIFT SET */}
              <div className="space-y-3">
                <label className="block text-xs font-mono uppercase tracking-wider text-brand-espresso/70">
                  1. Preferred Gift Suite
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {GIFT_SETS.map((s) => (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() => setSelectedSet(s.id)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                        selectedSet === s.id
                          ? "border-brand-caramel bg-[#FAF5ED] ring-1 ring-brand-caramel"
                          : "border-[#DCCDBB] hover:border-brand-cocoa"
                      }`}
                    >
                      <p className="font-semibold text-xs text-brand-espresso">{s.title}</p>
                      <p className="text-[10px] text-brand-cocoa mt-0.5">{s.tier}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* STEP 2: QUANTITY & BUDGET BAND */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-brand-espresso/70">
                    2. Estimated Quantity Band
                  </label>
                  <select
                    value={quantityBand}
                    onChange={(e) => setQuantityBand(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm text-brand-espresso focus:outline-none focus:border-brand-caramel"
                  >
                    <option value="25-50">25 to 50 Sets</option>
                    <option value="50-200">50 to 200 Sets (Recommended)</option>
                    <option value="200-500">200 to 500 Sets</option>
                    <option value="500+">500+ Sets (Enterprise Tier)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-brand-espresso/70">
                    3. Target Budget Per Gift (INR)
                  </label>
                  <select
                    value={budgetBand}
                    onChange={(e) => setBudgetBand(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm text-brand-espresso focus:outline-none focus:border-brand-caramel"
                  >
                    <option value="1200-2000">₹1,200 – ₹2,000 / set</option>
                    <option value="2000-3500">₹2,000 – ₹3,500 / set</option>
                    <option value="3500-5000">₹3,500 – ₹5,000 / set</option>
                    <option value="5000+">₹5,000+ (Ultra-Luxury Milestone)</option>
                  </select>
                </div>
              </div>

              {/* STEP 3: CONTACT & COMPANY DETAILS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-brand-espresso">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aditi Sharma"
                    className="w-full px-4 py-2.5 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm focus:outline-none focus:border-brand-caramel"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-brand-espresso">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Razorpay, Zepto, CRED"
                    className="w-full px-4 py-2.5 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm focus:outline-none focus:border-brand-caramel"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-brand-espresso">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aditi@company.com"
                    className="w-full px-4 py-2.5 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm focus:outline-none focus:border-brand-caramel"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-brand-espresso">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm focus:outline-none focus:border-brand-caramel"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-brand-espresso">
                    Required-By Date
                  </label>
                  <input
                    type="date"
                    value={neededDate}
                    onChange={(e) => setNeededDate(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm focus:outline-none focus:border-brand-caramel"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-brand-espresso">
                    Destination Cities (or Pan-India)
                  </label>
                  <input
                    type="text"
                    value={cities}
                    onChange={(e) => setCities(e.target.value)}
                    placeholder="e.g. Mumbai, Bengaluru, Delhi NCR"
                    className="w-full px-4 py-2.5 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm focus:outline-none focus:border-brand-caramel"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-brand-espresso">
                  Special Customization &amp; Branding Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Need corporate brass seal with our logo, custom founder letter, and individual doorstep dispatch."
                  className="w-full px-4 py-2.5 bg-[#FFFDF8] border border-[#DCCDBB] rounded-lg text-sm focus:outline-none focus:border-brand-caramel"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[11px] text-brand-espresso/60 font-light">
                  🔒 Strictly confidential. No spam. You will receive an official PDF proposal within 4 hours.
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-10 py-4 bg-[#2B211B] hover:bg-[#806044] text-[#FFF9EF] font-semibold text-xs tracking-widest uppercase transition-colors shadow-md rounded-sm cursor-pointer"
                >
                  Submit Quote Request
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 5. 5-STEP SIMPLE FULFILLMENT PROCESS */}
      <section className="py-16 sm:py-24 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-brand-caramel">
            Seamless Execution
          </p>
          <h2 className="font-editorial-serif text-3xl sm:text-4xl font-normal text-brand-espresso">
            How Corporate Gifting Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 text-center">
          {[
            { step: "01", title: "Share Brief", desc: "Select volume, budget & preferred sets online" },
            { step: "02", title: "Sample Box", desc: "Receive physical sample coffret at your office" },
            { step: "03", title: "Approve Quote", desc: "Lock in custom brass crest & GST invoice" },
            { step: "04", title: "Batch Assembly", desc: "Quality inspection & hand-assembled presentation packaging" },
            { step: "05", title: "White-Glove Air", desc: "Insured home dispatch across 19,000+ PINs" },
          ].map((item) => (
            <div key={item.step} className="p-6 bg-[#FAF5ED] rounded-xl border border-[#DCCDBB]/60 space-y-2">
              <span className="font-mono text-xl font-bold text-brand-caramel block">{item.step}</span>
              <h4 className="font-editorial-serif text-base font-semibold text-brand-espresso">
                {item.title}
              </h4>
              <p className="text-[11px] text-brand-espresso/70 leading-relaxed font-light">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 lg:px-16 max-w-4xl mx-auto border-t border-[#EADFCF]/70">
        <h2 className="font-editorial-serif text-3xl font-normal text-center text-brand-espresso mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div
                key={faq.q}
                className="border border-[#DCCDBB] rounded-xl overflow-hidden bg-[#FFFDF8]"
              >
                <button
                  type="button"
                  onClick={() => setExpandedFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-medium text-sm sm:text-base text-brand-espresso cursor-pointer hover:bg-[#FAF5ED] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 text-brand-cocoa ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="p-5 pt-0 text-sm text-brand-espresso/80 leading-relaxed font-light border-t border-[#EADFCF]/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
