"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import {
  ShieldCheck,
  LogOut,
  Edit2,
  Check,
  X,
  Phone,
  Mail,
  User,
  Package,
  Heart,
  MapPin,
  ExternalLink,
  Clock,
} from "lucide-react";
import { AccountLayoutView } from "@/components/layout/AccountLayoutView";
import { OtpLoginView } from "@/components/auth/OtpLoginView";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { fetchWordPressOrders } from "@/lib/wordpress";
import type { CandidateOrder } from "@/lib/oracleCheckout";

export function AccountProfilePageView() {
  const { user, isLoggedIn, identityKey, logout, updateProfile, profileStatus, profileConfigured, refreshProfile } = useAuth();
  const { wishlist } = useStore();
  const [editOwner, setEditOwner] = useState<string | null>(null);
  const editing = Boolean(identityKey && editOwner === identityKey);
  const [saveError, setSaveError] = useState("");
  const [editName, setEditName] = useState("");
  const [orderResult, setOrderResult] = useState<{identityKey:string,list:CandidateOrder[] | null} | null>(null);
  const remoteOrders = orderResult?.identityKey === identityKey ? orderResult?.list ?? null : null;

  useEffect(() => {
    setOrderResult(null);
    if (!isLoggedIn || !identityKey) return;
    let active = true;
    fetchWordPressOrders(identityKey).then((list) => {
      if (active) setOrderResult({identityKey,list});
    });
    return () => {
      active = false;
    };
  }, [isLoggedIn, identityKey]);

  useEffect(()=>{ setEditOwner(null); setEditName(""); setSaveError(""); },[identityKey]);

  if (!isLoggedIn) {
    return (
      <AccountLayoutView currentPath="/account/">
        <div className="py-6 sm:py-10">
          <OtpLoginView />
        </div>
      </AccountLayoutView>
    );
  }

  const orders = remoteOrders ?? [];
  const totalSpent = orders.filter(o=>o.paymentStatus==="paid").reduce((sum,o)=>sum+o.totalPaise,0)/100;
  const latestOrder = orders.length > 0 ? orders[0] : null;

  function startEdit() {
    setEditName(user?.fullName || "");
    setSaveError("");
    setEditOwner(identityKey);
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || profileStatus !== "ready") return;
    setSaveError("");
    if (await updateProfile({fullName:editName.trim()})) setEditOwner(null);
    else setSaveError("We could not confirm this save. Refresh your account details before trying again.");
  }

  return (
    <AccountLayoutView currentPath="/account/">
      <div className="space-y-8 max-w-3xl">
        {/* Membership Header Card */}
        <div className="bg-surface rounded-brand p-6 sm:p-8 border border-line">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line">
            <div>
              <span className="foil-stamp text-xs uppercase tracking-widest text-brand-cocoa font-semibold">
                {user?.tier || "Mobile verified"}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-ink mt-1">
                {user?.fullName || "Private Client"}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-micro font-sans px-3 py-1 rounded-brand bg-brand-caramel/15 border border-brand-caramel/30 text-brand-cocoa font-semibold uppercase tracking-wider">
                Mobile verified
              </span>
              <button
                type="button"
                onClick={logout}
                className="p-1.5 text-muted hover:text-error transition-colors cursor-pointer"
                title="Sign out of account"
                aria-label="Sign out"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>

          {/* KPI Summary Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-line/70">
            <div className="pt-2 sm:pt-0">
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-muted block">
                Total Orders
              </span>
              <p className="font-serif text-2xl sm:text-3xl text-ink mt-1 font-semibold">
                {remoteOrders === null ? "—" : orders.length}
              </p>
            </div>
            <div className="pt-2 sm:pt-0 sm:pl-4">
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-muted block">
                Saved in Vault
              </span>
              <p className="font-serif text-2xl sm:text-3xl text-ink mt-1 font-semibold">
                {wishlist.length}
              </p>
            </div>
            <div className="pt-2 sm:pt-0 sm:pl-4">
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-muted block">
                Recorded paid order value
              </span>
              <p className="font-serif text-2xl sm:text-3xl text-ink mt-1 font-semibold">
                {remoteOrders === null ? "—" : formatPrice(totalSpent)}
              </p>
            </div>
            <div className="pt-2 sm:pt-0 sm:pl-4">
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-muted block">
                Account status
              </span>
              <p className="font-sans text-xs text-brand-cocoa font-bold uppercase tracking-wider mt-2.5">
                {profileStatus === "ready" ? "Profile verified" : "Mobile verified"}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Action Navigation Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          <Link
            href="/account/orders/"
            className="group block bg-surface rounded-brand p-6 border border-line hover:border-brand-cocoa transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-brand bg-sand text-brand-cocoa">
                <Package size={18} />
              </span>
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-brand-cocoa group-hover:underline">
                View All →
              </span>
            </div>
            <h3 className="font-serif text-xl text-ink mt-4">Orders &amp; Tracking</h3>
            <p className="text-xs text-muted mt-1 font-sans leading-relaxed">
              {latestOrder
                ? `Order #${latestOrder.orderNumber} (${latestOrder.status})`
                : "View verified order records when available."}
            </p>
          </Link>

          <Link
            href="/account/addresses/"
            className="group block bg-surface rounded-brand p-6 border border-line hover:border-brand-cocoa transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-brand bg-sand text-brand-cocoa">
                <MapPin size={18} />
              </span>
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-brand-cocoa group-hover:underline">
                Manage →
              </span>
            </div>
            <h3 className="font-serif text-xl text-ink mt-4">Delivery Addresses</h3>
            <p className="text-xs text-muted mt-1 font-sans leading-relaxed">
              View or manage addresses once your account storage is available.
            </p>
          </Link>

          <Link
            href="/wishlist/"
            className="group block bg-surface rounded-brand p-6 border border-line hover:border-brand-cocoa transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-brand bg-sand text-brand-cocoa">
                <Heart size={18} />
              </span>
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-brand-cocoa group-hover:underline">
                Open Vault →
              </span>
            </div>
            <h3 className="font-serif text-xl text-ink mt-4">Private Vault</h3>
            <p className="text-xs text-muted mt-1 font-sans leading-relaxed">
              {wishlist.length} {wishlist.length === 1 ? "piece" : "pieces"} curated in your wishlist.
            </p>
          </Link>

          <Link
            href="/contact/"
            className="group block bg-surface rounded-brand p-6 border border-line hover:border-brand-cocoa transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-brand bg-sand text-brand-cocoa">
                <ShieldCheck size={18} />
              </span>
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-brand-cocoa group-hover:underline">
                Concierge →
              </span>
            </div>
            <h3 className="font-serif text-xl text-ink mt-4">Atelier Concierge</h3>
            <p className="text-xs text-muted mt-1 font-sans leading-relaxed">
              Direct styling advice, custom gifting and sizing support.
            </p>
          </Link>
        </div>

        {/* Profile Details & Coordinates */}
        <div className="bg-surface rounded-brand p-6 sm:p-8 border border-line">
          <div className="flex items-center justify-between pb-4 border-b border-line">
            <h3 className="font-serif text-xl text-ink">Account Details</h3>
            {!editing && profileStatus === "ready" && (
              <button
                type="button"
                onClick={startEdit}
                className="inline-flex items-center gap-1.5 text-xs text-brand-cocoa font-bold uppercase tracking-wider hover:text-ink cursor-pointer font-sans"
              >
                <Edit2 size={13} />
                <span>Edit Profile</span>
              </button>
            )}
          </div>

          {profileStatus !== "ready" && (
            <div role="status" className="mt-4 text-sm text-muted">
              {profileStatus === "loading" ? "Checking your saved account details…" : profileStatus === "saving" ? "Confirming your change…" : "Your mobile is verified, but saved account details are currently unavailable. No account data has been saved on this device."}
              {profileStatus === "unavailable" && profileConfigured && <button type="button" onClick={()=>void refreshProfile()} className="ml-2 underline">Refresh details</button>}
            </div>
          )}
          {saveError && <p role="alert" className="mt-3 text-sm text-error">{saveError}</p>}
          {editing ? (
            <form onSubmit={handleSaveEdit} className="mt-6 space-y-4">
              <div>
                <label className="block text-micro uppercase tracking-wider text-muted font-bold mb-1 font-sans">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-surface font-sans rounded-brand"
                  required
                />
              </div>

              <p className="text-xs text-muted">Email and phone changes require separate verification and cannot be edited here.</p>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={profileStatus !== "ready"}
                  className="px-5 py-2.5 bg-ink text-ivory text-xs uppercase tracking-wider font-sans font-bold flex items-center gap-1.5 rounded-brand hover:bg-brand-cocoa transition-colors cursor-pointer"
                >
                  <Check size={14} />
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => { setEditOwner(null); setSaveError(""); }}
                  className="px-4 py-2.5 border border-line text-xs uppercase tracking-wider font-sans text-muted hover:text-ink rounded-brand transition-colors cursor-pointer"
                >
                  <X size={14} />
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <dl className="mt-4 space-y-4 text-sm font-sans divide-y divide-line/60">
              <div className="flex justify-between items-center pt-2">
                <dt className="text-muted text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <User size={13} className="text-brand-caramel" />
                  Full Name
                </dt>
                <dd className="font-semibold text-ink">{user?.fullName || "Not provided"}</dd>
              </div>

              <div className="flex justify-between items-center pt-3">
                <dt className="text-muted text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Phone size={13} className="text-brand-caramel" />
                  Primary Mobile
                </dt>
                <dd className="font-sans tabular-nums text-ink font-semibold flex items-center gap-2">
                  <span>{user?.phone}</span>
                  <span className="text-micro font-sans px-2 py-0.5 rounded-brand bg-success/10 text-success border border-success/30 font-semibold">
                    Verified
                  </span>
                </dd>
              </div>

              <div className="flex justify-between items-center pt-3">
                <dt className="text-muted text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Mail size={13} className="text-brand-caramel" />
                  Account email
                </dt>
                <dd className="font-semibold text-ink">{user?.email || "Unavailable"}</dd>
              </div>

              <div className="flex justify-between items-center pt-3">
                <dt className="text-muted text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Clock size={13} className="text-brand-caramel" />
                  Member Since
                </dt>
                <dd className="font-semibold text-ink">{user?.memberSince || "Unavailable"}</dd>
              </div>

              <div className="flex justify-between items-center pt-3">
                <dt className="text-muted text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck size={13} className="text-brand-caramel" />
                  Shipping Guarantee
                </dt>
                <dd className="font-semibold text-brand-cocoa text-right">
                  Insured Blue Dart Air (Free over ₹999)
                </dd>
              </div>
            </dl>
          )}
        </div>

        {/* Atelier Quality Standards & Privileges */}
        <div className="bg-sand/60 rounded-brand p-6 sm:p-8 border border-line">
          <span className="micro-label text-brand-cocoa block">ATELIER STANDARDS</span>
          <h3 className="font-serif text-xl text-ink mt-1">Material & care details</h3>
          <ul className="mt-4 space-y-2.5 text-xs text-ink/80 font-sans leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-brand-caramel font-bold">✓</span>
              <span><strong>Surgical 316L Stainless Steel:</strong> Follow the individual product care instructions to preserve the finish.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-caramel font-bold">✓</span>
              <span><strong>Heavyweight cotton canvas:</strong> High structural density duck canvas with reinforced box-cross stitching.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-caramel font-bold">✓</span>
              <span><strong>7-day exchange or store credit:</strong> Direct courier pickup arranged across India for unblemished pieces.</span>
            </li>
          </ul>
        </div>
      </div>
    </AccountLayoutView>
  );
}
