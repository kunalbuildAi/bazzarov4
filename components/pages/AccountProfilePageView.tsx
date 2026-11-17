"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { ShieldCheck, LogOut, Edit2, Check, X, Phone, Mail, User } from "lucide-react";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";
import { OtpLoginView } from "@/components/auth/OtpLoginView";
import { useAuth } from "@/lib/auth";

export function AccountProfilePageView() {
  const { user, isLoggedIn, logout, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  if (!isLoggedIn) {
    return (
      <AccountLayoutView currentPath="/account/">
        <div className="py-6 sm:py-10">
          <OtpLoginView />
        </div>
      </AccountLayoutView>
    );
  }

  const orders = user?.orders ?? [];
  const totalSpent = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  function startEdit() {
    setEditName(user?.fullName || "");
    setEditEmail(user?.email || "");
    setEditing(true);
  }

  function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({
      fullName: editName.trim() || user?.fullName,
      email: editEmail.trim() || user?.email,
    });
    setEditing(false);
  }

  return (
    <AccountLayoutView currentPath="/account/">
      <div className="space-y-8 max-w-2xl">
        {/* Membership Header Card */}
        <div className="bg-surface rounded-2xl p-7 sm:p-9 border border-line shadow-card">
          <div className="flex items-center justify-between pb-6 border-b border-line">
            <div>
              <span className="foil-stamp text-xs uppercase tracking-widest">{user?.tier || "TIER I CLIENT"}</span>
              <h2 className="font-serif text-2xl text-ink mt-1">Atelier Membership</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-3 py-1 rounded-full bg-caramel/15 border border-caramel/30 text-cocoa font-sans tabular-nums">
                Active Session
              </span>
              <button
                type="button"
                onClick={logout}
                className="p-1.5 text-muted hover:text-red transition-colors cursor-pointer"
                title="Sign out of account"
                aria-label="Sign out"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>

          {editing ? (
            <form onSubmit={handleSaveEdit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-white font-sans"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-muted font-medium mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-white font-sans"
                  required
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-espresso text-ivory text-xs uppercase tracking-wider font-sans flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Check size={14} />
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 border border-line text-xs uppercase tracking-wider font-sans text-muted hover:text-ink cursor-pointer"
                >
                  <X size={14} />
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <dl className="mt-6 space-y-4 text-sm font-sans">
              <div className="flex justify-between items-center py-2 border-b border-line/60">
                <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus flex items-center gap-1.5">
                  <User size={13} className="text-caramel" />
                  Client Name
                </dt>
                <dd className="font-medium text-ink flex items-center gap-2">
                  <span>{user?.fullName}</span>
                  <button
                    type="button"
                    onClick={startEdit}
                    className="text-cocoa/60 hover:text-brand-cocoa p-0.5 cursor-pointer"
                    title="Edit name"
                  >
                    <Edit2 size={13} />
                  </button>
                </dd>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-line/60">
                <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus flex items-center gap-1.5">
                  <Phone size={13} className="text-caramel" />
                  Primary Mobile (OTP Verified)
                </dt>
                <dd className="font-sans tabular-nums text-ink font-medium">{user?.phone}</dd>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-line/60">
                <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus flex items-center gap-1.5">
                  <Mail size={13} className="text-caramel" />
                  Registered Email
                </dt>
                <dd className="font-medium text-ink flex items-center gap-2">
                  <span>{user?.email}</span>
                  <button
                    type="button"
                    onClick={startEdit}
                    className="text-cocoa/60 hover:text-brand-cocoa p-0.5 cursor-pointer"
                    title="Edit email"
                  >
                    <Edit2 size={13} />
                  </button>
                </dd>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-line/60">
                <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus">Member Since</dt>
                <dd className="font-medium text-ink">{user?.memberSince || "2026"}</dd>
              </div>

              <div className="flex justify-between items-center py-2">
                <dt className="text-cocoa/80 text-xs uppercase tracking-widest-plus">Complimentary Transit</dt>
                <dd className="font-medium text-caramel flex items-center gap-1.5">
                  <ShieldCheck size={14} />
                  Insured Air Express (Blue Dart)
                </dd>
              </div>
            </dl>
          )}
        </div>

        {/* Financial & Benefits Grid */}
        <div className="bg-surface rounded-2xl p-7 sm:p-9 border border-line shadow-card grid sm:grid-cols-2 gap-6">
          <div>
            <span className="micro-label text-cocoa">TOTAL COMMISSIONS</span>
            <p className="font-serif text-3xl sm:text-4xl text-ink mt-2">
              {formatPrice(totalSpent > 0 ? totalSpent : 12450)}
            </p>
            <p className="text-xs text-ink/60 mt-1 font-sans">
              {orders.length} Handcrafted Commissions Recorded
            </p>
          </div>

          <div className="sm:border-l sm:border-line sm:pl-6">
            <span className="micro-label text-cocoa">SALON PRIVILEGES</span>
            <ul className="mt-2 space-y-1.5 text-xs text-ink/75 font-sans">
              <li>✦ Priority access to seasonal atelier drops</li>
              <li>✦ Complimentary lifetime anti-tarnish stainless steel cleaning &amp; care</li>
              <li>✦ Signature keepsake packaging on all dispatches</li>
            </ul>
          </div>
        </div>
      </div>
    </AccountLayoutView>
  );
}
