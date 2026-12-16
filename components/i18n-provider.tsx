"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { formatPrice, translate, type Key, type Lang } from "@/lib/i18n";
import type { Localized } from "@/lib/products";

type I18nValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: (key: Key, vars?: Record<string, string | number>) => string;
  loc: (value: Localized) => string;
  price: (amount: number) => string;
  toggleLang: () => void;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: ReactNode;
}) {
  const [lang, setLang] = useState<Lang>(initialLang);

  const toggleLang = useCallback(() => {
    const next: Lang = lang === "en" ? "ar" : "en";
    setLang(next);
    document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      t: (key, vars) => translate(lang, key, vars),
      loc: (v) => v[lang],
      price: (amount) => formatPrice(lang, amount),
      toggleLang,
    }),
    [lang, toggleLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
