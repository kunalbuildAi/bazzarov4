"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface to console so devtools picks it up; wire to telemetry in production.
    console.error("[bazzaro] route error:", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-[640px] py-24 px-6 text-center">
      <span className="text-[11px] uppercase tracking-widest-plus text-red">
        Error 500
      </span>
      <h1 className="font-display text-3xl md:text-5xl mt-4">Something went wrong</h1>
      <p className="text-sm text-ink/60 mt-4">
        We hit an unexpected problem loading this page. Please try again.
      </p>
      {error.digest && (
        <p className="text-[11px] text-ink/40 mt-2 font-mono">
          Reference: {error.digest}
        </p>
      )}
      <div className="flex flex-wrap gap-3 justify-center mt-8">
        <button
          type="button"
          onClick={reset}
          className="bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-8 py-3.5 hover:bg-red transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="border border-ink text-[11px] uppercase tracking-widest-plus rounded-brand px-8 py-3.5 hover:bg-ink hover:text-cream transition-colors"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
