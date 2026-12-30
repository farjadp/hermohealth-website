import type { Metadata } from "next";
import { ArticleCards } from "@/components/article-cards";
import { JsonLd } from "@/components/json-ld";
import { getDict } from "@/content";
import { articleKeys, getArticles } from "@/content/articles";
import { pageMetadata } from "@/lib/site";
import { listData } from "@/lib/structured-data";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = getDict((await params).lang);
  return pageMetadata(lang, "/articles", t.articles.metaTitle, t.articles.description);
}

export default async function Articles({ params }: Props) {
  const { lang, t } = getDict((await params).lang);
  const articles = getArticles(lang);
  return (
    <main id="main-content" className="shell inner-page">
      <JsonLd data={listData(lang, t.labels.articles, t.articles.description, articleKeys.map((slug) => ({ slug, title: articles[slug].title })))} />
      <p className="eyebrow">{t.labels.articles}</p>
      <h1>{t.articles.title}</h1>
      <p className="intro">{t.articles.intro}</p>
      <ArticleCards lang={lang} heading="h2" />
    </main>
  );
}
