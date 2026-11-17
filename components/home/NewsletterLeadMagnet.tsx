"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Shield } from "lucide-react";

export function NewsletterLeadMagnet() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
  };

  return (
    <section className="relative overflow-hidden bg-ink text-ivory rounded-brand p-8 sm:p-14 lg:p-20 grain">
      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
        <span className="inline-block text-[11px] font-sans uppercase tracking-[0.25em] text-red font-semibold">
          Exclusive Invitation
        </span>

        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-ivory">
          Get 15% off your first order + early access to drops.
        </h2>

        <p className="text-sm sm:text-base text-ivory/70 max-w-xl mx-auto leading-relaxed">
          Be the first to know when limited material runs land. Receive private invitations to seasonal archive releases and member-only quiet sales.
        </p>

        {isSubmitted ? (
          <div className="flex items-center justify-center gap-3 p-5 rounded-brand bg-canvas/10 border border-line/20 text-ivory animate-fadeIn max-w-md mx-auto">
            <CheckCircle2 size={20} className="text-red shrink-0" />
            <span className="text-sm font-medium">
              Welcome to the circle. Use code <strong className="text-red font-sans tabular-nums">BAZZARO15</strong> at checkout.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto pt-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full h-12 px-4 rounded-none bg-canvas/10 border border-line/25 text-ivory placeholder:text-ivory/45 text-sm focus:outline-none focus:border-red transition-colors"
            />
            <button
              type="submit"
              className="w-full sm:w-auto h-12 px-7 bg-canvas text-ink text-[11px] font-medium uppercase tracking-widest-plus hover:bg-red hover:text-ivory transition-colors shrink-0 flex items-center justify-center gap-2"
            >
              <span>Join Circle</span>
              <ArrowRight size={14} />
            </button>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 text-[11px] text-ivory/50">
          <span className="flex items-center gap-1.5">
            <Shield size={13} className="text-red" />
            No spam, ever
          </span>
          <span>·</span>
          <span>One-click unsubscribe</span>
          <span>·</span>
          <span>12,000+ conscious carriers</span>
        </div>
      </div>
    </section>
  );
}
