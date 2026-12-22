import { Product } from "@/lib/types";

export function PdpSections({ product }: { product: Product }) {
  const isJewellery = product.categorySlug === "jewellery";

  return (
    <div className="mt-12 border-t border-ink/15">
      <details className="group border-b border-ink/15 py-5" open>
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <span className="text-[11px] uppercase tracking-widest-plus">Description</span>
          <span
            className="text-ink/60 group-open:rotate-45 transition-transform text-xl leading-none"
            aria-hidden="true"
          >
            +
          </span>
        </summary>
        <div className="mt-4 text-[14px] text-ink/80 leading-relaxed max-w-[680px]">
          {product.description}
        </div>
      </details>

      <details className="group border-b border-ink/15 py-5">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <span className="text-[11px] uppercase tracking-widest-plus">Details & Care</span>
          <span
            className="text-ink/60 group-open:rotate-45 transition-transform text-xl leading-none"
            aria-hidden="true"
          >
            +
          </span>
        </summary>
        <ul className="mt-4 space-y-2 text-[14px] text-ink/80 leading-relaxed max-w-[680px]">
          {product.details.map((d) => (
            <li key={d}>· {d}</li>
          ))}
        </ul>
      </details>

      <details className="group border-b border-ink/15 py-5">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <span className="text-[11px] uppercase tracking-widest-plus">Specs</span>
          <span
            className="text-ink/60 group-open:rotate-45 transition-transform text-xl leading-none"
            aria-hidden="true"
          >
            +
          </span>
        </summary>
        <dl className="mt-4 grid grid-cols-[120px_1fr] gap-x-6 gap-y-3 text-[13px] max-w-[680px]">
          {product.material && (
            <>
              <dt className="text-[11px] uppercase tracking-widest-plus text-ink/60 self-start">
                Material
              </dt>
              <dd className="text-ink/80">{product.material}</dd>
            </>
          )}
          {product.dimensions && (
            <>
              <dt className="text-[11px] uppercase tracking-widest-plus text-ink/60 self-start">
                Dimensions
              </dt>
              <dd className="text-ink/80">{product.dimensions}</dd>
            </>
          )}
          <dt className="text-[11px] uppercase tracking-widest-plus text-ink/60 self-start">
            Sizes
          </dt>
          <dd className="text-ink/80">{product.sizes.join(", ")}</dd>
          <dt className="text-[11px] uppercase tracking-widest-plus text-ink/60 self-start">
            Colors
          </dt>
          <dd className="text-ink/80">{product.colors.join(", ")}</dd>
        </dl>
      </details>

      {/* AEO / Answer Engine Q&A Section */}
      <details className="group border-b border-ink/15 py-5">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <span className="text-[11px] uppercase tracking-widest-plus">Authenticity & Delivery FAQ</span>
          <span
            className="text-ink/60 group-open:rotate-45 transition-transform text-xl leading-none"
            aria-hidden="true"
          >
            +
          </span>
        </summary>
        <div className="mt-4 space-y-4 text-[13px] text-ink/80 leading-relaxed max-w-[680px]">
          {isJewellery ? (
            <>
              <div>
                <p className="font-medium text-ink">What material should I check if I have sensitive ears?</p>
                <p className="mt-1 text-ink/70">The jewellery is made from 316L stainless steel. Skin sensitivities vary; check the material details before purchasing.</p>
              </div>
              <div>
                <p className="font-medium text-ink">Will it tarnish or turn skin green in water?</p>
                <p className="mt-1 text-ink/70">316L stainless steel is corrosion-resistant. Follow the product care instructions and avoid harsh chemicals.</p>
              </div>
              <div>
                <p className="font-medium text-ink">What is the shipping and return policy?</p>
                <p className="mt-1 text-ink/70">Dispatched in 24–48 hours via insured air courier (Blue Dart/Delhivery). Free shipping over ₹999. Eligible items may be exchanged or returned for store credit within 7 days.</p>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="font-medium text-ink">How durable is the 18oz canvas fabric?</p>
                <p className="mt-1 text-ink/70">Woven from heavy 100% organic cotton duck canvas with reinforced box-cross saddle stitching, built to hold daily work essentials and 16-inch laptops comfortably.</p>
              </div>
              <div>
                <p className="font-medium text-ink">How should I wash and care for this tote?</p>
                <p className="mt-1 text-ink/70">Spot clean with cold water and mild soap. Air dry naturally to preserve the structured silhouette and non-toxic botanical print integrity.</p>
              </div>
              <div>
                <p className="font-medium text-ink">What is the delivery timeline?</p>
                <p className="mt-1 text-ink/70">Pan-India express delivery within 2–4 business days with end-to-end tracking.</p>
              </div>
            </>
          )}
        </div>
      </details>
    </div>
  );
}
