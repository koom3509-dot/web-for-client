"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { useI18n } from "@/components/i18n-provider";
import { ProductBadge, ProductCard, Rating } from "@/components/product-card";
import { QuantityStepper } from "@/components/quantity-stepper";
import { addToCart } from "@/lib/cart-store";
import { MAX_LINE_QTY } from "@/lib/pricing";
import type { Key } from "@/lib/i18n";
import type { Product } from "@/lib/products";

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { t, loc, price, dir } = useI18n();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const maxQty = Math.min(product.stock, MAX_LINE_QTY);
  const Chevron = dir === "rtl" ? ChevronLeft : ChevronRight;

  const specRows: { label: Key; value: string; ltr?: boolean }[] = [
    { label: "spec.cpu", value: product.specs.cpu, ltr: true },
    { label: "spec.gpu", value: product.specs.gpu, ltr: true },
    { label: "spec.ram", value: product.specs.ram, ltr: true },
    { label: "spec.storage", value: product.specs.storage, ltr: true },
    { label: "spec.display", value: loc(product.specs.display) },
    ...(product.specs.weight ? [{ label: "spec.weight" as Key, value: loc(product.specs.weight) }] : []),
    ...(product.specs.battery ? [{ label: "spec.battery" as Key, value: loc(product.specs.battery) }] : []),
    { label: "spec.os", value: loc(product.specs.os) },
  ];

  const stockLabel =
    product.stock === 0
      ? t("product.outOfStock")
      : product.stock <= 10
        ? t("product.lowStock", { n: product.stock })
        : t("product.inStock");

  function buyNow() {
    addToCart(product.slug, qty);
    router.push("/checkout");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          {t("product.home")}
        </Link>
        <Chevron className="size-4" aria-hidden="true" />
        <Link href={`/shop?category=${product.category}`} className="hover:text-foreground">
          {t(product.category === "laptops" ? "nav.laptops" : "nav.desktops")}
        </Link>
        <Chevron className="size-4" aria-hidden="true" />
        <span className="text-foreground" aria-current="page">
          {product.name}
        </span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary lg:sticky lg:top-32 lg:self-start">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          {product.badge && (
            <div className="absolute start-4 top-4">
              <ProductBadge badge={product.badge} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-muted-foreground">
              {product.brand} · {t(`category.${product.category}`)} · {t(`useCase.${product.useCase}`)}
            </p>
            <h1 className="text-3xl font-bold text-balance md:text-4xl">{product.name}</h1>
            <Rating rating={product.rating} reviews={product.reviews} />
            <p className="text-lg text-muted-foreground text-pretty">{loc(product.tagline)}</p>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <span className="text-4xl font-bold tabular-nums">{price(product.price)}</span>
            {product.compareAt && (
              <>
                <span className="pb-1 text-lg text-muted-foreground line-through tabular-nums">
                  {price(product.compareAt)}
                </span>
                <span className="mb-1 rounded-full bg-accent/10 px-2.5 py-1 text-sm font-semibold text-accent">
                  {t("product.save", { amount: price(product.compareAt - product.price) })}
                </span>
              </>
            )}
          </div>

          <p
            className={
              product.stock === 0
                ? "text-sm font-semibold text-destructive"
                : product.stock <= 10
                  ? "text-sm font-semibold text-accent"
                  : "text-sm font-semibold text-foreground"
            }
          >
            {stockLabel}
          </p>

          <p className="text-muted-foreground text-pretty">{loc(product.description)}</p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <QuantityStepper value={qty} max={Math.max(maxQty, 1)} onChange={setQty} />
            <AddToCartButton product={product} qty={qty} />
          </div>
          <button
            type="button"
            onClick={buyNow}
            disabled={product.stock === 0}
            className="h-12 rounded-full border border-primary px-6 text-base font-semibold transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-50"
          >
            {t("product.buyNow")}
          </button>

          <ul className="grid gap-3 rounded-xl border border-border bg-card p-4 text-sm sm:grid-cols-3">
            <li className="flex items-center gap-2">
              <Truck className="size-5 shrink-0" aria-hidden="true" />
              {t("product.delivery")}
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-5 shrink-0" aria-hidden="true" />
              {t("product.warranty")}
            </li>
            <li className="flex items-center gap-2">
              <RotateCcw className="size-5 shrink-0" aria-hidden="true" />
              {t("product.returns")}
            </li>
          </ul>

          <section aria-labelledby="highlights">
            <h2 id="highlights" className="mb-3 text-lg font-semibold">
              {t("product.highlights")}
            </h2>
            <ul className="flex flex-col gap-2 text-muted-foreground">
              {product.highlights.map((h) => (
                <li key={h.en} className="flex gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {loc(h)}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="specs">
            <h2 id="specs" className="mb-3 text-lg font-semibold">
              {t("product.specs")}
            </h2>
            <dl className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
              {specRows.map((row) => (
                <div key={row.label} className="grid grid-cols-[1fr_2fr] gap-4 px-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{t(row.label)}</dt>
                  <dd className="font-medium" dir={row.ltr ? "ltr" : undefined}>
                    <span className={row.ltr ? "block text-start rtl:text-end" : undefined}>{row.value}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      <section className="mt-16" aria-labelledby="related">
        <h2 id="related" className="mb-6 text-2xl font-bold">
          {t("product.related")}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
