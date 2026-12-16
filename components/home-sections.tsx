"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headphones, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/products";

export function Hero() {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6 md:px-6 md:pt-8">
      <div className="relative isolate overflow-hidden rounded-3xl bg-primary text-primary-foreground">
        <div className="grid items-center md:grid-cols-2">
          <div className="rise-in flex flex-col items-start gap-6 p-8 md:p-14">
            <span className="rounded-full border border-primary-foreground/25 px-3 py-1 text-xs font-semibold tracking-wide">
              {t("hero.eyebrow")}
            </span>
            <h1 className="text-4xl font-bold text-balance md:text-6xl">{t("hero.title")}</h1>
            <p className="max-w-md text-base text-primary-foreground/75 text-pretty md:text-lg">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                {t("hero.cta")}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href="/shop?use=gaming"
                className="inline-flex h-12 items-center rounded-full border border-primary-foreground/30 px-6 font-semibold transition-colors hover:bg-primary-foreground/10"
              >
                {t("hero.ctaSecondary")}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full md:min-h-[460px]">
            <Image
              src="/products/aurora-slim-14.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent md:bg-linear-to-r md:from-primary md:via-primary/10 md:to-transparent md:rtl:bg-linear-to-l" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Perks() {
  const { t } = useI18n();
  const perks = [
    { icon: Truck, title: t("perks.shipping.title"), desc: t("perks.shipping.desc") },
    { icon: ShieldCheck, title: t("perks.warranty.title"), desc: t("perks.warranty.desc") },
    { icon: RotateCcw, title: t("perks.returns.title"), desc: t("perks.returns.desc") },
    { icon: Headphones, title: t("perks.support.title"), desc: t("perks.support.desc") },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {perks.map(({ icon: Icon, title, desc }) => (
          <li key={title} className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Categories() {
  const { t } = useI18n();
  const items = [
    {
      href: "/shop?category=laptops",
      title: t("nav.laptops"),
      desc: t("home.categories.laptops"),
      image: "/products/aurora-air-13.jpg",
    },
    {
      href: "/shop?category=desktops",
      title: t("nav.desktops"),
      desc: t("home.categories.desktops"),
      image: "/products/aurora-vision-27.jpg",
    },
    {
      href: "/shop?use=gaming",
      title: t("nav.gaming"),
      desc: t("home.categories.gaming"),
      image: "/products/helix-rift-tower.jpg",
    },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      <h2 className="mb-6 text-2xl font-bold md:text-3xl">{t("home.categories.title")}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl bg-primary md:aspect-[4/5]"
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
            <div className="relative flex w-full flex-col gap-1 p-6 text-primary-foreground">
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="text-sm text-primary-foreground/80">{item.desc}</p>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold">
                {t("home.explore")}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ProductRail({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: Product[];
}) {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-1 text-muted-foreground">{subtitle}</p>
        </div>
        <Link
          href="/shop"
          className="hidden items-center gap-1 text-sm font-semibold hover:text-accent sm:inline-flex"
        >
          {t("home.viewAll")}
          <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
