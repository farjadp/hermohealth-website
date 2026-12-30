import { langs, type Lang } from "@/content/types";

export const langNames: Record<Lang, string> = {
  en: "English",
  fi: "Suomi",
  sv: "Svenska",
  de: "Deutsch",
};

/** English has no prefix: `/team`. Other languages do: `/fi/team`. */
export function href(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** The page path without its language, for both `/fi/team` and the internal `/en/team`. */
export function barePath(pathname: string) {
  const [, first, ...rest] = pathname.split("/");
  return (langs as readonly string[]).includes(first)
    ? "/" + rest.join("/")
    : pathname || "/";
}
