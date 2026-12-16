"use client";

import { useSyncExternalStore } from "react";
import type { OrderSummary } from "@/app/checkout/actions";

const KEY = "nexa-last-order";
const listeners = new Set<() => void>();

export function saveLastOrder(order: OrderSummary) {
  sessionStorage.setItem(KEY, JSON.stringify(order));
  listeners.forEach((l) => l());
}

function getSnapshot() {
  return sessionStorage.getItem(KEY);
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export function useLastOrder(): OrderSummary | null | undefined {
  const raw = useSyncExternalStore(subscribe, getSnapshot, () => undefined);
  if (raw === undefined) return undefined;
  if (raw === null) return null;
  try {
    return JSON.parse(raw) as OrderSummary;
  } catch {
    return null;
  }
}
