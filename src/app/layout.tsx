import type { Metadata, Viewport } from "next";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileCallBar } from "@/components/MobileCallBar";
import { site } from "@/content";
import { locale, t } from "@/i18n";
import { consentScript, themeScript } from "@/lib/head-scripts";
import { fontVariables } from "@/lib/fonts";
import { JsonLd, legalServiceLd } from "@/lib/jsonld";
import { assertContrast, resolvePalette, themeCss } from "@/lib/theme";
import "./globals.css";

// Detiene la compilación si los colores del perfil no cumplen contraste AA.
assertContrast(site.theme);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brand.name} · ${site.brand.tagline}`, template: `%s · ${site.brand.name}` },
  description: site.brand.description,
  applicationName: site.brand.name,
  openGraph: { type: "website", locale: locale === "es" ? "es_CR" : "en_US", siteName: site.brand.name, url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: resolvePalette("dark", site.theme.dark).bg },
    { media: "(prefers-color-scheme: light)", color: resolvePalette("light", site.theme.light).bg },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={locale} data-theme="dark" suppressHydrationWarning className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${consentScript}` }} />
        {themeCss(site.theme) && <style dangerouslySetInnerHTML={{ __html: themeCss(site.theme) }} />}
      </head>
      <body>
        <a href="#contenido" className="label-mono fixed top-2 left-4 z-[100] -translate-y-24 bg-invert px-4 py-3 text-invert-fg focus:translate-y-0">
          {t.skip}
        </a>
        <CookieBanner />
        <JsonLd data={legalServiceLd()} />
        <Header />
        <main id="contenido" tabIndex={-1} className="focus:outline-none">{children}</main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
