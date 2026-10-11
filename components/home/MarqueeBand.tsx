const ITEMS = [
  "100% Heavyweight Cotton Canvas",
  "Screenprinted Studio Art",
  "Every Tote ₹600 Flat",
  "Reinforced Box-X Drop",
  "Zero-Plastic Kraft Packaging",
  "Pan-India Tracked Delivery",
];

export function MarqueeBand() {
  const line = ITEMS.join("   ✦   ") + "   ✦   ";

  return (
    <div
      className="border-y border-line bg-ink text-cream py-3.5 overflow-hidden select-none"
      role="marquee"
      aria-label={ITEMS.join(", ")}
    >
      <div className="marquee-track">
        <span
          className="font-display text-sm md:text-base tracking-[0.14em] uppercase pr-10 shrink-0 font-normal text-cream/90"
          aria-hidden="true"
        >
          {line.repeat(3)}
        </span>
        <span
          className="font-display text-sm md:text-base tracking-[0.14em] uppercase pr-10 shrink-0 font-normal text-cream/90"
          aria-hidden="true"
        >
          {line.repeat(3)}
        </span>
      </div>
    </div>
  );
}

