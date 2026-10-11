import { formatPrice } from "@/lib/format";
import { ShieldCheck } from "lucide-react";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";

export function AccountProfilePageView() {
  return (
    <AccountLayoutView currentPath="/account/">
      <div className="space-y-8 max-w-2xl">
        <div className="bg-surface rounded-2xl p-7 sm:p-9 border border-line shadow-card">
          <div className="flex items-center justify-between pb-6 border-b border-line">
            <div>
              <span className="foil-stamp text-xs">TIER I CLIENT</span>
              <h2 className="serif-display text-2xl text-ink mt-1">Atelier Membership</h2>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-caramel/15 border border-caramel/30 text-cocoa font-mono">
              Active
            </span>
          </div>

          <dl className="mt-6 space-y-4 text-sm font-sans">
            <div className="flex justify-between items-center py-2 border-b border-line/60">
              <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus">Client Name</dt>
              <dd className="font-medium text-ink">Eleanor Vance</dd>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-line/60">
              <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus">Registered Email</dt>
              <dd className="font-medium text-ink">client@bazzaro.com</dd>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-line/60">
              <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus">Member Since</dt>
              <dd className="font-medium text-ink">Autumn 2024</dd>
            </div>
            <div className="flex justify-between items-center py-2">
              <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus">Complimentary Transit</dt>
              <dd className="font-medium text-caramel flex items-center gap-1.5">
                <ShieldCheck size={14} />
                Insured Air Express
              </dd>
            </div>
          </dl>
        </div>

        <div className="bg-surface rounded-2xl p-7 sm:p-9 border border-line shadow-card grid sm:grid-cols-2 gap-6">
          <div>
            <span className="micro-label text-cocoa">LIFETIME ACQUISITIONS</span>
            <p className="serif-display text-3xl sm:text-4xl text-ink mt-2">{formatPrice(12450)}</p>
            <p className="text-xs text-ink/60 mt-1 font-sans">
              3 High Vermeil &amp; Canvas Commissions
            </p>
          </div>

          <div className="sm:border-l sm:border-line sm:pl-6">
            <span className="micro-label text-cocoa">ATELIER PRIVILEGES</span>
            <ul className="mt-2 space-y-1.5 text-xs text-ink/75 font-sans">
              <li>✦ Priority access to micro-batch drops</li>
              <li>✦ Complimentary lifetime cleaning &amp; replating</li>
              <li>✦ Bespoke wax-sealed gift packaging</li>
            </ul>
          </div>
        </div>
      </div>
    </AccountLayoutView>
  );
}
