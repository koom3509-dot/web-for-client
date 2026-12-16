export type ShippingMethod = "standard" | "express";

export const FREE_SHIPPING_THRESHOLD = 1000;
export const MAX_LINE_QTY = 10;

const SHIPPING_RATES: Record<ShippingMethod, number> = {
  standard: 20,
  express: 40,
};

export function shippingCost(subtotal: number, method: ShippingMethod) {
  if (subtotal <= 0) return 0;
  if (method === "standard" && subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return SHIPPING_RATES[method];
}
