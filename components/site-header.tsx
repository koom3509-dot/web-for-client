"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Languages, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { useCart } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Nexa">
      <span
        className="flex size-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground"
        aria-hidden="true"
      >
        n<span className="text-accent">.</span>
      </span>
      <span className="text-xl font-bold tracking-tight">Nexa</span>
    </Link>
  );
}

export function SiteHeader() {
  const { t, lang, toggleLang } = useI18n();
  const { count } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const links = [
    { href: "/shop", label: t("nav.shop") },
    { href: "/shop?category=laptops", label: t("nav.laptops") },
    { href: "/shop?category=desktops", label: t("nav.desktops") },
    { href: "/shop?use=gaming", label: t("nav.gaming") },
  ];

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    setMenuOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  const searchForm = (idSuffix: string) => (
    <form onSubmit={onSearch} role="search" className="relative w-full">
      <label htmlFor={`search-${idSuffix}`} className="sr-only">
        {t("nav.search")}
      </label>
      <Search
        className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        id={`search-${idSuffix}`}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t("nav.searchPlaceholder")}
        className="h-10 w-full rounded-full border border-input bg-card ps-9 pe-4 text-sm placeholder:text-muted-foreground"
      />
    </form>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="bg-primary px-4 py-1.5 text-center text-xs text-primary-foreground">
        {t("topbar.message")}
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 md:px-6">
        <button
          type="button"
          className="-ms-2 flex size-10 items-center justify-center rounded-full hover:bg-secondary md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t("nav.closeMenu") : t("nav.menu")}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                pathname === link.href && "text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ms-auto hidden w-full max-w-xs md:block">{searchForm("desktop")}</div>

        <div className="ms-auto flex items-center gap-1 md:ms-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t("lang.switchTo")}
            className="flex h-10 items-center gap-1.5 rounded-full border border-input bg-card px-3 text-sm font-semibold transition-colors hover:bg-secondary"
          >
            <Languages className="size-4" aria-hidden="true" />
            <span lang={lang === "en" ? "ar" : "en"}>{t("lang.label")}</span>
          </button>

          <Link
            href="/cart"
            aria-label={t("nav.cart", { n: count })}
            className="relative flex size-10 items-center justify-center rounded-full hover:bg-secondary"
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -end-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold leading-5 text-accent-foreground">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-border bg-background px-4 pb-4 pt-3 md:hidden">
          {searchForm("mobile")}
          <nav aria-label="Mobile" className="mt-3 flex flex-col">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium hover:bg-secondary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
