interface FactList {
  heading: string;
  rows: Array<[label: string, value: string]>;
}

const LISTS: FactList[] = [
  {
    heading: "Jewellery",
    rows: [
      ["Material", "316L stainless steel"],
      ["Finish", "Gold-tone finish"],
      ["Water", "Keep dry; avoid prolonged exposure"],
      ["Skin", "Check material suitability if you have metal sensitivities"],
      ["Build", "See individual product details"],
    ],
  },
  {
    heading: "Printed canvas totes",
    rows: [
      ["Fabric", "Cotton canvas; see product details"],
      ["Size", "See individual product dimensions"],
      ["Print", "See each print design"],
      ["Price", "See current product price"],
    ],
  },
];

/** What the products are made of, as a plain table instead of adjectives. */
export function MaterialFacts() {
  return (
    <section
      aria-labelledby="materials-title"
      className="w-full bg-sand text-ink"
    >
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-12 py-14 md:py-20 grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <h2 id="materials-title" className="display text-[clamp(1.8rem,4vw,3.25rem)]">
            What it&rsquo;s made of
          </h2>
          <p className="mt-3 font-sans text-sm text-muted max-w-[34ch] leading-relaxed">
            Gold-tone finishes on stainless steel. Check material and care details for each product, especially
            if you have metal sensitivities.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-8 lg:gap-14">
          {LISTS.map((list) => (
            <div key={list.heading}>
              <h3 className="font-sans text-[13px] font-extrabold uppercase tracking-[0.08em] pb-3 border-b-2 border-brand text-brand">
                {list.heading}
              </h3>
              <dl>
                {list.rows.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[5.5rem_1fr] gap-4 py-3 border-b border-line text-sm"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
