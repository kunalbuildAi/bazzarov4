"use client";

import { useEffect, useState } from "react";
import { Truck, MapPin, CheckCircle2, ShieldCheck } from "lucide-react";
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

/** Only surface stock when the catalogue's own count is genuinely low. */
const LOW_STOCK_AT = 5;

export function ProductDeliveryEstimate({ product }: DeliveryEstimateProps) {
  const lowStock =
    typeof product.stock === "number" && product.stock > 0 && product.stock <= LOW_STOCK_AT
      ? product.stock
      : null;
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
    const detectedCity = PINCODE_MAP[prefix] || "India";
    setCityResult(detectedCity);

    try {
      localStorage.setItem("bazzaro_pincode", clean);
    } catch {
      // ignore
    }
  }

  return (
    <div className="my-5 border border-line p-4 space-y-4 text-xs text-ink/80">
      {lowStock !== null && (
        <p className="font-semibold text-ink" role="status">
          Only {lowStock} left in stock
        </p>
      )}
      <div className="flex items-start gap-2.5">
        <Truck className="size-4 shrink-0 text-ink mt-0.5" strokeWidth={1.5} />
        <div>
          <p className="font-medium text-ink">
            Estimated delivery:{" "}
            <span className="font-semibold text-ink">
              {checkedPincode ? `by ${getCalculatedDeliveryDate(3)}` : deliveryRange}
            </span>
          </p>
          <p className="text-[11px] text-muted mt-0.5">
            Insured delivery by Blue Dart or Delhivery with live SMS tracking. Free above ₹999.
          </p>
        </div>
      </div>

      {/* Pincode check */}
      <div className="pt-3 border-t border-line">
        <form onSubmit={handleCheckPincode} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="pincode-input" className="text-xs font-semibold text-ink flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" /> Check delivery to your pincode
            </label>
            {checkedPincode && (
              <button
                type="button"
                onClick={() => {
                  setCheckedPincode(null);
                  setCityResult(null);
                  setPincode("");
                }}
                className="text-xs text-ink underline underline-offset-2 cursor-pointer"
              >
                Change
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              id="pincode-input"
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value.replace(/\D/g, ""));
                setPincodeError(null);
              }}
              placeholder="6-digit pincode"
              className="flex-1 bg-surface border border-line px-3 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-ink transition-colors"
            />
            <button
              type="submit"
              className="bg-ink hover:bg-brand-cocoa text-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors shrink-0 cursor-pointer"
            >
              Check
            </button>
          </div>

          {pincodeError && (
            <p className="text-xs text-error mt-0.5" role="alert">
              {pincodeError}
            </p>
          )}

          {checkedPincode && cityResult && (
            <div className="mt-1 flex items-center gap-2 p-2.5 bg-sand text-xs text-ink">
              <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
              <span>
                Delivering to <strong className="font-semibold">{cityResult} ({checkedPincode})</strong> by{" "}
                <strong className="font-semibold">{getCalculatedDeliveryDate(3)}</strong> · COD available
              </span>
            </div>
          )}
        </form>
      </div>

      <div className="pt-3 border-t border-line flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-ink">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <CheckCircle2 className="size-3" aria-hidden="true" /> 5% off on UPI payments
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="size-3 text-muted" aria-hidden="true" /> Linen dust pouch included
        </span>
      </div>
    </div>
  );
}
