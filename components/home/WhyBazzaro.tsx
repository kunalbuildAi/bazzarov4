import { ShieldCheck, Sparkles, Leaf, RefreshCw, Globe, Award } from "lucide-react";

interface TrustPillar {
  icon: typeof ShieldCheck;
  title: string;
  description: string;
}

const PILLARS: TrustPillar[] = [
  {
    icon: Award,
    title: "100% Heavyweight Cotton Canvas",
    description:
      "Crafted from premium 16oz natural cotton duck canvas — rugged, tactile, and built to carry heavy daily loads without stretching.",
  },
  {
    icon: Sparkles,
    title: "₹600 Flat Direct Studio Value",
    description:
      "Every single art tote is priced at ₹600 (compare at ₹1,200). Direct from our print studio with zero middleman or boutique markups.",
  },
  {
    icon: ShieldCheck,
    title: "Reinforced Box-X Construction",
    description:
      "Stress points are reinforced with heavy-duty box-X cross-stitching and wide 28cm drop handles designed for effortless shoulder carry.",
  },
  {
    icon: Leaf,
    title: "Screenprinted With Non-Toxic Inks",
    description:
      "High-definition, fade-resistant screen prints using eco-conscious water-based pigments that soften and stay vibrant through countless washes.",
  },
  {
    icon: Globe,
    title: "Zero Single-Use Plastic",
    description:
      "All orders are packaged in 100% biodegradable unbleached kraft paper and dispatched with real-time tracking across India.",
  },
];

export function WhyBazzaro() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {PILLARS.map((item, idx) => (
        <div
          key={item.title}
          className={`relative p-8 border border-ink/15 bg-cream-dark/20 rounded-sm space-y-4 transition-all duration-300 hover:border-ink hover:bg-cream-dark/40 ${
            idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="flex size-12 items-center justify-center rounded-full bg-ink text-cream">
              <item.icon size={22} strokeWidth={1.5} />
            </span>
            <span className="font-mono text-[11px] text-ink/40">0{idx + 1}</span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl text-ink tracking-tight pt-2">
            {item.title}
          </h3>

          <p className="text-sm text-ink/70 leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
