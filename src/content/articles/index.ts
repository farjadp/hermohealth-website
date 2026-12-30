import type { Item, Lang } from "../types";
import de from "./de.json";
import en from "./en.json";
import fi from "./fi.json";
import sv from "./sv.json";
import type { ArticleKey } from "./meta";

export type Article = {
  title: string;
  description: string;
  alt: string;
  /** The short answer at the top. */
  answer: string;
  /** A block is a paragraph, or a list. */
  sections: { title: string; blocks: (string | string[])[] }[];
  faq: Item[];
};

const articles: Record<Lang, Record<ArticleKey, Article>> = { en, fi, sv, de };
export const getArticles = (lang: Lang) => articles[lang];
export * from "./meta";
