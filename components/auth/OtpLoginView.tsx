"use client";

import { useState, useEffect, useRef } from "react";
import { ShieldCheck, ArrowRight, Smartphone, Mail, CheckCircle2, RotateCw } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from "firebase/auth";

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
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [firebaseActive, setFirebaseActive] = useState(false);

  const confirmationResultRef = useRef<ConfirmationResult | null>(null);
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);

  const otpInputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  useEffect(() => {
    setFirebaseActive(isFirebaseConfigured());
  }, []);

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

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const cleanPhone = phone.replace(/\D/g, "");
    if (method === "phone") {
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

    // If Firebase Phone Auth is configured and user is using phone:
    if (method === "phone" && isFirebaseConfigured()) {
      try {
        const auth = getFirebaseAuth();
        if (!auth) throw new Error("Firebase Auth initialization failed");

        if (!recaptchaVerifierRef.current) {
          recaptchaVerifierRef.current = new RecaptchaVerifier(
            auth,
            "recaptcha-container",
            {
              size: "invisible",
              callback: () => {
                // reCAPTCHA solved
              },
            }
          );
        }

        const formattedPhone = `+91${cleanPhone.slice(-10)}`;
        const confirmation = await signInWithPhoneNumber(
          auth,
          formattedPhone,
          recaptchaVerifierRef.current
        );

        confirmationResultRef.current = confirmation;
        setLoading(false);
        setStep("otp");
        setCountdown(60);
        setCanResend(false);
        setTimeout(() => otpInputRefs[0].current?.focus(), 100);
        return;
      } catch (err: any) {
        console.error("Firebase SMS dispatch error:", err);
        setLoading(false);
        // Reset recaptcha if failed
        if (recaptchaVerifierRef.current) {
          try {
            recaptchaVerifierRef.current.clear();
            recaptchaVerifierRef.current = null;
          } catch {}
        }
        setError(
          err.message?.includes("auth/invalid-phone-number")
            ? "Invalid phone number format."
            : err.message?.includes("auth/quota-exceeded")
            ? "SMS quota exceeded for today. Please try again later."
            : `Failed to dispatch SMS: ${err.message || "Please check your network."}`
        );
        return;
      }
    }

    // Fallback: Instant Dev / Simulation flow
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      setCountdown(30);
      setCanResend(false);
      setTimeout(() => otpInputRefs[0].current?.focus(), 100);
    }, 700);
  }

  function handleOtpChange(index: number, val: string) {
    const digit = val.slice(-1);
    const nextDigits = [...otpDigits];
    nextDigits[index] = digit;
    setOtpDigits(nextDigits);

    if (digit && index < 5) {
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
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    const nextFocusIndex = Math.min(pasted.length, 5);
    otpInputRefs[nextFocusIndex].current?.focus();
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    const entered = otpDigits.join("");
    if (entered.length < 6) {
      setError("Please enter the complete 6-digit OTP code");
      return;
    }

    setLoading(true);
    setError(null);

    // If real Firebase confirmation exists
    if (confirmationResultRef.current) {
      try {
        const result = await confirmationResultRef.current.confirm(entered);
        const fbUser = result.user;
        setLoading(false);
        // If user already has profile details, finish login directly
        login(
          fbUser.phoneNumber || `+91 ${phone.replace(/\D/g, "")}`,
          email || undefined,
          fullName || "Private Atelier Client"
        );
        if (onSuccess) {
          onSuccess();
        } else if (redirectUrl) {
          window.location.href = redirectUrl;
        } else {
          setStep("name");
        }
        return;
      } catch (err: any) {
        setLoading(false);
        console.error("Firebase verification error:", err);
        setError("Invalid OTP passcode. Please check the SMS and try again.");
        return;
      }
    }

    // Fallback simulation mode
    setTimeout(() => {
      setLoading(false);
      setStep("name");
    }, 600);
  }

  function handleCompleteLogin(e: React.FormEvent) {
    e.preventDefault();
    const finalPhone = method === "phone" ? `+91 ${phone.replace(/\D/g, "")}` : "+91 98110 24890";
    const finalEmail = method === "email" ? email : (email || "client@bazzaro.in");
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
    setOtpDigits(["", "", "", "", "", ""]);
    otpInputRefs[0].current?.focus();
    if (confirmationResultRef.current) {
      // Re-trigger SMS
      handleSendOtp({ preventDefault: () => {} } as React.FormEvent);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto bg-surface border border-line p-7 sm:p-9 shadow-card">
      {/* Hidden container for invisible Google reCAPTCHA */}
      <div id="recaptcha-container" />

      {/* Header */}
      <div className="text-center">
        <div className="w-12 h-12 mx-auto rounded-full bg-ivory border border-line/60 flex items-center justify-center text-brand-cocoa mb-4">
          <ShieldCheck size={22} strokeWidth={1.5} />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-light text-ink">
          {step === "phone" && "Private Client Access"}
          {step === "otp" && "Verify Passcode"}
          {step === "name" && "Welcome to Bazzaro"}
        </h2>
        <p className="font-sans text-xs sm:text-sm text-muted mt-1.5 font-light">
          {step === "phone" && "Instant mobile passcode login. Zero passwords to remember."}
          {step === "otp" && `We've sent a 6-digit code to ${method === "phone" ? `+91 ${phone}` : email}.`}
          {step === "name" && "Tell us your name so we can tailor your atelier experience."}
        </p>
      </div>

      {/* Error alert */}
      {error && (
        <div className="mt-5 p-3 bg-red-50/80 border border-red-200/60 rounded text-center">
          <p className="text-xs text-red-700 font-sans font-medium">{error}</p>
        </div>
      )}

      {/* STEP 1: Enter Phone Number */}
      {step === "phone" && (
        <form onSubmit={handleSendOtp} className="mt-6 space-y-5">
          {/* Method tabs */}
          <div className="flex border-b border-line">
            <button
              type="button"
              onClick={() => {
                setMethod("phone");
                setError(null);
              }}
              className={`flex-1 pb-2.5 text-xs font-sans tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                method === "phone"
                  ? "border-b-2 border-brand-cocoa text-ink font-semibold"
                  : "text-muted hover:text-ink"
              }`}
            >
              <Smartphone size={13} />
              Mobile OTP
            </button>
            <button
              type="button"
              onClick={() => {
                setMethod("email");
                setError(null);
              }}
              className={`flex-1 pb-2.5 text-xs font-sans tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                method === "email"
                  ? "border-b-2 border-brand-cocoa text-ink font-semibold"
                  : "text-muted hover:text-ink"
              }`}
            >
              <Mail size={13} />
              Email OTP
            </button>
          </div>

          {method === "phone" ? (
            <div>
              <label htmlFor="client-phone" className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1.5">
                Indian Mobile Number
              </label>
              <div className="flex border border-line focus-within:border-brand-cocoa bg-white transition-colors">
                <span className="px-3.5 py-3 text-sm text-ink/70 font-sans bg-canvas/30 border-r border-line flex items-center gap-1.5 select-none">
                  <span className="text-xs">🇮🇳</span>
                  <span>+91</span>
                </span>
                <input
                  id="client-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="98110 24890"
                  className="w-full px-3.5 py-3 text-sm text-ink outline-none bg-transparent font-sans tabular-nums tracking-wider placeholder:text-muted/50"
                  autoFocus
                />
              </div>
              <p className="text-micro text-ink/70 mt-1 font-sans">
                {firebaseActive
                  ? "Real SMS OTP enabled via Firebase Google Cloud"
                  : "A 6-digit verification code will be sent via SMS"}
              </p>
            </div>
          ) : (
            <div>
              <label htmlFor="client-email-login" className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1.5">
                Email Address
              </label>
              <input
                id="client-email-login"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="eleanor@vance.com"
                className="w-full px-3.5 py-3 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-white font-sans transition-colors placeholder:text-muted/50"
                autoFocus
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] font-sans text-xs uppercase tracking-[0.2em] transition-colors disabled:opacity-50 cursor-pointer shadow-xs flex items-center justify-center gap-2"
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

          <div className="text-center pt-2">
            <span className="text-micro text-muted/80 tracking-wide font-sans">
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
                6-Digit Passcode
              </label>
              <button
                type="button"
                onClick={() => {
                  setStep("phone");
                  setError(null);
                }}
                className="text-[11px] text-brand-cocoa hover:text-ink underline cursor-pointer"
              >
                Change {method === "phone" ? "Number" : "Email"}
              </button>
            </div>

            {/* 6 Digit Boxes */}
            <div className="flex justify-center gap-2 sm:gap-2.5" onPaste={handleOtpPaste}>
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
                  className="w-11 h-13 sm:w-12 sm:h-14 text-center font-sans tabular-nums text-xl sm:text-2xl border border-line focus:border-brand-cocoa outline-none bg-white transition-colors"
                />
              ))}
            </div>

            {/* Helper Banner when in simulation/dev mode */}
            {!firebaseActive && (
              <div className="mt-3.5 p-2 bg-[#F9D5B9]/20 border border-[#F4B38C]/40 rounded text-center">
                <p className="text-[11px] text-brand-cocoa font-sans font-medium">
                  Simulation Mode: <span className="font-sans tabular-nums font-bold tracking-widest text-ink">123456</span>{" "}
                  <span className="text-micro font-normal text-muted">(enter any 6 digits to test)</span>
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-xs font-sans text-muted">
            {canResend ? (
              <button
                type="button"
                onClick={handleResendOtp}
                className="text-brand-cocoa hover:text-ink underline font-medium cursor-pointer"
              >
                Resend OTP Code
              </button>
            ) : (
              <span>Resend code in <strong className="text-ink font-sans tabular-nums">{countdown}s</strong></span>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] font-sans text-xs uppercase tracking-[0.2em] transition-colors disabled:opacity-50 cursor-pointer shadow-xs flex items-center justify-center gap-2"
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
                placeholder="client@bazzaro.in"
                className="w-full px-3.5 py-3 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-white font-sans transition-colors placeholder:text-muted/50"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] font-sans text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-2"
          >
            <span>Enter Private Client Suite</span>
            <ArrowRight size={14} />
          </button>
        </form>
      )}
    </div>
  );
}
