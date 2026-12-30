import { getDict } from "@/content";
import { articleKeys, getArticles } from "@/content/articles";
import { langs, pageKeys } from "@/content/types";
import { href, langNames } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** A plain index of the website for AI assistants (llmstxt.org). */
export function GET() {
  const { t } = getDict("en");
  const articles = getArticles("en");
  const line = (name: string, path: string, text: string) => `- [${name}](${siteUrl}${path}): ${text}`;
  const text = [
    "# HermoHealth",
    `> ${t.meta.description}`,
    "HermoHealth is in development. It is not for sale, not an approved medical device, and has not been shown to benefit patients. The articles are general information with sources, not medical advice.",
    "## Articles about tinnitus and hearing",
    articleKeys.map((slug) => line(articles[slug].title, `/articles/${slug}`, articles[slug].answer)).join("\n"),
    "## About HermoHealth",
    [line(t.labels.team, "/team", t.team.description), ...pageKeys.map((key) => line(t.labels[key], `/${key}`, t.pages[key].description))].join("\n"),
    "## Languages",
    langs.map((lang) => line(langNames[lang], href(lang, "/"), getDict(lang).t.meta.description)).join("\n"),
  ].join("\n\n");
  return new Response(text + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
