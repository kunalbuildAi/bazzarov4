"use client";

import { useState } from "react";
import { CheckCircle2, Send, Sparkles } from "lucide-react";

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
        className="bg-surface border border-caramel/30 rounded-2xl p-8 sm:p-10 shadow-card text-center"
        role="status"
        aria-live="polite"
      >
        <div className="w-12 h-12 rounded-full bg-caramel/15 border border-caramel/30 text-cocoa mx-auto flex items-center justify-center mb-4">
          <CheckCircle2 size={24} />
        </div>
        <span className="foil-stamp text-xs">COMMUNICATION RECEIVED</span>
        <h2 className="serif-display text-2xl text-ink mt-2">The Concierge Has Been Notified</h2>
        <p className="text-sm text-ink/70 mt-3 max-w-md mx-auto leading-relaxed">
          Your dispatch has arrived at the BAZZARO atelier desk. A client liaison will review your request and reply within one business day.
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <div className="bg-surface rounded-2xl p-7 sm:p-10 border border-line shadow-card">
      <div className="mb-8">
        <span className="micro-label text-caramel flex items-center gap-1.5">
          <Sparkles size={12} />
          CONCIERGE DISPATCH
        </span>
        <h3 className="serif-display text-2xl text-ink mt-2">Send an Atelier Inquiry</h3>
        <p className="text-xs sm:text-sm text-ink/65 mt-1 font-sans">
          Whether inquiring about custom gemstone settings, vermeil care, or wedding gifting suites.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-5">
          <label className="block">
            <span className="micro-label text-cocoa text-[10px]">
              Full Name *
            </span>
            <input
              required
              type="text"
              name="name"
              placeholder="e.g. Eleanor Vance"
              disabled={submitting}
              className="w-full bg-canvas/40 border border-line rounded-xl px-4 py-3 mt-1.5 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
            />
          </label>
          <label className="block">
            <span className="micro-label text-cocoa text-[10px]">
              Email Address *
            </span>
            <input
              required
              type="email"
              name="email"
              placeholder="eleanor@domain.com"
              disabled={submitting}
              className="w-full bg-canvas/40 border border-line rounded-xl px-4 py-3 mt-1.5 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
            />
          </label>
        </div>

        <label className="block">
          <span className="micro-label text-cocoa text-[10px]">
            Inquiry Subject
          </span>
          <select
            name="subject"
            disabled={submitting}
            className="w-full bg-canvas/40 border border-line rounded-xl px-4 py-3 mt-1.5 text-sm text-ink focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all disabled:opacity-50"
          >
            <option>Order &amp; Delivery Tracking</option>
            <option>Corporate &amp; Diwali Gifting Suite</option>
            <option>Fine Jewellery Sizing &amp; Vermeil Care</option>
            <option>Bespoke Commissions &amp; Monograms</option>
            <option>Press, Editorial &amp; Gallery Stockists</option>
            <option>General Atelier Inquiry</option>
          </select>
        </label>

        <label className="block">
          <span className="micro-label text-cocoa text-[10px]">
            Message *
          </span>
          <textarea
            required
            name="message"
            rows={5}
            placeholder="Please detail your request, order number, or bespoke gifting requirements…"
            disabled={submitting}
            className="w-full bg-canvas/40 border border-line rounded-xl px-4 py-3 mt-1.5 text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-caramel focus:ring-1 focus:ring-caramel transition-all resize-none disabled:opacity-50"
          />
        </label>

        {status === "error" && error && (
          <p className="text-xs text-red-600 bg-red-50 p-3 rounded-lg border border-red-200" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-espresso text-ivory text-xs uppercase tracking-widest-plus rounded-full px-9 py-4 hover:bg-cocoa transition-all duration-300 disabled:opacity-50 cursor-pointer shadow-sm"
        >
          {submitting ? (
            "Dispatching to Concierge…"
          ) : (
            <>
              <span>Dispatch Message</span>
              <Send size={13} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
