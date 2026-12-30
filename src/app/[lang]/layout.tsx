import type { Metadata, Viewport } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { I18nProvider } from "@/components/i18n";
import { Motion } from "@/components/motion";
import { JsonLd } from "@/components/json-ld";
import { getDict } from "@/content";
import { siteData } from "@/lib/structured-data";
import { langs } from "@/content/types";
import { pageMetadata, preview, siteUrl } from "@/lib/site";
import "@fontsource-variable/inter/index.css";
import "../globals.css";
import "../pages.css";
import "../articles.css";
import "../product.css";
import "../motion.css";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const viewport: Viewport = { themeColor: "#061b24" };

export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = getDict((await params).lang);
  return {
    ...pageMetadata(lang, "/", t.meta.title, t.meta.description),
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: "%s | HermoHealth" },
    twitter: { card: "summary_large_image" },
    robots: preview ? { index: false, follow: false } : { index: true, follow: true },
    manifest: "/manifest.webmanifest",
    icons: { icon: "/favicon.ico", apple: "/icons/icon-192.png" },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang, t } = getDict((await params).lang);
  return (
    <html lang={lang}>
      <body>
        <I18nProvider value={{ lang, t: { common: t.common, labels: t.labels, widgets: t.widgets } }}>
          <a className="skip-link" href="#main-content">{t.common.skip}</a>
          <JsonLd data={siteData(lang, t.meta.description)} />
          <Header />
          {children}
          <Footer />
          <Motion />
        </I18nProvider>
      </body>
    </html>
  );
}
