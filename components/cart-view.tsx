"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { QuantityStepper } from "@/components/quantity-stepper";
import { removeFromCart, setCartQty, useCart } from "@/lib/cart-store";
import { FREE_SHIPPING_THRESHOLD, MAX_LINE_QTY, shippingCost } from "@/lib/pricing";

export function FreeShippingMeter({ subtotal }: { subtotal: number }) {
  const { t, price } = useI18n();
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium">
        {remaining > 0 ? t("cart.freeProgress", { amount: price(remaining) }) : t("cart.freeReached")}
      </p>
      <div className="h-2 overflow-hidden rounded-full bg-secondary" role="presentation">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function CartView() {
  const { t, loc, price } = useI18n();
  const { lines, count, subtotal } = useCart();
  const shipping = shippingCost(subtotal, "standard");

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-secondary">
          <ShoppingBag className="size-7" aria-hidden="true" />
        </span>
        <h1 className="text-3xl font-bold">{t("cart.empty.title")}</h1>
        <p className="text-muted-foreground">{t("cart.empty.hint")}</p>
        <Link
          href="/shop"
          className="mt-2 inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-accent"
        >
          {t("cart.continue")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <h1 className="mb-1 text-3xl font-bold md:text-4xl">{t("cart.title")}</h1>
      <p className="mb-8 text-muted-foreground">{t("cart.items", { n: count })}</p>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="flex flex-col gap-4">
          {lines.map(({ product, qty }) => (
            <li key={product.slug} className="flex gap-4 rounded-xl border border-border bg-card p-4">
              <Link
                href={`/product/${product.slug}`}
                className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-secondary sm:size-32"
              >
                <Image src={product.image} alt={product.name} fill sizes="128px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link href={`/product/${product.slug}`} className="font-semibold hover:text-accent">
                      {product.name}
                    </Link>
                    <p className="line-clamp-1 text-sm text-muted-foreground">{loc(product.tagline)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(product.slug)}
                    aria-label={t("cart.remove", { name: product.name })}
                    className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                  <QuantityStepper
                    value={qty}
                    max={Math.min(product.stock, MAX_LINE_QTY)}
                    onChange={(n) => setCartQty(product.slug, n)}
                  />
                  <div className="text-end">
                    <p className="font-bold tabular-nums">{price(product.price * qty)}</p>
                    {qty > 1 && (
                      <p className="text-xs text-muted-foreground">
                        {t("cart.each", { price: price(product.price) })}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-xl border border-border bg-card p-6 lg:sticky lg:top-32">
          <h2 className="mb-4 text-lg font-semibold">{t("cart.summary")}</h2>
          <FreeShippingMeter subtotal={subtotal} />
          <dl className="mt-5 flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{t("cart.subtotal")}</dt>
              <dd className="font-medium tabular-nums">{price(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{t("cart.shipping")}</dt>
              <dd className="font-medium tabular-nums">{shipping === 0 ? t("cart.free") : price(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base">
              <dt className="font-semibold">{t("cart.total")}</dt>
              <dd className="text-xl font-bold tabular-nums">{price(subtotal + shipping)}</dd>
            </div>
          </dl>
          <p className="mt-1 text-xs text-muted-foreground">{t("cart.taxNote")}</p>
          <Link
            href="/checkout"
            className="mt-5 flex h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground transition-colors hover:bg-accent"
          >
            {t("cart.checkout")}
          </Link>
          <Link
            href="/shop"
            className="mt-3 flex h-10 items-center justify-center text-sm font-semibold hover:text-accent"
          >
            {t("cart.continue")}
          </Link>
        </aside>
      </div>
    </div>
  );
}
