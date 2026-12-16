"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { Logo } from "@/components/site-header";

export function SiteFooter() {
  const { t } = useI18n();

  const shop = [
    { href: "/shop", label: t("nav.shop") },
    { href: "/shop?category=laptops", label: t("nav.laptops") },
    { href: "/shop?category=desktops", label: t("nav.desktops") },
    { href: "/shop?use=gaming", label: t("nav.gaming") },
  ];
  const help = [
    t("footer.help.shipping"),
    t("footer.help.returns"),
    t("footer.help.warranty"),
    t("footer.help.contact"),
  ];

  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:px-6">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground text-pretty">{t("footer.about")}</p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">{t("footer.shop")}</h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {shop.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">{t("footer.help")}</h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {help.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        {t("footer.rights", { year: 2026 })}
      </div>
    </footer>
  );
}
