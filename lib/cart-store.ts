"use client";

import { useMemo, useSyncExternalStore } from "react";
import { MAX_LINE_QTY } from "@/lib/pricing";
import { getProduct, type Product } from "@/lib/products";

export type CartLine = { slug: string; qty: number };

const STORAGE_KEY = "nexa-cart-v1";
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let cache: CartLine[] | null = null;

function parse(raw: string | null): CartLine[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.flatMap((line) => {
      if (
        line &&
        typeof line.slug === "string" &&
        Number.isInteger(line.qty) &&
        line.qty > 0 &&
        getProduct(line.slug)
      ) {
        return [{ slug: line.slug, qty: Math.min(line.qty, MAX_LINE_QTY) }];
      }
      return [];
    });
  } catch {
    return [];
  }
}

function getSnapshot() {
  if (cache === null) cache = parse(localStorage.getItem(STORAGE_KEY));
  return cache;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cache = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function commit(next: CartLine[]) {
  cache = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((listener) => listener());
}

function limitFor(slug: string) {
  const product = getProduct(slug);
  return product ? Math.min(product.stock, MAX_LINE_QTY) : 0;
}

export function addToCart(slug: string, qty = 1) {
  const limit = limitFor(slug);
  if (limit === 0) return;
  const lines = getSnapshot();
  const existing = lines.find((l) => l.slug === slug);
  if (existing) {
    commit(
      lines.map((l) =>
        l.slug === slug ? { ...l, qty: Math.min(l.qty + qty, limit) } : l,
      ),
    );
  } else {
    commit([...lines, { slug, qty: Math.min(qty, limit) }]);
  }
}

export function setCartQty(slug: string, qty: number) {
  if (qty <= 0) return removeFromCart(slug);
  const limit = limitFor(slug);
  commit(
    getSnapshot().map((l) =>
      l.slug === slug ? { ...l, qty: Math.min(qty, limit) } : l,
    ),
  );
}

export function removeFromCart(slug: string) {
  commit(getSnapshot().filter((l) => l.slug !== slug));
}

export function clearCart() {
  commit([]);
}

export type DetailedLine = { product: Product; qty: number };

export function useCart() {
  const lines = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  return useMemo(() => {
    const detailed: DetailedLine[] = lines.flatMap((l) => {
      const product = getProduct(l.slug);
      return product ? [{ product, qty: l.qty }] : [];
    });
    return {
      lines: detailed,
      count: detailed.reduce((n, l) => n + l.qty, 0),
      subtotal: detailed.reduce((sum, l) => sum + l.product.price * l.qty, 0),
    };
  }, [lines]);
}
