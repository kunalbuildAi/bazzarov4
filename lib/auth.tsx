"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Order } from "@/lib/data/orders";
import { getFirebaseAuth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export interface UserAddress {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault?: boolean;
}

export interface UserProfile {
  phone: string;
  email: string;
  fullName: string;
  memberSince: string;
  tier: string;
  addresses: UserAddress[];
  orders: Order[];
}

interface AuthContextValue {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (phone: string, email?: string, name?: string) => void;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  addAddress: (address: Omit<UserAddress, "id">) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addOrder: (order: Order) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "bazzaro-auth-user-v3";

// Local profile data is never proof of authentication.
const normalPhone = (value?: string | null) => (value || "").replace(/\D/g, "");
let verifiedPhone: string | null = null;
let observeAuth = false;
const verifiedListeners = new Set<() => void>();
function subscribeVerified(listener: () => void) {
  verifiedListeners.add(listener);
  if (!observeAuth) {
    observeAuth = true;
    try {
      const auth = getFirebaseAuth();
      if (auth) onAuthStateChanged(auth, (user) => {
        verifiedPhone = user?.phoneNumber || null;
        verifiedListeners.forEach((l) => l());
      });
    } catch {
      verifiedPhone = null;
    }
  }
  return () => { verifiedListeners.delete(listener); };
}
function useVerifiedPhone() {
  return useSyncExternalStore(subscribeVerified, () => verifiedPhone, () => null);
}

// Persistent store helper (identical to store.tsx pattern)
function createPersistedAuthStore<T>(key: string, fallback: T) {
  let cache: T = fallback;
  let isHydrated = false;
  const listeners = new Set<() => void>();

  function hydrate() {
    if (typeof window === "undefined" || isHydrated) return;
    isHydrated = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        cache = JSON.parse(raw) as T;
      }
    } catch {
      cache = fallback;
    }
    listeners.forEach((l) => l());
  }

  function getSnapshot(): T {
    return cache;
  }

  function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    if (!isHydrated) {
      if (typeof queueMicrotask === "function") {
        queueMicrotask(hydrate);
      } else {
        setTimeout(hydrate, 0);
      }
    }
    return () => listeners.delete(listener);
  }

  function set(value: T) {
    cache = value;
    if (typeof window !== "undefined") {
      try {
        if (value === null) {
          window.localStorage.removeItem(key);
        } else {
          window.localStorage.setItem(key, JSON.stringify(value));
        }
      } catch {
        /* storage full or unavailable */
      }
    }
    listeners.forEach((l) => l());
  }

  return { getSnapshot, subscribe, set };
}

const authStore = createPersistedAuthStore<UserProfile | null>(STORAGE_KEY, null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const user = useSyncExternalStore(
    authStore.subscribe,
    authStore.getSnapshot,
    () => null
  );

  const firebasePhone = useVerifiedPhone();
  const isLoggedIn = Boolean(user && firebasePhone && normalPhone(user.phone) === normalPhone(firebasePhone));

  const login = useCallback(
    (phone: string, email = "", name = "") => {
      let authPhone: string | null | undefined;
      try { authPhone = getFirebaseAuth()?.currentUser?.phoneNumber; } catch { return; }
      if (!authPhone || normalPhone(phone) !== normalPhone(authPhone)) return;
      const saved = authStore.getSnapshot();
      const current = saved && normalPhone(saved.phone) === normalPhone(authPhone) ? saved : null;
      authStore.set({
        phone: authPhone,
        email: email || current?.email || "",
        fullName: name || current?.fullName || "BAZZARO client",
        memberSince: current?.memberSince || String(new Date().getFullYear()),
        tier: current?.tier || "Client",
        addresses: current?.addresses || [],
        orders: [],
      });
    },
    []
  );

  const logout = useCallback(() => {
    authStore.set(null);
    try { const auth = getFirebaseAuth(); if (auth) void signOut(auth).catch(() => {}); } catch {}
  }, []);

  const updateProfile = useCallback((data: Partial<UserProfile>) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      ...data,
      phone: current.phone,
    });
  }, []);

  const addAddress = useCallback((addr: Omit<UserAddress, "id">) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    const newAddress: UserAddress = {
      ...addr,
      id: `addr-${Date.now()}`,
      isDefault: current.addresses.length === 0 || Boolean(addr.isDefault),
    };
    const updatedAddresses = addr.isDefault
      ? current.addresses.map((a) => ({ ...a, isDefault: false }))
      : current.addresses;
    authStore.set({
      ...current,
      addresses: [...updatedAddresses, newAddress],
    });
  }, []);

  const deleteAddress = useCallback((id: string) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      addresses: current.addresses.filter((a) => a.id !== id),
    });
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      addresses: current.addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      })),
    });
  }, []);

  const addOrder = useCallback((order: Order) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      orders: [order, ...current.orders],
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: isLoggedIn ? user : null,
      isLoggedIn,
      login,
      logout,
      updateProfile,
      addAddress,
      deleteAddress,
      setDefaultAddress,
      addOrder,
    }),
    [
      user,
      isLoggedIn,
      login,
      logout,
      updateProfile,
      addAddress,
      deleteAddress,
      setDefaultAddress,
      addOrder,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  const user = useSyncExternalStore(
    authStore.subscribe,
    authStore.getSnapshot,
    () => null
  );

  const firebasePhone = useVerifiedPhone();
  const isLoggedIn = Boolean(user && firebasePhone && normalPhone(user.phone) === normalPhone(firebasePhone));

  const login = useCallback(
    (phone: string, email = "", name = "") => {
      let authPhone: string | null | undefined;
      try { authPhone = getFirebaseAuth()?.currentUser?.phoneNumber; } catch { return; }
      if (!authPhone || normalPhone(phone) !== normalPhone(authPhone)) return;
      const saved = authStore.getSnapshot();
      const current = saved && normalPhone(saved.phone) === normalPhone(authPhone) ? saved : null;
      authStore.set({
        phone: authPhone,
        email: email || current?.email || "",
        fullName: name || current?.fullName || "BAZZARO client",
        memberSince: current?.memberSince || String(new Date().getFullYear()),
        tier: current?.tier || "Client",
        addresses: current?.addresses || [],
        orders: [],
      });
    },
    []
  );

  const logout = useCallback(() => {
    authStore.set(null);
    try { const auth = getFirebaseAuth(); if (auth) void signOut(auth).catch(() => {}); } catch {}
  }, []);

  const updateProfile = useCallback((data: Partial<UserProfile>) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      ...data,
      phone: current.phone,
    });
  }, []);

  const addAddress = useCallback((addr: Omit<UserAddress, "id">) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    const newAddress: UserAddress = {
      ...addr,
      id: `addr-${Date.now()}`,
      isDefault: current.addresses.length === 0 || Boolean(addr.isDefault),
    };
    const updatedAddresses = addr.isDefault
      ? current.addresses.map((a) => ({ ...a, isDefault: false }))
      : current.addresses;
    authStore.set({
      ...current,
      addresses: [...updatedAddresses, newAddress],
    });
  }, []);

  const deleteAddress = useCallback((id: string) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      addresses: current.addresses.filter((a) => a.id !== id),
    });
  }, []);

  const setDefaultAddress = useCallback((id: string) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      addresses: current.addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      })),
    });
  }, []);

  const addOrder = useCallback((order: Order) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      orders: [order, ...current.orders],
    });
  }, []);

  if (ctx) return ctx;

  return {
    user: isLoggedIn ? user : null,
    isLoggedIn,
    login,
    logout,
    updateProfile,
    addAddress,
    deleteAddress,
    setDefaultAddress,
    addOrder,
  };
}
