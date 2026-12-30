import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCards } from "@/components/article-cards";
import { JsonLd } from "@/components/json-ld";
import { SourceList } from "@/components/source-list";
import { getDict } from "@/content";
import { articleKeys, articleMeta, articleSources, articlesUpdated, getArticles, isArticle, type Article, type ArticleKey } from "@/content/articles";
import { href } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import { articleData } from "@/lib/structured-data";

type Props = { params: Promise<{ lang: string; article: string }> };

export const generateStaticParams = () => articleKeys.map((article) => ({ article }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: value, article: slug } = await params;
  if (!isArticle(slug)) return {};
  const { lang } = getDict(value);
  const { title, description } = getArticles(lang)[slug];
  const base = pageMetadata(lang, `/articles/${slug}`, title, description, `/images/articles/share/${slug}.jpg`);
  return { ...base, openGraph: { ...base.openGraph, type: "article", publishedTime: articlesUpdated, modifiedTime: articlesUpdated } };
}

/** Measured on the English text in every language: Finnish packs the same content into fewer, longer words. */
const readingMinutes = ({ answer, sections, faq }: Article) =>
  Math.max(1, Math.round([answer, ...sections.flatMap((s) => [s.title, ...s.blocks.flat()]), ...faq.flatMap((q) => [q.title, q.body])].join(" ").split(/\s+/).length / 200));

export default async function ArticlePage({ params }: Props) {
  const { lang: value, article: slug } = await params;
  if (!isArticle(slug)) notFound();
  const { lang, t } = getDict(value);
  const article = getArticles(lang)[slug];
  const date = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(articlesUpdated));
  return (
    <main id="main-content" className="shell inner-page">
      <JsonLd data={articleData(lang, slug, article, t.labels.articles)} />
      <article className="article">
        <header>
          <div>
            <p className="eyebrow"><Link href={href(lang, "/articles")}>{t.labels.articles}</Link></p>
            <h1>{article.title}</h1>
            <p className="article-meta">
              <span>{t.articles.publisher} HermoHealth</span>
              <span>{t.articles.updated} <time dateTime={articlesUpdated}>{date}</time></span>
              <span>{readingMinutes(getArticles("en")[slug])} {t.articles.minutes}</span>
            </p>
          </div>
          <Image src={`/images/articles/${slug}.webp`} alt={article.alt} width={1200} height={800} sizes="(max-width: 900px) 88vw, 40vw" priority />
        </header>
        <div className="article-body">
          <section className="short-answer">
            <h2>{t.articles.answer}</h2>
            <p>{article.answer}</p>
          </section>
          {article.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.blocks.map((block, i) => typeof block === "string"
                ? <p key={i}>{block}</p>
                : <ul key={i}>{block.map((item) => <li key={item}>{item}</li>)}</ul>)}
            </section>
          ))}
          <section>
            <h2>{t.articles.faq}</h2>
            {article.faq.map((item) => (
              <div className="article-question" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </section>
          <section className="article-sources">
            <h2>{t.articles.sources}</h2>
            <SourceList items={articleSources(slug)} newTab={t.common.newTab} />
            <p>{t.articles.note}</p>
          </section>
        </div>
      </article>
      <section className="read-next">
        <h2>{t.articles.next}</h2>
        <ArticleCards lang={lang} heading="h3" slugs={articleMeta[slug].related as ArticleKey[]} />
      </section>
    </main>
  );
}
