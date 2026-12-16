import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/components/i18n-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import type { Lang } from "@/lib/i18n";

const latin = Manrope({
  variable: "--font-latin",
  subsets: ["latin"],
  display: "swap",
});

const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Nexa | Laptops & Computers - نكسا للحواسيب",
    template: "%s | Nexa",
  },
  description:
    "Shop laptops, desktops and gaming PCs with free delivery, 2-year warranty and easy returns. تسوق أجهزة اللابتوب وأجهزة الكمبيوتر المكتبية وأجهزة الألعاب.",
};

export const viewport: Viewport = {
  themeColor: "#0f1a2b",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const store = await cookies();
  const lang: Lang = store.get("lang")?.value === "ar" ? "ar" : "en";

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`${latin.variable} ${arabic.variable} bg-background antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <I18nProvider initialLang={lang}>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </I18nProvider>
      </body>
    </html>
  );
}
