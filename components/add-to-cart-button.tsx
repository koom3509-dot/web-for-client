"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Plus, ShoppingBag } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { addToCart } from "@/lib/cart-store";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  product,
  qty = 1,
  variant = "full",
}: {
  product: Product;
  qty?: number;
  variant?: "full" | "icon";
}) {
  const { t } = useI18n();
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function onClick() {
    addToCart(product.slug, qty);
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1600);
  }

  const soldOut = product.stock === 0;

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={soldOut}
        aria-label={t("product.addNamed", { name: product.name })}
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors disabled:opacity-50",
          done
            ? "bg-accent text-accent-foreground"
            : "bg-primary text-primary-foreground hover:bg-accent",
        )}
      >
        {done ? <Check className="size-5" /> : <Plus className="size-5" />}
        <span className="sr-only" aria-live="polite">
          {done ? t("product.added") : ""}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={soldOut}
      className={cn(
        "flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition-colors disabled:opacity-50",
        done
          ? "bg-accent text-accent-foreground"
          : "bg-primary text-primary-foreground hover:bg-accent",
      )}
    >
      {done ? <Check className="size-5" /> : <ShoppingBag className="size-5" />}
      <span aria-live="polite">{done ? t("product.added") : t("product.addToCart")}</span>
    </button>
  );
}
