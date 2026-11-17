import { ShieldCheck, Sparkles, Leaf, Globe, Award, CheckCircle2 } from "lucide-react";

interface TrustPillar {
  icon: typeof ShieldCheck;
  tag: string;
  title: string;
  specification: string;
  description: string;
}

const PILLARS: TrustPillar[] = [
  {
    icon: Award,
    tag: "Material Architecture",
    title: "16oz Heavyweight Canvas",
    specification: "100% Unbleached Cotton Duck",
    description:
      "Woven from dense natural cotton fibers that create a structured, tactile carry. Stands upright, resists abrasive friction, and softens with age without losing its silhouette.",
  },
  {
    icon: Sparkles,
    tag: "Studio Economics",
    title: "₹600 Direct Studio Value",
    specification: "Compare at ₹1,200 Traditional Retail",
    description:
      "Crafted in our own atelier and shipped directly to your door. By eliminating wholesale distributors, department store margins, and showroom rents, we keep every art tote at ₹600 flat.",
  },
  {
    icon: ShieldCheck,
    tag: "Ergonomics & Durability",
    title: "Reinforced Box-X Seams",
    specification: "28 cm Shoulder Drop · 4-Point Stitching",
    description:
      "Handle stress points are locked down with quadruple-pass box-X cross-stitching. Generous 28 cm drop length slides effortlessly over oversized coats and knitwear.",
  },
  {
    icon: Leaf,
    tag: "Artisan Printmaking",
    title: "Non-Toxic Screenprint Inks",
    specification: "Archival Water-Based Pigments",
    description:
      "Every botanical study, anime panel, and graphic illustration is pressed with zero-lead, eco-conscious pigments that bond directly with the canvas weave and endure wash cycles.",
  },
  {
    icon: Globe,
    tag: "Circular Charter",
    title: "Zero Single-Use Plastics",
    specification: "Recycled Kraft Packaging · Pan-India Dispatch",
    description:
      "From packing tables to your doorstep, your tote arrives in 100% biodegradable kraft packaging sealed with water-activated gummed paper tape.",
  },
];

export function WhyBazzaro() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {PILLARS.map((item, idx) => (
        <div
          key={item.title}
          className={`group relative flex flex-col justify-between p-7 lg:p-8 border border-ink/15 bg-cream hover:border-ink rounded-brand transition-all duration-300 hover:shadow-lg ${
            idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
          }`}
        >
          {/* Top header row */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="flex size-11 items-center justify-center rounded-full bg-ink text-cream transition-colors duration-300 group-hover:bg-red">
                <item.icon size={20} strokeWidth={1.75} />
              </span>
              <span className="text-micro uppercase font-sans tabular-nums tracking-widest text-ink/40 font-medium">
                Pillar · 0{idx + 1}
              </span>
            </div>

            <span className="text-micro uppercase tracking-[0.2em] font-medium text-red block">
              {item.tag}
            </span>

            <h3 className="font-serif text-2xl text-ink tracking-tight mt-1.5 group-hover:text-red transition-colors">
              {item.title}
            </h3>

            <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-cream-dark/60 border border-ink/10 px-3 py-1 text-micro font-sans text-ink/80 font-medium">
              <CheckCircle2 size={11} className="text-red shrink-0" />
              <span>{item.specification}</span>
            </div>

            <p className="mt-4 text-xs sm:text-[13px] text-ink/75 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Bottom subtle rule */}
          <div className="mt-6 pt-3.5 border-t border-ink/10 flex items-center justify-between text-micro text-ink/50 uppercase tracking-widest font-sans">
            <span>BAZZARO ATELIER</span>
            <span>GUARANTEED QUALITY</span>
          </div>
        </div>
      ))}
    </div>
  );
}

