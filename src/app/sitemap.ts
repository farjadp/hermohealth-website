import type { MetadataRoute } from "next";
import { langs, pageKeys } from "@/content/types";
import { href } from "@/lib/i18n";
import { languageUrls, preview, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (preview) return [];
  const paths = ["/", "/team", ...pageKeys.map((key) => `/${key}`)];
  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: siteUrl + href(lang, path),
      changeFrequency: "monthly" as const,
      alternates: { languages: languageUrls(path) },
    })),
  );
}
