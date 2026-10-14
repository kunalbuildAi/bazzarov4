import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";
import { MessageSquare, Phone, Mail, Clock, MapPin, Sparkles, Gift } from "lucide-react";

export const metadata: Metadata = {
  title: "Atelier Concierge & Salons",
  description:
    "Direct client care, bespoke jewellery sizing, private appointments and corporate gifting concierges at BAZZARO.",
};

export default function ContactPage() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Concierge & Contact" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-caramel/15 border border-brand-caramel/30 text-brand-cocoa micro-label font-medium">
              <Sparkles size={11} className="text-brand-cocoa" />
              <span>Customer Care Desk</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight text-ink">
              Concierge &amp; Contact
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/80 mt-4 leading-relaxed">
              Have a question about ring sizing, product care, or bespoke gifting? Our team is here to assist you.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Content Grid */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-16 items-start">
            {/* Left Column: Direct channels */}
            <div className="space-y-6">
              {/* WhatsApp Card */}
              <div className="bg-surface rounded-2xl p-7 border border-line shadow-card hover:border-brand-cocoa/40 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="micro-label text-brand-cocoa flex items-center gap-1.5 font-semibold">
                    <MessageSquare size={13} />
                    INSTANT ASSISTANCE
                  </span>
                  <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 rounded-full bg-brand-caramel/20 text-brand-cocoa font-semibold">
                    Fastest
                  </span>
                </div>
                <h3 className="serif-display text-xl text-ink mt-3">WhatsApp Concierge</h3>
                <p className="text-xs sm:text-sm text-ink/75 mt-2 font-sans leading-relaxed">
                  Direct styling advice, gift packaging previews, and fast order updates directly via WhatsApp.
                </p>
                <a
                  href="https://wa.me/919999999999?text=Hello%20BAZZARO%2C%20I%20would%20like%20assistance%20with%20an%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-cocoa text-white text-xs uppercase tracking-widest-plus hover:bg-brand-espresso transition-colors font-medium shadow-xs"
                >
                  Start WhatsApp Chat
                </a>
              </div>

              {/* Direct Mail Desks */}
              <div className="bg-surface rounded-2xl p-7 border border-line shadow-card space-y-6">
                <div>
                  <span className="micro-label text-brand-cocoa flex items-center gap-1.5 font-semibold">
                    <Mail size={12} />
                    CUSTOMER CARE &amp; ORDERS
                  </span>
                  <p className="font-sans font-medium text-sm text-ink mt-1">
                    <a href="mailto:concierge@bazzaro.com" className="hover:text-brand-cocoa transition-colors">
                      concierge@bazzaro.com
                    </a>
                  </p>
                  <p className="text-xs text-ink/70 mt-0.5">Order modifications, tracking, product care questions.</p>
                </div>

                <div className="pt-4 border-t border-line/60">
                  <span className="micro-label text-brand-cocoa flex items-center gap-1.5 font-semibold">
                    <Gift size={12} />
                    CORPORATE &amp; WEDDING GIFTING
                  </span>
                  <p className="font-sans font-medium text-sm text-ink mt-1">
                    <a href="mailto:gifting@bazzaro.com" className="hover:text-brand-cocoa transition-colors">
                      gifting@bazzaro.com
                    </a>
                  </p>
                  <p className="text-xs text-ink/70 mt-0.5">Custom gift boxes, personalized notes, bulk orders.</p>
                </div>

                <div className="pt-4 border-t border-line/60">
                  <span className="micro-label text-brand-cocoa flex items-center gap-1.5 font-semibold">
                    <Clock size={12} />
                    OPERATING HOURS
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-ink font-medium mt-1">
                    Monday — Saturday · 10:00 — 19:00 IST
                  </p>
                  <p className="text-xs text-ink/70 mt-0.5">Orders dispatched daily with insured express delivery.</p>
                </div>
              </div>

              {/* High Contrast Dark Salon Card */}
              <div className="bg-[#2B211B] text-[#FFF9EF] rounded-2xl p-7 border border-[#3D2E24] shadow-card">
                <span className="micro-label text-brand-caramel flex items-center gap-1.5 font-semibold">
                  <MapPin size={12} />
                  SALON APPOINTMENTS
                </span>
                <h4 className="serif-display text-xl text-[#FFF9EF] mt-2">Private Salons by Appointment</h4>
                <p className="text-xs text-[#FFF9EF]/85 mt-2 font-sans leading-relaxed">
                  Private viewings of fine jewellery and bridal suites available at our partner boutique salons in Mumbai and New Delhi.
                </p>
                <Link
                  href="/locations/"
                  className="mt-4 inline-block text-xs uppercase tracking-widest-plus text-brand-caramel hover:text-white underline underline-offset-4 font-medium transition-colors"
                >
                  View Salon Locations →
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
