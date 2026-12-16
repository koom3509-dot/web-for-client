"use server";

import { z } from "zod";
import { COUNTRY_CODES } from "@/lib/i18n";
import { MAX_LINE_QTY, shippingCost } from "@/lib/pricing";
import { getProduct } from "@/lib/products";

const orderSchema = z.object({
  name: z.string().trim().min(1, "required").max(100, "tooLong"),
  email: z.string().trim().max(160, "tooLong").pipe(z.email("email")),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s-]{7,20}$/, "phone"),
  country: z.enum(COUNTRY_CODES, "required"),
  city: z.string().trim().min(1, "required").max(80, "tooLong"),
  street: z.string().trim().min(1, "required").max(200, "tooLong"),
  notes: z.string().trim().max(500, "tooLong").optional(),
  shipping: z.enum(["standard", "express"]),
  payment: z.enum(["cod", "bank"]),
  items: z
    .array(
      z.object({
        slug: z.string().max(80),
        qty: z.number().int().min(1).max(MAX_LINE_QTY),
      }),
    )
    .min(1, "required")
    .max(30),
});

export type OrderSummary = {
  reference: string;
  email: string;
  name: string;
  city: string;
  country: string;
  shipping: "standard" | "express";
  payment: "cod" | "bank";
  lines: { slug: string; qty: number; unitPrice: number }[];
  subtotal: number;
  shippingCost: number;
  total: number;
};

export type PlaceOrderResult =
  | { ok: true; order: OrderSummary }
  | { ok: false; code: "invalid" | "stock" | "generic"; fieldErrors?: Record<string, string> };

export async function placeOrder(input: unknown): Promise<PlaceOrderResult> {
  const parsed = orderSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { ok: false, code: "invalid", fieldErrors };
  }

  const data = parsed.data;
  const merged = new Map<string, number>();
  for (const item of data.items) {
    merged.set(item.slug, (merged.get(item.slug) ?? 0) + item.qty);
  }

  const lines: OrderSummary["lines"] = [];
  for (const [slug, qty] of merged) {
    const product = getProduct(slug);
    if (!product || qty > product.stock || qty > MAX_LINE_QTY) {
      return { ok: false, code: "stock" };
    }
    lines.push({ slug, qty, unitPrice: product.price });
  }

  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.qty, 0);
  const shipping = shippingCost(subtotal, data.shipping);

  const reference = `NX-${Date.now().toString(36).toUpperCase()}${Math.random()
    .toString(36)
    .slice(2, 5)
    .toUpperCase()}`;

  return {
    ok: true,
    order: {
      reference,
      email: data.email,
      name: data.name,
      city: data.city,
      country: data.country,
      shipping: data.shipping,
      payment: data.payment,
      lines,
      subtotal,
      shippingCost: shipping,
      total: subtotal + shipping,
    },
  };
}
