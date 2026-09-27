import type { Metadata } from "next";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Account" };

export default function AccountProfilePage() {
  return (
    <div className="space-y-8 max-w-[560px]">
      <section>
        <h2 className="font-display text-xl mb-3">Profile</h2>
        <dl className="space-y-3 text-sm">
          <div className="flex justify-between border-b border-ink/10 pb-3">
            <dt className="text-ink/60">Name</dt>
            <dd className="text-ink">Bazzaro Member</dd>
          </div>
          <div className="flex justify-between border-b border-ink/10 pb-3">
            <dt className="text-ink/60">Email</dt>
            <dd className="text-ink">client@bazzaro.com</dd>
          </div>
          <div className="flex justify-between border-b border-ink/10 pb-3">
            <dt className="text-ink/60">Member since</dt>
            <dd className="text-ink">2026</dd>
          </div>
        </dl>
      </section>

      <section>
        <h2 className="font-display text-xl mb-3">Lifetime orders</h2>
        <p className="text-3xl font-display">{formatPrice(1800)}</p>

        <p className="text-[11px] uppercase tracking-widest-plus text-ink/60 mt-1">
          3 orders · 3 canvas totes
        </p>
      </section>

      <p className="text-[12px] text-ink/60 leading-relaxed">
        Manage your profile, shipping preferences, and order history.
      </p>
    </div>
  );
}
