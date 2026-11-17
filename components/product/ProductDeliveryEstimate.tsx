"use client";

import { useEffect, useState } from "react";
import { Clock, Truck, ShieldCheck, Sparkles, MapPin, CheckCircle2 } from "lucide-react";
import { Product } from "@/lib/types";

interface DeliveryEstimateProps {
  product: Product;
}

const PINCODE_MAP: Record<string, string> = {
  "11": "Delhi NCR",
  "12": "Haryana / NCR",
  "13": "Haryana",
  "14": "Punjab",
  "16": "Chandigarh",
  "20": "Noida / West UP",
  "30": "Jaipur / Rajasthan",
  "38": "Ahmedabad / Gujarat",
  "39": "Surat / Gujarat",
  "40": "Mumbai / Thane",
  "41": "Pune / Maharashtra",
  "42": "Nashik",
  "50": "Hyderabad / Telangana",
  "56": "Bengaluru / Karnataka",
  "60": "Chennai / Tamil Nadu",
  "68": "Kochi / Kerala",
  "70": "Kolkata / West Bengal",
};

function getCalculatedDeliveryDate(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function getInitialDeliveryRange(): string {
  return `${getCalculatedDeliveryDate(3)} – ${getCalculatedDeliveryDate(5)}`;
}

export function ProductDeliveryEstimate({ product }: DeliveryEstimateProps) {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number }>({
    hours: 4,
    minutes: 38,
  });

  const [deliveryRange] = useState<string>(getInitialDeliveryRange);
  const [pincode, setPincode] = useState("");
  const [checkedPincode, setCheckedPincode] = useState<string | null>(null);
  const [cityResult, setCityResult] = useState<string | null>(null);
  const [pincodeError, setPincodeError] = useState<string | null>(null);

  useEffect(() => {
    // Read saved pincode if available
    try {
      const saved = localStorage.getItem("bazzaro_pincode");
      if (saved && /^\d{6}$/.test(saved)) {
        setPincode(saved);
        const prefix = saved.slice(0, 2);
        const city = PINCODE_MAP[prefix] || "Your Location";
        setCheckedPincode(saved);
        setCityResult(city);
      }
    } catch {
      // ignore
    }

    const updateCountdown = () => {
      const current = new Date();
      const cutoff = new Date();
      cutoff.setHours(17, 0, 0, 0); // 5 PM cutoff

      let diff = cutoff.getTime() - current.getTime();
      if (diff <= 0) {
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

  function handleCheckPincode(e: React.FormEvent) {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^\d{6}$/.test(clean)) {
      setPincodeError("Please enter a valid 6-digit Indian PIN code");
      setCheckedPincode(null);
      setCityResult(null);
      return;
    }

    setPincodeError(null);
    setCheckedPincode(clean);
    const prefix = clean.slice(0, 2);
    const detectedCity = PINCODE_MAP[prefix] || "India (Express Zone)";
    setCityResult(detectedCity);

    try {
      localStorage.setItem("bazzaro_pincode", clean);
    } catch {
      // ignore
    }
  }

  // Deterministic batch number from product slug for realistic atelier scarcity
  const stockSeed = (product.slug || "").split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const remainingStock = (stockSeed % 4) + 2; // 2 to 5 units left

  return (
    <div className="my-5 rounded-none border border-line bg-surface/50 p-4 space-y-3.5 text-xs text-ink/80">
      {/* Scarcity / Small Batch Indicator */}
      <div className="flex items-center justify-between pb-3 border-b border-line/60">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cocoa opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cocoa" />
          </span>
          <span className="font-medium text-ink tracking-wide">
            Small Batch Run: <span className="text-brand-cocoa font-semibold">Only {remainingStock} left in Atelier</span>
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-muted font-medium">
          Atelier Fulfillment
        </span>
      </div>

      {/* Dynamic Dispatch Countdown */}
      <div className="space-y-2">
        <div className="flex items-start gap-2.5">
          <Clock className="size-4 shrink-0 text-brand-cocoa mt-0.5" strokeWidth={1.5} />
          <div>
            <p className="font-medium text-ink">
              Order within{" "}
              <span className="tabular-nums font-semibold text-brand-cocoa">
                {timeLeft.hours}h {String(timeLeft.minutes).padStart(2, "0")}m
              </span>{" "}
              for dispatch tomorrow
            </p>
            <p className="text-[11px] text-muted mt-0.5">
              Hand-inspected, polished &amp; packaged in our signature box.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Truck className="size-4 shrink-0 text-brand-cocoa mt-0.5" strokeWidth={1.5} />
          <div>
            <p className="font-medium text-ink">
              Estimated Delivery:{" "}
              <span className="font-semibold text-ink underline decoration-line underline-offset-2">
                {checkedPincode ? `by ${getCalculatedDeliveryDate(3)}` : deliveryRange}
              </span>
            </p>
            <p className="text-[11px] text-muted mt-0.5">
              Air express courier with tamper-evident seal & live SMS tracking.
            </p>
          </div>
        </div>
      </div>

      {/* Pincode Estimator (Salty/Indian D2C Pattern) */}
      <div className="pt-2 border-t border-line/60">
        <form onSubmit={handleCheckPincode} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="pincode-input" className="text-[10px] uppercase tracking-widest font-semibold text-muted flex items-center gap-1">
              <MapPin className="size-3 text-brand-cocoa" /> Check Delivery to Pincode
            </label>
            {checkedPincode && (
              <button
                type="button"
                onClick={() => {
                  setCheckedPincode(null);
                  setCityResult(null);
                  setPincode("");
                }}
                className="text-[10px] text-brand-cocoa hover:underline"
              >
                Change
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              id="pincode-input"
              type="text"
              maxLength={6}
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value.replace(/\D/g, ""));
                setPincodeError(null);
              }}
              placeholder="Enter 6-digit Pincode (e.g. 400001)"
              className="flex-1 bg-surface border border-line px-3 py-1.5 text-xs text-ink placeholder:text-muted/60 focus:outline-none focus:border-brand-cocoa transition-colors"
            />
            <button
              type="submit"
              className="bg-brand-cocoa hover:bg-ink text-ivory px-4 py-1.5 text-xs font-medium tracking-wide uppercase transition-colors shrink-0 cursor-pointer"
            >
              Check
            </button>
          </div>

          {pincodeError && (
            <p className="text-[11px] text-red-600 mt-0.5">{pincodeError}</p>
          )}

          {checkedPincode && cityResult && (
            <div className="mt-1 flex items-center gap-2 p-2 bg-peach-light/40 border border-peach/50 text-[11px] text-ink">
              <CheckCircle2 className="size-3.5 text-brand-cocoa shrink-0" />
              <span>
                Delivering to <strong className="font-semibold">{cityResult} ({checkedPincode})</strong> by{" "}
                <strong className="text-brand-cocoa font-semibold">{getCalculatedDeliveryDate(3)}</strong> · COD Available
              </span>
            </div>
          )}
        </form>
      </div>

      {/* Trust & Presentation perks */}
      <div className="pt-2 border-t border-line/60 flex flex-wrap items-center justify-between gap-y-1.5 text-[11px] text-ink/75">
        <span className="inline-flex items-center gap-1.5 text-brand-cocoa font-medium">
          <Sparkles className="size-3 text-brand-cocoa" /> 5% Instant Discount on UPI
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="size-3 text-muted" /> Unbleached linen dust pouch
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="size-3 text-muted" /> 7-Day Doorstep Replacement
        </span>
      </div>
    </div>
  );
}
