import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopView } from "@/components/shop-view";

export const metadata: Metadata = {
  title: "Shop laptops & computers",
  description: "Browse laptops, desktops and gaming PCs. Filter by brand, price and use.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto h-96 max-w-7xl px-4 md:px-6" />}>
      <ShopView />
    </Suspense>
  );
}
