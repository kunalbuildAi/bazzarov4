import { ShieldCheck, Droplets, RotateCcw, Truck, Sparkles } from "lucide-react";

interface TrustItem {
  icon: typeof ShieldCheck;
  title: string;
  subtitle: string;
}

const ITEMS: TrustItem[] = [
  {
    icon: Droplets,
    title: "Anti-Tarnish & Water Resistant",
    subtitle: "316L stainless steel / dense canvas",
  },
  {
    icon: ShieldCheck,
    title: "Hypoallergenic & Skin-Safe",
    subtitle: "100% Nickel & Lead-free alloys",
  },
  {
    icon: RotateCcw,
    title: "7-Day Easy Doorstep Exchange",
    subtitle: "No-questions-asked pickup",
  },
  {
    icon: Truck,
    title: "Free Express Air Delivery",
    subtitle: "COD & Extra 5% off on UPI",
  },
];

export function TrustStrip({ className }: { className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 py-2 ${className ?? ""}`}>
      {ITEMS.map(({ icon: Icon, title, subtitle }) => (
        <div
          key={title}
          className="flex items-start gap-2.5 p-2 bg-surface/40 border border-line/60 rounded-xs"
        >
          <div className="size-6 rounded-full bg-peach-light/50 border border-peach/50 flex items-center justify-center shrink-0 mt-0.5">
            <Icon size={12} className="text-brand-cocoa" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-ink tracking-tight leading-snug">
              {title}
            </p>
            <p className="text-[10px] text-muted leading-tight mt-0.5">
              {subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
