"use client";

import { Minus, Plus } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";

export function QuantityStepper({
  value,
  max,
  min = 1,
  onChange,
}: {
  value: number;
  max: number;
  min?: number;
  onChange: (next: number) => void;
}) {
  const { t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t("product.quantity")}
      className="inline-flex h-10 items-center rounded-full border border-input bg-card"
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={t("product.decrease")}
        className="flex size-10 items-center justify-center rounded-full hover:bg-secondary disabled:opacity-40"
      >
        <Minus className="size-4" />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={t("product.increase")}
        className="flex size-10 items-center justify-center rounded-full hover:bg-secondary disabled:opacity-40"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
