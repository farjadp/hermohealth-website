"use client";
import { usePathname } from "next/navigation";
import { langs } from "@/content/types";
import { barePath, href, langNames } from "@/lib/i18n";
import { useI18n } from "./i18n";

export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, t } = useI18n();
  const path = barePath(usePathname());
  return (
    <div className={`languages ${className}`} role="group" aria-label={t.common.language}>
      {langs.map((code) => (
        // A full page load, so the document language changes too.
        <a key={code} href={href(code, path)} hrefLang={code} lang={code} aria-label={`${code.toUpperCase()}, ${langNames[code]}`} aria-current={code === lang || undefined}>
          {code.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
