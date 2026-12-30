import { langs, type Lang } from "./types";
import en, { type Dict } from "./en";
import fi from "./fi";
import sv from "./sv";
import de from "./de";

const dicts: Record<Lang, Dict> = { en, fi, sv, de };

export const isLang = (value: string): value is Lang =>
  (langs as readonly string[]).includes(value);

export function getDict(value: string) {
  const lang: Lang = isLang(value) ? value : "en";
  return { lang, t: dicts[lang] };
}
export type { Dict };
