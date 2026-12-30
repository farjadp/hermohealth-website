import type { Metadata } from "next";
import { langs, type Lang } from "@/content/types";
import { href } from "./i18n";

export const siteUrl = process.env.SITE_URL && /^https?:\/\//.test(process.env.SITE_URL)
  ? process.env.SITE_URL.replace(/\/$/, "")
  : "https://www.hermohealth.com";

export const preview = process.env.SITE_PUBLIC !== "true";

/** Receives only. Also written out in the privacy and legal texts in src/content. */
export const contactEmail = "admin@hermohealth.com";

const locales: Record<Lang, string> = { en: "en_GB", fi: "fi_FI", sv: "sv_SE", de: "de_DE" };

export const languageUrls = (path: string) => ({
  ...Object.fromEntries(langs.map((lang) => [lang, siteUrl + href(lang, path)])),
  "x-default": siteUrl + path,
});

export function pageMetadata(lang: Lang, path: string, title: string, description: string, image = "/images/og_share_1200x630.png"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: siteUrl + href(lang, path), languages: languageUrls(path) },
    openGraph: {
      title,
      description,
      url: siteUrl + href(lang, path),
      siteName: "HermoHealth",
      locale: locales[lang],
      images: [{ url: image, width: 1200, height: 630 }],
      type: "website",
    },
  };
}
