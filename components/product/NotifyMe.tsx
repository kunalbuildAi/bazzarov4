"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export function NotifyMe({ productSlug, productName }: { productSlug: string; productName: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    setError("");
    setStatus("submitting");
    try {
      // Reuse the lead endpoint — same schema fits.
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          source: "newsletter", // treated as a notify-me subscription
          name: `notify:${productSlug}`,
        }),
      });
      if (!res.ok) throw new Error("Couldn't save your email.");
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save your email.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="mt-3 p-4 rounded-brand border border-ink/15 bg-cream-dark"
        role="status"
        aria-live="polite"
      >
        <p className="text-sm text-ink flex items-start gap-2">
          <Check
            size={16}
            strokeWidth={2}
            className="mt-0.5 text-ink shrink-0"
            aria-hidden="true"
          />
          <span>
            We&apos;ll email you when {productName} is back in stock.
          </span>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="mt-3 p-4 rounded-brand border border-ink/15 bg-cream-dark"
      noValidate
    >
      <p className="text-sm text-ink mb-3">
        Out of stock. Get notified when it&apos;s back.
      </p>
      <div className="flex border border-ink/25 rounded-brand overflow-hidden bg-cream focus-within:border-ink transition-colors">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          aria-label="Email for back-in-stock notification"
          aria-invalid={status === "error"}
          className="flex-1 bg-transparent px-3 py-2 text-sm placeholder:text-ink/60 focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="bg-ink text-cream text-[11px] uppercase tracking-widest-plus px-4 py-2 hover:bg-red transition-colors disabled:opacity-50"
        >
          {status === "submitting" ? "Saving…" : "Notify me"}
        </button>
      </div>
      {status === "error" && error && (
        <p className="text-[11px] text-red mt-2" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
