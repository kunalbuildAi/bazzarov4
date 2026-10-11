import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy & Data Stewardship | BAZZARO",
  description:
    "BAZZARO Maison privacy charter, client discretion, and personal data stewardship practices in India and worldwide.",
};

export default function PrivacyPage() {
  return (
    <div className="w-full bg-canvas text-ink py-10 md:py-16 min-h-screen">
      <Container className="max-w-4xl">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

        <header className="mt-8 mb-12 pb-8 border-b border-line/60">
          <span className="micro-label text-caramel tracking-widest-plus">
            MAISON CHARTER · CLIENT DISCRETION
          </span>
          <h1 className="serif-display text-3xl sm:text-5xl text-espresso mt-2">
            Privacy &amp; Data Stewardship
          </h1>
          <p className="text-xs font-mono text-muted mt-3">
            Effective Date: Autumn / Winter 2026 · Rev. 04.2
          </p>
        </header>

        <div className="prose prose-stone max-w-none space-y-10 text-ink/80 text-sm leading-relaxed font-sans">
          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              1. Our Stance on Patron Privacy
            </h2>
            <p>
              At BAZZARO, discretion is considered as essential as the integrity of our metallurgy. We collect only the minimal data necessary to craft, hallmark, pack, and securely courier your numbered editions. We never sell, monetize, or broker patron information to third-party advertising exchanges.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              2. Data We Collect to Fulfill Commissions
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-ink/75">
              <li>
                <strong>Patron Coordinates:</strong> Full name, verified shipping address, contact phone number, and email for dispatch manifests and BlueDart Air tracking.
              </li>
              <li>
                <strong>Bespoke Inscription Data:</strong> Custom monogram initials, ring circumference specs, or personalized hallmark requests submitted to our concierge.
              </li>
              <li>
                <strong>Payment Verification:</strong> Transaction reference IDs processed securely via encrypted PCI-DSS Level 1 payment gateways (Razorpay, Stripe, UPI). We never store raw credit card numbers or banking passwords on our servers.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              3. Secure Transmission &amp; Retention
            </h2>
            <p>
              All interactions across the BAZZARO platform are encrypted using TLS 1.3 encryption. Client records are stored in hardened vaults and retained solely for the statutory warranty, insurance, and hallmarking audit periods required under Indian Bureau of Standards (BIS) regulations.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso mb-3 font-normal">
              4. Patron Rights &amp; Concierge Contact
            </h2>
            <p>
              Patrons maintain full rights to inspect, update, or request the irrevocable deletion of their profile and order history from our marketing ledger. For inquiries or data assistance, contact our Concierge Desk at:
            </p>
            <div className="mt-4 p-4 border border-line bg-surface rounded-none font-mono text-xs text-cocoa">
              <p>Email: concierge@bazzaro.com</p>
              <p className="mt-1">Studio Coordinates: Jaipur Crafts Quarter &amp; Bandra West, Mumbai</p>
            </div>
          </section>
        </div>
      </Container>
    </div>
  );
}
