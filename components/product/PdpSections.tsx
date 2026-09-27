import { Product } from "@/lib/types";

export function PdpSections({ product }: { product: Product }) {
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
            <li key={d}>— {d}</li>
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
    </div>
  );
}
