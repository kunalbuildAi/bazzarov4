"use client";

import { Order } from "@/lib/data/orders";

const KEY = "bazzaro-last-order-v1";

export function saveOrder(order: Order): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    /* storage full or unavailable */
  }
}

export function readOrder(): Order | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Order) : null;
  } catch {
    return null;
  }
}

export function clearOrder(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable */
  }
}
