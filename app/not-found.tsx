"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">{t("notFound.title")}</h1>
      <p className="text-muted-foreground">{t("notFound.hint")}</p>
      <Link
        href="/shop"
        className="inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-accent"
      >
        {t("cart.continue")}
      </Link>
    </div>
  );
}
