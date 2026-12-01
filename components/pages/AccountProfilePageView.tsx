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
import { wordpressEnabled, fetchWordPressOrders } from "@/lib/wordpress";
import type { Order } from "@/lib/data/orders";

export function AccountProfilePageView() {
  const { user, isLoggedIn, logout, updateProfile } = useAuth();
  const { wishlist } = useStore();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [remoteOrders, setRemoteOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isLoggedIn || (!user?.email && !user?.phone) || !wordpressEnabled) return;
    let active = true;
    fetchWordPressOrders(user?.email, user?.phone).then((list) => {
      if (active) setRemoteOrders(list);
    });
    return () => {
      active = false;
    };
  }, [isLoggedIn, user?.email, user?.phone]);

  if (!isLoggedIn) {
    return (
      <AccountLayoutView currentPath="/account/">
        <div className="py-6 sm:py-10">
          <OtpLoginView />
        </div>
      </AccountLayoutView>
    );
  }

  const localOrders = user?.orders ?? [];
  const mergedMap = new Map<string, Order>();
  for (const o of localOrders) mergedMap.set(o.id, o);
  for (const o of remoteOrders) mergedMap.set(o.id, o);
  const orders = Array.from(mergedMap.values()).sort(
    (a, b) => new Date(b.placedAt).getTime() - new Date(a.placedAt).getTime()
  );
  const totalSpent = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const latestOrder = orders.length > 0 ? orders[0] : null;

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
      <div className="space-y-8 max-w-3xl">
        {/* Membership Header Card */}
        <div className="bg-surface rounded-brand p-6 sm:p-8 border border-line">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line">
            <div>
              <span className="foil-stamp text-xs uppercase tracking-widest text-brand-cocoa font-semibold">
                {user?.tier || "PATRON SUITE"}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-ink mt-1">
                {user?.fullName || "Private Client"}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-micro font-sans px-3 py-1 rounded-brand bg-brand-caramel/15 border border-brand-caramel/30 text-brand-cocoa font-semibold uppercase tracking-wider">
                Verified Session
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
                {orders.length}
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
                Total Spent
              </span>
              <p className="font-serif text-2xl sm:text-3xl text-ink mt-1 font-semibold">
                {totalSpent > 0 ? formatPrice(totalSpent) : "₹0"}
              </p>
            </div>
            <div className="pt-2 sm:pt-0 sm:pl-4">
              <span className="text-micro font-sans font-bold uppercase tracking-wider text-muted block">
                Courier Priority
              </span>
              <p className="font-sans text-xs text-brand-cocoa font-bold uppercase tracking-wider mt-2.5">
                Blue Dart Air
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
                ? `Latest: ${latestOrder.id} (${latestOrder.status})`
                : "Track current air express dispatches and receipts."}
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
              Saved addresses for fast, 1-click verified checkout.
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
            <h3 className="font-serif text-xl text-ink">Client Coordinates</h3>
            {!editing && (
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

              <div>
                <label className="block text-micro uppercase tracking-wider text-muted font-bold mb-1 font-sans">
                  Email Address
                </label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-ink border border-line focus:border-brand-cocoa outline-none bg-surface font-sans rounded-brand"
                  required
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-ink text-ivory text-xs uppercase tracking-wider font-sans font-bold flex items-center gap-1.5 rounded-brand hover:bg-brand-cocoa transition-colors cursor-pointer"
                >
                  <Check size={14} />
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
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
                  Registered Email
                </dt>
                <dd className="font-semibold text-ink">{user?.email || "Not registered"}</dd>
              </div>

              <div className="flex justify-between items-center pt-3">
                <dt className="text-muted text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Clock size={13} className="text-brand-caramel" />
                  Member Since
                </dt>
                <dd className="font-semibold text-ink">{user?.memberSince || "2026"}</dd>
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
          <h3 className="font-serif text-xl text-ink mt-1">Guaranteed Lifetime Invariants</h3>
          <ul className="mt-4 space-y-2.5 text-xs text-ink/80 font-sans leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-brand-caramel font-bold">✓</span>
              <span><strong>Surgical 316L Stainless Steel:</strong> 100% waterproof, sweatproof, and anti-tarnish. Never turns skin green.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-caramel font-bold">✓</span>
              <span><strong>18oz GOTS Organic Canvas:</strong> High structural density duck canvas with reinforced box-cross stitching.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-brand-caramel font-bold">✓</span>
              <span><strong>7-Day Hassle-Free Exchange:</strong> Direct courier pickup arranged across India for unblemished pieces.</span>
            </li>
          </ul>
        </div>
      </div>
    </AccountLayoutView>
  );
}
