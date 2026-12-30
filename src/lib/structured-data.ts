import type { Lang, Page, PageKey } from "@/content/types";
import { href } from "./i18n";
import { contactEmail, siteUrl } from "./site";

export const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

export const siteData = (lang: Lang, description: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "HermoHealth",
      url: siteUrl,
      logo: `${siteUrl}/icons/icon-512.png`,
      email: contactEmail,
      description,
    },
    { "@type": "WebSite", "@id": websiteId, name: "HermoHealth", url: siteUrl, inLanguage: lang, publisher: { "@id": organizationId } },
  ],
});

export const breadcrumbs = (lang: Lang, trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["HermoHealth", "/"] as const, ...trail].map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: siteUrl + href(lang, path),
  })),
});

export const questions = (items: { title: string; body: string }[]) =>
  items.map((item) => ({ "@type": "Question", name: item.title, acceptedAnswer: { "@type": "Answer", text: item.body } }));

export function pageData(lang: Lang, slug: PageKey, page: Page) {
  const faq = page.sections.find((section) => section.kind === "faq")?.items;
  const url = siteUrl + href(lang, `/${slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbs(lang, [[page.eyebrow, `/${slug}`]]),
      {
        "@type": faq ? "FAQPage" : slug === "about" ? "AboutPage" : slug === "contact" ? "ContactPage" : "WebPage",
        "@id": url, url, name: page.metaTitle ?? page.eyebrow, description: page.description, inLanguage: lang,
        isPartOf: { "@id": websiteId },
        ...(faq && { mainEntity: questions(faq) }),
      },
    ],
  };
}
