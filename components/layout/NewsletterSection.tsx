"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

type Status = "idle" | "submitting" | "success" | "error";

export function NewsletterSection() {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  if (pathname === "/") return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const email = String(
      (form.elements.namedItem("email") as HTMLInputElement | null)?.value ?? ""
    ).trim();

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setError("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, source: "newsletter" }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Subscription failed.");
      }
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Subscription failed.");
      setStatus("error");
    }
  }

  const submitting = status === "submitting";

  return (
    <div className="grid md:grid-cols-[1fr_1.2fr] gap-8 md:gap-16 p-8 md:p-12 border-b border-ink/15">
      <div>
        <h2 className="font-display text-4xl md:text-5xl">Subscribe</h2>
        <p className="text-sm text-ink/60 mt-3">
          Sign up to our newsletter and get 15% off your first order.
        </p>
      </div>

      {status === "success" ? (
        <div className="flex flex-col justify-center" role="status" aria-live="polite">
          <p className="text-sm text-ink">
            You&apos;re on the list — check your inbox for your 15% off code.
          </p>
        </div>
      ) : (
        <form className="flex flex-col justify-center" onSubmit={handleSubmit} noValidate>
          <div className="flex border border-ink/25 rounded-brand overflow-hidden focus-within:border-ink transition-colors">
            <input
              type="email"
              name="email"
              required
              placeholder="Enter your email"
              aria-label="Email address"
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? "newsletter-error" : undefined}
              disabled={submitting}
              className="w-full bg-transparent px-4 py-3 text-sm placeholder:text-ink/60 focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-ink text-cream text-[11px] uppercase tracking-widest-plus px-6 py-3 shrink-0 hover:bg-red transition-colors disabled:opacity-50"
            >
              {submitting ? "Subscribing…" : "Subscribe"}
            </button>
          </div>
          {status === "error" && error ? (
            <p id="newsletter-error" className="text-[11px] text-red mt-3" role="alert">
              {error}
            </p>
          ) : (
            <p className="text-[11px] text-ink/60 mt-3 leading-relaxed">
              By submitting, you agree that we may use this information to
              contact you about relevant content.
            </p>
          )}
        </form>
      )}
    </div>
  );
}
