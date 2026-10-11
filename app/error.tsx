"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Sparkles, RotateCcw, ArrowRight } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[bazzaro] route error:", error);
  }, [error]);

  return (
    <div className="bg-canvas min-h-[70vh] flex items-center justify-center py-20 px-4 text-ink">
      <div className="bg-surface rounded-2xl p-10 sm:p-14 border border-line shadow-card text-center max-w-lg mx-auto">
        <span className="foil-stamp text-xs">ATELIER NOTICE</span>
        <h1 className="serif-display text-3xl sm:text-4xl mt-3 text-ink">
          An Interruption Occurred
        </h1>
        <p className="font-editorial-serif text-lg text-ink/75 mt-3 leading-relaxed">
          We encountered an unexpected anomaly while preparing this atelier view. Please refresh or return to the salon.
        </p>

        {error.digest && (
          <p className="text-[10px] text-cocoa/60 mt-3 font-mono">
            Digest Ref: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={reset}
            className="px-8 py-3.5 rounded-full bg-espresso text-ivory text-xs uppercase tracking-widest-plus hover:bg-cocoa transition-all duration-300 font-medium inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Re-attempt View</span>
          </button>
          <Link
            href="/"
            className="px-8 py-3.5 rounded-full border border-line bg-surface text-ink text-xs uppercase tracking-widest-plus hover:border-caramel transition-colors inline-flex items-center gap-2"
          >
            <span>Return to Maison</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}
