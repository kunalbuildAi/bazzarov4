import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Mail, MapPin, Gift } from "lucide-react";

export function ContactPageView() {
  return (
    <div className="bg-canvas min-h-screen text-ink">
      <section className="relative overflow-hidden border-b border-line bg-surface/40 pt-10 pb-12 md:pt-16 md:pb-16">
        <Container>
          <Breadcrumbs items={[{ label: "Concierge & Contact" }]} />

          <div className="mt-8 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-brand bg-brand-caramel/15 border border-brand-caramel/30 text-brand-cocoa micro-label font-medium">
                            <span>Customer Care Desk</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl mt-4 leading-tight text-ink">
              Concierge &amp; Contact
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-ink/80 mt-4 leading-relaxed">
              Have a question about a product, care instructions, an order or gifting? Contact us by email.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container>
          <div className="grid lg:grid-cols-[1fr_1.35fr] gap-12 lg:gap-16 items-start">
            <div className="space-y-6">
              <div className="bg-surface rounded-brand p-7 border border-line shadow-card space-y-6">
                <div>
                  <span className="micro-label text-brand-cocoa flex items-center gap-1.5 font-semibold">
                    <Mail size={12} />
                    CUSTOMER CARE &amp; ORDERS
                  </span>
                  <h3 className="font-serif text-xl text-ink mt-3">Email BAZZARO</h3>
                  <p className="text-xs sm:text-sm text-ink/75 mt-2 font-sans leading-relaxed">
                    Ask about product details, delivery availability, existing orders or exchange eligibility.
                  </p>
                  <a
                    href="mailto:hello@bazzaro.in"
                    className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-brand bg-brand-cocoa text-white text-xs uppercase tracking-widest-plus hover:bg-ink transition-colors font-medium"
                  >
                    hello@bazzaro.in
                  </a>
                </div>
                <div className="pt-4 border-t border-line/60">
                  <span className="micro-label text-brand-cocoa flex items-center gap-1.5 font-semibold">
                    <Gift size={12} />
                    CORPORATE &amp; WEDDING GIFTING
                  </span>
                  <p className="text-xs text-ink/70 mt-2">Ask about available products, quantities and customisation before making plans.</p>
                </div>
              </div>

              {/* Location enquiry card */}
              <div className="bg-ink text-ivory rounded-brand p-7 border border-ink shadow-card">
                <span className="micro-label text-brand-caramel flex items-center gap-1.5 font-semibold">
                  <MapPin size={12} />
                  LOCATION ENQUIRIES
                </span>
                <h4 className="font-serif text-xl text-ivory mt-2">Confirm visit availability</h4>
                <p className="text-xs text-ivory/85 mt-2 font-sans leading-relaxed">
                  Physical viewing locations and appointment availability are not currently confirmed on this site. Please email before travelling.
                </p>
                <Link
                  href="/locations/"
                  className="mt-4 inline-block text-xs uppercase tracking-widest-plus text-brand-caramel hover:text-white underline underline-offset-4 font-medium transition-colors"
                >
                  View location information →
                </Link>
              </div>
            </div>

            <div>
              <div className="bg-surface rounded-brand p-7 sm:p-10 border border-line shadow-card">
                <span className="micro-label text-brand-cocoa font-semibold">DIRECT INQUIRY</span>
                <h2 className="font-serif text-2xl text-ink mt-2">What to include in your email</h2>
                <ul className="list-disc pl-5 mt-5 space-y-3 text-sm text-ink/80 font-sans">
                  <li>Product questions: include the item name or link and the detail you would like to confirm.</li>
                  <li>Existing orders: include your order reference and describe the issue. Do not send payment card details, passwords or one-time codes.</li>
                  <li>Gifting: include an indicative quantity, destination, budget and desired date.</li>
                </ul>
                <p className="text-xs text-ink/70 mt-6">Online checkout is temporarily paused. Opening an email draft does not place an order or submit a payment.</p>
                <Link href="/shipping/" className="inline-block text-xs text-cocoa underline mt-4">Read the delivery and exchange policy</Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
