import { Plus, CheckCircle2, ShieldCheck } from "lucide-react";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";

export function AccountAddressesPageView() {
  return (
    <AccountLayoutView currentPath="/account/addresses/">
      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-line">
          <div>
            <span className="foil-stamp text-xs">DISPATCH DIRECTORY</span>
            <h2 className="serif-display text-2xl text-ink mt-1">Saved Addresses</h2>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="bg-surface rounded-2xl p-6 border-2 border-caramel/40 shadow-card relative flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="micro-label text-caramel flex items-center gap-1.5">
                  <CheckCircle2 size={13} />
                  DEFAULT RESIDENCE
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-caramel/15 text-cocoa">
                  Primary
                </span>
              </div>
              <h3 className="font-sans font-semibold text-base text-ink mt-3">Eleanor Vance</h3>
              <p className="text-xs sm:text-sm text-ink/70 mt-2 font-sans leading-relaxed">
                Residence 4B, The Oberoi Enclave<br />
                Golf Links, New Delhi, 110003<br />
                India
              </p>
              <p className="text-xs text-cocoa font-mono mt-3">+91 98110 XXXXX</p>
            </div>

            <div className="mt-5 pt-4 border-t border-line/60 flex items-center justify-between text-xs">
              <button type="button" className="micro-label text-cocoa hover:text-espresso underline">
                Edit Details
              </button>
              <span className="text-[10px] text-ink/50 flex items-center gap-1">
                <ShieldCheck size={12} className="text-caramel" />
                Insured Air Zone
              </span>
            </div>
          </div>

          <button
            type="button"
            className="bg-surface/50 rounded-2xl p-6 border border-dashed border-caramel/50 hover:border-caramel hover:bg-surface text-center flex flex-col items-center justify-center gap-3 transition-all min-h-[200px] cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-full bg-caramel/15 border border-caramel/25 flex items-center justify-center text-cocoa group-hover:scale-110 transition-transform">
              <Plus size={18} />
            </div>
            <div>
              <span className="font-sans font-medium text-sm text-ink block">Add Atelier Address</span>
              <span className="text-xs text-ink/60 mt-0.5 block">Secondary residence or studio suite</span>
            </div>
          </button>
        </div>

        <p className="text-xs text-ink/60 font-sans mt-6">
          All saved addresses are pre-cleared for insured priority express delivery and gift packaging.
        </p>
      </div>
    </AccountLayoutView>
  );
}
