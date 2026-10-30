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
        className="bg-surface border border-brand-cocoa/30 rounded-2xl p-8 sm:p-10 shadow-card text-center"
        role="status"
        aria-live="polite"
      >
        <div className="w-12 h-12 rounded-full bg-brand-caramel/15 border border-brand-caramel/30 text-brand-cocoa mx-auto flex items-center justify-center mb-4">
          <CheckCircle2 size={24} />
        </div>
        <span className="foil-stamp text-xs">MESSAGE RECEIVED</span>
        <h2 className="serif-display text-2xl text-ink mt-2">Thank You for Reaching Out</h2>
        <p className="text-sm text-ink/75 mt-3 max-w-md mx-auto leading-relaxed">
          We have received your message. A member of our concierge team will review your inquiry and reply within one business day.
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <div className="bg-surface rounded-2xl p-7 sm:p-10 border border-line shadow-card">
      <div className="mb-8">
        <span className="micro-label text-brand-cocoa flex items-center gap-1.5 font-semibold">
          <Sparkles size={12} />
          DIRECT INQUIRY
        </span>
        <h3 className="serif-display text-2xl text-ink mt-2">Send Us a Message</h3>
        <p className="text-xs sm:text-sm text-ink/70 mt-1 font-sans">
          Whether inquiring about ring sizing, product care, or custom corporate gifting suites.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-5">
          <label className="block">
            <span className="micro-label text-brand-cocoa text-[10px] font-semibold">
              Full Name *
            </span>
            <input
              required
              type="text"
              name="name"
              placeholder="e.g. Eleanor Vance"
              disabled={submitting}
              className="w-full bg-[#FFFDF8] border border-line rounded-xl px-4 py-3 mt-1.5 text-sm text-[#2B211B] placeholder:text-[#2B211B]/40 focus:outline-none focus:border-brand-cocoa focus:ring-1 focus:ring-brand-cocoa transition-all disabled:opacity-50"
            />
          </label>
          <label className="block">
            <span className="micro-label text-brand-cocoa text-[10px] font-semibold">
              Email Address *
            </span>
            <input
              required
              type="email"
              name="email"
              placeholder="eleanor@domain.com"
              disabled={submitting}
              className="w-full bg-[#FFFDF8] border border-line rounded-xl px-4 py-3 mt-1.5 text-sm text-[#2B211B] placeholder:text-[#2B211B]/40 focus:outline-none focus:border-brand-cocoa focus:ring-1 focus:ring-brand-cocoa transition-all disabled:opacity-50"
            />
          </label>
        </div>

        <label className="block">
          <span className="micro-label text-brand-cocoa text-[10px] font-semibold">
            Inquiry Subject
          </span>
          <select
            name="subject"
            disabled={submitting}
            className="w-full bg-[#FFFDF8] border border-line rounded-xl px-4 py-3 mt-1.5 text-sm text-[#2B211B] focus:outline-none focus:border-brand-cocoa focus:ring-1 focus:ring-brand-cocoa transition-all disabled:opacity-50"
          >
            <option className="bg-[#FFFDF8] text-[#2B211B]">Order &amp; Delivery Tracking</option>
            <option className="bg-[#FFFDF8] text-[#2B211B]">Corporate &amp; Wedding Gifting</option>
            <option className="bg-[#FFFDF8] text-[#2B211B]">Fine Jewellery Sizing &amp; anti-tarnish stainless steel Care</option>
            <option className="bg-[#FFFDF8] text-[#2B211B]">Custom Monograms &amp; Tote Bags</option>
            <option className="bg-[#FFFDF8] text-[#2B211B]">Press &amp; Stockist Inquiries</option>
            <option className="bg-[#FFFDF8] text-[#2B211B]">General Customer Inquiry</option>
          </select>
        </label>

        <label className="block">
          <span className="micro-label text-brand-cocoa text-[10px] font-semibold">
            Message *
          </span>
          <textarea
            required
            name="message"
            rows={5}
            placeholder="Please detail your request, order number, or custom gifting requirements…"
            disabled={submitting}
            className="w-full bg-[#FFFDF8] border border-line rounded-xl px-4 py-3 mt-1.5 text-sm text-[#2B211B] placeholder:text-[#2B211B]/40 focus:outline-none focus:border-brand-cocoa focus:ring-1 focus:ring-brand-cocoa transition-all resize-none disabled:opacity-50"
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
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2B211B] text-[#FFF9EF] text-xs uppercase tracking-widest-plus rounded-full px-9 py-4 hover:bg-brand-cocoa transition-all duration-300 disabled:opacity-50 cursor-pointer shadow-sm font-semibold"
        >
          {submitting ? (
            "Sending Message…"
          ) : (
            <>
              <span>Send Message</span>
              <Send size={13} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
