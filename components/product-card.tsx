"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { useI18n } from "@/components/i18n-provider";
import type { Product } from "@/lib/products";

export function Rating({ rating, reviews }: { rating: number; reviews: number }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <Star className="size-3.5 fill-accent text-accent" aria-hidden="true" />
      <span className="font-semibold text-foreground" aria-label={t("product.rating", { rating })}>
        {rating}
      </span>
      <span>({t("product.reviews", { n: reviews })})</span>
    </div>
  );
}

export function ProductBadge({ badge }: { badge: NonNullable<Product["badge"]> }) {
  const { t } = useI18n();
  return (
    <span
      className={
        badge === "sale"
          ? "rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground"
          : "rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground"
      }
    >
      {t(`badge.${badge}`)}
    </span>
  );
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { t, loc, price } = useI18n();

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <div className="absolute start-3 top-3">
            <ProductBadge badge={product.badge} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium text-muted-foreground">
          {product.brand} · {t(`useCase.${product.useCase}`)}
        </p>
        <h3 className="text-base font-semibold leading-snug text-balance">
          <Link
            href={`/product/${product.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{loc(product.tagline)}</p>
        <Rating rating={product.rating} reviews={product.reviews} />
        <p className="text-xs text-muted-foreground" dir="ltr">
          {product.specs.cpu.split(" ").slice(-3).join(" ")} · {product.specs.ram} · {product.specs.storage}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div className="flex flex-col">
            {product.compareAt && (
              <span className="text-xs text-muted-foreground line-through">
                {price(product.compareAt)}
              </span>
            )}
            <span className="text-lg font-bold tabular-nums">{price(product.price)}</span>
          </div>
          <div className="relative z-10">
            <AddToCartButton product={product} variant="icon" />
          </div>
        </div>
      </div>
    </article>
  );
}
