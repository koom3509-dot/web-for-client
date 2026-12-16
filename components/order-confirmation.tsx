"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { useLastOrder } from "@/lib/order-store";
import { getProduct } from "@/lib/products";
import type { Key } from "@/lib/i18n";

export function OrderConfirmation() {
  const { t, price } = useI18n();
  const order = useLastOrder();

  if (order === undefined) return <div className="mx-auto h-96 max-w-2xl" />;

  if (order === null) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">{t("confirm.none.title")}</h1>
        <p className="text-muted-foreground">{t("confirm.none.hint")}</p>
        <Link
          href="/shop"
          className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-accent"
        >
          {t("confirm.continue")}
        </Link>
      </div>
    );
  }

  const rows: { label: Key; value: string }[] = [
    { label: "confirm.reference", value: order.reference },
    {
      label: "confirm.delivery",
      value: `${order.city}, ${t(`country.${order.country}` as Key)}`,
    },
    {
      label: "confirm.method",
      value: t(order.shipping === "express" ? "checkout.express" : "checkout.standard"),
    },
    { label: "confirm.payment", value: t(order.payment === "cod" ? "checkout.cod" : "checkout.bank") },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 md:py-16">
      <div className="flex flex-col items-center gap-3 text-center">
        <CheckCircle2 className="size-14 text-accent" aria-hidden="true" />
        <h1 className="text-3xl font-bold text-balance md:text-4xl">{t("confirm.title")}</h1>
        <p className="text-muted-foreground text-pretty">{t("confirm.subtitle", { email: order.email })}</p>
      </div>

      <div className="mt-8 rounded-xl border border-border bg-card p-6">
        <dl className="flex flex-col gap-3 text-sm">
          {rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{t(row.label)}</dt>
              <dd className="font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mb-3 mt-6 border-t border-border pt-6 text-base font-semibold">{t("confirm.items")}</h2>
        <ul className="flex flex-col gap-2 text-sm">
          {order.lines.map((line) => (
            <li key={line.slug} className="flex justify-between gap-4">
              <span>
                {getProduct(line.slug)?.name ?? line.slug} × {line.qty}
              </span>
              <span className="tabular-nums">{price(line.unitPrice * line.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-border pt-4">
          <span className="font-semibold">{t("confirm.total")}</span>
          <span className="text-xl font-bold tabular-nums">{price(order.total)}</span>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/shop"
          className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-accent"
        >
          {t("confirm.continue")}
        </Link>
      </div>
    </div>
  );
}
