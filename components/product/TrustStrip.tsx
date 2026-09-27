import { Truck, RotateCcw, ShieldCheck } from "lucide-react";

const ITEMS = [
  { icon: Truck, label: "Free shipping over ₹2,999" },
  { icon: RotateCcw, label: "30-day returns" },
  { icon: ShieldCheck, label: "1-year warranty" },
] as const;


export function TrustStrip({ className }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2 ${className ?? ""}`}>
      {ITEMS.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className="flex items-center gap-2 text-[11px] uppercase tracking-widest-plus text-ink/70"
        >
          <Icon size={14} strokeWidth={1.5} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}
