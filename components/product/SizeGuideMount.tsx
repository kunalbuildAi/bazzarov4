"use client";

import { useState } from "react";
import { Product } from "@/lib/types";
import { SizeGuide } from "@/components/product/SizeGuide";

export function SizeGuideMount({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 text-[11px] uppercase tracking-widest-plus text-ink/60 hover:text-red transition-colors"
      >
        Size guide
      </button>
      <SizeGuide product={product} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
