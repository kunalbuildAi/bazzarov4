const ITEMS = [
  "New Season",
  "Handcrafted Totes",
  "Est. 1998",
  "One Bag, Done Properly",
];

export function MarqueeBand() {
  const line = ITEMS.join(" — ") + " — ";

  return (
    <div
      className="border-y border-line bg-ink text-cream py-4 overflow-hidden"
      role="marquee"
      aria-label={ITEMS.join(", ")}
    >
      <div className="marquee-track">
        <span
          className="font-display text-xl md:text-2xl tracking-[0.02em] pr-6 shrink-0"
          aria-hidden="true"
        >
          {line.repeat(4)}
        </span>
        <span
          className="font-display text-xl md:text-2xl tracking-[0.02em] pr-6 shrink-0"
          aria-hidden="true"
        >
          {line.repeat(4)}
        </span>
      </div>
    </div>
  );
}
