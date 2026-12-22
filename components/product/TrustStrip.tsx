import { ShieldCheck, Droplets, RotateCcw, Truck } from "lucide-react";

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
    title: "Material information",
    subtitle: "316L stainless steel jewellery; check material details",
  },
  {
    icon: RotateCcw,
    title: "7-day exchange or store credit",
    subtitle: "Eligibility and details in our policy",
  },
  {
    icon: Truck,
    title: "Delivery across India",
    subtitle: "Free above ₹999; ₹99 otherwise",
  },
];

export function TrustStrip({ className }: { className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-4 py-2 ${className ?? ""}`}>
      {ITEMS.map(({ icon: Icon, title, subtitle }) => (
        <div
          key={title}
          className="flex items-start gap-2.5 p-2 bg-surface/40 border border-line/60 rounded-brand"
        >
          <div className="size-6 rounded-full bg-sand/50 border border-line flex items-center justify-center shrink-0 mt-0.5">
            <Icon size={12} className="text-brand-cocoa" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-ink tracking-tight leading-snug">
              {title}
            </p>
            <p className="text-micro text-muted leading-tight mt-0.5">
              {subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
