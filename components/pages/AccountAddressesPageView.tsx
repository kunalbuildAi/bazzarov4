"use client";

import { useState } from "react";
import { Plus, CheckCircle2, ShieldCheck, Trash2, X, Check, MapPin } from "lucide-react";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";
import { OtpLoginView } from "@/components/auth/OtpLoginView";
import { useAuth, UserAddress } from "@/lib/auth";

export function AccountAddressesPageView() {
  const { user, isLoggedIn, addAddress, deleteAddress, setDefaultAddress } = useAuth();
  const [showAddForm, setShowAddForm] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [isDefault, setIsDefault] = useState(false);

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

  function handleAddAddress(e: React.FormEvent) {
    e.preventDefault();
    addAddress({
      fullName: fullName.trim() || user?.fullName || "Private Client",
      phone: phone.trim() || user?.phone || "+91 98110 24890",
      addressLine1,
      addressLine2,
      city,
      state,
      postalCode,
      isDefault,
    });
    // Reset form
    setFullName("");
    setPhone("");
    setAddressLine1("");
    setAddressLine2("");
    setCity("");
    setState("");
    setPostalCode("");
    setIsDefault(false);
    setShowAddForm(false);
  }

  return (
    <AccountLayoutView currentPath="/account/addresses/">
      <div className="space-y-6 max-w-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-line">
          <div>
            <span className="foil-stamp text-xs uppercase tracking-widest">DISPATCH DIRECTORY</span>
            <h2 className="font-serif text-2xl text-ink mt-1">Saved Addresses</h2>
          </div>
          <span className="text-xs text-cocoa font-sans tabular-nums">
            {addresses.length} {addresses.length === 1 ? "Address" : "Addresses"} Saved
          </span>
        </div>

        {/* Address Cards Grid */}
        <div className="grid sm:grid-cols-2 gap-5">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`bg-surface rounded-2xl p-6 border shadow-card relative flex flex-col justify-between ${
                addr.isDefault ? "border-2 border-caramel/60" : "border-line"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  {addr.isDefault ? (
                    <span className="micro-label text-caramel flex items-center gap-1.5 font-medium">
                      <CheckCircle2 size={13} />
                      DEFAULT RESIDENCE
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-micro uppercase tracking-wider text-muted hover:text-brand-cocoa cursor-pointer"
                    >
                      Set as Default
                    </button>
                  )}
                  {addr.isDefault && (
                    <span className="text-micro font-sans px-2 py-0.5 rounded bg-caramel/15 text-cocoa">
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
                <p className="text-xs text-cocoa font-sans tabular-nums mt-3">{addr.phone}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-line/60 flex items-center justify-between text-xs">
                <span className="text-micro text-ink/50 flex items-center gap-1">
                  <ShieldCheck size={12} className="text-caramel" />
                  Insured Air Zone
                </span>
                {addresses.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteAddress(addr.id)}
                    className="text-muted hover:text-red p-1 cursor-pointer transition-colors"
                    title="Remove address"
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Add New Address Button */}
          {!showAddForm && (
            <button
              type="button"
              onClick={() => {
                setFullName(user?.fullName || "");
                setPhone(user?.phone || "");
                setShowAddForm(true);
              }}
              className="bg-surface/50 rounded-2xl p-6 border border-dashed border-caramel/50 hover:border-caramel hover:bg-surface text-center flex flex-col items-center justify-center gap-3 transition-all min-h-[220px] cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-full bg-caramel/15 border border-caramel/25 flex items-center justify-center text-cocoa group-hover:scale-110 transition-transform">
                <Plus size={18} />
              </div>
              <div>
                <span className="font-sans font-medium text-sm text-ink block">Add Atelier Address</span>
                <span className="text-xs text-ink/60 mt-0.5 block">Secondary residence or studio suite</span>
              </div>
            </button>
          )}
        </div>

        {/* Add Address Form Modal / Inline */}
        {showAddForm && (
          <div className="bg-surface rounded-2xl p-6 sm:p-7 border border-line shadow-card mt-6">
            <div className="flex items-center justify-between pb-4 border-b border-line mb-5">
              <h3 className="font-serif text-lg text-ink">New Delivery Address</h3>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="text-muted hover:text-ink cursor-pointer p-1"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleAddAddress} className="space-y-4 font-sans text-sm">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                    Recipient Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Anya Sharma"
                    className="w-full px-3.5 py-2.5 border border-line focus:border-brand-cocoa outline-none bg-white text-ink text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 border border-line focus:border-brand-cocoa outline-none bg-white text-ink text-sm font-sans tabular-nums"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                  Street Address (House / Flat / Studio No.)
                </label>
                <input
                  type="text"
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  placeholder="e.g. 14B, Amrita Shergill Marg"
                  className="w-full px-3.5 py-2.5 border border-line focus:border-brand-cocoa outline-none bg-white text-ink text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                  Apartment / Suite / Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={addressLine2}
                  onChange={(e) => setAddressLine2(e.target.value)}
                  placeholder="e.g. Near Claridges Hotel"
                  className="w-full px-3.5 py-2.5 border border-line focus:border-brand-cocoa outline-none bg-white text-ink text-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New Delhi"
                    className="w-full px-3.5 py-2.5 border border-line focus:border-brand-cocoa outline-none bg-white text-ink text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="Delhi"
                    className="w-full px-3.5 py-2.5 border border-line focus:border-brand-cocoa outline-none bg-white text-ink text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, ""))}
                    placeholder="110003"
                    className="w-full px-3.5 py-2.5 border border-line focus:border-brand-cocoa outline-none bg-white text-ink text-sm font-sans tabular-nums"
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
                    className="rounded border-line text-brand-cocoa focus:ring-brand-cocoa"
                  />
                  <span className="text-xs text-ink/80">Make this my primary delivery address</span>
                </label>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#2B211B] hover:bg-brand-cocoa text-[#FAF6F0] text-xs uppercase tracking-wider font-sans flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Check size={14} />
                  Save Address
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 border border-line text-xs uppercase tracking-wider font-sans text-muted hover:text-ink cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <p className="text-xs text-ink/60 font-sans mt-6">
          All saved addresses are pre-cleared for insured priority express delivery and signature keepsake packaging.
        </p>
      </div>
    </AccountLayoutView>
  );
}
