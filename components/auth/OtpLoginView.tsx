"use client";

import { useState, useEffect, useRef } from "react";
import { ShieldCheck, ArrowRight, Smartphone, Mail, CheckCircle2, RotateCw } from "lucide-react";
import { useAuth } from "@/lib/auth";

export function OtpLoginView({
  onSuccess,
  redirectUrl,
}: {
  onSuccess?: () => void;
  redirectUrl?: string;
}) {
  const { login } = useAuth();
  const [step, setStep] = useState<"phone" | "otp" | "name">("phone");
  const [method, setMethod] = useState<"phone" | "email">("phone");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [otpDigits, setOtpDigits] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const otpInputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  // Resend countdown timer
  useEffect(() => {
    if (step !== "otp") return;
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [step, countdown]);

  function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (method === "phone") {
      const cleanPhone = phone.replace(/\D/g, "");
      if (cleanPhone.length < 10) {
        setError("Please enter a valid 10-digit mobile number");
        return;
      }
    } else {
      if (!email.includes("@") || !email.includes(".")) {
        setError("Please enter a valid email address");
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      setCountdown(30);
      setCanResend(false);
      // Auto-focus first digit input
      setTimeout(() => otpInputRefs[0].current?.focus(), 100);
    }, 700);
  }

  function handleOtpChange(index: number, val: string) {
    const digit = val.slice(-1);
    const nextDigits = [...otpDigits];
    nextDigits[index] = digit;
    setOtpDigits(nextDigits);

    if (digit && index < 3) {
      otpInputRefs[index + 1].current?.focus();
    }
  }

  function handleOtpKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs[index - 1].current?.focus();
    }
  }

  function handleOtpPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (!pasted) return;
    const next = ["", "", "", ""];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    const nextFocusIndex = Math.min(pasted.length, 3);
    otpInputRefs[nextFocusIndex].current?.focus();
  }

  function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    const entered = otpDigits.join("");
    if (entered.length < 4) {
      setError("Please enter the complete 4-digit OTP code");
      return;
    }

    setLoading(true);
    setError(null);

    setTimeout(() => {
      setLoading(false);
      // If user provided a phone, proceed to quick name setup or complete login
      setStep("name");
    }, 600);
  }

  function handleCompleteLogin(e: React.FormEvent) {
    e.preventDefault();
    const finalPhone = method === "phone" ? `+91 ${phone.replace(/\D/g, "")}` : "+91 98110 24890";
    const finalEmail = method === "email" ? email : (email || "client@bazzaro.com");
    const finalName = fullName.trim() || "Atelier Private Client";

    login(finalPhone, finalEmail, finalName);

    if (onSuccess) {
      onSuccess();
    } else if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  }

  function handleResendOtp() {
    setCountdown(30);
    setCanResend(false);
    setOtpDigits(["", "", "", ""]);
    otpInputRefs[0].current?.focus();
  }

  return (
    <div className="w-full max-w-md mx-auto bg-surface border border-line p-7 sm:p-9 shadow-card">
      {/* Header */}
      <div className="text-center pb-6 border-b border-line/60">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-caramel/10 border border-caramel/25 text-cocoa micro-label mb-3">
          <ShieldCheck size={12} className="text-caramel" />
          <span>Private Client Salon</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal leading-tight">
          {step === "phone" && "Client Sign In"}
          {step === "otp" && "Verify Passcode"}
          {step === "name" && "Welcome to Atelier"}
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-ink/65 font-sans leading-relaxed">
          {step === "phone" && "Access your personal collection, tracked express dispatches, and private concierge."}
          {step === "otp" && `We've sent a 4-digit code to ${method === "phone" ? `+91 ${phone}` : email}.`}
          {step === "name" && "Please enter your name for your personalized dispatch suite."}
        </p>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red/10 border border-red/25 text-red text-xs rounded font-sans">
          {error}
        </div>
      )}

      {/* STEP 1: Enter Phone / Email */}
      {step === "phone" && (
        <form onSubmit={handleSendOtp} className="mt-6 space-y-5">
          <div className="flex border-b border-line">
            <button
              type="button"
              onClick={() => {
                setMethod("phone");
                setError(null);
              }}
              className={`flex-1 pb-2.5 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-2 ${
                method === "phone"
                  ? "border-brand-cocoa text-brand-cocoa"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <Smartphone size={14} />
              Mobile OTP
            </button>
            <button
              type="button"
              onClick={() => {
                setMethod("email");
                setError(null);
              }}
              className={`flex-1 pb-2.5 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer border-b-2 flex items-center justify-center gap-2 ${
                method === "email"
                  ? "border-brand-cocoa text-brand-cocoa"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <Mail size={14} />
              Email OTP
            </button>
          </div>

          {method === "phone" ? (
            <div>
              <label htmlFor="login-phone" className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1.5">
                Mobile Number
              </label>
              <div className="flex border border-line focus-within:border-brand-cocoa transition-colors bg-white">
                <span className="px-3.5 py-3 text-sm text-ink/70 font-mono border-r border-line bg-surface/50 select-none">
                  +91
                </span>
                <input
                  id="login-phone"
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="98765 43210"
                  className="w-full px-3.5 py-3 text-sm text-ink font-mono outline-none bg-transparent placeholder:text-muted/50"
                  autoFocus
                  required
                />
              </div>
              <p className="mt-1.5 text-[10px] text-muted font-sans">
                Standard 10-digit Indian mobile number
              </p>
            </div>
          ) : (
            <div>
              <label htmlFor="login-email" className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1.5">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@bazzaro.com"
                className="w-full px-3.5 py-3 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-white font-sans transition-colors placeholder:text-muted/50"
                autoFocus
                required
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] font-serif text-xs uppercase tracking-[0.2em] transition-colors disabled:opacity-50 cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <RotateCw size={14} className="animate-spin" />
                Sending OTP...
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                Request OTP Code
                <ArrowRight size={14} />
              </span>
            )}
          </button>

          <div className="pt-2 text-center">
            <span className="text-[10px] text-muted flex items-center justify-center gap-1.5">
              <CheckCircle2 size={12} className="text-emerald-700" />
              Instant SMS verification · Zero passwords needed
            </span>
          </div>
        </form>
      )}

      {/* STEP 2: Enter OTP */}
      {step === "otp" && (
        <form onSubmit={handleVerifyOtp} className="mt-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-[11px] uppercase tracking-wider text-muted font-medium">
                4-Digit Passcode
              </label>
              <button
                type="button"
                onClick={() => {
                  setStep("phone");
                  setError(null);
                }}
                className="text-[11px] text-cocoa hover:text-espresso underline cursor-pointer"
              >
                Change {method === "phone" ? "Number" : "Email"}
              </button>
            </div>

            {/* 4 Digit Boxes */}
            <div className="flex justify-center gap-3" onPaste={handleOtpPaste}>
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={otpInputRefs[idx]}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  className="w-14 h-14 text-center font-mono text-2xl border border-line focus:border-brand-cocoa outline-none bg-white transition-colors"
                />
              ))}
            </div>

            {/* Demo Helper Banner */}
            <div className="mt-3.5 p-2 bg-caramel/10 border border-caramel/20 rounded text-center">
              <p className="text-[11px] text-cocoa font-sans font-medium">
                Demo Code: <span className="font-mono font-bold tracking-widest text-espresso">2609</span>{" "}
                <span className="text-[10px] font-normal text-muted">(or enter any 4 digits to sign in)</span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-sans text-muted">
            {canResend ? (
              <button
                type="button"
                onClick={handleResendOtp}
                className="text-cocoa hover:text-espresso underline font-medium cursor-pointer"
              >
                Resend OTP Code
              </button>
            ) : (
              <span>Resend code in <strong className="text-ink font-mono">{countdown}s</strong></span>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] font-serif text-xs uppercase tracking-[0.2em] transition-colors disabled:opacity-50 cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <RotateCw size={14} className="animate-spin" />
                Verifying...
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                Verify &amp; Sign In
                <ArrowRight size={14} />
              </span>
            )}
          </button>
        </form>
      )}

      {/* STEP 3: Complete Name (Optional First Time Onboarding) */}
      {step === "name" && (
        <form onSubmit={handleCompleteLogin} className="mt-6 space-y-5">
          <div>
            <label htmlFor="client-name" className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1.5">
              Full Name
            </label>
            <input
              id="client-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Eleanor Vance"
              className="w-full px-3.5 py-3 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-white font-sans transition-colors placeholder:text-muted/50"
              autoFocus
            />
          </div>

          {method === "phone" && (
            <div>
              <label htmlFor="client-email" className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1.5">
                Email Address (Optional)
              </label>
              <input
                id="client-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@bazzaro.com"
                className="w-full px-3.5 py-3 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-white font-sans transition-colors placeholder:text-muted/50"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] font-serif text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            <span>Enter Private Client Suite</span>
            <ArrowRight size={14} />
          </button>
        </form>
      )}
    </div>
  );
}
