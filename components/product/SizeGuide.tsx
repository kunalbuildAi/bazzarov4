"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Product } from "@/lib/types";

const SIZE_ROWS = [
  { label: "Mini", example: "Phone, wallet, keys" },
  { label: "Everyday", example: "Daily essentials + light layer" },
  { label: "Work & Laptop", example: "Fits up to 15\" laptop" },
  { label: "Weekender", example: "1–2 nights away" },
];

export function SizeGuide({
  product,
  open,
  onClose,
}: {
  product: Product;
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => ref.current?.focus());
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-ink/50 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Size guide"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] bg-cream rounded-brand border border-ink/15 outline-none"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink/15">
          <h2 className="font-display text-xl">Size guide</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="hover:text-red transition-colors"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-6 py-5">
          <p className="text-[13px] text-ink/70 leading-relaxed">
            Bazzaro totes come in four sizes. Pick the one that matches how you carry —
            if you&apos;re between sizes, we recommend sizing up.
          </p>

          <table className="w-full text-sm mt-5">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-widest-plus text-ink/60 border-b border-ink/15">
                <th className="py-2 font-normal">Size</th>
                <th className="py-2 font-normal">Carry</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_ROWS.map((row) => (
                <tr key={row.label} className="border-b border-ink/10 last:border-b-0">
                  <td className="py-3 font-medium">{row.label}</td>
                  <td className="py-3 text-ink/70">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {product.dimensions && (
            <p className="text-[12px] text-ink/60 mt-5">
              This product: <span className="text-ink/80">{product.dimensions}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
