"use client";
import { createContext, useContext } from "react";
import type { Dict } from "@/content/en";
import type { Lang } from "@/content/types";
import { href } from "@/lib/i18n";

type Shared = { lang: Lang; t: Pick<Dict, "common" | "labels" | "widgets"> };
const I18n = createContext<Shared | null>(null);

export function I18nProvider({ value, children }: { value: Shared; children: React.ReactNode }) {
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

export function useI18n() {
  const value = useContext(I18n);
  if (!value) throw new Error("useI18n needs I18nProvider");
  return { ...value, to: (path: string) => href(value.lang, path) };
}
