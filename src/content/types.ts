export const langs = ["en", "fi", "sv", "de"] as const;
export type Lang = (typeof langs)[number];

export const pageKeys = [
  "technology", "care-program", "clinicians", "evidence", "patients", "tinnitus",
  "about", "research", "roadmap", "faq", "contact", "privacy", "legal", "accessibility",
] as const;
export type PageKey = (typeof pageKeys)[number];

export type Item = { title: string; body: string; tag?: string };
export type Section = {
  kind: "cards" | "steps" | "table" | "text" | "faq" | "notice" | "sources";
  title?: string;
  body?: string[];
  items?: Item[];
  head?: string[];
  rows?: string[][];
};
export type Page = {
  /** Search title. The eyebrow is used without it. */
  metaTitle?: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  sections: Section[];
  cta?: { label: string; href: string };
};
export type Pages = Record<PageKey, Page>;
