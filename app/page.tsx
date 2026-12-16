import { Categories, Hero, Perks, ProductRail } from "@/components/home-sections";
import { products } from "@/lib/products";
import { translate, type Lang } from "@/lib/i18n";
import { cookies } from "next/headers";

export default async function HomePage() {
  const store = await cookies();
  const lang: Lang = store.get("lang")?.value === "ar" ? "ar" : "en";
  const bestSellers = products.filter((p) => p.badge === "bestseller" || p.rating >= 4.8).slice(0, 4);
  const deals = products.filter((p) => p.compareAt).slice(0, 4);

  return (
    <>
      <Hero />
      <Perks />
      <Categories />
      <ProductRail
        title={translate(lang, "home.featured.title")}
        subtitle={translate(lang, "home.featured.subtitle")}
        items={bestSellers}
      />
      <ProductRail
        title={translate(lang, "home.deals.title")}
        subtitle={translate(lang, "home.deals.subtitle")}
        items={deals}
      />
    </>
  );
}
