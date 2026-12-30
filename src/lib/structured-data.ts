import type { Lang, Page, PageKey } from "@/content/types";
import { articleSources, articlesUpdated, type Article, type ArticleKey } from "@/content/articles";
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

export function articleData(lang: Lang, slug: ArticleKey, article: Article, listName: string) {
  const url = siteUrl + href(lang, `/articles/${slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbs(lang, [[listName, "/articles"], [article.title, `/articles/${slug}`]]),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: article.title,
        description: article.description,
        abstract: article.answer,
        image: [`${siteUrl}/images/articles/${slug}.webp`, `${siteUrl}/images/articles/share/${slug}.jpg`],
        inLanguage: lang,
        datePublished: articlesUpdated,
        dateModified: articlesUpdated,
        author: { "@id": organizationId },
        publisher: { "@id": organizationId },
        about: { "@type": "MedicalCondition", name: "Tinnitus" },
        citation: articleSources(slug).map(({ title, publisher, url }) => ({ "@type": "CreativeWork", name: title, publisher, url })),
      },
      { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: lang, mainEntity: questions([{ title: article.title, body: article.answer }, ...article.faq]) },
    ],
  };
}

export const listData = (lang: Lang, name: string, description: string, items: { slug: string; title: string }[]) => ({
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbs(lang, [[name, "/articles"]]),
    {
      "@type": "CollectionPage", url: siteUrl + href(lang, "/articles"), name, description, inLanguage: lang, isPartOf: { "@id": websiteId },
      mainEntity: { "@type": "ItemList", itemListElement: items.map(({ slug, title }, i) => ({ "@type": "ListItem", position: i + 1, name: title, url: siteUrl + href(lang, `/articles/${slug}`) })) },
    },
  ],
});
