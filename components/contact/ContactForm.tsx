"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const v = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null)?.value ?? "";
    const data = {
      name: v("name").trim(),
      email: v("email").trim(),
      subject: v("subject").trim(),
      message: v("message").trim(),
    };
    if (!data.name || !data.email || !data.message) return;

    setError("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, source: "contact" }),
      });
      if (!res.ok) {
        const payload = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error ?? "Couldn't send your message.");
      }
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send your message.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="border border-ink/20 rounded-brand p-8"
        role="status"
        aria-live="polite"
      >
        <h2 className="font-display text-xl">Thank you</h2>
        <p className="text-sm text-ink/60 mt-2">
          We&apos;ve received your message and will get back to you within one
          business day.
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <label className="block">
          <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
            Name
          </span>
          <input
            required
            type="text"
            name="name"
            disabled={submitting}
            className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-2 mt-2 text-sm focus:outline-none disabled:opacity-50"
          />
        </label>
        <label className="block">
          <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
            Email
          </span>
          <input
            required
            type="email"
            name="email"
            disabled={submitting}
            className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-2 mt-2 text-sm focus:outline-none disabled:opacity-50"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
          Subject
        </span>
        <select
          name="subject"
          disabled={submitting}
          className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-2 mt-2 text-sm focus:outline-none disabled:opacity-50"
        >
          <option>Order enquiry</option>
          <option>Returns &amp; exchanges</option>
          <option>Product question</option>
          <option>Press &amp; partnerships</option>
          <option>Something else</option>
        </select>
      </label>

      <label className="block">
        <span className="text-[11px] uppercase tracking-widest-plus text-ink/60">
          Message
        </span>
        <textarea
          required
          name="message"
          rows={5}
          disabled={submitting}
          className="w-full bg-transparent border-b border-ink/20 focus:border-ink py-2 mt-2 text-sm focus:outline-none resize-none disabled:opacity-50"
        />
      </label>

      {status === "error" && error && (
        <p className="text-[11px] text-red" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="bg-ink text-cream text-[11px] uppercase tracking-widest-plus rounded-brand px-8 py-4 hover:bg-red transition-colors disabled:opacity-50"
      >
        {submitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
