import Image from "next/image";
import Link from "next/link";
import { articleKeys, getArticles, type ArticleKey } from "@/content/articles";
import type { Lang } from "@/content/types";
import { href } from "@/lib/i18n";

type Props = { lang: Lang; slugs?: ArticleKey[]; heading: "h2" | "h3" };

export function ArticleCards({ lang, slugs = articleKeys, heading: Heading }: Props) {
  const articles = getArticles(lang);
  return (
    <ul className="article-cards">
      {slugs.map((slug) => (
        // RandomThree marks three cards before the page becomes interactive.
        <li key={slug} suppressHydrationWarning>
          <Image src={`/images/articles/${slug}.webp`} alt={articles[slug].alt} width={1200} height={800} sizes="(max-width: 700px) 88vw, (max-width: 1000px) 44vw, 30vw" />
          <Heading><Link href={href(lang, `/articles/${slug}`)}>{articles[slug].title}</Link></Heading>
          <p>{articles[slug].description}</p>
        </li>
      ))}
    </ul>
  );
}
