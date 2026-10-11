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
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label">
              <Sparkles size={11} className="text-caramel" />
              <span>Direct Liaison Desk</span>
            </div>
            <h1 className="serif-display text-4xl sm:text-6xl mt-4 leading-tight">
              Atelier Concierge
            </h1>
            <p className="font-editorial-serif text-xl sm:text-2xl text-ink/75 mt-4 leading-relaxed">
              We respond with deliberate care. From custom vermeil sizing to corporate gifting curations, our liaisons are at your service.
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
              {/* WhatsApp VIP Card */}
              <div className="bg-surface rounded-2xl p-7 border border-line shadow-card hover:border-caramel/40 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="micro-label text-caramel flex items-center gap-1.5">
                    <MessageSquare size={13} />
                    INSTANT ASSISTANCE
                  </span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-caramel/15 text-cocoa font-medium">
                    Priority
                  </span>
                </div>
                <h3 className="serif-display text-xl text-ink mt-3">WhatsApp VIP Concierge</h3>
                <p className="text-xs sm:text-sm text-ink/70 mt-2 font-sans leading-relaxed">
                  Direct styling advice, packaging previews, and instantaneous tracking status with our private client liaisons.
                </p>
                <a
                  href="https://wa.me/919999999999?text=Hello%20BAZZARO%20Atelier%2C%20I%20would%20like%20assistance%20with%20an%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-caramel text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-colors"
                >
                  Start WhatsApp Chat
                </a>
              </div>

              {/* Direct Mail Desks */}
              <div className="bg-surface rounded-2xl p-7 border border-line shadow-card space-y-6">
                <div>
                  <span className="micro-label text-cocoa flex items-center gap-1.5">
                    <Mail size={12} />
                    CLIENT CARE &amp; ORDERS
                  </span>
                  <p className="font-sans font-medium text-sm text-ink mt-1">concierge@bazzaro.com</p>
                  <p className="text-xs text-ink/60 mt-0.5">Order modifications, tracking, warranty registration.</p>
                </div>

                <div className="pt-4 border-t border-line/60">
                  <span className="micro-label text-cocoa flex items-center gap-1.5">
                    <Gift size={12} />
                    CORPORATE &amp; WEDDING EDITIONS
                  </span>
                  <p className="font-sans font-medium text-sm text-ink mt-1">gifting@bazzaro.com</p>
                  <p className="text-xs text-ink/60 mt-0.5">Custom wax seals, foil monograms, curated hampers.</p>
                </div>

                <div className="pt-4 border-t border-line/60">
                  <span className="micro-label text-cocoa flex items-center gap-1.5">
                    <Clock size={12} />
                    CONCIERGE HOURS
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-ink mt-1">
                    Monday — Saturday · 10:00 — 19:00 IST
                  </p>
                  <p className="text-xs text-ink/60 mt-0.5">Dispatches processed daily with tracked insured transit.</p>
                </div>
              </div>

              {/* Salons Notice */}
              <div className="bg-espresso text-ivory rounded-2xl p-7 border border-white/10 shadow-card">
                <span className="micro-label text-champagne flex items-center gap-1.5">
                  <MapPin size={12} />
                  SALON APPOINTMENTS
                </span>
                <h4 className="serif-display text-lg mt-2">Private Salons by Invitation</h4>
                <p className="text-xs text-ivory/70 mt-2 font-sans leading-relaxed">
                  Private viewings of high jewellery editions and bridal suites available at our partner gallery salons in Mumbai and New Delhi.
                </p>
                <Link
                  href="/locations/"
                  className="mt-4 inline-block text-xs uppercase tracking-widest-plus text-champagne hover:underline"
                >
                  View Atelier Locations →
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
