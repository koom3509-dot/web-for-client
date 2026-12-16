"use client";

import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { placeOrder } from "@/app/checkout/actions";
import { useI18n } from "@/components/i18n-provider";
import { clearCart, useCart } from "@/lib/cart-store";
import { COUNTRY_CODES, type Key } from "@/lib/i18n";
import { saveLastOrder } from "@/lib/order-store";
import { shippingCost, type ShippingMethod } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const inputClass =
  "h-11 w-full rounded-lg border border-input bg-card px-3 text-sm placeholder:text-muted-foreground aria-[invalid=true]:border-destructive";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function RadioCard({
  name,
  value,
  checked,
  onChange,
  title,
  desc,
  extra,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  desc: string;
  extra?: string;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring",
        checked ? "border-primary bg-card ring-1 ring-primary" : "border-input bg-card hover:bg-secondary",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="mt-1 size-4 accent-accent"
      />
      <span className="flex flex-1 flex-col">
        <span className="font-semibold">{title}</span>
        <span className="text-sm text-muted-foreground">{desc}</span>
      </span>
      {extra && <span className="font-semibold tabular-nums">{extra}</span>}
    </label>
  );
}

export function CheckoutForm() {
  const { t, price } = useI18n();
  const router = useRouter();
  const { lines, subtotal } = useCart();
  const [shipping, setShipping] = useState<ShippingMethod>("standard");
  const [payment, setPayment] = useState<"cod" | "bank">("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const shippingFee = shippingCost(subtotal, shipping);
  const total = subtotal + shippingFee;

  function errorText(field: string) {
    const code = errors[field];
    return code ? t(`error.${code}` as Key) : undefined;
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const get = (key: string) => String(form.get(key) ?? "");

    const payload = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      country: get("country"),
      city: get("city"),
      street: get("street"),
      notes: get("notes") || undefined,
      shipping,
      payment,
      items: lines.map((l) => ({ slug: l.product.slug, qty: l.qty })),
    };

    setFormError(null);
    startTransition(async () => {
      try {
        const result = await placeOrder(payload);
        if (result.ok) {
          saveLastOrder(result.order);
          clearCart();
          router.push("/order-confirmation");
          return;
        }
        setErrors(result.fieldErrors ?? {});
        setFormError(
          result.code === "stock"
            ? t("error.stock")
            : result.code === "invalid"
              ? t("error.invalid")
              : t("error.generic"),
        );
      } catch {
        setFormError(t("error.generic"));
      }
    });
  }

  if (lines.length === 0 && !pending) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">{t("cart.empty.title")}</h1>
        <p className="text-muted-foreground">{t("checkout.emptyCart")}</p>
        <Link
          href="/shop"
          className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-accent"
        >
          {t("cart.continue")}
        </Link>
      </div>
    );
  }

  const invalid = (field: string) => (errors[field] ? true : undefined);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <h1 className="mb-8 text-3xl font-bold md:text-4xl">{t("checkout.title")}</h1>

      <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6" aria-labelledby="contact">
            <h2 id="contact" className="text-lg font-semibold">
              {t("checkout.contact")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label={t("checkout.name")} error={errorText("name")}>
                <input id="name" name="name" autoComplete="name" required className={inputClass} aria-invalid={invalid("name")} aria-describedby={errors.name ? "name-error" : undefined} />
              </Field>
              <Field id="phone" label={t("checkout.phone")} error={errorText("phone")}>
                <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" required className={cn(inputClass, "text-start")} aria-invalid={invalid("phone")} aria-describedby={errors.phone ? "phone-error" : undefined} />
              </Field>
            </div>
            <Field id="email" label={t("checkout.email")} error={errorText("email")}>
              <input id="email" name="email" type="email" dir="ltr" autoComplete="email" required className={cn(inputClass, "text-start")} aria-invalid={invalid("email")} aria-describedby={errors.email ? "email-error" : undefined} />
            </Field>
          </section>

          <section className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6" aria-labelledby="address">
            <h2 id="address" className="text-lg font-semibold">
              {t("checkout.address")}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="country" label={t("checkout.country")} error={errorText("country")}>
                <select id="country" name="country" defaultValue="sa" autoComplete="country" className={inputClass} aria-invalid={invalid("country")}>
                  {COUNTRY_CODES.map((code) => (
                    <option key={code} value={code}>
                      {t(`country.${code}` as Key)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="city" label={t("checkout.city")} error={errorText("city")}>
                <input id="city" name="city" autoComplete="address-level2" required className={inputClass} aria-invalid={invalid("city")} aria-describedby={errors.city ? "city-error" : undefined} />
              </Field>
            </div>
            <Field id="street" label={t("checkout.street")} error={errorText("street")}>
              <input id="street" name="street" autoComplete="street-address" required className={inputClass} aria-invalid={invalid("street")} aria-describedby={errors.street ? "street-error" : undefined} />
            </Field>
            <Field id="notes" label={t("checkout.notes")} error={errorText("notes")}>
              <textarea id="notes" name="notes" rows={3} maxLength={500} className={cn(inputClass, "h-auto py-2")} />
            </Field>
          </section>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-1 text-lg font-semibold">{t("checkout.method")}</legend>
            <RadioCard
              name="shipping"
              value="standard"
              checked={shipping === "standard"}
              onChange={() => setShipping("standard")}
              title={t("checkout.standard")}
              desc={t("checkout.standardDesc")}
              extra={shippingCost(subtotal, "standard") === 0 ? t("cart.free") : price(shippingCost(subtotal, "standard"))}
            />
            <RadioCard
              name="shipping"
              value="express"
              checked={shipping === "express"}
              onChange={() => setShipping("express")}
              title={t("checkout.express")}
              desc={t("checkout.expressDesc")}
              extra={price(shippingCost(subtotal, "express"))}
            />
          </fieldset>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-1 text-lg font-semibold">{t("checkout.payment")}</legend>
            <RadioCard
              name="payment"
              value="cod"
              checked={payment === "cod"}
              onChange={() => setPayment("cod")}
              title={t("checkout.cod")}
              desc={t("checkout.codDesc")}
            />
            <RadioCard
              name="payment"
              value="bank"
              checked={payment === "bank"}
              onChange={() => setPayment("bank")}
              title={t("checkout.bank")}
              desc={t("checkout.bankDesc")}
            />
          </fieldset>
        </div>

        <aside className="h-fit rounded-xl border border-border bg-card p-6 lg:sticky lg:top-32">
          <h2 className="mb-4 text-lg font-semibold">{t("checkout.summary")}</h2>
          <ul className="flex flex-col gap-4">
            {lines.map(({ product, qty }) => (
              <li key={product.slug} className="flex items-center gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-secondary">
                  <Image src={product.image} alt="" fill sizes="64px" className="object-cover" />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium">{product.name}</p>
                  <p className="text-muted-foreground">{t("checkout.qty", { n: qty })}</p>
                </div>
                <p className="text-sm font-semibold tabular-nums">{price(product.price * qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-5 flex flex-col gap-3 border-t border-border pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{t("cart.subtotal")}</dt>
              <dd className="tabular-nums">{price(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{t("cart.shipping")}</dt>
              <dd className="tabular-nums">{shippingFee === 0 ? t("cart.free") : price(shippingFee)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3">
              <dt className="font-semibold">{t("cart.total")}</dt>
              <dd className="text-xl font-bold tabular-nums">{price(total)}</dd>
            </div>
          </dl>

          {formError && (
            <p role="alert" className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-5 h-12 w-full rounded-full bg-accent font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {pending ? t("checkout.placing") : t("checkout.place")}
          </button>
          <Link href="/cart" className="mt-3 flex h-10 items-center justify-center text-sm font-semibold hover:text-accent">
            {t("checkout.back")}
          </Link>
        </aside>
      </form>
    </div>
  );
}
