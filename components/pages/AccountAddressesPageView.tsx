"use client";

import { useState, useEffect } from "react";
import { Plus, CheckCircle2, ShieldCheck, Trash2, X, MapPin } from "lucide-react";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";
import { OtpLoginView } from "@/components/auth/OtpLoginView";
import { useAuth } from "@/lib/auth";

export function AccountAddressesPageView() {
  const { user, isLoggedIn, identityKey, profileStatus, profileConfigured, refreshProfile, addAddress, deleteAddress, setDefaultAddress } = useAuth();
  const [formOwner, setFormOwner] = useState<string | null>(null);
  const showAddForm = Boolean(identityKey && formOwner === identityKey);
  const [saveError, setSaveError] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [isDefault, setIsDefault] = useState(false);

  useEffect(()=>{
    setFormOwner(null); setFullName(""); setPhone(""); setAddressLine1(""); setAddressLine2("");
    setCity(""); setState(""); setPostalCode(""); setIsDefault(false); setSaveError("");
  },[identityKey]);

  if (!isLoggedIn) {
    return (
      <AccountLayoutView currentPath="/account/addresses/">
        <div className="py-6 sm:py-10">
          <OtpLoginView />
        </div>
      </AccountLayoutView>
    );
  }

  const addresses = user?.addresses ?? [];

  async function handleAddAddress(e: React.FormEvent) {
    e.preventDefault();
    if (!showAddForm || profileStatus !== "ready") return;
    setSaveError("");
    const ok = await addAddress({
      fullName: fullName.trim(),
      phone: phone.trim(),
      addressLine1,
      addressLine2,
      city,
      state,
      postalCode,
      isDefault,
    });
    if (!ok) { setSaveError("We could not confirm this address save. Check the details or refresh before retrying."); return; }
    // Reset form only after verified persistence
    setFullName("");
    setPhone("");
    setAddressLine1("");
    setAddressLine2("");
    setCity("");
    setState("");
    setPostalCode("");
    setIsDefault(false);
    setFormOwner(null);
  }

  async function changeSavedAddress(id:string,action:"default"|"delete") {
    setSaveError("");
    const ok=await (action==="default" ? setDefaultAddress(id) : deleteAddress(id));
    if (!ok) setSaveError("We could not confirm this change. Refresh your saved addresses before retrying.");
  }

  return (
    <AccountLayoutView currentPath="/account/addresses/">
      <div className="space-y-6 max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-line">
          <div>
            <span className="text-micro font-semibold uppercase tracking-wider text-brand-cocoa block font-sans">
              DISPATCH DIRECTORY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-ink mt-1">Saved Addresses</h2>
          </div>
          <span className="text-xs text-muted font-sans tabular-nums px-3 py-1 rounded-brand bg-sand/30 border border-line">
            {profileStatus === "ready" ? `${addresses.length} saved` : "Not confirmed"}
          </span>
        </div>

        {profileStatus !== "ready" && <div role="status" className="text-sm text-muted">
          {profileStatus === "loading" ? "Checking your saved addresses…" : profileStatus === "saving" ? "Confirming your change…" : "Saved account addresses are currently unavailable. You may still enter delivery details at checkout without saving them to your account."}
          {profileStatus === "unavailable" && profileConfigured && <button type="button" onClick={()=>void refreshProfile()} className="ml-2 underline">Refresh addresses</button>}
        </div>}
        {saveError && <p role="alert" className="text-sm text-error">{saveError}</p>}
        {/* Address Cards Grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`bg-surface rounded-brand p-6 border relative flex flex-col justify-between ${
                addr.isDefault ? "border-brand-cocoa" : "border-line"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  {addr.isDefault ? (
                    <span className="text-micro font-semibold uppercase tracking-wider text-brand-cocoa flex items-center gap-1.5 font-sans">
                      <CheckCircle2 size={13} className="text-brand-caramel" />
                      DEFAULT RESIDENCE
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={profileStatus !== "ready"}
                      onClick={() => void changeSavedAddress(addr.id,"default")}
                      className="text-micro font-semibold uppercase tracking-wider text-muted hover:text-brand-cocoa cursor-pointer font-sans"
                    >
                      Set as Default
                    </button>
                  )}
                  {addr.isDefault && (
                    <span className="text-micro font-sans px-2 py-0.5 rounded-brand bg-sand/50 text-brand-cocoa font-semibold">
                      Primary
                    </span>
                  )}
                </div>

                <p className="font-sans font-semibold text-base text-ink mt-3">{addr.fullName}</p>
                <p className="text-xs sm:text-sm text-ink/75 mt-2 font-sans leading-relaxed">
                  {addr.addressLine1}
                  {addr.addressLine2 && <><br />{addr.addressLine2}</>}
                  <br />
                  {addr.city}, {addr.state} {addr.postalCode}
                  <br />
                  India
                </p>
                <p className="text-xs text-muted font-sans tabular-nums mt-3">{addr.phone}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-line/70 flex items-center justify-between text-xs">
                <span className="text-micro text-muted flex items-center gap-1 font-sans">
                  <ShieldCheck size={12} className="text-brand-caramel" />
                  Insured Blue Dart Air Zone
                </span>
                {profileStatus === "ready" && (
                  <button
                    type="button"
                    onClick={() => void changeSavedAddress(addr.id,"delete")}
                    className="text-muted hover:text-error p-1 cursor-pointer transition-colors"
                    title="Remove address"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Add New Address Action Card */}
          {!showAddForm && profileStatus === "ready" && (
            <button
              type="button"
              onClick={() => {
                setFullName(user?.fullName || "");
                setPhone(user?.phone || "");
                setFormOwner(identityKey);
                setSaveError("");
              }}
              className="bg-surface/60 rounded-brand p-6 border border-line hover:border-brand-cocoa hover:bg-surface text-center flex flex-col items-center justify-center gap-3 transition-colors min-h-[220px] cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-full bg-sand/40 border border-line flex items-center justify-center text-brand-cocoa group-hover:bg-sand/70 transition-colors">
                <Plus size={18} />
              </div>
              <div>
                <span className="font-sans font-semibold text-sm text-ink block">Add Atelier Address</span>
                <span className="text-xs text-muted mt-0.5 block font-sans">Secondary residence or studio suite</span>
              </div>
            </button>
          )}
        </div>

        {/* Add Address Form Modal / Inline */}
        {showAddForm && (
          <div className="bg-surface rounded-brand p-6 sm:p-7 border border-line mt-6">
            <div className="flex items-center justify-between pb-4 border-b border-line mb-5">
              <div>
                <span className="text-micro font-semibold uppercase tracking-wider text-brand-cocoa block font-sans">
                  NEW DESTINATION
                </span>
                <h3 className="font-serif text-xl text-ink mt-0.5">New Delivery Address</h3>
              </div>
              <button
                type="button"
                onClick={() => setFormOwner(null)}
                className="text-muted hover:text-ink cursor-pointer p-1"
                aria-label="Close address form"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddAddress} className="space-y-4 font-sans text-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-micro uppercase tracking-wider text-muted font-semibold mb-1">
                    Recipient Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Anya Sharma"
                    className="w-full px-3.5 py-2.5 rounded-brand border border-line focus:border-brand-cocoa outline-none bg-surface text-ink text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-micro uppercase tracking-wider text-muted font-semibold mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-brand border border-line focus:border-brand-cocoa outline-none bg-surface text-ink text-sm font-sans tabular-nums"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-micro uppercase tracking-wider text-muted font-semibold mb-1">
                  Street Address (House / Flat / Studio No.)
                </label>
                <input
                  type="text"
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  placeholder="e.g. 14B, Amrita Shergill Marg"
                  className="w-full px-3.5 py-2.5 rounded-brand border border-line focus:border-brand-cocoa outline-none bg-surface text-ink text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-micro uppercase tracking-wider text-muted font-semibold mb-1">
                  Apartment / Suite / Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={addressLine2}
                  onChange={(e) => setAddressLine2(e.target.value)}
                  placeholder="e.g. Near Claridges Hotel"
                  className="w-full px-3.5 py-2.5 rounded-brand border border-line focus:border-brand-cocoa outline-none bg-surface text-ink text-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-micro uppercase tracking-wider text-muted font-semibold mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New Delhi"
                    className="w-full px-3.5 py-2.5 rounded-brand border border-line focus:border-brand-cocoa outline-none bg-surface text-ink text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-micro uppercase tracking-wider text-muted font-semibold mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Delhi"
                    className="w-full px-3.5 py-2.5 rounded-brand border border-line focus:border-brand-cocoa outline-none bg-surface text-ink text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-micro uppercase tracking-wider text-muted font-semibold mb-1">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="110003"
                    className="w-full px-3.5 py-2.5 rounded-brand border border-line focus:border-brand-cocoa outline-none bg-surface text-ink text-sm font-sans tabular-nums"
                    required
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    className="rounded-brand border-line text-brand-cocoa focus:ring-brand-cocoa"
                  />
                  <span className="text-xs text-ink/80 font-sans">Set as primary delivery residence</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setFormOwner(null)}
                  className="px-4 py-2.5 rounded-brand text-xs uppercase tracking-wider text-muted hover:text-ink font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={profileStatus !== "ready"}
                  className="px-6 py-2.5 rounded-brand bg-ink hover:bg-brand-cocoa text-surface text-xs uppercase tracking-wider font-semibold transition-colors"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AccountLayoutView>
  );
}
