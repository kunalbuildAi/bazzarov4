"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { Order, mockOrders } from "@/lib/data/orders";
import { wordpressEnabled } from "@/lib/wordpress";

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

const STORAGE_KEY = "bazzaro-auth-user-v2";

const DEFAULT_DEMO_ADDRESSES: UserAddress[] = [
  {
    id: "addr-1",
    fullName: "Eleanor Vance",
    phone: "+91 98110 24890",
    addressLine1: "Residence 4B, The Oberoi Enclave",
    addressLine2: "Golf Links",
    city: "New Delhi",
    state: "Delhi",
    postalCode: "110003",
    isDefault: true,
  },
];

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

  const isLoggedIn = Boolean(user && user.phone);

  const login = useCallback(
    (phone: string, email = "", name = "") => {
      const current = authStore.getSnapshot();
      const newUser: UserProfile = {
        phone,
        email: email || current?.email || "client@bazzaro.in",
        fullName: name || current?.fullName || "Private Atelier Client",
        memberSince: current?.memberSince || "2026",
        tier: current?.tier || "Tier I Client",
        addresses: current?.addresses?.length ? current.addresses : DEFAULT_DEMO_ADDRESSES,
        orders: current?.orders?.length ? current.orders : (wordpressEnabled ? [] : mockOrders),
      };
      authStore.set(newUser);
    },
    []
  );

  const logout = useCallback(() => {
    authStore.set(null);
  }, []);

  const updateProfile = useCallback((data: Partial<UserProfile>) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      ...data,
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
      user,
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

  const isLoggedIn = Boolean(user && user.phone);

  const login = useCallback(
    (phone: string, email = "", name = "") => {
      const current = authStore.getSnapshot();
      const newUser: UserProfile = {
        phone,
        email: email || current?.email || "client@bazzaro.in",
        fullName: name || current?.fullName || "Private Atelier Client",
        memberSince: current?.memberSince || "2026",
        tier: current?.tier || "Tier I Client",
        addresses: current?.addresses?.length ? current.addresses : DEFAULT_DEMO_ADDRESSES,
        orders: current?.orders?.length ? current.orders : (wordpressEnabled ? [] : mockOrders),
      };
      authStore.set(newUser);
    },
    []
  );

  const logout = useCallback(() => {
    authStore.set(null);
  }, []);

  const updateProfile = useCallback((data: Partial<UserProfile>) => {
    const current = authStore.getSnapshot();
    if (!current) return;
    authStore.set({
      ...current,
      ...data,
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
    user,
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
