import { Product } from "@/lib/types";
import { productFaqs } from "@/lib/productFaq";

export function PdpSections({ product }: { product: Product }) {


  return (
    <div className="border border-line/80 rounded-md bg-white px-4">
      <details className="group border-b border-ink/15 py-4" open>
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <span className="text-[11px] uppercase tracking-wide font-bold">Product description</span>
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

      <details className="group border-b border-ink/15 py-4">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <span className="text-[11px] uppercase tracking-wide font-bold">Details & Care</span>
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

      <details className="group border-b border-ink/15 py-4">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <span className="text-[11px] uppercase tracking-wide font-bold">Additional details</span>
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
          {product.dimensions && product.copyReviewStatus !== "image-mismatch" && (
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
          {product.copyReviewStatus !== "image-mismatch" && <>
            <dt className="text-[11px] uppercase tracking-widest-plus text-ink/60 self-start">Catalogue-listed colours</dt>
            <dd className="text-ink/80">{product.colors.join(", ")}</dd>
          </>}
        </dl>
      </details>

      {/* AEO / Answer Engine Q&A Section */}
      <details className="group border-b border-ink/15 py-4">
        <summary className="flex items-center justify-between cursor-pointer list-none">
          <span className="text-[11px] uppercase tracking-wide font-bold">FAQs & Delivery</span>
          <span
            className="text-ink/60 group-open:rotate-45 transition-transform text-xl leading-none"
            aria-hidden="true"
          >
            +
          </span>
        </summary>
        <div className="mt-4 space-y-4 text-[13px] text-ink/80 leading-relaxed max-w-[680px]">
          {productFaqs(product).map(({q,a}) => (
            <div key={q}>
              <p className="font-medium text-ink">{q}</p>
              <p className="mt-1 text-ink/70">{a}</p>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
