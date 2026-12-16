"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { ProductCard } from "@/components/product-card";
import { MAX_CATALOG_PRICE, brands, products, type Brand } from "@/lib/products";
import type { Key } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "priceAsc" | "priceDesc" | "rating";

const chips: { id: string; label: Key; params: Record<string, string> }[] = [
  { id: "all", label: "shop.chip.all", params: {} },
  { id: "laptops", label: "shop.chip.laptops", params: { category: "laptops" } },
  { id: "desktops", label: "shop.chip.desktops", params: { category: "desktops" } },
  { id: "gaming", label: "shop.chip.gaming", params: { use: "gaming" } },
  { id: "creator", label: "shop.chip.creator", params: { use: "creator" } },
  { id: "business", label: "shop.chip.business", params: { use: "business" } },
];

export function ShopView() {
  const { t, price } = useI18n();
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const q = (params.get("q") ?? "").trim();
  const category = params.get("category");
  const use = params.get("use");

  const [selectedBrands, setSelectedBrands] = useState<Brand[]>([]);
  const [maxPrice, setMaxPrice] = useState(MAX_CATALOG_PRICE);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeChip =
    chips.find((c) =>
      c.id === "all"
        ? !category && !use
        : (c.params.category ?? null) === category && (c.params.use ?? null) === use,
    )?.id ?? "all";

  function selectChip(chipParams: Record<string, string>) {
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    Object.entries(chipParams).forEach(([k, v]) => next.set(k, v));
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const results = (() => {
    const needle = q.toLowerCase();
    const list = products.filter((p) => {
      if (category && p.category !== category) return false;
      if (use && p.useCase !== use) return false;
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false;
      if (p.price > maxPrice) return false;
      if (inStockOnly && p.stock === 0) return false;
      if (needle) {
        const haystack = [
          p.name,
          p.brand,
          p.specs.cpu,
          p.specs.gpu,
          p.tagline.en,
          p.tagline.ar,
          p.category,
          p.useCase,
        ]
          .join(" ")
          .toLowerCase();
        if (!needle.split(/\s+/).every((word) => haystack.includes(word))) return false;
      }
      return true;
    });
    switch (sort) {
      case "priceAsc":
        return [...list].sort((a, b) => a.price - b.price);
      case "priceDesc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  })();

  const hasLocalFilters = selectedBrands.length > 0 || maxPrice < MAX_CATALOG_PRICE || inStockOnly;

  function clearAll() {
    setSelectedBrands([]);
    setMaxPrice(MAX_CATALOG_PRICE);
    setInStockOnly(false);
    router.replace(pathname, { scroll: false });
  }

  function toggleBrand(brand: Brand) {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  }

  const filters = (
    <div className="flex flex-col gap-6">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{t("shop.brand")}</legend>
        <div className="flex flex-col gap-2">
          {brands.map((brand) => (
            <label key={brand} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="size-4 accent-accent"
              />
              {brand}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="max-price" className="mb-2 flex items-center justify-between text-sm font-semibold">
          <span>{t("shop.maxPrice")}</span>
          <span className="font-normal tabular-nums text-muted-foreground">{price(maxPrice)}</span>
        </label>
        <input
          id="max-price"
          type="range"
          min={500}
          max={MAX_CATALOG_PRICE}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-accent"
        />
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="size-4 accent-accent"
        />
        {t("shop.inStockOnly")}
      </label>

      {(hasLocalFilters || category || use || q) && (
        <button
          type="button"
          onClick={clearAll}
          className="self-start text-sm font-semibold text-accent underline underline-offset-4"
        >
          {t("shop.clear")}
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-balance md:text-4xl">
          {q ? t("shop.titleSearch", { q }) : t("shop.title")}
        </h1>
        <p className="text-muted-foreground" aria-live="polite">
          {t("shop.results", { n: results.length })}
        </p>
      </div>

      <div
        className="mb-6 flex gap-2 overflow-x-auto pb-1"
        role="group"
        aria-label={t("shop.filters")}
      >
        {chips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => selectChip(chip.params)}
            aria-pressed={activeChip === chip.id}
            className={cn(
              "h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors",
              activeChip === chip.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-card hover:bg-secondary",
            )}
          >
            {t(chip.label)}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            aria-controls="filters-panel"
            className="mb-4 flex h-10 items-center gap-2 rounded-full border border-input bg-card px-4 text-sm font-semibold lg:hidden"
          >
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            {filtersOpen ? t("shop.hideFilters") : t("shop.filters")}
          </button>
          <div
            id="filters-panel"
            className={cn(
              "rounded-xl border border-border bg-card p-5 lg:block",
              filtersOpen ? "block" : "hidden",
            )}
          >
            {filters}
          </div>
        </aside>

        <div>
          <div className="mb-4 flex items-center justify-end gap-2">
            <label htmlFor="sort" className="text-sm text-muted-foreground">
              {t("shop.sort")}
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-10 rounded-full border border-input bg-card px-3 text-sm"
            >
              <option value="featured">{t("shop.sort.featured")}</option>
              <option value="priceAsc">{t("shop.sort.priceAsc")}</option>
              <option value="priceDesc">{t("shop.sort.priceDesc")}</option>
              <option value="rating">{t("shop.sort.rating")}</option>
            </select>
          </div>

          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-input bg-card px-6 py-16 text-center">
              <h2 className="text-xl font-semibold">{t("shop.empty.title")}</h2>
              <p className="text-muted-foreground">{t("shop.empty.hint")}</p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-3 h-10 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
              >
                {t("shop.clear")}
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <ProductCard key={p.slug} product={p} priority={i < 3} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
