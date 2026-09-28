"use client";

import { useEffect, useState } from "react";
import { Clock, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { Product } from "@/lib/types";

interface DeliveryEstimateProps {
  product: Product;
}

export function ProductDeliveryEstimate({ product }: DeliveryEstimateProps) {
  // Format dispatch countdown (e.g. 4 hrs 23 mins)
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number }>({
    hours: 4,
    minutes: 38,
  });

  // Calculate dynamic delivery range (3-5 business days from now)
  const [deliveryRange, setDeliveryRange] = useState<string>("");

  useEffect(() => {
    // Delivery dates calculation
    const now = new Date();
    const minDays = 3;
    const maxDays = 5;

    const minDate = new Date(now);
    minDate.setDate(now.getDate() + minDays);

    const maxDate = new Date(now);
    maxDate.setDate(now.getDate() + maxDays);

    const options: Intl.DateTimeFormatOptions = {
      weekday: "short",
      month: "short",
      day: "numeric",
    };

    setDeliveryRange(
      `${minDate.toLocaleDateString("en-US", options)} – ${maxDate.toLocaleDateString(
        "en-US",
        options
      )}`
    );

    // Live countdown to standard 5:00 PM dispatch cutoff
    const updateCountdown = () => {
      const current = new Date();
      const cutoff = new Date();
      cutoff.setHours(17, 0, 0, 0); // 5 PM cutoff

      let diff = cutoff.getTime() - current.getTime();
      if (diff <= 0) {
        // Passed cutoff, count down to next day cutoff
        cutoff.setDate(cutoff.getDate() + 1);
        diff = cutoff.getTime() - current.getTime();
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft({ hours, minutes });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, []);

  // Deterministic batch number from product slug for realistic atelier scarcity
  const stockSeed = (product.slug || "").split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const remainingStock = (stockSeed % 4) + 2; // 2 to 5 units left

  return (
    <div className="my-5 rounded-none border border-ink/15 bg-cream-dark/30 p-4 space-y-3.5 text-xs text-ink/80">
      {/* Scarcity / Small Batch Indicator */}
      <div className="flex items-center justify-between pb-3 border-b border-ink/10">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red" />
          </span>
          <span className="font-medium text-ink tracking-wide">
            Small Batch Run: <span className="text-red font-semibold">Only {remainingStock} left</span>
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-ink/50">
          Atelier Edition
        </span>
      </div>

      {/* Dynamic Dispatch Countdown & Delivery Window */}
      <div className="space-y-2">
        <div className="flex items-start gap-2.5">
          <Clock className="size-4 shrink-0 text-ink/60 mt-0.5" strokeWidth={1.5} />
          <div>
            <p className="font-medium text-ink">
              Order within{" "}
              <span className="tabular-nums font-semibold text-ink">
                {timeLeft.hours}h {String(timeLeft.minutes).padStart(2, "0")}m
              </span>{" "}
              for dispatch today
            </p>
            <p className="text-[11px] text-ink/65 mt-0.5">
              Hand-checked, pressed, and boxed at our workshop.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Truck className="size-4 shrink-0 text-ink/60 mt-0.5" strokeWidth={1.5} />
          <div>
            <p className="font-medium text-ink">
              Estimated Delivery:{" "}
              <span className="font-semibold text-ink underline decoration-ink/30 underline-offset-2">
                {deliveryRange || "3–5 business days"}
              </span>
            </p>
            <p className="text-[11px] text-ink/65 mt-0.5">
              Complimentary carbon-neutral tracked courier.
            </p>
          </div>
        </div>
      </div>

      {/* Trust & Presentation perks */}
      <div className="pt-2 border-t border-ink/10 flex flex-wrap items-center justify-between gap-y-1.5 text-[11px] text-ink/70">
        <span className="inline-flex items-center gap-1.5 text-red font-medium">
          <Sparkles className="size-3 text-red" /> Extra 5% OFF on Online Pay
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="size-3 text-ink/50" /> Includes linen dust bag
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="size-3 text-ink/50" /> 30-day effortless returns
        </span>
      </div>
    </div>
  );
}
